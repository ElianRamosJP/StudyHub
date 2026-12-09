
# IMPORTACIONES #

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.core.security import hash_password
from app.models import User
from app.schemas import UserCreate, UserResponse


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/usuarios",
    tags=["Usuarios"]
)


# REGISTRAR USUARIO #

@router.post(
    "/registro",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def registrar_usuario(
    datos: UserCreate,
    db: Session = Depends(get_db)
):

    correo = datos.email.lower()

    consulta = select(User).where(
        User.email == correo
    )

    usuario_existente = db.scalars(consulta).first()

    if usuario_existente is not None:
        raise HTTPException(
            status_code=409,
            detail="El correo ya se encuentra registrado"
        )

    nuevo_usuario = User(
        first_name=datos.first_name,
        middle_name=datos.middle_name,
        last_name=datos.last_name,
        second_last_name=datos.second_last_name,
        email=correo,
        password_hash=hash_password(datos.password)
    )

    try:
        db.add(nuevo_usuario)
        db.commit()

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo registrar el usuario"
        )

    db.refresh(nuevo_usuario)

    return nuevo_usuario
