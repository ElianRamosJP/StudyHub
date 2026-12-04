
-- =============================================
-- STUDYHUB - DATOS DE PRUEBA
-- =============================================

BEGIN;

-- 1. Insertar usuarios
INSERT INTO users (
    first_name,
    middle_name,
    last_name,
    second_last_name,
    email,
    password_hash
)
VALUES
    ('Juan', 'David', 'García', 'López',
     'juan@example.com', 'hash_de_prueba'),

    ('Maria', 'Camila', 'Rodriguez', 'Torres',
     'maria@example.com', 'hash_de_prueba_2');


-- 2. Insertar materias
INSERT INTO subjects (
    user_id,
    name,
    credits,
    teacher_name,
    semester,
    description,
    color
)
VALUES
    (1, 'Bases de Datos', 3, 'Ana Pérez', 3,
     'Bases de datos relacionales', '#16A34A'),

    (1, 'Estadística', 3, 'Luis Gómez', 3,
     'Estadística inferencial', '#9333EA'),

    (2, 'Matemáticas', 4, 'Pedro Ruiz', 2,
     'Cálculo integral', '#DC2626'),

    (2, 'Inglés', 2, 'Laura Torres', 2,
     'Inglés intermedio', '#0891B2'),

    (1, 'Programación', 3, 'Carlos Martínez', 3,
     'Programación orientada a objetos', '#3B82F6');


-- 3. Insertar horarios
INSERT INTO schedules (
    subject_id,
    day_of_week,
    start_time,
    end_time,
    classroom
)
VALUES
    (5, 1, '08:00', '10:00', 'A101'),
    (5, 3, '08:00', '10:00', 'A101'),
    (1, 2, '10:00', '12:00', 'B202'),
    (1, 4, '10:00', '12:00', 'B202'),
    (2, 5, '12:00', '14:00', 'C303'),
    (3, 1, '14:00', '16:00', 'D101'),
    (4, 3, '16:00', '18:00', 'E202');


-- 4. Insertar tareas
INSERT INTO tasks (
    subject_id,
    title,
    description,
    due_date,
    priority,
    is_completed
)
VALUES
    (5, 'Taller de programación',
     'Realizar ejercicios de clases y objetos',
     '2026-12-10 23:59:00-05', 'high', FALSE),

    (1, 'Modelo entidad-relación',
     'Diseñar un modelo ER',
     '2026-12-12 23:59:00-05', 'high', FALSE),

    (2, 'Tabla de frecuencias',
     'Calcular frecuencias',
     '2026-12-08 23:59:00-05', 'medium', TRUE),

    (4, 'Exposición en inglés',
     'Preparar presentación',
     '2026-12-18 23:59:00-05', 'low', FALSE),

    (3, 'Ejercicios de integrales',
     'Resolver 10 ejercicios de integración',
     '2026-12-15 23:59:00-05', 'medium', FALSE);


-- 5. Insertar cortes académicos
INSERT INTO academic_periods (
    subject_id,
    name,
    weight,
    start_date,
    end_date
)
SELECT
    s.id,
    p.name,
    p.weight,
    p.start_date,
    p.end_date
FROM subjects AS s
CROSS JOIN (
    VALUES
        ('Primer corte', 30,
         DATE '2026-08-01', DATE '2026-09-15'),

        ('Segundo corte', 30,
         DATE '2026-09-16', DATE '2026-10-31'),

        ('Tercer corte', 40,
         DATE '2026-11-01', DATE '2026-12-18')
) AS p(name, weight, start_date, end_date);


-- 6. Insertar calificaciones
INSERT INTO grades (
    period_id,
    title,
    score,
    weight
)
SELECT
    p.id,
    g.title,
    g.score,
    g.weight
FROM academic_periods AS p
CROSS JOIN (
    VALUES
        ('Parcial', 4.50, 50),
        ('Taller', 3.80, 30),
        ('Proyecto', 4.20, 20)
) AS g(title, score, weight);


-- 7. Insertar eventos
INSERT INTO events (
    user_id,
    subject_id,
    title,
    description,
    start_at,
    end_at,
    event_type,
    location
)
VALUES
    (1, 5, 'Parcial de programación',
     'Evaluación de programación orientada a objetos',
     '2026-12-14 08:00:00-05',
     '2026-12-14 10:00:00-05',
     'exam', 'A101'),

    (1, 1, 'Reunión de proyecto',
     'Revisar avances de la base de datos',
     '2026-12-11 14:00:00-05',
     '2026-12-11 15:00:00-05',
     'meeting', 'Biblioteca'),

    (1, NULL, 'Conferencia de tecnología',
     'Conferencia sobre desarrollo de software',
     '2026-12-16 10:00:00-05',
     '2026-12-16 12:00:00-05',
     'conference', 'Auditorio'),

    (2, NULL, 'Organizar semana de estudio',
     'Planificar actividades académicas',
     '2026-12-06 17:00:00-05',
     NULL,
     'personal', 'Casa');

COMMIT;
