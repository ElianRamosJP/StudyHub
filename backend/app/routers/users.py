
# IMPORTACIONES #

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status
)

from fastapi.security import OAuth2PasswordRequestForm
from app.core.dependencies import get_current_user
from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.core.security import hash_password, verify_password, create_access_token
from app.models import User
from app.schemas import UserCreate, UserResponse, Token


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


# INICIAR SESION #

@router.post("/login", response_model=Token)
def iniciar_sesion(
    datos: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    correo = datos.username.strip().lower()

    consulta = select(User).where(
        User.email == correo
    )

    usuario = db.scalars(consulta).first()

    if usuario is None or not verify_password(
        datos.password,
        usuario.password_hash
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Correo o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"}
        )

    token = create_access_token(usuario.id)

    return Token(
        access_token=token,
        token_type="bearer"
    )


# OBTENER PERFIL DEL USUARIO #

@router.get("/me", response_model=UserResponse)
def obtener_perfil(
    usuario: User = Depends(get_current_user)
):

    return usuario
