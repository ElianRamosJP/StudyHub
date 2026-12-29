# IMPORTACIONES #

from datetime import datetime

from sqlalchemy import (
    Integer,
    String,
    Text,
    DateTime,
    Identity,
    ForeignKey,
    ForeignKeyConstraint,
    CheckConstraint
)

from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base


# MODELO DE EVENTOS #

class Event(Base):

    __tablename__ = "events"

    # RESTRICCIONES #

    __table_args__ = (

        CheckConstraint(
            "end_at > start_at",
            name="chk_event_dates"
        ),

        CheckConstraint(
            "event_type IN ("
            "'exam', "
            "'meeting', "
            "'conference', "
            "'reminder', "
            "'personal', "
            "'other'"
            ")",
            name="events_event_type_check"
        ),

        ForeignKeyConstraint(
            ["subject_id", "user_id"],
            ["subjects.id", "subjects.user_id"],
            ondelete="CASCADE",
            name="fk_event_subject"
        ),

    )

    # COLUMNAS #

    id: Mapped[int] = mapped_column(
        Integer,
        Identity(always=True),
        primary_key=True
    )

    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey(
            "users.id",
            ondelete="CASCADE",
            name="fk_event_user"
        ),
        nullable=False
    )

    subject_id: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True
    )

    title: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    start_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False
    )

    end_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    event_type: Mapped[str] = mapped_column(
        String(20),
        nullable=False
    )

    location: Mapped[str | None] = mapped_column(
        String(150),
        nullable=True
    )