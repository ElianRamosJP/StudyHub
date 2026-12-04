
-- =============================================
-- STUDYHUB - ESTRUCTURA DE BASE DE DATOS
-- Motor: PostgreSQL
-- =============================================

-- 1. Usuarios
CREATE TABLE users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    middle_name VARCHAR(50),
    last_name VARCHAR(50) NOT NULL,
    second_last_name VARCHAR(50),
    email VARCHAR(254) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 2. Materias
CREATE TABLE subjects (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER NOT NULL,
    name VARCHAR(100) NOT NULL,
    credits SMALLINT NOT NULL CHECK (credits > 0),
    teacher_name VARCHAR(100),
    semester SMALLINT NOT NULL CHECK (semester > 0),
    description TEXT,
    color VARCHAR(7) DEFAULT '#3B82F6',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_subject_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- Restricción para comprobar el propietario de una materia
ALTER TABLE subjects
ADD CONSTRAINT uq_subject_owner UNIQUE (id, user_id);

-- 3. Horarios
CREATE TABLE schedules (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject_id INTEGER NOT NULL,
    day_of_week SMALLINT NOT NULL
        CHECK (day_of_week BETWEEN 1 AND 7),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    classroom VARCHAR(50),

    CONSTRAINT fk_schedule_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_schedule_time
        CHECK (end_time > start_time)
);

-- 4. Tareas
CREATE TABLE tasks (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject_id INTEGER NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    due_date TIMESTAMPTZ NOT NULL,
    priority VARCHAR(10) NOT NULL DEFAULT 'medium'
        CHECK (priority IN ('low', 'medium', 'high')),
    is_completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_task_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE CASCADE
);

-- 5. Cortes académicos
CREATE TABLE academic_periods (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    subject_id INTEGER NOT NULL,
    name VARCHAR(50) NOT NULL,
    weight NUMERIC(5,2) NOT NULL
        CHECK (weight > 0 AND weight <= 100),
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_period_subject
        FOREIGN KEY (subject_id)
        REFERENCES subjects(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_period_dates
        CHECK (end_date >= start_date),

    CONSTRAINT uq_period_name
        UNIQUE (subject_id, name)
);

-- 6. Calificaciones
CREATE TABLE grades (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    period_id INTEGER NOT NULL,
    title VARCHAR(100) NOT NULL,
    score NUMERIC(3,2) CHECK (score BETWEEN 0 AND 5),
    weight NUMERIC(5,2) NOT NULL
        CHECK (weight > 0 AND weight <= 100),
    evaluation_date DATE,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_grade_period
        FOREIGN KEY (period_id)
        REFERENCES academic_periods(id)
        ON DELETE CASCADE
);

-- 7. Eventos
CREATE TABLE events (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INTEGER NOT NULL,
    subject_id INTEGER,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    start_at TIMESTAMPTZ NOT NULL,
    end_at TIMESTAMPTZ,
    event_type VARCHAR(20) NOT NULL DEFAULT 'other'
        CHECK (event_type IN (
            'exam',
            'meeting',
            'conference',
            'reminder',
            'personal',
            'other'
        )),
    location VARCHAR(150),
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_event_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_event_subject
        FOREIGN KEY (subject_id, user_id)
        REFERENCES subjects(id, user_id)
        ON DELETE CASCADE,

    CONSTRAINT chk_event_dates
        CHECK (end_at > start_at)
);
