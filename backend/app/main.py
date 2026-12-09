
# IMPORTACIONES #

from fastapi import FastAPI
from app.routers import subjects, tasks


# CONFIGURACION DE LA API #

app = FastAPI(
    title="StudyHub API",
    description="API para la organización académica",
    version="1.0.0"
)


# REGISTRO DE ROUTERS #

app.include_router(subjects.router)
app.include_router(tasks.router)


# ENDPOINT PRINCIPAL #

@app.get("/")
def inicio():
    return {
        "message": "Bienvenido a StudyHub API"
    }

