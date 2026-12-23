
# IMPORTACIONES #

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import subjects, tasks, users

# CONFIGURACION DE LA API #

app = FastAPI(

    title="StudyHub API",
    description="API para la organización académica",
    version="1.0.0"
)

# ORIGENES PERMITIDOS #

origins = [
    
    "http://localhost:5500",
    "http://127.0.0.1:5500"
]

# CONFIGURACION CORS #

app.add_middleware(
    
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"]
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
