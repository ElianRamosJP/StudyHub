
# IMPORTACIONES #

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import DATABASE_URL

# CONEXION #

engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

# CONFIGURACION DE SESIONES #

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False
)

# OBTENER SESION CON LA BD #

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()