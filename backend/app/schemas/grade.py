# IMPORTACIONES #

from datetime import date
from decimal import Decimal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator
)


# ESQUEMA BASE DE CALIFICACIONES #

class GradeBase(BaseModel):

    period_id: int = Field(gt=0)

    title: str = Field(
        min_length=1,
        max_length=100
    )

    score: Decimal | None = Field(
        default=None,
        ge=0,
        le=5,
        max_digits=3,
        decimal_places=2
    )

    weight: Decimal = Field(
        gt=0,
        le=100,
        max_digits=5,
        decimal_places=2
    )

    evaluation_date: date | None = None

    description: str | None = None

    # VALIDAR TITULO #

    @field_validator("title", mode="before")
    @classmethod
    def validar_titulo(cls, value):

        if isinstance(value, str):

            return value.strip()

        return value

    # VALIDAR DESCRIPCION #

    @field_validator("description", mode="before")
    @classmethod
    def validar_descripcion(cls, value):

        if isinstance(value, str):

            return value.strip() or None

        return value


# ESQUEMA PARA CREAR CALIFICACIONES #

class GradeCreate(GradeBase):

    pass


# ESQUEMA PARA ACTUALIZAR CALIFICACIONES #

class GradeUpdate(GradeBase):

    pass


# ESQUEMA DE RESPUESTA #

class GradeResponse(GradeBase):

    id: int

    model_config = ConfigDict(
        from_attributes=True
    )


# ESQUEMA DE RENDIMIENTO POR PERIODO #

class PeriodPerformance(BaseModel):

    period_id: int

    name: str

    weight: Decimal

    total_evaluations: int

    graded_evaluations: int

    pending_evaluations: int

    assigned_weight: Decimal

    evaluated_weight: Decimal

    available_weight: Decimal

    current_average: Decimal | None

    accumulated_score: Decimal

    final_contribution: Decimal

    is_complete: bool


# ESQUEMA DE RENDIMIENTO POR MATERIA #

class SubjectPerformance(BaseModel):

    subject_id: int

    subject_name: str

    total_periods: int

    total_evaluations: int

    graded_evaluations: int

    pending_evaluations: int

    assigned_weight: Decimal

    evaluated_weight: Decimal

    current_average: Decimal | None

    accumulated_score: Decimal

    is_complete: bool

    periods: list[PeriodPerformance]