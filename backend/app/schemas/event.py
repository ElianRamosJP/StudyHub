
# IMPORTACIONES #

from typing import Literal

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    AwareDatetime,
    field_validator,
    model_validator
)

# TIPOS DE EVENTOS #

EventType = Literal[
    "exam",
    "meeting",
    "conference",
    "reminder",
    "personal",
    "other"
]

# ESQUEMA BASE DE EVENTOS #

class EventBase(BaseModel):

    subject_id: int | None = Field(
        default=None,
        gt=0
    )

    title: str = Field(
        min_length=1,
        max_length=150
    )

    description: str | None = None

    start_at: AwareDatetime

    end_at: AwareDatetime | None = None

    event_type: EventType

    location: str | None = Field(
        default=None,
        max_length=150
    )

    # VALIDAR TITULO #

    @field_validator("title", mode="before")
    @classmethod
    def validar_titulo(cls, value):

        if isinstance(value, str):
            return value.strip()

        return value

    # VALIDAR CAMPOS OPCIONALES #

    @field_validator(
        "description",
        "location",
        mode="before"
    )
    @classmethod
    def validar_campos_opcionales(cls, value):

        if isinstance(value, str):
            return value.strip() or None

        return value

    # VALIDAR FECHAS #

    @model_validator(mode="after")
    def validar_fechas(self):

        if self.end_at is not None:

            if self.end_at <= self.start_at:

                raise ValueError(
                    "La fecha de finalizacion debe "
                    "ser posterior a la fecha de inicio"
                )

        return self

# ESQUEMA PARA CREAR EVENTOS #

class EventCreate(EventBase):

    pass

# ESQUEMA PARA ACTUALIZAR EVENTOS #

class EventUpdate(EventBase):

    pass

# ESQUEMA DE RESPUESTA #

class EventResponse(EventBase):

    id: int

    user_id: int

    model_config = ConfigDict(
        from_attributes=True
    )