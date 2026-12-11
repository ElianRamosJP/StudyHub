
# IMPORTACIONES #

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models import User


# CONFIGURACION OAUTH2 #

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="usuarios/login"
)


# OBTENER USUARIO AUTENTICADO #

def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:

    credenciales_invalidas = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Credenciales invalidas o expiradas",
        headers={"WWW-Authenticate": "Bearer"}
    )

    user_id = decode_access_token(token)

    if user_id is None or user_id > 2147483647:
        raise credenciales_invalidas

    usuario = db.get(User, user_id)

    if usuario is None:
        raise credenciales_invalidas

    return usuario
