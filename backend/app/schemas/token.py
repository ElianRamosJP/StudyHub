
# IMPORTACIONES #

from pydantic import BaseModel
from typing import Literal


# ESQUEMA DEL TOKEN #

class Token(BaseModel):

    access_token: str
    token_type: Literal["bearer"] = "bearer"
