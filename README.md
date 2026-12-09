
# StudyHub

## Descripción

StudyHub es una aplicación web Full Stack en desarrollo,
diseñada para ayudar a los estudiantes a organizar sus
materias, tareas, calificaciones y actividades académicas.

## Objetivos

- Reforzar conocimientos de programación.
- Aprender nuevas tecnologías de desarrollo Full Stack.
- Implementar una API REST con FastAPI.
- Integrar una base de datos PostgreSQL.
- Aplicar buenas prácticas de desarrollo de software.

## Tecnologías

### Backend

- Python
- FastAPI
- Uvicorn
- SQLAlchemy
- Pydantic
- Psycopg
- Python-dotenv
- Alembic
- Email-validator
- Pwdlib
- Argon2-cffi

### Frontend (planificado)

- HTML5
- CSS3
- JavaScript

### Base de datos 

- PostgreSQL
- SQLAlchemy

### Herramientas de desarrollo

- Visual Studio Code
- Git
- GitHub
- Swagger UI
- ReDoc

### Control de versiones

- Git
- GitHub

## Estructura del proyecto

```text
StudyHub/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   └── main.py
│   └── requirements.txt
├── frontend/
├── database/
├── .gitignore
└── README.md
```

## Instalación y ejecución

### 1. Ingresar al backend

```powershell
cd backend
```

### 2. Crear el entorno virtual

```powershell
python -m venv venv
```

### 3. Activar el entorno virtual

```powershell
.\venv\Scripts\Activate.ps1
```

### 4. Instalar las dependencias

```powershell
pip install -r requirements.txt
```

### 5. Ejecutar el servidor

```powershell
uvicorn app.main:app --reload
```

## Documentación de la API

## Endpoints de la API

URL base: http://localhost:8000

### Principal

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/` | Mensaje de bienvenida de la API |

### Usuarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/usuarios/registro` | Registrar un nuevo usuario |

### Materias

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/materias` | Listar todas las materias |
| GET | `/materias/{id}` | Consultar una materia por ID |
| POST | `/materias` | Registrar una nueva materia |
| PUT | `/materias/{id}` | Actualizar una materia |
| DELETE | `/materias/{id}` | Eliminar una materia |

### Tareas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/tareas` | Listar todas las tareas |
| GET | `/tareas/{id}` | Consultar una tarea por ID |
| POST | `/tareas` | Registrar una nueva tarea |
| PUT | `/tareas/{id}` | Actualizar una tarea |
| DELETE | `/tareas/{id}` | Eliminar una tarea |
| PATCH | `/tareas/{id}/completar` | Marcar una tarea como completada o pendiente |

### Filtros de tareas

El endpoint GET /tareas permite utilizar parámetros
de consulta para filtrar los resultados.

| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| subject_id | integer | Filtrar por ID de materia |
| priority | string | Filtrar por prioridad: low, medium, high |
| is_completed | boolean | Filtrar por estado: true o false |

#### Ejemplos de consultas

- `/tareas?subject_id=5`
- `/tareas?priority=high`
- `/tareas?priority=medium`
- `/tareas?priority=low`
- `/tareas?is_completed=true`
- `/tareas?is_completed=false`
- `/tareas?subject_id=5&is_completed=false`
- `/tareas?subject_id=5&priority=high&is_completed=false`

### Códigos de respuesta HTTP

| Código | Estado | Descripción |
|--------|--------|-------------|
| 200 | OK | Consulta o actualización exitosa |
| 201 | Created | Registro creado correctamente |
| 204 | No Content | Registro eliminado correctamente |
| 404 | Not Found | Recurso no encontrado |
| 409 | Conflict | Conflicto de integridad de datos |
| 422 | Unprocessable Entity | Error de validación de datos |

### Documentación de la API

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc
- OpenAPI: http://localhost:8000/openapi.json


## Seguridad

- Hash de contraseñas mediante Argon2id.
- Generación automática de salt.
- Validación de datos mediante Pydantic.
- Validación de correos electrónicos.
- Prevención de correos duplicados en el registro.
- Manejo de errores de integridad.
- Variables de entorno para la conexión a PostgreSQL.
- Exclusión de archivos sensibles mediante .gitignore.
- Respuestas de usuarios sin contraseñas ni hashes.

### Seguridad pendiente

- Inicio de sesión.
- Autenticación mediante JWT.
- Autorización por usuario.
- Protección de endpoints.
- Limitación de intentos de registro e inicio de sesión.
- Unicidad de correos sin distinguir mayúsculas.
- Revisión de los hashes ficticios de los usuarios iniciales.

Actualmente, StudyHub se encuentra en desarrollo local
y no está preparado para un entorno de producción.


## Funcionalidades

- [x] Configuración del entorno de desarrollo
- [x] Configuración de FastAPI
- [x] Primeros endpoints
- [x] Repositorio en GitHub
- [x] Diseño de la base de datos
- [x] Conexión con PostgreSQL
- [x] CRUD de materias
- [x] CRUD de tareas
- [x] Registro de usuarios
- [ ] Autenticación
- [ ] Gestión de calificaciones
- [ ] Calendario académico
- [ ] Dashboard
- [ ] Integración frontend y backend
- [ ] Pruebas automatizadas
- [ ] Despliegue



## Estado del proyecto

En desarrollo.

Fecha de inicio: 1 de diciembre de 2026.

## Versión

0.1.0
