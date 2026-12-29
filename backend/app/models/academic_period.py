# IMPORTACIONES #

from datetime import date
from decimal import Decimal

from sqlalchemy import (
    Integer,
    String,
    Numeric,
    Date,
    Identity,
    ForeignKey,
    CheckConstraint,
    UniqueConstraint
)

from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


# MODELO DE PERIODOS ACADEMICOS #

class AcademicPeriod(Base):

    __tablename__ = "academic_periods"

    # RESTRICCIONES #

    __table_args__ = (

        CheckConstraint(
            "weight > 0 AND weight <= 100",
            name="academic_periods_weight_check"
        ),

        CheckConstraint(
            "end_date >= start_date",
            name="chk_period_dates"
        ),

        UniqueConstraint(
            "subject_id",
            "name",
            name="uq_period_name"
        ),

    )

    # COLUMNAS #

    id: Mapped[int] = mapped_column(
        Integer,
        Identity(always=True),
        primary_key=True
    )

    subject_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey(
            "subjects.id",
            ondelete="CASCADE",
            name="fk_period_subject"
        ),
        nullable=False
    )

    name: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    weight: Mapped[Decimal] = mapped_column(
        Numeric(5, 2),
        nullable=False
    )

    start_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    end_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )