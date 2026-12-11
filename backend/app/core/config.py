
# IMPORTACIONES #

import os
from pathlib import Path
from dotenv import load_dotenv
from sqlalchemy import URL

# UBICACION DEL ARCHIVO .ENV #

BASE_DIR = Path(__file__).resolve().parents[2]

load_dotenv(BASE_DIR / ".env")

# CONFIGURACION CONEXION CON LA BD #

DATABASE_URL = URL.create(
    drivername="postgresql+psycopg",
    username=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    host=os.getenv("DB_HOST"),
    port=int(os.getenv("DB_PORT", "5432")),
    database=os.getenv("DB_NAME")
)

# CONFIGURACION JWT #

SECRET_KEY = os.getenv("SECRET_KEY")

ALGORITHM = os.getenv("ALGORITHM", "HS256")

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
)


# VALIDACION DE CONFIGURACION JWT #

if not SECRET_KEY or len(SECRET_KEY) < 64:
    raise ValueError(
        "SECRET_KEY no configurada correctamente"
    )

if ALGORITHM != "HS256":
    raise ValueError(
        "Algoritmo JWT no permitido"
    )

if ACCESS_TOKEN_EXPIRE_MINUTES <= 0:
    raise ValueError(
        "La duracion del token debe ser positiva"
    )