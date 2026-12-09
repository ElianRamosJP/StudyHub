
# IMPORTACIONES #

from typing import Literal

from pydantic import (
    BaseModel,
    Field,
    ConfigDict,
    AwareDatetime
)


# CLASS TASK BASE #

class TaskBase(BaseModel):

    title: str = Field(
        min_length=1,
        max_length=150
    )

    description: str | None = None

    due_date: AwareDatetime

    priority: Literal["low", "medium", "high"] = "medium"

    is_completed: bool = False


# CLASS TASK CREATE #

class TaskCreate(TaskBase):

    subject_id: int = Field(gt=0)


# CLASS TASK RESPONSE #

class TaskResponse(TaskBase):

    id: int

    subject_id: int

    model_config = ConfigDict(
        from_attributes=True
    )


# CLASS TASK UPDATE #

class TaskUpdate(TaskBase):

    pass


# CLASS TASK COMPLETE #

class TaskComplete(BaseModel):

    is_completed: bool
