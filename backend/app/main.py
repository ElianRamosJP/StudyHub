# IMPORTACIONES #

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from fastapi.openapi.docs import (
    get_swagger_ui_oauth2_redirect_html
)

from app.routers import (
    subjects,
    tasks,
    users,
    schedules,
    academic_periods,
    grades,
    events
)


# CONFIGURACION DE ETIQUETAS #

tags_metadata = [

    {
        "name": "Usuarios",
        "description": (
            "Registro, autenticación y consulta "
            "del perfil de usuario."
        )
    },

    {
        "name": "Materias",
        "description": (
            "Gestión de las asignaturas académicas."
        )
    },

    {
        "name": "Tareas",
        "description": (
            "Gestión y seguimiento de las actividades "
            "académicas."
        )
    },

    {
        "name": "Horarios",
        "description": (
            "Organización del horario académico semanal."
        )
    },

    {
        "name": "Periodos academicos",
        "description": (
            "Gestión de los cortes académicos "
            "y porcentajes de evaluación "
            "de cada materia."
        )
    },

    {
        "name": "Calificaciones",
        "description": (
            "Gestión de evaluaciones, notas, "
            "porcentajes y rendimiento académico."
        )
    },

    {
        "name": "Eventos",
        "description": (
            "Gestión de eventos académicos, "
            "personales y recordatorios "
            "del calendario."
        )
    }
]


# CONFIGURACION DE LA API #

app = FastAPI(

    title="StudyHub API",

    description=(
        "API REST para la organización "
        "y gestión académica."
    ),

    version="1.0.0",

    docs_url=None,

    redoc_url=None,

    openapi_tags=tags_metadata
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

    allow_methods=[
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
        "OPTIONS"
    ],

    allow_headers=[
        "Content-Type",
        "Authorization"
    ]
)


# CONFIGURACION DE ARCHIVOS ESTATICOS #

STATIC_DIR = Path(__file__).resolve().parent / "static"

SWAGGER_DIR = STATIC_DIR / "swagger"

app.mount(

    "/static",

    StaticFiles(directory=STATIC_DIR),

    name="static"
)


# DOCUMENTACION PERSONALIZADA #

@app.get("/docs", include_in_schema=False)
def documentacion_swagger():

    return FileResponse(

        SWAGGER_DIR / "index.html",

        media_type="text/html"
    )


# REDIRECCION DE AUTENTICACION SWAGGER #

@app.get(
    "/docs/oauth2-redirect",
    include_in_schema=False
)
def redireccion_swagger():

    return get_swagger_ui_oauth2_redirect_html()


# REGISTRO DE ROUTERS #

app.include_router(subjects.router) # MATERIAS

app.include_router(tasks.router) # TAREAS

app.include_router(users.router) # USUARIOS

app.include_router(schedules.router) # HORARIOS

app.include_router(academic_periods.router) # PERIODOS ACADEMICOS

app.include_router(grades.router) # CALIFICACIONES

app.include_router(events.router) # EVENTOS


# ENDPOINT PRINCIPAL #

@app.get("/")
def inicio():

    return {

        "message": "Bienvenido a StudyHub API"
    }