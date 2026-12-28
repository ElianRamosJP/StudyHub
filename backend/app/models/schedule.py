
# IMPORTACIONES

from datetime import time

from sqlalchemy import (
    Integer,
    SmallInteger,
    String,
    Time,
    ForeignKey,
    CheckConstraint,
    Identity
)

from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


# MODELO DE HORARIOS

class Schedule(Base):

    __tablename__ = "schedules"

    # RESTRICCIONES

    __table_args__ = (

        CheckConstraint(
            "day_of_week BETWEEN 1 AND 7",
            name="ck_schedule_day"
        ),

        CheckConstraint(
            "end_time > start_time",
            name="ck_schedule_time"
        ),

    )

    # IDENTIFICADOR

    id: Mapped[int] = mapped_column(
        Integer,
        Identity(always=True),
        primary_key=True
    )

    # MATERIA ASOCIADA

    subject_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey(
            "subjects.id",
            ondelete="CASCADE",
            name="fk_schedule_subject"
        ),
        nullable=False
    )

    # DIA DE LA SEMANA

    day_of_week: Mapped[int] = mapped_column(
        SmallInteger,
        nullable=False
    )

    # HORA DE INICIO

    start_time: Mapped[time] = mapped_column(
        Time,
        nullable=False
    )

    # HORA DE FINALIZACION

    end_time: Mapped[time] = mapped_column(
        Time,
        nullable=False
    )

    # SALON DE CLASES

    classroom: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True
    )
