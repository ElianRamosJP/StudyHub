
# IMPORTACIONES

from datetime import time

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    Response,
    status
)

from sqlalchemy import select

from sqlalchemy.orm import Session

from app.core.database import get_db

from app.core.dependencies import get_current_user

from app.models.user import User
from app.models.subject import Subject
from app.models.schedule import Schedule

from app.schemas.schedule import (
    ScheduleCreate,
    ScheduleUpdate,
    ScheduleResponse
)


# CONFIGURACION DEL ROUTER

router = APIRouter(
    prefix="/horarios",
    tags=["Horarios"]
)


# FUNCION PARA VERIFICAR LA MATERIA

def verificar_materia(
    subject_id: int,
    user_id: int,
    db: Session
):

    materia = db.scalar(

        select(Subject).where(

            Subject.id == subject_id,

            Subject.user_id == user_id

        )

    )

    if materia is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Materia no encontrada."
        )

    return materia


# FUNCION PARA OBTENER UN HORARIO DEL USUARIO

def obtener_horario_usuario(
    horario_id: int,
    user_id: int,
    db: Session
):

    horario = db.scalar(

        select(Schedule)

        .join(
            Subject,
            Schedule.subject_id == Subject.id
        )

        .where(
            Schedule.id == horario_id,
            Subject.user_id == user_id
        )

    )

    if horario is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Horario no encontrado."
        )

    return horario


# FUNCION PARA VERIFICAR CONFLICTOS DE HORARIOS

def verificar_conflicto(
    user_id: int,
    day_of_week: int,
    start_time: time,
    end_time: time,
    db: Session,
    horario_id: int | None = None
):

    consulta = (

        select(Schedule)

        .join(
            Subject,
            Schedule.subject_id == Subject.id
        )

        .where(

            Subject.user_id == user_id,

            Schedule.day_of_week == day_of_week,

            Schedule.start_time < end_time,

            Schedule.end_time > start_time

        )

    )

    # EXCLUIR EL HORARIO QUE SE ESTA EDITANDO

    if horario_id is not None:

        consulta = consulta.where(
            Schedule.id != horario_id
        )

    conflicto = db.scalar(consulta)

    if conflicto is not None:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                "Existe otro horario registrado "
                "en ese dia y rango de horas."
            )
        )


# CONSULTAR TODOS LOS HORARIOS

@router.get(
    "",
    response_model=list[ScheduleResponse]
)

def obtener_horarios(

    subject_id: int | None = Query(
        default=None,
        gt=0
    ),

    day_of_week: int | None = Query(
        default=None,
        ge=1,
        le=7
    ),

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    consulta = (

        select(Schedule)

        .join(
            Subject,
            Schedule.subject_id == Subject.id
        )

        .where(
            Subject.user_id == current_user.id
        )

    )

    # FILTRO POR MATERIA

    if subject_id is not None:

        consulta = consulta.where(
            Schedule.subject_id == subject_id
        )

    # FILTRO POR DIA

    if day_of_week is not None:

        consulta = consulta.where(
            Schedule.day_of_week == day_of_week
        )

    # ORDENAR HORARIOS

    consulta = consulta.order_by(
        Schedule.day_of_week,
        Schedule.start_time,
        Schedule.id
    )

    horarios = db.scalars(consulta).all()

    return horarios


# CONSULTAR UN HORARIO

@router.get(
    "/{horario_id}",
    response_model=ScheduleResponse
)

def obtener_horario(

    horario_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    return obtener_horario_usuario(
        horario_id,
        current_user.id,
        db
    )


# CREAR UN HORARIO

@router.post(
    "",
    response_model=ScheduleResponse,
    status_code=status.HTTP_201_CREATED
)

def crear_horario(

    datos: ScheduleCreate,

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    # VERIFICAR LA MATERIA

    verificar_materia(
        datos.subject_id,
        current_user.id,
        db
    )

    # VERIFICAR CONFLICTOS

    verificar_conflicto(
        user_id=current_user.id,
        day_of_week=datos.day_of_week,
        start_time=datos.start_time,
        end_time=datos.end_time,
        db=db
    )

    # CREAR HORARIO

    nuevo_horario = Schedule(
        **datos.model_dump()
    )

    db.add(nuevo_horario)

    db.commit()

    db.refresh(nuevo_horario)

    return nuevo_horario


# ACTUALIZAR UN HORARIO

@router.put(
    "/{horario_id}",
    response_model=ScheduleResponse
)

def actualizar_horario(

    horario_id: int,

    datos: ScheduleUpdate,

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    # VERIFICAR PROPIEDAD DEL HORARIO

    horario = obtener_horario_usuario(
        horario_id,
        current_user.id,
        db
    )

    # VERIFICAR LA MATERIA

    verificar_materia(
        datos.subject_id,
        current_user.id,
        db
    )

    # VERIFICAR CONFLICTOS

    verificar_conflicto(
        user_id=current_user.id,
        day_of_week=datos.day_of_week,
        start_time=datos.start_time,
        end_time=datos.end_time,
        db=db,
        horario_id=horario_id
    )

    # ACTUALIZAR LOS DATOS

    for campo, valor in datos.model_dump().items():

        setattr(
            horario,
            campo,
            valor
        )

    db.commit()

    db.refresh(horario)

    return horario


# ELIMINAR UN HORARIO

@router.delete(
    "/{horario_id}",
    status_code=status.HTTP_204_NO_CONTENT
)

def eliminar_horario(

    horario_id: int,

    db: Session = Depends(get_db),

    current_user: User = Depends(get_current_user)

):

    # VERIFICAR PROPIEDAD DEL HORARIO

    horario = obtener_horario_usuario(
        horario_id,
        current_user.id,
        db
    )

    # ELIMINAR HORARIO

    db.delete(horario)

    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )
