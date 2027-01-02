
# IMPORTACIONES #

from datetime import datetime

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    Response,
    status
)

from pydantic import AwareDatetime

from sqlalchemy import select, func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models import (
    User,
    Subject,
    Event
)

from app.schemas import (
    EventCreate,
    EventUpdate,
    EventResponse
)

from app.schemas.event import EventType


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/eventos",
    tags=["Eventos"]
)


# VERIFICAR PROPIEDAD DE LA MATERIA #

def verificar_materia(
    subject_id: int,
    user_id: int,
    db: Session
):

    materia = db.scalar(
        select(Subject)
        .where(
            Subject.id == subject_id,
            Subject.user_id == user_id
        )
    )

    if materia is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Materia no encontrada"
        )

    return materia


# OBTENER EVENTO DEL USUARIO #

def obtener_evento_usuario(
    evento_id: int,
    user_id: int,
    db: Session
):

    evento = db.scalar(
        select(Event)
        .where(
            Event.id == evento_id,
            Event.user_id == user_id
        )
    )

    if evento is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Evento no encontrado"
        )

    return evento


# VALIDAR RANGO DE FECHAS #

def validar_rango_fechas(
    fecha_inicio: datetime | None,
    fecha_fin: datetime | None
):

    if fecha_inicio is not None and fecha_fin is not None:

        if fecha_fin <= fecha_inicio:

            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=(
                    "La fecha final debe ser "
                    "posterior a la fecha inicial"
                )
            )


# LISTAR EVENTOS #

@router.get(
    "",
    response_model=list[EventResponse]
)
def listar_eventos(
    subject_id: int | None = Query(
        default=None,
        gt=0
    ),
    event_type: EventType | None = Query(
        default=None
    ),
    start_date: AwareDatetime | None = Query(
        default=None
    ),
    end_date: AwareDatetime | None = Query(
        default=None
    ),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # VALIDAR RANGO DE FECHAS #

    validar_rango_fechas(
        start_date,
        end_date
    )

    # CONSULTAR EVENTOS DEL USUARIO #

    consulta = select(Event).where(
        Event.user_id == current_user.id
    )

    # FILTRAR POR MATERIA #

    if subject_id is not None:

        verificar_materia(
            subject_id,
            current_user.id,
            db
        )

        consulta = consulta.where(
            Event.subject_id == subject_id
        )

    # FILTRAR POR TIPO DE EVENTO #

    if event_type is not None:

        consulta = consulta.where(
            Event.event_type == event_type
        )

    # FILTRAR POR FECHA INICIAL #

    if start_date is not None:

        consulta = consulta.where(
            func.coalesce(
                Event.end_at,
                Event.start_at
            ) >= start_date
        )

    # FILTRAR POR FECHA FINAL #

    if end_date is not None:

        consulta = consulta.where(
            Event.start_at < end_date
        )

    # ORDENAR EVENTOS #

    consulta = consulta.order_by(
        Event.start_at,
        Event.id
    )

    eventos = db.scalars(consulta).all()

    return eventos


# CONSULTAR EVENTO #

@router.get(
    "/{evento_id}",
    response_model=EventResponse
)
def consultar_evento(
    evento_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return obtener_evento_usuario(
        evento_id,
        current_user.id,
        db
    )


# CREAR EVENTO #

@router.post(
    "",
    response_model=EventResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_evento(
    datos: EventCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # VERIFICAR MATERIA ASOCIADA #

    if datos.subject_id is not None:

        verificar_materia(
            datos.subject_id,
            current_user.id,
            db
        )

    # CONSTRUIR NUEVO EVENTO #

    nuevo_evento = Event(
        user_id=current_user.id,
        **datos.model_dump()
    )

    # GUARDAR EVENTO #

    try:

        db.add(nuevo_evento)

        db.commit()

        db.refresh(nuevo_evento)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo crear el evento"
        )

    return nuevo_evento


# ACTUALIZAR EVENTO #

@router.put(
    "/{evento_id}",
    response_model=EventResponse
)
def actualizar_evento(
    evento_id: int,
    datos: EventUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # VERIFICAR PROPIEDAD DEL EVENTO #

    evento = obtener_evento_usuario(
        evento_id,
        current_user.id,
        db
    )

    # VERIFICAR MATERIA ASOCIADA #

    if datos.subject_id is not None:

        verificar_materia(
            datos.subject_id,
            current_user.id,
            db
        )

    # ACTUALIZAR CAMPOS #

    for campo, valor in datos.model_dump().items():

        setattr(
            evento,
            campo,
            valor
        )

    # GUARDAR CAMBIOS #

    try:

        db.commit()

        db.refresh(evento)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo actualizar el evento"
        )

    return evento


# ELIMINAR EVENTO #

@router.delete(
    "/{evento_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_evento(
    evento_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    evento = obtener_evento_usuario(
        evento_id,
        current_user.id,
        db
    )

    db.delete(evento)

    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )