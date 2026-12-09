
# IMPORTACIONES #

from pydantic import BaseModel, Field, ConfigDict


# CLASS SUBJECT BASE #

class SubjectBase(BaseModel):

    # CAMPO NOMBRE #

    name: str = Field(
        min_length=1, max_length=100
    )

    # CAMPO CREDITOS #

    credits: int = Field(
        gt=0, le=32767
    )

    # CAMPO NOMBRE DEL PROFESOR #

    teacher_name: str | None = Field(
        default=None, max_length=100
    )

    # CAMPO SEMESTRE #

    semester: int = Field(
        gt=0, le=32767
    )

    # CAMPO DESCRIPCION #

    description: str | None = None

    # CAMPO COLOR #

    color: str | None = Field(
        default="#3B82F6",
        pattern=r"^#[0-9A-Fa-f]{6}$"
    )


# CLASS SUBJECT CREATE #

class SubjectCreate(SubjectBase):

    user_id: int = Field(gt=0)


# CLASS SUBJECT RESPONSE #

class SubjectResponse(SubjectBase):

    id: int

    user_id: int

    model_config = ConfigDict(from_attributes=True)

# CLASS SUBJECT UPDATE #

class SubjectUpdate(SubjectBase):

    pass
