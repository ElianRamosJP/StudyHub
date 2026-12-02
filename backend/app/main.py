
# IMPORTACIONES #

from fastapi import FastAPI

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

def obtener_materias():

    return ("Laboratorio 1", "Redes", "Electiva III")

    
