
# IMPORTACIONES #

from typing import TYPE_CHECKING
from sqlalchemy import Integer, String, Identity
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base

if TYPE_CHECKING:
    from app.models.subject import Subject

# CLASS USER #

class User(Base):

    __tablename__ = "users" # NOMBRE DE LA TABLA

    # CAMPO ID #

    id: Mapped[int] = mapped_column(
        Integer, Identity(always=True), primary_key= True
    )

    # CAMPO PRIMER NOMBRE #
     
    first_name: Mapped[str] = mapped_column(
        String(50), nullable=False
    )

    #CAMPO SEGUNDO NOMBRE #

    middle_name: Mapped[str | None] = mapped_column(
        String(50), nullable=True
    )

    # CAMPO PRIMER APELLIDO #

    last_name: Mapped[str] = mapped_column(
        String(50), nullable=False
    )

    # CAMPO SEGUNDO NOMBRE #

    second_last_name: Mapped[str | None] = mapped_column(
        String(50), nullable=True
    )

    # CAMPO CORREO O GMAIL #

    email: Mapped[str] = mapped_column(
        String(254), unique=True, nullable=False
    )

    # CAMPO CONTRASEÑA #

    password_hash: Mapped[str] = mapped_column(
        String(255), nullable=False
    )

    # RELACION CON SUBJECT #

    subjects: Mapped[list["Subject"]] = relationship(
    back_populates="user",
    cascade="all, delete",
    passive_deletes=True
)

   