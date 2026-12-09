
# IMPORTACIONES #

from datetime import datetime
from typing import TYPE_CHECKING

from sqlalchemy import (
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
    Identity,
    CheckConstraint,
    text
)

from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.models.subject import Subject


# CLASS TASK #

class Task(Base):

    __tablename__ = "tasks"

    __table_args__ = (
        CheckConstraint(
            "priority IN ('low', 'medium', 'high')"
        ),
    )

    # LLAVE PRIMARIA #

    id: Mapped[int] = mapped_column(
        Integer,
        Identity(always=True),
        primary_key=True
    )

    # LLAVE FORANEA #

    subject_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey(
            "subjects.id",
            ondelete="CASCADE",
            name="fk_task_subject"
        ),
        nullable=False
    )

    # TITULO #

    title: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    # DESCRIPCION #

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    # FECHA DE ENTREGA #

    due_date: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False
    )

    # PRIORIDAD #

    priority: Mapped[str] = mapped_column(
        String(10),
        server_default="medium",
        nullable=False
    )

    # ESTADO DE LA TAREA #

    is_completed: Mapped[bool] = mapped_column(
        Boolean,
        server_default=text("false"),
        nullable=False
    )

    # RELACION CON SUBJECT #

    subject: Mapped["Subject"] = relationship(
        back_populates="tasks"
    )
