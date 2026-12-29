# IMPORTACIONES #

from decimal import Decimal

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Query,
    Response,
    status
)

from sqlalchemy import select, func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user

from app.models import (
    User,
    Subject,
    AcademicPeriod
)

from app.schemas import (
    AcademicPeriodCreate,
    AcademicPeriodUpdate,
    AcademicPeriodResponse
)


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/periodos",
    tags=["Periodos academicos"]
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


# OBTENER PERIODO DEL USUARIO #

def obtener_periodo_usuario(
    periodo_id: int,
    user_id: int,
    db: Session
):

    periodo = db.scalar(
        select(AcademicPeriod)
        .join(
            Subject,
            AcademicPeriod.subject_id == Subject.id
        )
        .where(
            AcademicPeriod.id == periodo_id,
            Subject.user_id == user_id
        )
    )

    if periodo is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Periodo academico no encontrado"
        )

    return periodo


# VERIFICAR NOMBRE DUPLICADO #

def verificar_nombre(
    subject_id: int,
    nombre: str,
    db: Session,
    periodo_id: int | None = None
):

    consulta = select(AcademicPeriod).where(
        AcademicPeriod.subject_id == subject_id,
        AcademicPeriod.name == nombre
    )

    if periodo_id is not None:

        consulta = consulta.where(
            AcademicPeriod.id != periodo_id
        )

    periodo = db.scalar(consulta)

    if periodo is not None:

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Ya existe un periodo con ese nombre"
        )


# VERIFICAR PORCENTAJE DISPONIBLE #

def verificar_porcentaje(
    subject_id: int,
    peso: Decimal,
    db: Session,
    periodo_id: int | None = None
):

    consulta = select(
        func.coalesce(
            func.sum(AcademicPeriod.weight),
            0
        )
    ).where(
        AcademicPeriod.subject_id == subject_id
    )

    if periodo_id is not None:

        consulta = consulta.where(
            AcademicPeriod.id != periodo_id
        )

    peso_actual = db.scalar(consulta)

    peso_total = peso_actual + peso

    if peso_total > Decimal("100"):

        disponible = Decimal("100") - peso_actual

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                "La suma de los porcentajes no puede "
                "superar el 100%. "
                f"Porcentaje disponible: {disponible:.2f}%"
            )
        )


# LISTAR PERIODOS ACADEMICOS #

@router.get(
    "",
    response_model=list[AcademicPeriodResponse]
)
def listar_periodos(
    subject_id: int | None = Query(
        default=None,
        gt=0
    ),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    consulta = (
        select(AcademicPeriod)
        .join(
            Subject,
            AcademicPeriod.subject_id == Subject.id
        )
        .where(
            Subject.user_id == current_user.id
        )
    )

    if subject_id is not None:

        verificar_materia(
            subject_id,
            current_user.id,
            db
        )

        consulta = consulta.where(
            AcademicPeriod.subject_id == subject_id
        )

    consulta = consulta.order_by(
        AcademicPeriod.subject_id,
        AcademicPeriod.start_date.asc().nulls_last(),
        AcademicPeriod.id
    )

    periodos = db.scalars(consulta).all()

    return periodos


# CONSULTAR PERIODO ACADEMICO #

@router.get(
    "/{periodo_id}",
    response_model=AcademicPeriodResponse
)
def consultar_periodo(
    periodo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return obtener_periodo_usuario(
        periodo_id,
        current_user.id,
        db
    )


# CREAR PERIODO ACADEMICO #

@router.post(
    "",
    response_model=AcademicPeriodResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_periodo(
    datos: AcademicPeriodCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    verificar_materia(
        datos.subject_id,
        current_user.id,
        db
    )

    verificar_nombre(
        datos.subject_id,
        datos.name,
        db
    )

    verificar_porcentaje(
        datos.subject_id,
        datos.weight,
        db
    )

    nuevo_periodo = AcademicPeriod(
        **datos.model_dump()
    )

    try:

        db.add(nuevo_periodo)
        db.commit()
        db.refresh(nuevo_periodo)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo crear el periodo academico"
        )

    return nuevo_periodo


# ACTUALIZAR PERIODO ACADEMICO #

@router.put(
    "/{periodo_id}",
    response_model=AcademicPeriodResponse
)
def actualizar_periodo(
    periodo_id: int,
    datos: AcademicPeriodUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    periodo = obtener_periodo_usuario(
        periodo_id,
        current_user.id,
        db
    )

    verificar_materia(
        datos.subject_id,
        current_user.id,
        db
    )

    verificar_nombre(
        datos.subject_id,
        datos.name,
        db,
        periodo_id
    )

    verificar_porcentaje(
        datos.subject_id,
        datos.weight,
        db,
        periodo_id
    )

    for campo, valor in datos.model_dump().items():

        setattr(
            periodo,
            campo,
            valor
        )

    try:

        db.commit()
        db.refresh(periodo)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo actualizar el periodo"
        )

    return periodo


# ELIMINAR PERIODO ACADEMICO #

@router.delete(
    "/{periodo_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_periodo(
    periodo_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    periodo = obtener_periodo_usuario(
        periodo_id,
        current_user.id,
        db
    )

    db.delete(periodo)
    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )