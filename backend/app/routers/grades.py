# IMPORTACIONES #

from decimal import Decimal, ROUND_HALF_UP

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
    AcademicPeriod,
    Grade
)

from app.schemas import (
    GradeCreate,
    GradeUpdate,
    GradeResponse,
    PeriodPerformance,
    SubjectPerformance
)


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/calificaciones",
    tags=["Calificaciones"]
)


# CONSTANTES #

CERO = Decimal("0")

CIEN = Decimal("100")


# REDONDEAR RESULTADOS #

def redondear(
    valor: Decimal,
    precision: str = "0.01"
):

    return valor.quantize(
        Decimal(precision),
        rounding=ROUND_HALF_UP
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


# VERIFICAR PROPIEDAD DEL PERIODO #

def verificar_periodo(
    period_id: int,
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
            AcademicPeriod.id == period_id,
            Subject.user_id == user_id
        )
    )

    if periodo is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Periodo academico no encontrado"
        )

    return periodo


# OBTENER CALIFICACION DEL USUARIO #

def obtener_calificacion_usuario(
    calificacion_id: int,
    user_id: int,
    db: Session
):

    calificacion = db.scalar(
        select(Grade)
        .join(
            AcademicPeriod,
            Grade.period_id == AcademicPeriod.id
        )
        .join(
            Subject,
            AcademicPeriod.subject_id == Subject.id
        )
        .where(
            Grade.id == calificacion_id,
            Subject.user_id == user_id
        )
    )

    if calificacion is None:

        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Calificacion no encontrada"
        )

    return calificacion


# VERIFICAR PORCENTAJE DISPONIBLE #

def verificar_porcentaje(
    period_id: int,
    peso: Decimal,
    db: Session,
    calificacion_id: int | None = None
):

    consulta = select(
        func.coalesce(
            func.sum(Grade.weight),
            0
        )
    ).where(
        Grade.period_id == period_id
    )

    if calificacion_id is not None:

        consulta = consulta.where(
            Grade.id != calificacion_id
        )

    peso_actual = db.scalar(consulta)

    peso_total = peso_actual + peso

    if peso_total > CIEN:

        disponible = CIEN - peso_actual

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=(
                "La suma de los porcentajes no puede "
                "superar el 100%. "
                f"Porcentaje disponible: {disponible:.2f}%"
            )
        )


# LISTAR CALIFICACIONES #

