
# IMPORTACIONES

from datetime import time

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    field_validator,
    model_validator
)


# ESQUEMA BASE DE HORARIOS

class ScheduleBase(BaseModel):

    subject_id: int = Field(gt=0)

    day_of_week: int = Field(
        ge=1,
        le=7
    )

    start_time: time

    end_time: time

    classroom: str | None = Field(
        default=None,
        max_length=50
    )

    # VALIDACION DEL SALON

    @field_validator("classroom", mode="before")
    @classmethod
    def validar_salon(cls, value):

        if isinstance(value, str):
            return value.strip() or None

        return value

    # VALIDACION DE ZONA HORARIA

    @field_validator("start_time", "end_time")
    @classmethod
    def validar_zona_horaria(cls, value):

        if value.tzinfo is not None:
            raise ValueError(
                "Las horas deben ingresarse sin zona horaria."
            )

        return value

    # VALIDACION DEL HORARIO

    @model_validator(mode="after")
    def validar_horario(self):

        if self.end_time <= self.start_time:

            raise ValueError(
                "La hora de finalizacion debe ser "
                "posterior a la hora de inicio."
            )

        return self


# ESQUEMA DE CREACION

class ScheduleCreate(ScheduleBase):
    pass


# ESQUEMA DE ACTUALIZACION

class ScheduleUpdate(ScheduleBase):
    pass


# ESQUEMA DE RESPUESTA

class ScheduleResponse(ScheduleBase):

    id: int

    model_config = ConfigDict(
        from_attributes=True
    )

# ESQUEMAS DE HORARIOS

from app.schemas.schedule import (
    ScheduleBase,
    ScheduleCreate,
    ScheduleUpdate,
    ScheduleResponse
)
