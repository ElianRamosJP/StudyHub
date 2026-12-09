
# IMPORTACIONES #

from fastapi import FastAPI
from app.routers import subjects, tasks, users


# CONFIGURACION DE LA API #

app = FastAPI(
    title="StudyHub API",
    description="API para la organización académica",
    version="1.0.0"
)


# REGISTRO DE ROUTERS #

app.include_router(subjects.router) # MATERIAS 
app.include_router(tasks.router) # TAREAS
app.include_router(users.router) # USUARIOS


# ENDPOINT PRINCIPAL #

@app.get("/")
def inicio():
    return {
        "message": "Bienvenido a StudyHub API"
    }

