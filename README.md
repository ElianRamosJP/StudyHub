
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
- Argon2id
- PyJWT
- Python-multipart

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
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py
│   │   │   ├── database.py
│   │   │   ├── security.py
│   │   │   └── dependencies.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── subject.py
│   │   │   └── task.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── subject.py
│   │   │   ├── task.py
│   │   │   └── token.py
│   │   ├── routers/
│   │   │   ├── __init__.py
│   │   │   ├── users.py
│   │   │   ├── subjects.py
│   │   │   └── tasks.py
│   │   ├── __init__.py
│   │   └── main.py
│   ├── venv/
│   ├── .env
│   ├── .env.example
│   └── requirements.txt
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── queries.sql
├── frontend/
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



StudyHub utiliza JSON Web Tokens (JWT) para autenticar
a los usuarios y proteger los recursos de la aplicación.

### Configuración JWT

| Propiedad | Valor |
|---|---|
| Algoritmo | HS256 |
| Duración predeterminada | 30 minutos |
| Tipo de token | Bearer |
| Hash de contraseñas | Argon2id |

### Estructura del Payload

- sub: identificador del usuario.
- iat: fecha de emisión del token.
- exp: fecha de expiración del token.

### Flujo de autenticación

1. El usuario introduce su correo y contraseña.
2. La API busca al usuario en PostgreSQL.
3. Se verifica la contraseña mediante Argon2id.
4. Se genera un token JWT.
5. El cliente recibe el token.
6. El cliente envía el token en las solicitudes protegidas.
7. La API verifica el token.
8. Se identifica al usuario autenticado.
9. Se comprueba la propiedad del recurso solicitado.

### Cabecera de autenticación

```http
Authorization: Bearer TOKEN_JWT
```

### Respuesta del inicio de sesión

```json
{
    "access_token": "TOKEN_JWT",
    "token_type": "bearer"
}
```

## Autorización por propietario

Cada usuario solamente puede acceder a sus propios recursos.

### Materias

- Consultar materias propias.
- Crear materias asociadas a su cuenta.
- Actualizar materias propias.
- Eliminar materias propias.

### Tareas

- Consultar tareas propias.
- Crear tareas en materias propias.
- Actualizar tareas propias.
- Eliminar tareas propias.
- Cambiar el estado de tareas propias.

La propiedad de una tarea se verifica mediante la relación
entre las tablas tasks y subjects.

Las solicitudes sobre recursos pertenecientes a otros
usuarios reciben una respuesta HTTP 404.

## Seguridad

### Medidas implementadas

- Hash de contraseñas mediante Argon2id.
- Validación de credenciales.
- Normalización de correos electrónicos.
- Control de correos duplicados.
- Generación de tokens JWT.
- Validación de firma y expiración.
- Autenticación mediante Bearer Token.
- Autorización por propietario.
- Protección de endpoints.
- Validación de datos mediante Pydantic.
- Manejo de excepciones.
- Variables de entorno para información sensible.
- Exclusión de contraseñas y hashes en respuestas exitosas
  de usuario.

### Medidas pendientes

- Limitación de intentos de inicio de sesión.
- Configuración de HTTPS para producción.
- Revisión del manejo de errores sensibles.
- Gestión avanzada de sesiones y revocación de tokens.
- Control de cuentas desactivadas.
- Pruebas automatizadas de seguridad.

## Códigos de respuesta HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación exitosa |
| 201 | Created | Recurso creado correctamente |
| 204 | No Content | Operación exitosa sin contenido |
| 401 | Unauthorized | Autenticación inválida o ausente |
| 404 | Not Found | Recurso inexistente o ajeno |
| 409 | Conflict | Conflicto de datos |
| 422 | Unprocessable Entity | Error de validación |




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
- [x] Autenticación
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

0.5.0
