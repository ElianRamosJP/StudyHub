
# IMPORTACIONES #

from typing import TYPE_CHECKING
from sqlalchemy import (
    Integer, String, SmallInteger, Text,
    ForeignKey, Identity, CheckConstraint,
    UniqueConstraint
)
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

if TYPE_CHECKING:
    from app.models.user import User
    from app.models.task import Task


# CLASS SUBJECT #

class Subject(Base):

    __tablename__ = "subjects"

    __table_args__ = (
        CheckConstraint("credits > 0"),
        CheckConstraint("semester > 0"),
        UniqueConstraint("id", "user_id",
                         name="uq_subject_owner"),
    )

    # CAMPO ID #

    id: Mapped[int] = mapped_column(
        Integer, Identity(always=True),
        primary_key=True
    )

    # CAMPO USER ID #

    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE",
                   name="fk_subject_user"),
        nullable=False
    )

    # CAMPO NOMBRE #

    name: Mapped[str] = mapped_column(
        String(100), nullable=False
    )

    # CAMPO CREDITOS #

    credits: Mapped[int] = mapped_column(
        SmallInteger, nullable=False
    )

    # CAMPO NOMBRE DEL PROFESOR #

    teacher_name: Mapped[str | None] = mapped_column(
        String(100), nullable=True
    )

    # CAMPO SEMESTRE #

    semester: Mapped[int] = mapped_column(
        SmallInteger, nullable=False
    )

    # CAMPO DESCRIPCION #

    description: Mapped[str | None] = mapped_column(
        Text, nullable=True
    )

    # COLOR DECORACION PARA LA ORGANIZACION #

    color: Mapped[str | None] = mapped_column(
        String(7), server_default="#3B82F6",
        nullable=True
    )

    # RELACION CON USUARIO #

    user: Mapped["User"] = relationship(
        back_populates="subjects"
    )

    # RELACION CON TASK #

    tasks: Mapped[list["Task"]] = relationship(
        back_populates="subject",
        cascade="all, delete",
        passive_deletes=True
    )
