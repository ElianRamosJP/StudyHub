
# IMPORTACIONES #

from fastapi import FastAPI, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Subject
from app.schemas import SubjectResponse


# CONFIGURACION DE LA API #

app = FastAPI(
    title="StudyHub API",
    description="API para la organización académica",
    version="1.0.0"
)


# ENDPOINT PRINCIPAL #

@app.get("/")
def inicio():

    return {
        "message": "Bienvenido a StudyHub API"
    }


# ENDPOINT PARA OBTENER MATERIAS #

@app.get("/materias", response_model=list[SubjectResponse])
def obtener_materias(db: Session = Depends(get_db)):

    consulta = select(Subject).order_by(Subject.id)

    materias = db.scalars(consulta).all()

    return materias

    return [dict(materia) for materia in materias]
