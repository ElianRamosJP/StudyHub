
# IMPORTACIONES #

from fastapi import APIRouter, Depends, HTTPException, status, Response
from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.models import Subject, User
from app.schemas import SubjectResponse, SubjectCreate, SubjectUpdate


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/materias",
    tags=["Materias"]
)


# ENDPOINT PARA LISTAR MATERIAS #

@router.get("", response_model=list[SubjectResponse])

def obtener_materias(db: Session = Depends(get_db)):

    consulta = select(Subject).order_by(Subject.id)

    materias = db.scalars(consulta).all()

    return materias


# ENDPOINT PARA BUSCAR MATERIA POR ID #

@router.get("/{id}", response_model=SubjectResponse)

def obtener_materia(id: int, db: Session = Depends(get_db)):

    materia = db.get(Subject, id)

    if materia is None:

        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    return materia

# ENDPOINT PARA CREAR MATERIAS #

@router.post(
    "",
    response_model=SubjectResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_materia(
    datos: SubjectCreate,
    db: Session = Depends(get_db)
):

    # VERIFICAR QUE EXISTA EL USUARIO #

    usuario = db.get(User, datos.user_id)

    if usuario is None:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    # CREAR NUEVA MATERIA #

    nueva_materia = Subject(**datos.model_dump())

    # GUARDAR EN LA BASE DE DATOS #

    try:

        db.add(nueva_materia)

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo registrar la materia"
        )

    db.refresh(nueva_materia)

    return nueva_materia


# ENDPOINT PARA ACTUALIZAR MATERIAS #

@router.put("/{id}", response_model=SubjectResponse)
def actualizar_materia(
    id: int,
    datos: SubjectUpdate,
    db: Session = Depends(get_db)
):

    # BUSCAR LA MATERIA #

    materia = db.get(Subject, id)

    if materia is None:

        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    # ACTUALIZAR LOS DATOS #

    for campo, valor in datos.model_dump().items():

        setattr(materia, campo, valor)

    # GUARDAR LOS CAMBIOS #

    try:

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo actualizar la materia"
        )

    db.refresh(materia)

    return materia


# ENDPOINT PARA ELIMINAR MATERIAS #

@router.delete(
    "/{id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_materia(
    id: int,
    db: Session = Depends(get_db)
):

    # BUSCAR LA MATERIA #

    materia = db.get(Subject, id)

    if materia is None:

        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    # ELIMINAR LA MATERIA #

    try:

        db.delete(materia)

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo eliminar la materia"
        )

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )

