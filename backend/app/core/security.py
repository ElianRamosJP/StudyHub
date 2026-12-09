
# IMPORTACIONES #

from pwdlib import PasswordHash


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

    return password_hash.verify(
        password,
        hashed_password
    )
