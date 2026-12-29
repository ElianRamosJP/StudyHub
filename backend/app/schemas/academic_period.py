
# IMPORTACIONES #

from datetime import date
from decimal import Decimal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
    model_validator
)

# ESQUEMA BASE DE PERIODOS ACADEMICOS #

class AcademicPeriodBase(BaseModel):

    subject_id: int = Field(gt=0)

    name: str = Field(
        min_length=1,
        max_length=50
    )

    weight: Decimal = Field(
        gt=0,
        le=100,
        max_digits=5,
        decimal_places=2
    )

    start_date: date | None = None

    end_date: date | None = None

    # VALIDAR NOMBRE #

    @field_validator("name", mode="before")
    @classmethod
    def validar_nombre(cls, value):

        if isinstance(value, str):
            return value.strip()

        return value

    # VALIDAR FECHAS #

    @model_validator(mode="after")
    def validar_fechas(self):

        if self.start_date and self.end_date:

            if self.end_date < self.start_date:

                raise ValueError(
                    "La fecha final no puede ser "
                    "anterior a la fecha inicial"
                )

        return self

# ESQUEMA PARA CREAR PERIODOS #

class AcademicPeriodCreate(AcademicPeriodBase):

    pass

# ESQUEMA PARA ACTUALIZAR PERIODOS #

class AcademicPeriodUpdate(AcademicPeriodBase):

    pass

# ESQUEMA DE RESPUESTA #

class AcademicPeriodResponse(AcademicPeriodBase):

    id: int

    model_config = ConfigDict(
        from_attributes=True
    )