@router.get(
    "",
    response_model=list[GradeResponse]
)
def listar_calificaciones(
    subject_id: int | None = Query(
        default=None,
        gt=0
    ),
    period_id: int | None = Query(
        default=None,
        gt=0
    ),
    is_graded: bool | None = Query(
        default=None
    ),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    consulta = (
        select(Grade)
        .join(
            AcademicPeriod,
            Grade.period_id == AcademicPeriod.id
        )
        .join(
            Subject,
            AcademicPeriod.subject_id == Subject.id
        )
        .where(
            Subject.user_id == current_user.id
        )
    )

    # FILTRAR POR MATERIA #

    if subject_id is not None:

        verificar_materia(
            subject_id,
            current_user.id,
            db
        )

        consulta = consulta.where(
            AcademicPeriod.subject_id == subject_id
        )

    # FILTRAR POR PERIODO #

    if period_id is not None:

        verificar_periodo(
            period_id,
            current_user.id,
            db
        )

        consulta = consulta.where(
            Grade.period_id == period_id
        )

    # FILTRAR POR ESTADO #

    if is_graded is True:

        consulta = consulta.where(
            Grade.score.is_not(None)
        )

    elif is_graded is False:

        consulta = consulta.where(
            Grade.score.is_(None)
        )

    # ORDENAR RESULTADOS #

    consulta = consulta.order_by(
        AcademicPeriod.subject_id,
        Grade.period_id,
        Grade.evaluation_date.asc().nulls_last(),
        Grade.id
    )

    return db.scalars(consulta).all()


# CONSULTAR RENDIMIENTO ACADEMICO #

@router.get(
    "/resumen/{subject_id}",
    response_model=SubjectPerformance
)
def consultar_rendimiento(
    subject_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    materia = verificar_materia(
        subject_id,
        current_user.id,
        db
    )

    # CONSULTAR PERIODOS #

    periodos = db.scalars(
        select(AcademicPeriod)
        .where(
            AcademicPeriod.subject_id == subject_id
        )
        .order_by(
            AcademicPeriod.start_date.asc().nulls_last(),
            AcademicPeriod.id
        )
    ).all()

    # CONSULTAR EVALUACIONES #

    calificaciones = db.scalars(
        select(Grade)
        .join(
            AcademicPeriod,
            Grade.period_id == AcademicPeriod.id
        )
        .where(
            AcademicPeriod.subject_id == subject_id
        )
    ).all()

    # AGRUPAR CALIFICACIONES POR PERIODO #

    calificaciones_por_periodo = {}

    for calificacion in calificaciones:

        calificaciones_por_periodo.setdefault(
            calificacion.period_id,
            []
        ).append(calificacion)

    # VARIABLES GENERALES #

    resumen_periodos = []

    total_evaluaciones = 0

    total_calificadas = 0

    peso_asignado_materia = CERO

    peso_evaluado_materia = CERO

    nota_acumulada_materia = CERO

    # CALCULAR RENDIMIENTO DE CADA PERIODO #

    for periodo in periodos:

        evaluaciones = calificaciones_por_periodo.get(
            periodo.id,
            []
        )

        evaluaciones_calificadas = [

            evaluacion

            for evaluacion in evaluaciones

            if evaluacion.score is not None

        ]

        cantidad_evaluaciones = len(evaluaciones)

        cantidad_calificadas = len(
            evaluaciones_calificadas
        )

        cantidad_pendientes = (
            cantidad_evaluaciones
            - cantidad_calificadas
        )

        # PORCENTAJES DEL PERIODO #

        peso_asignado = sum(
            (
                evaluacion.weight
                for evaluacion in evaluaciones
            ),
            CERO
        )

        peso_evaluado = sum(
            (
                evaluacion.weight
                for evaluacion
                in evaluaciones_calificadas
            ),
            CERO
        )

        # NOTA ACUMULADA DEL PERIODO #

        nota_acumulada = sum(
            (
                evaluacion.score
                * evaluacion.weight
                / CIEN

                for evaluacion
                in evaluaciones_calificadas
            ),
            CERO
        )

        # PROMEDIO ACTUAL DEL PERIODO #

        promedio_actual = None

        if peso_evaluado > CERO:

            promedio_actual = (
                nota_acumulada
                * CIEN
                / peso_evaluado
            )

        # APORTE A LA NOTA FINAL #

        aporte_final = (
            nota_acumulada
            * periodo.weight
            / CIEN
        )

        # ACUMULAR RESULTADOS DE LA MATERIA #

        total_evaluaciones += cantidad_evaluaciones

        total_calificadas += cantidad_calificadas

        peso_asignado_materia += periodo.weight

        peso_evaluado_materia += (
            peso_evaluado
            * periodo.weight
            / CIEN
        )

        nota_acumulada_materia += aporte_final

        # CONSTRUIR RESUMEN DEL PERIODO #

        resumen_periodos.append(

            PeriodPerformance(

                period_id=periodo.id,

                name=periodo.name,

                weight=periodo.weight,

                total_evaluations=cantidad_evaluaciones,

                graded_evaluations=cantidad_calificadas,

                pending_evaluations=cantidad_pendientes,

                assigned_weight=redondear(
                    peso_asignado
                ),

                evaluated_weight=redondear(
                    peso_evaluado
                ),

                available_weight=redondear(
                    CIEN - peso_asignado
                ),

                current_average=(
                    redondear(promedio_actual)
                    if promedio_actual is not None
                    else None
                ),

                accumulated_score=redondear(
                    nota_acumulada,
                    "0.0001"
                ),

                final_contribution=redondear(
                    aporte_final,
                    "0.000001"
                ),

                is_complete=(
                    peso_asignado == CIEN
                    and peso_evaluado == CIEN
                )

            )

        )

    # CALCULAR PROMEDIO ACTUAL DE LA MATERIA #

    promedio_materia = None

    if peso_evaluado_materia > CERO:

        promedio_materia = (
            nota_acumulada_materia
            * CIEN
            / peso_evaluado_materia
        )

    # CONSTRUIR RESPUESTA FINAL #

    return SubjectPerformance(

        subject_id=materia.id,

        subject_name=materia.name,

        total_periods=len(periodos),

        total_evaluations=total_evaluaciones,

        graded_evaluations=total_calificadas,

        pending_evaluations=(
            total_evaluaciones
            - total_calificadas
        ),

        assigned_weight=redondear(
            peso_asignado_materia
        ),

        evaluated_weight=redondear(
            peso_evaluado_materia,
            "0.0001"
        ),

        current_average=(
            redondear(promedio_materia)
            if promedio_materia is not None
            else None
        ),

        accumulated_score=redondear(
            nota_acumulada_materia,
            "0.000001"
        ),

        is_complete=(
            peso_asignado_materia == CIEN
            and peso_evaluado_materia == CIEN
        ),

        periods=resumen_periodos

    )


# CONSULTAR CALIFICACION #

@router.get(
    "/{calificacion_id}",
    response_model=GradeResponse
)
def consultar_calificacion(
    calificacion_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return obtener_calificacion_usuario(
        calificacion_id,
        current_user.id,
        db
    )


# CREAR CALIFICACION #

@router.post(
    "",
    response_model=GradeResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_calificacion(
    datos: GradeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    verificar_periodo(
        datos.period_id,
        current_user.id,
        db
    )

    verificar_porcentaje(
        datos.period_id,
        datos.weight,
        db
    )

    nueva_calificacion = Grade(
        **datos.model_dump()
    )

    try:

        db.add(nueva_calificacion)

        db.commit()

        db.refresh(nueva_calificacion)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo crear la calificacion"
        )

    return nueva_calificacion


# ACTUALIZAR CALIFICACION #

@router.put(
    "/{calificacion_id}",
    response_model=GradeResponse
)
def actualizar_calificacion(
    calificacion_id: int,
    datos: GradeUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    calificacion = obtener_calificacion_usuario(
        calificacion_id,
        current_user.id,
        db
    )

    verificar_periodo(
        datos.period_id,
        current_user.id,
        db
    )

    verificar_porcentaje(
        datos.period_id,
        datos.weight,
        db,
        calificacion_id
    )

    for campo, valor in datos.model_dump().items():

        setattr(
            calificacion,
            campo,
            valor
        )

    try:

        db.commit()

        db.refresh(calificacion)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="No se pudo actualizar la calificacion"
        )

    return calificacion


# ELIMINAR CALIFICACION #

@router.delete(
    "/{calificacion_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_calificacion(
    calificacion_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    calificacion = obtener_calificacion_usuario(
        calificacion_id,
        current_user.id,
        db
    )

    db.delete(calificacion)

    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )