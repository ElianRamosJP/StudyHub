
# IMPORTACIONES DE ESQUEMAS #

from app.schemas.user import (
    UserBase,
    UserCreate,
    UserResponse
)

from app.schemas.subject import (
    SubjectBase,
    SubjectCreate,
    SubjectResponse,
    SubjectUpdate
)

from app.schemas.task import (
    TaskBase,
    TaskCreate,
    TaskResponse,
    TaskUpdate,
    TaskComplete
)

from app.schemas.token import Token

# ESQUEMAS DE PERIODOS ACADEMICOS #

from app.schemas.academic_period import (
    AcademicPeriodCreate,
    AcademicPeriodUpdate,
    AcademicPeriodResponse
)

# ESQUEMAS DE CALIFICACIONES #

# ESQUEMAS DE CALIFICACIONES #

from app.schemas.grade import (
    GradeCreate,
    GradeUpdate,
    GradeResponse,
    PeriodPerformance,
    SubjectPerformance
)

# ESQUEMAS DE EVENTOS #

from app.schemas.event import (
    EventCreate,
    EventUpdate,
    EventResponse
)
