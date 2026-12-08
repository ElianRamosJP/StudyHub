
# IMPORTACIONES #

from pydantic import BaseModel, EmailStr, Field, ConfigDict


# CLASS USER BASE #

class UserBase(BaseModel):

    first_name: str = Field(min_length=1, max_length=50)

    middle_name: str | None = Field(
        default=None, max_length=50
    )

    last_name: str = Field(min_length=1, max_length=50)

    second_last_name: str | None = Field(
        default=None, max_length=50
    )

    email: EmailStr = Field(max_length=254)


# CLASS USER CREATE #

class UserCreate(UserBase):

    password: str = Field(min_length=8, max_length=128)


# CLASS USER RESPONSE #

class UserResponse(UserBase):

    id: int

    model_config = ConfigDict(from_attributes=True)
