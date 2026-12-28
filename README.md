

<div align="center">

# 🎓 StudyHub

### Plataforma Full Stack de gestión académica.

Organiza tus materias, administra tus tareas y
visualiza tu progreso académico desde un solo lugar.

![Version](https://img.shields.io/badge/Versión-0.8.0-8B5CF6?style=for-the-badge)
![Status](https://img.shields.io/badge/Estado-En_desarrollo-F59E0B?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Arquitectura-Full_Stack-3B82F6?style=for-the-badge)

<br>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 📑 Índice

- [Acerca del proyecto](#-acerca-del-proyecto)
- [Objetivos](#-objetivos)
- [Vista previa](#-vista-previa)
- [Funcionalidades](#-funcionalidades)
- [Stack tecnológico](#-stack-tecnológico)
- [Arquitectura del sistema](#-arquitectura-del-sistema)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instalación y ejecución](#-instalación-y-ejecución)
- [Documentación de la API](#-documentación-de-la-api)
- [Autenticación JWT](#-autenticación-jwt)
- [Autorización por propietario](#-autorización-por-propietario)
- [Seguridad](#-seguridad)
- [Roadmap](#-roadmap)
- [Estado del proyecto](#-estado-del-proyecto)
- [Autor](#-autor)

---

## 📖 Acerca del proyecto

**StudyHub** es una aplicación web Full Stack diseñada
para centralizar la gestión académica de los estudiantes
en una plataforma moderna, intuitiva y adaptable.

El proyecto integra una API REST desarrollada con FastAPI,
una base de datos relacional PostgreSQL y una interfaz web
construida mediante HTML5, CSS3 y JavaScript.

### Características principales

- Gestión completa de materias desde la interfaz web.
- Gestión completa de tareas desde la interfaz web y la API REST.
- Gestión de horarios con calendario semanal dinámico y detección de conflictos.
- Portal de documentación Swagger personalizado con recursos locales.
- Búsqueda y filtros combinados de tareas por materia, prioridad y estado.
- Búsqueda de materias por nombre y filtrado por semestre.
- Registro e inicio de sesión de usuarios.
- Autenticación mediante JSON Web Tokens (JWT).
- Dashboard con estadísticas académicas.
- Seguimiento del progreso de tareas.
- Interfaz con modo oscuro y claro.
- Diseño responsive.
- Arquitectura modular y escalable.

### Propósito del proyecto

StudyHub nace como un proyecto personal de aprendizaje,
orientado a fortalecer mis conocimientos en desarrollo
Full Stack, arquitectura de software, bases de datos,
seguridad y buenas prácticas de programación.

---

## 🎯 Objetivos

- Fortalecer conocimientos de desarrollo Full Stack mediante un proyecto práctico.
- Integrar una API REST con PostgreSQL y una interfaz web responsive.
- Aplicar autenticación, autorización por propietario y validación de datos.
- Centralizar la organización académica y el seguimiento de tareas.

---

## 🖥️ Vista previa

StudyHub cuenta con una interfaz moderna y adaptable,
con soporte para modo oscuro y modo claro.

### 🔐 Inicio de sesión

<div align="center">

<table>
  <tr>
    <th>Modo oscuro</th>
    <th>Modo claro</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/login-dark.png" width="100%" alt="Login oscuro">
    </td>
    <td>
      <img src="docs/images/login-light.png" width="100%" alt="Login claro">
    </td>
  </tr>
</table>

</div>

### 📊 Dashboard

<div align="center">

<table>
  <tr>
    <th>Modo oscuro</th>
    <th>Modo claro</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/dashboard-dark.png" width="100%" alt="Dashboard oscuro">
    </td>
    <td>
      <img src="docs/images/dashboard-light.png" width="100%" alt="Dashboard claro">
    </td>
  </tr>
</table>

</div>

### 📚 Gestión de materias

El módulo permite consultar, crear, editar y eliminar materias, buscar por nombre,
filtrar por semestre y visualizar estadísticas de materias, créditos y semestres.


### 📋 Gestión de tareas

El módulo permite consultar, crear, editar y eliminar tareas,
asociarlas con materias, establecer prioridades y fechas de entrega,
y gestionar su estado de cumplimiento.

También incorpora búsqueda dinámica, filtros combinados,
detección de tareas vencidas, estadísticas y una barra
de progreso de actividades.

### 📅 Gestión de horarios

El módulo permite crear, consultar, editar y eliminar horarios
asociados a materias, visualizar clases en un calendario semanal,
filtrar por materia y día, detectar conflictos y consultar
estadísticas de horas semanales y clases de hoy.

---

## ⚙️ Funcionalidades

### Backend

- [x] API REST con FastAPI.
- [x] Integración con PostgreSQL.
- [x] Modelos ORM con SQLAlchemy.
- [x] Validación de datos con Pydantic.
- [x] Registro de usuarios.
- [x] Inicio de sesión.
- [x] Autenticación mediante JWT.
- [x] Hash de contraseñas con Argon2id.
- [x] Autorización por propietario.
- [x] CRUD de materias.
- [x] CRUD de tareas.
- [x] Filtrado de tareas.
- [x] Gestión del estado de las tareas.
- [x] Consulta del perfil autenticado.
- [x] CRUD de horarios y filtros por materia y día.
- [x] Validación de intervalos y detección de superposiciones.
- [x] Swagger personalizado con recursos locales.

### Frontend

- [x] Interfaz de inicio de sesión.
- [x] Integración con la API REST.
- [x] Gestión del token JWT.
- [x] Dashboard protegido mediante autenticación.
- [x] Perfil dinámico del usuario.
- [x] Menú lateral plegable.
- [x] Modo oscuro y claro.
- [x] Persistencia de preferencias visuales.
- [x] Estadísticas de materias y tareas.
- [x] Visualización de próximas tareas.
- [x] Gráfico circular de progreso.
- [x] Diseño responsive.
- [x] Cierre de sesión.
- [x] Interfaz protegida de gestión de materias.
- [x] CRUD completo de materias desde el frontend.
- [x] Búsqueda dinámica por nombre y filtrado por semestre.
- [x] Estadísticas de materias, créditos y semestres.
- [x] Modales de creación, edición y confirmación de eliminación.
- [x] Validación de formularios y manejo de errores.
- [x] Prevención de solicitudes duplicadas durante operaciones.
- [x] Interfaz protegida de gestión de tareas.
- [x] CRUD completo de tareas desde el frontend.
- [x] Asociación de tareas con materias.
- [x] Gestión de prioridades y fechas de entrega.
- [x] Cambio de estado entre pendiente y completada.
- [x] Detección de tareas vencidas.
- [x] Búsqueda por título y filtros combinados.
- [x] Limpieza de filtros.
- [x] Estadísticas dinámicas y barra de progreso de actividades.
- [x] Modales de creación, edición y eliminación de tareas.
- [x] Consistencia visual del menú lateral y la barra superior.
- [x] CRUD de horarios desde el frontend.
- [x] Calendario semanal dinámico con colores por materia.
- [x] Filtros combinados y estadísticas de horarios.
- [x] Validación de conflictos y modales centrados.
- [x] Integración de clases de hoy con el dashboard.
- [x] Correcciones visuales de selectores y autocompletado.
- [x] Pruebas manuales del dashboard y módulos académicos.

### En desarrollo

- [ ] Interfaz de registro de usuarios.
- [ ] Gestión de calificaciones.
- [ ] Calendario académico.
- [ ] Gestión de eventos y recordatorios.
- [ ] Configuración del perfil.
- [ ] Pruebas automatizadas.
- [ ] Despliegue en producción.

---

## 🛠️ Stack tecnológico

### Backend

| Tecnología | Función |
|:---|:---|
| ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) | Lenguaje principal del backend. |
| ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) | Desarrollo de la API REST. |
| ![Uvicorn](https://img.shields.io/badge/Uvicorn-4051B5?style=flat-square) | Servidor ASGI. |
| ![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-D71F00?style=flat-square&logo=sqlalchemy&logoColor=white) | ORM y gestión de consultas. |
| ![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=flat-square&logo=pydantic&logoColor=white) | Validación y serialización de datos. |
| ![Psycopg](https://img.shields.io/badge/Psycopg-336791?style=flat-square) | Conexión con PostgreSQL. |
| ![Alembic](https://img.shields.io/badge/Alembic-6B7280?style=flat-square) | Herramienta para migraciones de base de datos. |
| ![Python dotenv](https://img.shields.io/badge/Python_dotenv-ECD53F?style=flat-square&logo=dotenv&logoColor=black) | Gestión de variables de entorno. |
| ![Email validator](https://img.shields.io/badge/Email_validator-64748B?style=flat-square) | Validación de correos electrónicos. |
| ![Python multipart](https://img.shields.io/badge/Python_multipart-3776AB?style=flat-square) | Procesamiento de datos de formularios. |

### Frontend

| Tecnología | Función |
|:---|:---|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Estructura de las interfaces web. |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Diseño visual, temas y diseño responsive. |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Interactividad y lógica del cliente. |
| ![Lucide](https://img.shields.io/badge/Lucide-F56565?style=flat-square&logo=lucide&logoColor=white) | Iconografía de la aplicación. |
| ![Fetch API](https://img.shields.io/badge/Fetch_API-3B82F6?style=flat-square) | Comunicación con la API REST. |

### Base de datos

| Tecnología | Función |
|:---|:---|
| ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) | Sistema de gestión de base de datos relacional. |
| ![SQL](https://img.shields.io/badge/SQL-64748B?style=flat-square) | Definición, manipulación y consulta de datos. |

### Autenticación y seguridad

| Tecnología | Función |
|:---|:---|
| ![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white) | Autenticación basada en tokens. |
| ![PyJWT](https://img.shields.io/badge/PyJWT-8B5CF6?style=flat-square) | Generación y validación de tokens JWT. |
| ![Pwdlib](https://img.shields.io/badge/Pwdlib-6366F1?style=flat-square) | Gestión segura del hash de contraseñas. |
| ![Argon2id](https://img.shields.io/badge/Argon2id-22C55E?style=flat-square) | Algoritmo de hash de contraseñas. |
| ![OAuth2](https://img.shields.io/badge/OAuth2-EB5424?style=flat-square) | Esquema de autenticación Bearer utilizado por FastAPI. |

### Herramientas de desarrollo

| Tecnología | Función |
|:---|:---|
| ![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=flat-square) | Editor de código. |
| ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) | Control de versiones. |
| ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) | Alojamiento del repositorio. |
| ![pgAdmin](https://img.shields.io/badge/pgAdmin-336791?style=flat-square&logo=postgresql&logoColor=white) | Administración de PostgreSQL. |
| ![Swagger](https://img.shields.io/badge/Swagger_UI-85EA2D?style=flat-square&logo=swagger&logoColor=black) | Documentación interactiva y pruebas de la API. |
| ![ReDoc](https://img.shields.io/badge/ReDoc-8B5CF6?style=flat-square) | Documentación alternativa de la API. |

---

## 🏗️ Arquitectura del sistema

StudyHub utiliza una arquitectura cliente-servidor
organizada en tres capas principales: presentación,
lógica de aplicación y persistencia de datos.

```mermaid
flowchart TD

    U["👤 Usuario"]

    subgraph FRONTEND["Frontend - Capa de presentación"]
        direction TB
        HTML["HTML5"]
        CSS["CSS3"]
        JS["JavaScript"]
        FETCH["Fetch API"]
        STORAGE["Session Storage"]

        HTML --> JS
        CSS --> HTML
        JS --> FETCH
        JS <--> STORAGE
    end

    subgraph BACKEND["Backend - Capa de aplicación"]
        direction TB
        API["FastAPI"]
        ROUTERS["Routers"]
        AUTH["JWT / Argon2id"]
        VALID["Pydantic"]
        ORM["SQLAlchemy ORM"]
        DRIVER["Psycopg"]

        API --> ROUTERS
        ROUTERS --> AUTH
        ROUTERS --> VALID
        ROUTERS --> ORM
        ORM --> DRIVER
    end

    subgraph DATABASE["Capa de persistencia"]
        DB[("PostgreSQL")]
    end

    U --> HTML
    FETCH <-->|HTTP / JSON / JWT| API
    DRIVER <-->|SQL| DB

    classDef user fill:#475569,stroke:#94A3B8,color:#FFFFFF
    classDef frontend fill:#5B21B6,stroke:#8B5CF6,color:#FFFFFF
    classDef backend fill:#065F46,stroke:#10B981,color:#FFFFFF
    classDef database fill:#1E3A8A,stroke:#60A5FA,color:#FFFFFF

    class U user
    class HTML,CSS,JS,FETCH,STORAGE frontend
    class API,ROUTERS,AUTH,VALID,ORM,DRIVER backend
    class DB database
```

### Capas de la arquitectura

| Capa | Responsabilidad |
|---|---|
| Presentación | Interfaces, interacción con el usuario y comunicación con la API. |
| Aplicación | Lógica de negocio, autenticación, autorización y validación de datos. |
| Persistencia | Almacenamiento, relaciones e integridad de los datos. |

### Flujo de autenticación

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as Frontend
    participant A as FastAPI
    participant D as PostgreSQL

    U->>F: Introduce correo y contraseña
    F->>A: POST /usuarios/login
    A->>D: Consultar usuario
    D-->>A: Datos del usuario

    A->>A: Verificar contraseña con Argon2id

    alt Credenciales válidas
        A->>A: Generar token JWT
        A-->>F: 200 OK + Access Token
        F->>F: Guardar token en Session Storage
        F->>A: GET /usuarios/me + Bearer Token
        A->>A: Validar token
        A->>D: Consultar perfil
        D-->>A: Perfil del usuario
        A-->>F: Datos del usuario
        F-->>U: Mostrar Dashboard
    else Credenciales incorrectas
        A-->>F: 401 Unauthorized
        F-->>U: Mostrar mensaje de error
    end
```

---

## 📂 Estructura del proyecto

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
│   ├── .env.example
│   └── requirements.txt
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── queries.sql
│
├── frontend/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── css/
│   │   ├── auth.css
│   │   ├── base.css
│   │   ├── components.css
│   │   ├── dashboard.css
│   │   ├── layout.css
│   │   ├── responsive.css
│   │   ├── subjects.css
│   │   ├── tasks.css
│   │   └── variables.css
│   ├── js/
│   │   ├── api.js
│   │   ├── app.js
│   │   ├── auth.js
│   │   ├── config.js
│   │   ├── dashboard.js
│   │   ├── sidebar.js
│   │   ├── subjects.js
│   │   ├── tasks.js
│   │   └── theme.js
│   ├── pages/
│   │   ├── dashboard.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── subjects.html
│   │   └── tasks.html
│   └── index.html
│
├── docs/
│   └── images/
│       ├── login-dark.png
│       ├── login-light.png
│       ├── dashboard-dark.png
│       └── dashboard-light.png
│
├── .gitignore
└── README.md
```

### Organización del proyecto

| Directorio | Responsabilidad |
|---|---|
| `backend/app/core` | Configuración, conexión y seguridad. |
| `backend/app/models` | Modelos ORM de SQLAlchemy. |
| `backend/app/schemas` | Esquemas de validación Pydantic. |
| `backend/app/routers` | Endpoints de la API REST. |
| `database` | Scripts y consultas SQL. |
| `frontend/assets` | Recursos gráficos. |
| `frontend/css` | Estilos y diseño visual. |
| `frontend/js` | Lógica del cliente y comunicación con la API. |
| `frontend/pages` | Interfaces de usuario. |
| `docs/images` | Capturas y documentación visual. |

Los archivos de configuración privada y los entornos
virtuales se mantienen fuera del control de versiones.

---

## 🚀 Instalación y ejecución

### Requisitos

- Python 3.11, PostgreSQL y Git.
- Una terminal PowerShell en Windows.

### 1. Clonar el repositorio

```powershell
git clone https://github.com/ElianRamosJP/StudyHub.git
cd StudyHub
```

### 2. Preparar PostgreSQL

Crea una base de datos local y ejecuta `database/schema.sql` sobre ella.
El script `database/seed.sql` es opcional; revisa sus datos antes de ejecutarlo.

### 3. Configurar el backend

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Edita `.env` con los valores de conexión a PostgreSQL y la configuración JWT
que solicita `.env.example`. Utiliza una clave secreta propia y no publiques `.env`.

```powershell
python -m uvicorn app.main:app --reload
```

### 4. Ejecutar el frontend

Desde la raíz del repositorio, abre otra terminal:

```powershell
cd frontend
python -m http.server 5500 --bind 127.0.0.1
```

- Frontend: http://127.0.0.1:5500/pages/login.html
- API: http://127.0.0.1:8000
- Swagger UI: http://127.0.0.1:8000/docs

Si todavía no tienes una cuenta, puedes registrarla mediante `POST /usuarios/registro`
desde Swagger UI.

---

## 📡 Documentación de la API

**URL base:** `http://127.0.0.1:8000`

StudyHub proporciona una API REST para gestionar usuarios,
materias y tareas mediante solicitudes HTTP.

### Principal

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/` | Mensaje de bienvenida | Público |

### Usuarios

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| POST | `/usuarios/registro` | Registrar usuario | Público |
| POST | `/usuarios/login` | Iniciar sesión | Público |
| GET | `/usuarios/me` | Consultar perfil | Protegido |

### Materias

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/materias` | Listar materias propias | Protegido |
| GET | `/materias/{id}` | Consultar materia | Protegido |
| POST | `/materias` | Crear materia | Protegido |
| PUT | `/materias/{id}` | Actualizar materia | Protegido |
| DELETE | `/materias/{id}` | Eliminar materia | Protegido |

### Tareas

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/tareas` | Listar tareas propias | Protegido |
| GET | `/tareas/{id}` | Consultar tarea | Protegido |
| POST | `/tareas` | Crear tarea | Protegido |
| PUT | `/tareas/{id}` | Actualizar tarea | Protegido |
| DELETE | `/tareas/{id}` | Eliminar tarea | Protegido |
| PATCH | `/tareas/{id}/completar` | Cambiar estado de tarea | Protegido |

### Filtros de materias en el frontend

La búsqueda por nombre y el filtro por semestre se aplican en JavaScript
sobre las materias obtenidas mediante `GET /materias`. No requieren endpoints adicionales.

### Filtros de tareas

| Parámetro | Tipo | Descripción |
|---|---|---|
| `subject_id` | integer | Filtrar por materia |
| `priority` | string | low, medium o high |
| `is_completed` | boolean | Filtrar por estado |

#### Ejemplos

```http
GET /tareas?priority=high
GET /tareas?is_completed=false
GET /tareas?subject_id=5
GET /tareas?subject_id=5&priority=high&is_completed=false
```

### Filtros de tareas en el frontend

El módulo de tareas permite aplicar filtros dinámicos
mediante JavaScript sobre los registros obtenidos desde
la API REST.

| Filtro | Descripción |
|---|---|
| Búsqueda | Buscar tareas por título. |
| Materia | Mostrar tareas asociadas a una materia. |
| Prioridad | Filtrar por prioridad baja, media o alta. |
| Estado | Mostrar tareas pendientes, completadas o vencidas. |

Los filtros pueden combinarse entre sí sin requerir
endpoints adicionales.

El módulo también permite restablecer todos los filtros
para visualizar nuevamente el listado completo de tareas.

### Códigos de respuesta HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación exitosa |
| 201 | Created | Recurso creado |
| 204 | No Content | Operación exitosa sin contenido |
| 401 | Unauthorized | Autenticación inválida o ausente |
| 404 | Not Found | Recurso inexistente o ajeno |
| 409 | Conflict | Conflicto de datos |
| 422 | Unprocessable Entity | Error de validación |


### Horarios

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/horarios` | Listar horarios propios | Protegido |
| GET | `/horarios/{id}` | Consultar horario | Protegido |
| POST | `/horarios` | Crear horario | Protegido |
| PUT | `/horarios/{id}` | Actualizar horario | Protegido |
| DELETE | `/horarios/{id}` | Eliminar horario | Protegido |

### Filtros de horarios

| Parámetro | Tipo | Descripción |
|---|---|---|
| `subject_id` | integer | Filtrar por materia |
| `day_of_week` | integer | Día de la semana (1 = lunes, 7 = domingo) |

### Documentación interactiva

<div align="center">

[![Swagger](https://img.shields.io/badge/Swagger_UI-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](http://127.0.0.1:8000/docs)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-6BA539?style=for-the-badge&logo=openapiinitiative&logoColor=white)](http://127.0.0.1:8000/openapi.json)

</div>

**StudyHub API — Developer Portal** ofrece documentación
interactiva personalizada, con navegación por módulos,
temas claro y oscuro, autorización JWT y ejecución de
solicitudes desde Swagger UI.

Los recursos principales de Swagger se sirven localmente,
sin depender de un CDN.

La documentación interactiva está disponible mientras
el servidor local se encuentra en ejecución.

---

## 🔐 Autenticación JWT

StudyHub utiliza JSON Web Tokens para autenticar a los
usuarios y proteger los recursos de la aplicación.

### Configuración

| Propiedad | Valor |
|---|---|
| Algoritmo | HS256 |
| Duración predeterminada | 30 minutos |
| Tipo de token | Bearer |
| Hash de contraseñas | Argon2id |
| Almacenamiento del token | Session Storage |

### Estructura del payload

| Campo | Descripción |
|---|---|
| `sub` | Identificador del usuario |
| `iat` | Fecha de emisión |
| `exp` | Fecha de expiración |

### Solicitud de inicio de sesión

```http
POST /usuarios/login
Content-Type: application/x-www-form-urlencoded
```

El formulario utiliza los campos `username` y `password`.
El campo `username` corresponde al correo electrónico.

### Respuesta

```json
{
    "access_token": "TOKEN_JWT",
    "token_type": "bearer"
}
```

### Solicitudes autenticadas

```http
Authorization: Bearer TOKEN_JWT
```

### Gestión de sesión en el frontend

- Almacenamiento temporal del token en Session Storage.
- Validación del usuario mediante `/usuarios/me`.
- Inclusión del token en solicitudes protegidas.
- Redirección al login cuando la sesión no es válida.
- Eliminación del token al cerrar sesión.

---

## 🛡️ Autorización por propietario

Cada usuario solamente puede acceder a sus propios recursos.

### Materias

- Consultar materias propias.
- Crear materias asociadas a su cuenta.
- Actualizar y eliminar materias propias.

### Tareas

- Consultar tareas propias.
- Crear tareas asociadas a materias propias.
- Actualizar y eliminar tareas propias.
- Cambiar el estado de sus tareas.

La propiedad de una tarea se verifica mediante la relación
entre las tablas `tasks` y `subjects`.

Las solicitudes sobre recursos inexistentes o pertenecientes
a otros usuarios reciben una respuesta HTTP 404.

---

## 🔒 Seguridad

### Medidas implementadas

- [x] Hash de contraseñas mediante Argon2id.
- [x] Validación y normalización de credenciales.
- [x] Control de correos duplicados.
- [x] Generación y validación de JWT.
- [x] Validación de firma y expiración.
- [x] Autenticación mediante Bearer Token.
- [x] Autorización por propietario.
- [x] Validación de datos mediante Pydantic.
- [x] Protección de endpoints.
- [x] Variables de entorno para información sensible.
- [x] Exclusión de credenciales del repositorio.
- [x] Exclusión de contraseñas y hashes en respuestas de usuario.
- [x] Configuración CORS para desarrollo local.
- [x] Eliminación del token al cerrar sesión.

### Mejoras pendientes

- [ ] Limitación de intentos de inicio de sesión.
- [ ] HTTPS en producción.
- [ ] Revisión de seguridad frente a XSS.
- [ ] Gestión avanzada y revocación de tokens.
- [ ] Control de cuentas desactivadas.
- [ ] Revisión de errores sensibles.
- [ ] Pruebas automatizadas de seguridad.

> [!WARNING]
> StudyHub se encuentra en desarrollo.
> Su configuración actual está orientada a un entorno
> local y no debe considerarse lista para producción.

---

## 🗺️ Roadmap

| Fase | Objetivo | Estado |
|---|---|---|
| 01 | Configuración y base de datos | 🟢 Completada |
| 02 | API REST y operaciones CRUD | 🟢 Completada |
| 03 | Autenticación y autorización | 🟢 Completada |
| 04 | Frontend y dashboard | 🟢 Completada |
| 05 | Interfaces y módulos académicos | 🟡 En desarrollo |
| 06 | Pruebas y despliegue | ⚪ Pendiente |

### Próximos objetivos

- Implementar la interfaz de registro.
- Desarrollar el módulo de gestión de horarios.
- Incorporar la gestión de calificaciones.
- Implementar el calendario académico.
- Mejorar la seguridad y las pruebas.
- Preparar el despliegue.

---

## 📈 Estado del proyecto

<div align="center">

![Progress](https://img.shields.io/badge/Progreso_del_plan_inicial-85.7%25-8B5CF6?style=for-the-badge)

![Version](https://img.shields.io/badge/Versión-0.9.0-3B82F6?style=flat-square)
![Status](https://img.shields.io/badge/Estado-En_desarrollo-F59E0B?style=flat-square)

</div>

| Información | Detalle |
|---|---|
| Fecha de inicio | 1 de diciembre de 2026 |
| Versión actual | 0.9.0 |
| Plan inicial | 14 días de desarrollo |
| Días completados | 12 de 14 |
| Fase actual | Módulos de materias, tareas y horarios completados |
| Estado | En desarrollo |
| Tipo de proyecto | Personal y educativo |

El proyecto evoluciona progresivamente mediante nuevas
funcionalidades, mejoras de arquitectura y buenas prácticas
de desarrollo de software.

---

## 👨‍💻 Autor

<div align="center">

### Elian Ramos

**Estudiante de Ingeniería de Sistemas**

Desarrollo Full Stack · Backend · Bases de datos

Proyecto desarrollado como parte de mi proceso de
aprendizaje y crecimiento profesional en el desarrollo
de software.

[![GitHub](https://img.shields.io/badge/GitHub-ElianRamosJP-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ElianRamosJP)

</div>

---

<div align="center">

### 🎓 StudyHub

**Organiza tu presente. Construye tu futuro.**

Desarrollado por Elian Ramos.

![Made with Python](https://img.shields.io/badge/Made_with-Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Powered by FastAPI](https://img.shields.io/badge/Powered_by-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)

[Volver al inicio](#-studyhub)

</div>
