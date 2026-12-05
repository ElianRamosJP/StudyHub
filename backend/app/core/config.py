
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