
<div align="center">

# 🎓 StudyHub

### Plataforma Full Stack de gestión académica.

Organiza tus materias, administra tus tareas y
visualiza tu progreso académico desde un solo lugar.

![Version](https://img.shields.io/badge/Versión-0.10.0-8B5CF6?style=for-the-badge)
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
- Gestión de periodos académicos y porcentajes de evaluación.
- Gestión completa de calificaciones desde la interfaz web y la API REST.
- Cálculo de promedios y rendimiento académico ponderado.
- Calendario académico mensual e interactivo.
- Gestión de eventos y recordatorios académicos y personales.
- Integración de tareas, evaluaciones y eventos en el calendario.
- Integración de todos los módulos académicos con el Dashboard.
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
- Facilitar el seguimiento de calificaciones y rendimiento académico.
- Integrar la planificación de actividades académicas mediante un calendario interactivo.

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

El Dashboard centraliza la información de los diferentes
módulos académicos mediante seis indicadores principales,
organizados en dos filas de tres tarjetas en escritorio.

| Indicador | Descripción |
|---|---|
| Materias | Total de materias registradas. |
| Tareas pendientes | Cantidad de tareas sin completar. |
| Tareas realizadas | Cantidad de tareas completadas. |
| Clases de hoy | Clases correspondientes al día actual. |
| Promedio académico | Promedio actual ponderado por créditos. |
| Eventos de hoy | Eventos programados para el día actual. |

También incorpora paneles de próximas tareas, progreso
académico de tareas, rendimiento por materia y próximas
actividades, integrando información de los diferentes
módulos de StudyHub.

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

### 🎯 Gestión de calificaciones

El módulo permite administrar periodos académicos y evaluaciones
asociadas a cada materia, establecer porcentajes de participación,
registrar calificaciones y consultar el rendimiento académico.

También incorpora validación de porcentajes, búsqueda y filtros,
estadísticas dinámicas, barras de rendimiento y cálculos de
promedios ponderados por periodos y evaluaciones.

Las calificaciones pueden registrarse como pendientes,
permitiendo diferenciar una evaluación sin calificar
de una evaluación con nota igual a cero.

### 🗓️ Calendario académico

El módulo permite crear, consultar, editar y eliminar eventos
académicos y personales mediante un calendario mensual interactivo.

Integra automáticamente las tareas con fecha de entrega y las
evaluaciones con fecha programada, permitiendo centralizar
las actividades académicas en una misma interfaz.

También incorpora navegación entre meses, agenda diaria,
filtros por materia y tipo de actividad, estadísticas,
categorías visuales y consulta de próximas actividades.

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
- [x] CRUD de periodos académicos.
- [x] Asociación de periodos académicos con materias.
- [x] Validación de nombres duplicados dentro de una materia.
- [x] Validación de porcentajes acumulados de periodos.
- [x] Validación de fechas de inicio y finalización de periodos.
- [x] CRUD de calificaciones y evaluaciones.
- [x] Asociación de evaluaciones con periodos académicos.
- [x] Validación de calificaciones entre 0.00 y 5.00.
- [x] Gestión de evaluaciones pendientes de calificación.
- [x] Validación de porcentajes acumulados de evaluaciones.
- [x] Cálculo de promedios académicos ponderados.
- [x] Cálculo de notas acumuladas y porcentajes evaluados.
- [x] Endpoint de resumen de rendimiento académico por materia.
- [x] Filtrado de evaluaciones por materia, periodo y estado de calificación.
- [x] CRUD de eventos académicos y personales.
- [x] Asociación opcional de eventos con materias.
- [x] Validación de fechas y duración de eventos.
- [x] Filtrado de eventos por materia, categoría y rango de fechas.
- [x] Autorización por propietario en periodos, calificaciones y eventos.
- [x] Actualización de Swagger con los nuevos módulos.
- [x] Ampliación de la API REST a 36 endpoints funcionales.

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
- [x] Interfaz protegida de gestión de calificaciones.
- [x] CRUD de periodos académicos desde el frontend.
- [x] CRUD de evaluaciones desde el frontend.
- [x] Selección dinámica de materias y periodos académicos.
- [x] Validación de porcentajes de periodos y evaluaciones.
- [x] Gestión de calificaciones pendientes.
- [x] Búsqueda y filtros de evaluaciones.
- [x] Estadísticas de rendimiento académico.
- [x] Barras de progreso académico.
- [x] Visualización de promedios y notas acumuladas.
- [x] Modales de creación, edición y eliminación de periodos y evaluaciones.
- [x] Interfaz protegida del calendario académico.
- [x] Calendario mensual dinámico e interactivo.
- [x] Navegación entre meses y años.
- [x] Acceso directo al día actual.
- [x] Agenda diaria de actividades.
- [x] CRUD de eventos desde el frontend.
- [x] Gestión de eventos con o sin materia asociada.
- [x] Visualización de eventos de varios días.
- [x] Integración de tareas y evaluaciones con el calendario.
- [x] Filtros por materia, actividad y categoría de evento.
- [x] Identificación de actividades mediante colores e iconos.
- [x] Visualización de próximas actividades académicas.
- [x] Modales de creación, edición, consulta y eliminación de eventos.
- [x] Rediseño del Dashboard académico.
- [x] Distribución de indicadores en dos filas de tres tarjetas en escritorio.
- [x] Integración del promedio académico general con el Dashboard.
- [x] Integración de eventos de hoy con el Dashboard.
- [x] Visualización del rendimiento académico por materia.
- [x] Integración de próximas tareas, eventos y evaluaciones.
- [x] Mejora visual de los paneles de información académica.
- [x] Integración de Calificaciones y Calendario con el menú lateral.
- [x] Pruebas manuales de integración entre módulos académicos.

### En desarrollo

- [ ] Interfaz de registro de usuarios.
- [ ] Configuración del perfil.
- [ ] Loader reutilizable para la verificación de sesión.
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

| Tecnología | Funcion |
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
│   │   │   ├── task.py
│   │   │   ├── schedule.py
│   │   │   ├── academic_period.py
│   │   │   ├── grade.py
│   │   │   └── event.py
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── subject.py
│   │   │   ├── task.py
│   │   │   ├── token.py
│   │   │   ├── schedule.py
│   │   │   ├── academic_period.py
│   │   │   ├── grade.py
│   │   │   └── event.py
│   │   ├── routers/
│   │   │   ├── __init__.py
│   │   │   ├── users.py
│   │   │   ├── subjects.py
│   │   │   ├── tasks.py
│   │   │   ├── schedules.py
│   │   │   ├── academic_periods.py
│   │   │   ├── grades.py
│   │   │   └── events.py
│   │   ├── static/
│   │   │   └── swagger/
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
│   │   ├── schedules.css
│   │   ├── grades.css
│   │   ├── calendar.css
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
│   │   ├── schedules.js
│   │   ├── grades.js
│   │   ├── calendar.js
│   │   └── theme.js
│   ├── pages/
│   │   ├── dashboard.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── subjects.html
│   │   ├── tasks.html
│   │   ├── schedules.html
│   │   ├── grades.html
│   │   └── calendar.html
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
| `backend/app/static/swagger` | Recursos del portal personalizado de Swagger. |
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
materias, tareas, horarios, periodos académicos, calificaciones
y eventos mediante solicitudes HTTP.

### Resumen de endpoints

| Módulo | Endpoints |
|---|---:|
| Principal | 1 |
| Usuarios | 3 |
| Materias | 5 |
| Tareas | 6 |
| Horarios | 5 |
| Periodos académicos | 5 |
| Calificaciones | 6 |
| Eventos | 5 |
| **Total** | **36** |

- **Endpoints públicos:** 3.
- **Endpoints protegidos:** 33.

El total corresponde a los endpoints funcionales de la API,
sin incluir las rutas auxiliares de documentación ni los
archivos estáticos.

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
| 400 | Bad Request | Solicitud incorrecta |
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

### Periodos académicos

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/periodos` | Listar periodos académicos propios | Protegido |
| GET | `/periodos/{id}` | Consultar periodo académico | Protegido |
| POST | `/periodos` | Crear periodo académico | Protegido |
| PUT | `/periodos/{id}` | Actualizar periodo académico | Protegido |
| DELETE | `/periodos/{id}` | Eliminar periodo académico | Protegido |

### Filtros de periodos académicos

| Parámetro | Tipo | Descripción |
|---|---|---|
| `subject_id` | integer | Filtrar periodos por materia |

#### Ejemplo

```http
GET /periodos?subject_id=1
```

### Reglas de periodos académicos

- Cada periodo debe pertenecer a una materia del usuario autenticado.
- El porcentaje de cada periodo debe ser mayor que cero y menor o igual al 100%.
- La suma de los porcentajes de una materia no puede superar el 100%.
- No se permiten nombres de periodos duplicados dentro de una misma materia.
- Las fechas de inicio y finalización son opcionales.
- La fecha de finalización no puede ser anterior a la fecha de inicio.
- La eliminación de un periodo elimina sus evaluaciones asociadas mediante eliminación en cascada.

### Calificaciones

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/calificaciones` | Listar evaluaciones propias | Protegido |
| GET | `/calificaciones/{id}` | Consultar evaluación | Protegido |
| GET | `/calificaciones/resumen/{subject_id}` | Consultar rendimiento académico por materia | Protegido |
| POST | `/calificaciones` | Crear evaluación | Protegido |
| PUT | `/calificaciones/{id}` | Actualizar evaluación | Protegido |
| DELETE | `/calificaciones/{id}` | Eliminar evaluación | Protegido |

### Filtros de calificaciones

| Parámetro | Tipo | Descripción |
|---|---|---|
| `subject_id` | integer | Filtrar evaluaciones por materia |
| `period_id` | integer | Filtrar evaluaciones por periodo académico |
| `is_graded` | boolean | Filtrar evaluaciones calificadas o pendientes |

#### Ejemplos

```http
GET /calificaciones?subject_id=1
GET /calificaciones?period_id=1
GET /calificaciones?is_graded=false
GET /calificaciones?subject_id=1&is_graded=true
```

### Reglas de calificaciones

- Cada evaluación debe pertenecer a un periodo académico propio.
- Las calificaciones deben encontrarse entre 0.00 y 5.00.
- Una calificación puede ser nula cuando la evaluación está pendiente.
- Una calificación igual a cero representa una nota válida.
- El porcentaje de una evaluación debe ser mayor que cero y menor o igual al 100%.
- La suma de los porcentajes de las evaluaciones de un periodo no puede superar el 100%.
- La fecha de evaluación y la descripción son opcionales.

### Rendimiento académico

El endpoint de resumen permite consultar el rendimiento
académico de una materia y de sus periodos asociados.

```http
GET /calificaciones/resumen/1
```

| Indicador | Descripción |
|---|---|
| Promedio actual | Promedio ponderado de las evaluaciones calificadas. |
| Nota acumulada | Contribución académica obtenida hasta el momento. |
| Peso asignado | Porcentaje distribuido entre periodos o evaluaciones. |
| Peso evaluado | Porcentaje correspondiente a evaluaciones calificadas. |
| Peso disponible | Porcentaje restante por asignar en un periodo. |
| Evaluaciones totales | Cantidad de evaluaciones registradas. |
| Evaluaciones calificadas | Cantidad de evaluaciones con nota registrada. |
| Evaluaciones pendientes | Cantidad de evaluaciones sin nota registrada. |

### Cálculo del promedio académico general

El Dashboard calcula el promedio académico general
mediante una ponderación por los créditos de las materias
que cuentan con calificaciones registradas.

$$
P = \frac{\sum_{i=1}^{n}(N_i \times C_i)}
{\sum_{i=1}^{n} C_i}
$$

Donde:

- $P$ corresponde al promedio académico general.
- $N_i$ corresponde al promedio actual de cada materia.
- $C_i$ corresponde a los créditos de cada materia.
- $n$ corresponde a la cantidad de materias con calificaciones.

Las materias sin calificaciones no se incluyen en el cálculo.

Este indicador representa el rendimiento actual de las
materias registradas y no necesariamente el promedio
académico oficial de una institución.

### Eventos

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/eventos` | Listar eventos propios | Protegido |
| GET | `/eventos/{id}` | Consultar evento | Protegido |
| POST | `/eventos` | Crear evento | Protegido |
| PUT | `/eventos/{id}` | Actualizar evento | Protegido |
| DELETE | `/eventos/{id}` | Eliminar evento | Protegido |

### Filtros de eventos

| Parámetro | Tipo | Descripción |
|---|---|---|
| `subject_id` | integer | Filtrar eventos por materia |
| `event_type` | string | Filtrar por categoría de evento |
| `start_date` | datetime | Inicio del rango de consulta |
| `end_date` | datetime | Finalización del rango de consulta |

#### Ejemplos

```http
GET /eventos?subject_id=1
GET /eventos?event_type=exam
GET /eventos?event_type=reminder
GET /eventos?start_date=2027-01-01T00:00:00-05:00&end_date=2027-02-01T00:00:00-05:00
```

### Categorías de eventos

| Categoría | Valor interno |
|---|---|
| Examen | `exam` |
| Reunión | `meeting` |
| Conferencia | `conference` |
| Recordatorio | `reminder` |
| Personal | `personal` |
| Otro | `other` |

### Reglas de eventos

- Cada evento pertenece al usuario autenticado.
- La asociación con una materia es opcional.
- La materia asociada debe pertenecer al mismo usuario.
- La fecha y hora de inicio son obligatorias.
- La fecha y hora de finalización son opcionales.
- La finalización debe ser posterior al inicio.
- Las fechas y horas deben incluir información de zona horaria.
- Se permiten eventos simultáneos.
- La descripción y la ubicación son opcionales.

### Filtros del calendario en el frontend

El calendario académico integra información obtenida
desde los endpoints de eventos, tareas, calificaciones,
periodos académicos y materias.

| Filtro | Descripción |
|---|---|
| Materia | Mostrar actividades asociadas a una materia o sin materia asociada. |
| Actividad | Mostrar eventos, tareas o evaluaciones. |
| Tipo de evento | Filtrar eventos por su categoría. |

Las tareas y evaluaciones se visualizan directamente
a partir de sus módulos originales, evitando duplicar
registros en la tabla de eventos.

El calendario permite consultar actividades del mes,
actividades del día seleccionado y próximas actividades
dentro de un rango de siete días.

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

Actualmente, el portal integra los ocho grupos de
endpoints de la API, incluyendo los nuevos módulos
de periodos académicos, calificaciones y eventos.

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

### Horarios

- Consultar horarios propios.
- Crear horarios asociados a materias propias.
- Actualizar y eliminar horarios propios.

La propiedad de un horario se verifica mediante la relación
entre las tablas `schedules` y `subjects`.

### Periodos académicos

- Consultar periodos académicos propios.
- Crear periodos asociados a materias propias.
- Actualizar y eliminar periodos propios.

La propiedad de un periodo académico se verifica mediante
la relación entre las tablas `academic_periods` y `subjects`.

### Calificaciones

- Consultar evaluaciones propias.
- Crear evaluaciones asociadas a periodos propios.
- Actualizar y eliminar evaluaciones propias.
- Consultar el rendimiento académico de materias propias.

La propiedad de una evaluación se verifica mediante
la relación entre las tablas `grades`, `academic_periods`
y `subjects`.

### Eventos

- Consultar eventos propios.
- Crear eventos asociados a su cuenta.
- Asociar eventos únicamente a materias propias.
- Actualizar y eliminar eventos propios.

La propiedad de un evento se verifica directamente
mediante el campo `user_id` de la tabla `events`.

Cuando un evento se encuentra asociado a una materia,
también se verifica que dicha materia pertenezca
al usuario autenticado.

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
- [x] Validación de propiedad en periodos académicos.
- [x] Validación de propiedad en evaluaciones y calificaciones.
- [x] Validación de propiedad en eventos académicos y personales.
- [x] Restricciones de integridad referencial entre entidades académicas.
- [x] Validación de porcentajes y rangos de calificaciones.
- [x] Validación de fechas y duración de eventos.
- [x] Control de asociación entre eventos y materias del mismo propietario.

### Mejoras pendientes

- [ ] Limitación de intentos de inicio de sesión.
- [ ] HTTPS en producción.
- [ ] Revisión de seguridad frente a XSS.
- [ ] Gestión avanzada y revocación de tokens.
- [ ] Control de cuentas desactivadas.
- [ ] Revisión de errores sensibles.
- [ ] Pruebas automatizadas de seguridad.
- [ ] Revisión de concurrencia en la validación de porcentajes académicos.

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
| 05 | Interfaces y módulos académicos | 🟢 Completada |
| 06 | Pruebas y despliegue | 🟡 En desarrollo |

### Próximos objetivos

- Implementar la interfaz de registro.
- Implementar la configuración del perfil.
- Implementar un loader reutilizable para la verificación de sesión.
- Realizar mejoras finales de interfaz y experiencia de usuario.
- Mejorar la seguridad y las pruebas.
- Preparar el despliegue.
- Publicar la versión 1.0.0 de StudyHub.

---

## 📈 Estado del proyecto

<div align="center">

![Progress](https://img.shields.io/badge/Progreso_del_plan_inicial-92.9%25-8B5CF6?style=for-the-badge)

![Version](https://img.shields.io/badge/Versión-0.10.0-3B82F6?style=flat-square)
![Status](https://img.shields.io/badge/Estado-En_desarrollo-F59E0B?style=flat-square)

</div>

| Información | Detalle |
|---|---|
| Fecha de inicio | 1 de diciembre de 2026 |
| Versión actual | 0.10.0 |
| Fase actual | Módulos académicos completados e integrados con el Dashboard |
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
