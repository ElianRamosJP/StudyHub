
# IMPORTACIONES #

from fastapi import APIRouter, Depends, HTTPException, status, Response
from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models import Subject, User
from app.schemas import SubjectResponse, SubjectCreate, SubjectUpdate


# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/materias",
    tags=["Materias"]
)


# ENDPOINT PARA LISTAR MATERIAS #


# OBTENER TODAS LAS MATERIAS #

@router.get("", response_model=list[SubjectResponse])
def obtener_materias(
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Subject).where(
        Subject.user_id == usuario.id
    ).order_by(Subject.id)

    materias = db.scalars(consulta).all()

    return materias

# OBTENER UNA MATERIA #

@router.get("/{id}", response_model=SubjectResponse)
def obtener_materia(
    id: int,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Subject).where(
        Subject.id == id,
        Subject.user_id == usuario.id
    )

    materia = db.scalars(consulta).first()

    if materia is None:
        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    return materia

# CREAR MATERIAS #

@router.post(
    "",
    response_model=SubjectResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_materia(
    datos: SubjectCreate,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    nueva_materia = Subject(
        **datos.model_dump(),
        user_id=usuario.id
    )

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

# ACTUALIZAR MATERIA #

@router.put("/{id}", response_model=SubjectResponse)
def actualizar_materia(
    id: int,
    datos: SubjectUpdate,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Subject).where(
        Subject.id == id,
        Subject.user_id == usuario.id
    )

    materia = db.scalars(consulta).first()

    if materia is None:
        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    for campo, valor in datos.model_dump().items():
        setattr(materia, campo, valor)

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

# ELIMINAR MATERIA #

@router.delete(
    "/{id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_materia(
    id: int,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Subject).where(
        Subject.id == id,
        Subject.user_id == usuario.id
    )

    materia = db.scalars(consulta).first()

    if materia is None:
        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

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

