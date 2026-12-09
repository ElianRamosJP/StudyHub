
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

### Frontend (planificado)

- HTML5
- CSS3
- JavaScript

### Base de datos (planificada)

- PostgreSQL
- SQLAlchemy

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

Swagger UI:
http://127.0.0.1:8000/docs

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | / | Mensaje de bienvenida |
| GET | /materias | Consultar materias de prueba |

## Funcionalidades

- [x] Configuración del entorno de desarrollo
- [x] Configuración de FastAPI
- [x] Primeros endpoints
- [x] Repositorio en GitHub
- [x] Diseño de la base de datos
- [x] Conexión con PostgreSQL
- [x] CRUD de materias
- [ ] CRUD de tareas
- [ ] Registro de usuarios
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
