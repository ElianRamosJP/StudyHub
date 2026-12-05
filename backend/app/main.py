
# IMPORTACIONES #

from fastapi import FastAPI
from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.core.database import get_db

# CREACION DE INSTANCIAS #

app = FastAPI(

    title = "StudyHub API",
    description = "API para la gestion academica de estudiantes",
    version = "1.0.0"

)

# METODO GET #

@app.get("/")

def inicio():

    return{

        "Mensaje": "Bienvenido a StudyHub",
        "Mensaje": "Servidor en linea y funcional"

    }

# METODO GET OBTENER MATERIAS #

@app.get("/materias")

def obtener_materias(db: Session = Depends(get_db)):

    consulta = text("""
        SELECT id, name, credits, teacher_name, semester
        FROM subjects
        ORDER BY id
    """)

    resultado = db.execute(consulta)

    materias = resultado.mappings().all()

    return [dict(materia) for materia in materias]
