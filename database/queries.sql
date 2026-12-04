
-- =============================================
-- STUDYHUB - CONSULTAS SQL
-- =============================================

-- 1. Consultar usuarios
SELECT
    id,
    first_name,
    middle_name,
    last_name,
    second_last_name,
    email,
    is_active
FROM users;


-- 2. Consultar materias y sus propietarios
SELECT
    s.id,
    s.name AS materia,
    u.first_name AS usuario,
    s.credits,
    s.teacher_name,
    s.semester
FROM subjects AS s
INNER JOIN users AS u
    ON s.user_id = u.id
ORDER BY s.id;


-- 3. Consultar horarios
SELECT
    h.id,
    s.name AS materia,
    CASE h.day_of_week
        WHEN 1 THEN 'Lunes'
        WHEN 2 THEN 'Martes'
        WHEN 3 THEN 'Miércoles'
        WHEN 4 THEN 'Jueves'
        WHEN 5 THEN 'Viernes'
        WHEN 6 THEN 'Sábado'
        WHEN 7 THEN 'Domingo'
    END AS dia,
    h.start_time,
    h.end_time,
    h.classroom
FROM schedules AS h
INNER JOIN subjects AS s
    ON h.subject_id = s.id
ORDER BY h.day_of_week, h.start_time;


-- 4. Consultar tareas
SELECT
    t.id,
    s.name AS materia,
    t.title,
    t.due_date,
    t.priority,
    t.is_completed
FROM tasks AS t
INNER JOIN subjects AS s
    ON t.subject_id = s.id
ORDER BY t.due_date;


-- 5. Consultar tareas pendientes
SELECT
    t.id,
    s.name AS materia,
    t.title,
    t.due_date,
    t.priority
FROM tasks AS t
INNER JOIN subjects AS s
    ON t.subject_id = s.id
WHERE t.is_completed = FALSE
ORDER BY t.due_date;


-- 6. Consultar cortes académicos
SELECT
    p.id,
    s.name AS materia,
    p.name AS corte,
    p.weight
FROM academic_periods AS p
INNER JOIN subjects AS s
    ON p.subject_id = s.id
ORDER BY s.id, p.start_date;


-- 7. Consultar calificaciones
SELECT
    s.name AS materia,
    p.name AS corte,
    g.title AS evaluacion,
    g.score AS nota,
    g.weight AS porcentaje
FROM grades AS g
INNER JOIN academic_periods AS p
    ON g.period_id = p.id
INNER JOIN subjects AS s
    ON p.subject_id = s.id
ORDER BY s.id, p.start_date, g.id;


-- 8. Consultar eventos
SELECT
    e.id,
    u.first_name AS usuario,
    s.name AS materia,
    e.title,
    e.start_at,
    e.event_type
FROM events AS e
INNER JOIN users AS u
    ON e.user_id = u.id
LEFT JOIN subjects AS s
    ON e.subject_id = s.id
ORDER BY e.start_at;


-- 9. Calcular notas de cada corte
SELECT
    s.name AS materia,
    p.name AS corte,
    ROUND(
        SUM(g.score * g.weight / 100),
        2
    ) AS nota_corte
FROM grades AS g
INNER JOIN academic_periods AS p
    ON g.period_id = p.id
INNER JOIN subjects AS s
    ON p.subject_id = s.id
GROUP BY s.id, s.name, p.id, p.name
ORDER BY s.id, p.id;


-- 10. Calcular notas definitivas
SELECT
    s.id,
    s.name AS materia,
    ROUND(
        SUM(g.score * g.weight * p.weight / 10000),
        2
    ) AS nota_definitiva
FROM subjects AS s
INNER JOIN academic_periods AS p
    ON s.id = p.subject_id
INNER JOIN grades AS g
    ON p.id = g.period_id
GROUP BY s.id, s.name
ORDER BY s.id;


-- 11. Verificar porcentajes de los cortes
SELECT
    s.name AS materia,
    SUM(p.weight) AS porcentaje_total
FROM academic_periods AS p
INNER JOIN subjects AS s
    ON p.subject_id = s.id
GROUP BY s.id, s.name;


-- 12. Verificar porcentajes de las evaluaciones
SELECT
    s.name AS materia,
    p.name AS corte,
    SUM(g.weight) AS porcentaje_total
FROM grades AS g
INNER JOIN academic_periods AS p
    ON g.period_id = p.id
INNER JOIN subjects AS s
    ON p.subject_id = s.id
GROUP BY s.id, s.name, p.id, p.name;


-- 13. Verificar cantidad de registros
SELECT 'users' AS tabla, COUNT(*) FROM users
UNION ALL
SELECT 'subjects', COUNT(*) FROM subjects
UNION ALL
SELECT 'schedules', COUNT(*) FROM schedules
UNION ALL
SELECT 'tasks', COUNT(*) FROM tasks
UNION ALL
SELECT 'academic_periods', COUNT(*) FROM academic_periods
UNION ALL
SELECT 'grades', COUNT(*) FROM grades
UNION ALL
SELECT 'events', COUNT(*) FROM events;
