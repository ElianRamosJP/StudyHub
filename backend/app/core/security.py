
# IMPORTACIONES #

from pwdlib.exceptions import UnknownHashError
from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash

from app.core.config import (
    SECRET_KEY,
    ALGORITHM,
    ACCESS_TOKEN_EXPIRE_MINUTES
)

from jwt.exceptions import (
    InvalidTokenError,
    ExpiredSignatureError
)


# CONFIGURACION DE SEGURIDAD #

password_hash = PasswordHash.recommended()


# GENERAR HASH DE CONTRASEÑA #

def hash_password(password: str) -> str:

    return password_hash.hash(password)



# VERIFICAR CONTRASEÑA #

def verify_password(
    password: str,
    hashed_password: str
) -> bool:

    try:
        return password_hash.verify(
            password,
            hashed_password
        )

    except (UnknownHashError, ValueError):
        return False

# GENERAR TOKEN DE ACCESO #

def create_access_token(user_id: int) -> str:

    ahora = datetime.now(timezone.utc)

    expiracion = ahora + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    datos = {
        "sub": str(user_id),
        "iat": ahora,
        "exp": expiracion
    }

    token = jwt.encode(
        datos,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token


# VERIFICAR TOKEN DE ACCESO #

def decode_access_token(token: str) -> int | None:

    try:
        datos = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            options={
                "require": ["sub", "iat", "exp"]
            }
        )

        user_id = int(datos["sub"])

        if user_id <= 0:
            return None

        return user_id

    except ExpiredSignatureError:
        return None

    except (InvalidTokenError, ValueError, TypeError):
        return None
