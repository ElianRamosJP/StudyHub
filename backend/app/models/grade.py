# IMPORTACIONES #

from datetime import date
from decimal import Decimal

from sqlalchemy import (
    Integer,
    String,
    Numeric,
    Date,
    Text,
    Identity,
    ForeignKey,
    CheckConstraint
)

from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


# MODELO DE CALIFICACIONES #

class Grade(Base):

    __tablename__ = "grades"

    # RESTRICCIONES #

    __table_args__ = (

        CheckConstraint(
            "score >= 0 AND score <= 5",
            name="grades_score_check"
        ),

        CheckConstraint(
            "weight > 0 AND weight <= 100",
            name="grades_weight_check"
        ),

    )

    # COLUMNAS #

    id: Mapped[int] = mapped_column(
        Integer,
        Identity(always=True),
        primary_key=True
    )

    period_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey(
            "academic_periods.id",
            ondelete="CASCADE",
            name="fk_grade_period"
        ),
        nullable=False
    )

    title: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    score: Mapped[Decimal | None] = mapped_column(
        Numeric(3, 2),
        nullable=True
    )

    weight: Mapped[Decimal] = mapped_column(
        Numeric(5, 2),
        nullable=False
    )

    evaluation_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )