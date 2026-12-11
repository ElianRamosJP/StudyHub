
# IMPORTACIONES #

from typing import Literal

from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    status,
    Response
)

from sqlalchemy import select
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models import Task, Subject, User

from app.schemas import (
    TaskResponse,
    TaskCreate,
    TaskUpdate,
    TaskComplete
)

# CONFIGURACION DEL ROUTER #

router = APIRouter(
    prefix="/tareas",
    tags=["Tareas"]
)

# OBTENER TODAS LAS TAREAS #

@router.get("", response_model=list[TaskResponse])
def obtener_tareas(
    subject_id: int | None = None,
    priority: Literal["low", "medium", "high"] | None = None,
    is_completed: bool | None = None,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Task).join(
        Subject,
        Task.subject_id == Subject.id
    ).where(
        Subject.user_id == usuario.id
    )

    if subject_id is not None:
        consulta = consulta.where(
            Task.subject_id == subject_id
        )

    if priority is not None:
        consulta = consulta.where(
            Task.priority == priority
        )

    if is_completed is not None:
        consulta = consulta.where(
            Task.is_completed == is_completed
        )

    consulta = consulta.order_by(Task.id)

    tareas = db.scalars(consulta).all()

    return tareas

# OBTENER TAREA POR ID #

@router.get("/{id}", response_model=TaskResponse)
def obtener_tarea(
    id: int,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Task).join(
        Subject,
        Task.subject_id == Subject.id
    ).where(
        Task.id == id,
        Subject.user_id == usuario.id
    )

    tarea = db.scalars(consulta).first()

    if tarea is None:
        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada"
        )

    return tarea


# CREAR TAREA #

@router.post(
    "",
    response_model=TaskResponse,
    status_code=status.HTTP_201_CREATED
)
def crear_tarea(
    datos: TaskCreate,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Subject).where(
        Subject.id == datos.subject_id,
        Subject.user_id == usuario.id
    )

    materia = db.scalars(consulta).first()

    if materia is None:
        raise HTTPException(
            status_code=404,
            detail="Materia no encontrada"
        )

    nueva_tarea = Task(**datos.model_dump())

    try:
        db.add(nueva_tarea)
        db.commit()

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo registrar la tarea"
        )

    db.refresh(nueva_tarea)

    return nueva_tarea


# ACTUALIZAR TAREA #

@router.put("/{id}", response_model=TaskResponse)
def actualizar_tarea(
    id: int,
    datos: TaskUpdate,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Task).join(
        Subject,
        Task.subject_id == Subject.id
    ).where(
        Task.id == id,
        Subject.user_id == usuario.id
    )

    tarea = db.scalars(consulta).first()

    if tarea is None:
        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada"
        )

    for campo, valor in datos.model_dump().items():
        setattr(tarea, campo, valor)

    try:
        db.commit()

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo actualizar la tarea"
        )

    db.refresh(tarea)

    return tarea


# ELIMINAR TAREA #

@router.delete(
    "/{id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def eliminar_tarea(
    id: int,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Task).join(
        Subject,
        Task.subject_id == Subject.id
    ).where(
        Task.id == id,
        Subject.user_id == usuario.id
    )

    tarea = db.scalars(consulta).first()

    if tarea is None:
        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada"
        )

    try:
        db.delete(tarea)
        db.commit()

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo eliminar la tarea"
        )

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )

# COMPLETAR TAREA #

@router.patch(
    "/{id}/completar",
    response_model=TaskResponse
)
def completar_tarea(
    id: int,
    datos: TaskComplete,
    db: Session = Depends(get_db),
    usuario: User = Depends(get_current_user)
):

    consulta = select(Task).join(
        Subject,
        Task.subject_id == Subject.id
    ).where(
        Task.id == id,
        Subject.user_id == usuario.id
    )

    tarea = db.scalars(consulta).first()

    if tarea is None:
        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada"
        )

    tarea.is_completed = datos.is_completed

    try:
        db.commit()

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="No se pudo actualizar el estado de la tarea"
        )

    db.refresh(tarea)

    return tarea
