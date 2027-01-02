
// TIPOS DE ACTIVIDADES //

const TIPOS_ACTIVIDADES_DASHBOARD = {

    exam: {
        nombre: "Examen",
        icono: "clipboard-list"
    },

    meeting: {
        nombre: "Reunión",
        icono: "users"
    },

    conference: {
        nombre: "Conferencia",
        icono: "presentation"
    },

    reminder: {
        nombre: "Recordatorio",
        icono: "bell"
    },

    personal: {
        nombre: "Personal",
        icono: "user"
    },

    other: {
        nombre: "Otro",
        icono: "calendar-days"
    },

    task: {
        nombre: "Tarea",
        icono: "list-todo"
    },

    grade: {
        nombre: "Evaluación",
        icono: "clipboard-check"
    }

};


// PRIORIDADES DE TAREAS //

const PRIORIDADES_DASHBOARD = {

    low: "Baja",
    medium: "Media",
    high: "Alta"

};


// EVENTO PRINCIPAL //

document.addEventListener("DOMContentLoaded", async () => {

    // OBTENER ELEMENTOS DEL DOM //

    const appLayout =
        document.getElementById("app-layout");

    const sessionMessage =
        document.getElementById("session-message");

    const userName =
        document.getElementById("user-name");

    const userAvatar =
        document.getElementById("user-avatar");

    const welcomeTitle =
        document.getElementById("welcome-title");

    const logoutButton =
        document.getElementById("logout-button");


    // VALIDAR SESION DEL USUARIO //

    const usuario = await requireAuth();

    if (!usuario) {

        sessionMessage.textContent =
            "No se pudo validar la sesión. Recarga la página.";

        return;

    }


    // MOSTRAR INFORMACION DEL USUARIO //

    userName.textContent =
        `${usuario.first_name} ${usuario.last_name}`;

    userAvatar.textContent =
        `${usuario.first_name?.[0] || ""}${usuario.last_name?.[0] || ""}`
            .toUpperCase();

    welcomeTitle.textContent =
        `¡Bienvenido, ${usuario.first_name}!`;


    // CERRAR SESION //

    logoutButton.addEventListener("click", () => {

        logout();

    });


    // MOSTRAR DASHBOARD //

    sessionMessage.hidden = true;

    appLayout.hidden = false;


    // INICIALIZAR ICONOS //

    actualizarIconosDashboard();


    // CARGAR INFORMACION ACADEMICA //

    await cargarEstadisticas();

});


// CARGAR ESTADISTICAS DEL DASHBOARD //

async function cargarEstadisticas() {

    limpiarMensajeDashboard();

    try {

        // CONSULTAR API //

        const [
            materias,
            tareas,
            horarios,
            eventos,
            periodos,
            calificaciones
        ] = await Promise.all([

            apiRequest("/materias"),
            apiRequest("/tareas"),
            apiRequest("/horarios"),
            apiRequest("/eventos"),
            apiRequest("/periodos"),
            apiRequest("/calificaciones")

        ]);


        // CLASIFICAR TAREAS //

        const pendientes = tareas.filter(
            tarea => tarea.is_completed === false
        );

        const realizadas = tareas.filter(
            tarea => tarea.is_completed === true
        );


        // ACTUALIZAR ESTADISTICAS GENERALES //

        document.getElementById("total-subjects")
            .textContent = materias.length;

        document.getElementById("pending-tasks")
            .textContent = pendientes.length;

        document.getElementById("completed-tasks")
            .textContent = realizadas.length;


        // MOSTRAR CLASES DE HOY //

        mostrarClasesHoy(horarios);


        // MOSTRAR EVENTOS DE HOY //

        mostrarEventosHoy(eventos);


        // MOSTRAR PROXIMAS TAREAS //

        mostrarProximasTareas(
            pendientes,
            materias
        );


        // MOSTRAR PROGRESO DE TAREAS //

        mostrarProgresoTareas(
            tareas.length,
            realizadas.length
        );


        // MOSTRAR PROXIMAS ACTIVIDADES //

        mostrarProximasActividades(
            eventos,
            pendientes,
            calificaciones,
            periodos,
            materias
        );


        // CARGAR RENDIMIENTO ACADEMICO //

        await cargarRendimientoAcademico(materias);

    } catch (error) {

        console.error(
            "Error al cargar el Dashboard:",
            error
        );

        mostrarErrorCargaDashboard();

    } finally {

        actualizarIconosDashboard();

    }

}


// MOSTRAR CLASES DE HOY //

function mostrarClasesHoy(horarios) {

    const fechaActual = new Date();

    // CONVERTIR DOMINGO DE 0 A 7 //

    const diaActual =
        fechaActual.getDay() || 7;


    // FILTRAR HORARIOS DEL DIA //

    const clasesHoy = horarios.filter(
        horario =>
            Number(horario.day_of_week) === diaActual
    );


    // ACTUALIZAR INDICADOR //

    document.getElementById("today-classes")
        .textContent = clasesHoy.length;

}


// MOSTRAR EVENTOS DE HOY //

function mostrarEventosHoy(eventos) {

    const inicioHoy =
        obtenerInicioDiaDashboard(new Date());

    const inicioManana =
        sumarDiasDashboard(inicioHoy, 1);


    // FILTRAR EVENTOS DEL DIA //

    const eventosHoy = eventos.filter(evento => {

        const inicio =
            convertirFechaDashboard(evento.start_at);

        const fin =
            convertirFechaDashboard(evento.end_at);

        if (!inicio) {

            return false;

        }

        return actividadEnRangoDashboard(
            inicio,
            fin,
            inicioHoy,
            inicioManana
        );

    });


    // ACTUALIZAR INDICADOR //

    document.getElementById("today-events")
        .textContent = eventosHoy.length;

}


// MOSTRAR PROXIMAS TAREAS //

function mostrarProximasTareas(tareas, materias) {

    const contenedor =
        document.getElementById("upcoming-tasks");

    contenedor.replaceChildren();

    const ahora = new Date();


    // FILTRAR Y ORDENAR POR FECHA //

    const proximas = tareas

        .filter(tarea => {

            const fecha =
                convertirFechaDashboard(tarea.due_date);

            return fecha && fecha >= ahora;

        })

        .sort((a, b) =>

            new Date(a.due_date) -
            new Date(b.due_date)

        )

        .slice(0, 5);


    // COMPROBAR EXISTENCIA DE TAREAS //

    if (proximas.length === 0) {

        mostrarEstadoVacioDashboard(
            contenedor,
            "clipboard-check",
            "No tienes próximas tareas",
            "Las tareas pendientes con fecha de entrega aparecerán aquí."
        );

        return;

    }


    // GENERAR ELEMENTOS //

    proximas.forEach(tarea => {

        const elemento =
            document.createElement("div");

        elemento.className = "task-preview";


        // INFORMACION DE LA TAREA //

        const informacion =
            document.createElement("div");

        informacion.className =
            "task-preview-info";


        // TITULO DE LA TAREA //

        const titulo =
            document.createElement("h3");

        titulo.textContent = tarea.title;


        // MATERIA DE LA TAREA //

        const materia =
            document.createElement("p");

        materia.textContent =
            obtenerNombreMateriaDashboard(
                tarea.subject_id,
                materias
            );


        // FECHA DE ENTREGA //

        const fecha =
            document.createElement("p");

        fecha.textContent =
            `Entrega: ${formatearFechaDashboard(
                new Date(tarea.due_date)
            )}`;


        // PRIORIDAD DE LA TAREA //

        const prioridad =
            document.createElement("span");

        prioridad.className = "task-priority";

        prioridad.dataset.priority =
            tarea.priority;

        prioridad.textContent =
            PRIORIDADES_DASHBOARD[tarea.priority] ||
            "Sin prioridad";


        // AGREGAR ELEMENTOS //

        informacion.append(
            titulo,
            materia,
            fecha
        );

        elemento.append(
            informacion,
            prioridad
        );

        contenedor.appendChild(elemento);

    });

}


// MOSTRAR PROGRESO DE TAREAS //

function mostrarProgresoTareas(total, realizadas) {

    const contenedor =
        document.getElementById("academic-progress");

    contenedor.replaceChildren();


    // CALCULAR PORCENTAJE //

    const porcentaje = total > 0

        ? Math.round((realizadas / total) * 100)

        : 0;


    // CREAR GRAFICO CIRCULAR //

    const circulo =
        document.createElement("div");

    circulo.className = "progress-circle";

    circulo.style.setProperty(
        "--progress",
        `${porcentaje}%`
    );


    // ACCESIBILIDAD DEL GRAFICO //

    circulo.setAttribute("role", "img");

    circulo.setAttribute(
        "aria-label",
        `${porcentaje}% de tareas completadas`
    );


    // MOSTRAR PORCENTAJE //

    const valor =
        document.createElement("span");

    valor.textContent =
        `${porcentaje}%`;


    // DESCRIPCION DEL PROGRESO //

    const descripcion =
        document.createElement("p");

    descripcion.className =
        "progress-description";

    descripcion.textContent =
        `${realizadas} de ${total} tareas completadas`;


    // AGREGAR ELEMENTOS //

    circulo.appendChild(valor);

    contenedor.append(
        circulo,
        descripcion
    );

}


// CARGAR RENDIMIENTO ACADEMICO //

async function cargarRendimientoAcademico(materias) {

    const contenedor =
        document.getElementById("academic-performance");

    const promedioGeneral =
        document.getElementById("academic-average");

    contenedor.replaceChildren();


    // COMPROBAR EXISTENCIA DE MATERIAS //

    if (materias.length === 0) {

        promedioGeneral.textContent = "—";

        mostrarEstadoVacioDashboard(
            contenedor,
            "graduation-cap",
            "No tienes materias registradas",
            "Registra materias y evaluaciones para consultar tu rendimiento."
        );

        return;

    }

    try {

        // CONSULTAR RESUMEN DE CADA MATERIA //

        const resultados = await Promise.allSettled(

            materias.map(async materia => {

                const resumen = await apiRequest(
                    `/calificaciones/resumen/${materia.id}`
                );

                return {

                    materia: materia,
                    resumen: resumen

                };

            })

        );


        // OBTENER CONSULTAS EXITOSAS //

        const rendimientos = resultados

            .filter(resultado =>
                resultado.status === "fulfilled"
            )

            .map(resultado =>
                resultado.value
            );


        // COMPROBAR ERRORES //

        const consultasFallidas =
            resultados.filter(resultado =>
                resultado.status === "rejected"
            );


        // MOSTRAR ERRORES EN CONSOLA //

        consultasFallidas.forEach(resultado => {

            console.error(
                "Error al consultar rendimiento:",
                resultado.reason
            );

        });


        // COMPROBAR RESULTADOS DISPONIBLES //

        if (rendimientos.length === 0) {

            promedioGeneral.textContent = "—";

            mostrarEstadoVacioDashboard(
                contenedor,
                "circle-alert",
                "Rendimiento no disponible",
                "No se pudo consultar el rendimiento de las materias."
            );

            mostrarMensajeDashboard(
                "No se pudieron cargar las calificaciones.",
                "error"
            );

            return;

        }


        // CALCULAR PROMEDIO GENERAL //

        const promedio =
            calcularPromedioGeneral(rendimientos);


        // EVITAR MOSTRAR UN PROMEDIO INCOMPLETO //

        promedioGeneral.textContent =

            consultasFallidas.length > 0 ||
            promedio === null

                ? "—"

                : promedio.toFixed(2);


        // MOSTRAR RENDIMIENTO POR MATERIA //

        mostrarRendimientoAcademico(rendimientos);


        // INFORMAR SOBRE CONSULTAS FALLIDAS //

        if (consultasFallidas.length > 0) {

            mostrarMensajeDashboard(
                "No se pudo consultar el rendimiento de todas las materias. El promedio general no está disponible.",
                "error"
            );

        }

    } catch (error) {

        console.error(
            "Error al cargar rendimiento académico:",
            error
        );

        promedioGeneral.textContent = "—";

        mostrarEstadoVacioDashboard(
            contenedor,
            "circle-alert",
            "Rendimiento no disponible",
            "No se pudieron cargar las calificaciones."
        );

        mostrarMensajeDashboard(
            "Ocurrió un error al cargar el rendimiento académico.",
            "error"
        );

    }

}


// CALCULAR PROMEDIO GENERAL PONDERADO //

function calcularPromedioGeneral(rendimientos) {

    let sumaPonderada = 0;

    let totalCreditos = 0;


    // RECORRER RENDIMIENTOS //

    rendimientos.forEach(({ materia, resumen }) => {

        // OMITIR MATERIAS SIN CALIFICACIONES //

        if (
            resumen.current_average === null ||
            resumen.current_average === undefined
        ) {

            return;

        }


        // CONVERTIR VALORES NUMERICOS //

        const promedio =
            Number(resumen.current_average);

        const creditos =
            Number(materia.credits);


        // VALIDAR VALORES //

        if (
            !Number.isFinite(promedio) ||
            !Number.isFinite(creditos) ||
            promedio < 0 ||
            promedio > 5 ||
            creditos <= 0
        ) {

            return;

        }


        // ACUMULAR PROMEDIO PONDERADO //

        sumaPonderada += promedio * creditos;

        totalCreditos += creditos;

    });


    // COMPROBAR CREDITOS EVALUADOS //

    if (totalCreditos === 0) {

        return null;

    }


    // RETORNAR PROMEDIO GENERAL //

    return sumaPonderada / totalCreditos;

}


// MOSTRAR RENDIMIENTO ACADEMICO //

function mostrarRendimientoAcademico(rendimientos) {

    const contenedor =
        document.getElementById("academic-performance");

    contenedor.replaceChildren();


    // ORDENAR MATERIAS ALFABETICAMENTE //

    const materiasOrdenadas = [...rendimientos]

        .sort((a, b) =>

            a.materia.name.localeCompare(
                b.materia.name,
                "es"
            )

        );


    // GENERAR RENDIMIENTO POR MATERIA //

    materiasOrdenadas.forEach(({ materia, resumen }) => {

        // VALIDAR PROMEDIO //

        const tienePromedio =

            resumen.current_average !== null &&

            resumen.current_average !== undefined &&

            Number.isFinite(
                Number(resumen.current_average)
            ) &&

            Number(resumen.current_average) >= 0 &&

            Number(resumen.current_average) <= 5;


        const promedio = tienePromedio

            ? Number(resumen.current_average)

            : 0;


        // CREAR TARJETA //

        const elemento =
            document.createElement("div");

        elemento.className = "performance-item";


        // ENCABEZADO //

        const encabezado =
            document.createElement("div");

        encabezado.className =
            "performance-header";


        // NOMBRE DE LA MATERIA //

        const nombre =
            document.createElement("h3");

        nombre.textContent = materia.name;


        // PROMEDIO DE LA MATERIA //

        const nota =
            document.createElement("span");

        nota.className = "performance-score";

        nota.textContent = tienePromedio

            ? promedio.toFixed(2)

            : "Sin notas";

        nota.dataset.status = tienePromedio

            ? "graded"

            : "pending";


        // CREAR BARRA DE RENDIMIENTO //

        const barra =
            document.createElement("div");

        barra.className = "performance-bar";


        // CALCULAR PORCENTAJE DE LA NOTA //

        const porcentaje = Math.min(
            100,
            Math.max(0, (promedio / 5) * 100)
        );


        // ACCESIBILIDAD DE LA BARRA //

        barra.setAttribute("role", "img");

        barra.setAttribute(
            "aria-label",
            tienePromedio

                ? `Promedio ${promedio.toFixed(2)} de 5`

                : "Materia sin calificaciones"
        );


        // RELLENO DE LA BARRA //

        const relleno =
            document.createElement("div");

        relleno.className =
            "performance-bar-fill";

        relleno.style.width =
            `${porcentaje}%`;


        // INFORMACION ADICIONAL //

        const informacion =
            document.createElement("div");

        informacion.className =
            "performance-meta";


        // CREDITOS DE LA MATERIA //

        const creditos =
            document.createElement("span");

        creditos.textContent =
            `${materia.credits} créditos`;


        // EVALUACIONES CALIFICADAS //

        const evaluaciones =
            document.createElement("span");

        const totalCalificadas =
            resumen.graded_evaluations ?? 0;

        evaluaciones.textContent =

            totalCalificadas === 1

                ? "1 evaluación calificada"

                : `${totalCalificadas} evaluaciones calificadas`;


        // AGREGAR ELEMENTOS //

        encabezado.append(
            nombre,
            nota
        );

        barra.appendChild(relleno);

        informacion.append(
            creditos,
            evaluaciones
        );

        elemento.append(
            encabezado,
            barra,
            informacion
        );

        contenedor.appendChild(elemento);

    });

}


// MOSTRAR PROXIMAS ACTIVIDADES //

function mostrarProximasActividades(
    eventos,
    tareas,
    calificaciones,
    periodos,
    materias
) {

    const contenedor =
        document.getElementById("upcoming-activities");

    contenedor.replaceChildren();


    // DEFINIR RANGO DE LOS PROXIMOS SIETE DIAS //

    const inicioHoy =
        obtenerInicioDiaDashboard(new Date());

    const limite =
        sumarDiasDashboard(inicioHoy, 7);


    // CONSTRUIR LISTADO DE ACTIVIDADES //

    const actividades = [];


    // AGREGAR EVENTOS //

    eventos.forEach(evento => {

        const inicio =
            convertirFechaDashboard(evento.start_at);

        const fin =
            convertirFechaDashboard(evento.end_at);

        if (!inicio) {

            return;

        }

        actividades.push({

            id: evento.id,

            categoria: evento.event_type,

            titulo: evento.title,

            materiaId: evento.subject_id,

            inicio: inicio,

            fin: fin,

            diaCompleto: false

        });

    });


    // AGREGAR TAREAS PENDIENTES //

    tareas.forEach(tarea => {

        const inicio =
            convertirFechaDashboard(tarea.due_date);

        if (!inicio || tarea.is_completed) {

            return;

        }

        actividades.push({

            id: tarea.id,

            categoria: "task",

            titulo: tarea.title,

            materiaId: tarea.subject_id,

            inicio: inicio,

            fin: null,

            diaCompleto: false

        });

    });


    // AGREGAR EVALUACIONES //

    calificaciones.forEach(calificacion => {

        const inicio =
            convertirFechaDashboard(
                calificacion.evaluation_date
            );

        if (!inicio) {

            return;

        }


        // OBTENER PERIODO DE LA EVALUACION //

        const periodo = periodos.find(

            elemento =>
                Number(elemento.id) ===
                Number(calificacion.period_id)

        );


        // AGREGAR ACTIVIDAD //

        actividades.push({

            id: calificacion.id,

            categoria: "grade",

            titulo: calificacion.title,

            materiaId: periodo?.subject_id ?? null,

            inicio: inicio,

            fin: null,

            diaCompleto: true

        });

    });


    // FILTRAR ACTIVIDADES DEL RANGO //

    const proximas = actividades

        .filter(actividad =>

            actividadEnRangoDashboard(
                actividad.inicio,
                actividad.fin,
                inicioHoy,
                limite
            )

        )

        .map(actividad => ({

            ...actividad,

            fechaVisible: new Date(

                Math.max(
                    actividad.inicio.getTime(),
                    inicioHoy.getTime()
                )

            )

        }))

        .sort((a, b) =>

            a.fechaVisible - b.fechaVisible ||

            a.titulo.localeCompare(
                b.titulo,
                "es"
            )

        )

        .slice(0, 5);


    // COMPROBAR EXISTENCIA DE ACTIVIDADES //

    if (proximas.length === 0) {

        mostrarEstadoVacioDashboard(
            contenedor,
            "calendar-check",
            "No tienes próximas actividades",
            "Tus eventos, tareas y evaluaciones de los próximos siete días aparecerán aquí."
        );

        return;

    }


    // GENERAR ACTIVIDADES //

    proximas.forEach(actividad => {

        const elemento =
            crearActividadDashboard(
                actividad,
                materias
            );

        contenedor.appendChild(elemento);

    });

}


// CREAR TARJETA DE ACTIVIDAD //

function crearActividadDashboard(actividad, materias) {

    const tipo =

        TIPOS_ACTIVIDADES_DASHBOARD[
            actividad.categoria
        ] ||

        TIPOS_ACTIVIDADES_DASHBOARD.other;


    // CREAR CONTENEDOR //

    const elemento =
        document.createElement("div");

    elemento.className = "activity-preview";

    elemento.dataset.category =
        actividad.categoria;


    // CREAR FECHA //

    const fecha =
        document.createElement("div");

    fecha.className =
        "activity-preview-date";


    // DIA DE LA ACTIVIDAD //

    const dia =
        document.createElement("strong");

    dia.textContent = String(
        actividad.fechaVisible.getDate()
    ).padStart(2, "0");


    // MES DE LA ACTIVIDAD //

    const mes =
        document.createElement("span");

    mes.textContent =
        actividad.fechaVisible.toLocaleDateString(
            "es-CO",
            { month: "short" }
        ).replace(".", "");


    // INFORMACION DE LA ACTIVIDAD //

    const informacion =
        document.createElement("div");

    informacion.className =
        "activity-preview-info";


    // TITULO DE LA ACTIVIDAD //

    const titulo =
        document.createElement("h3");

    titulo.textContent = actividad.titulo;


    // MATERIA DE LA ACTIVIDAD //

    const nombreMateria =
        obtenerNombreMateriaDashboard(
            actividad.materiaId,
            materias
        );


    // HORARIO DE LA ACTIVIDAD //

    let horario = actividad.diaCompleto

        ? "Todo el día"

        : formatearHoraDashboard(
            actividad.inicio
        );


    // COMPROBAR EVENTOS DE VARIOS DIAS //

    if (
        actividad.inicio <
        obtenerInicioDiaDashboard(
            actividad.fechaVisible
        )
    ) {

        horario = "En curso";

    }


    // AGREGAR HORA DE FINALIZACION //

    if (
        actividad.fin &&
        horario !== "En curso"
    ) {

        const mismoDia =

            obtenerInicioDiaDashboard(
                actividad.inicio
            ).getTime() ===

            obtenerInicioDiaDashboard(
                actividad.fin
            ).getTime();

        horario += mismoDia

            ? ` - ${formatearHoraDashboard(
                actividad.fin
            )}`

            : ` - ${formatearFechaDashboard(
                actividad.fin
            )} ${formatearHoraDashboard(
                actividad.fin
            )}`;

    }


    // DESCRIPCION DE LA ACTIVIDAD //

    const descripcion =
        document.createElement("p");

    descripcion.textContent =
        `${nombreMateria} · ${horario}`;


    // TIPO DE ACTIVIDAD //

    const categoria =
        document.createElement("span");

    categoria.className =
        "activity-preview-type";

    categoria.textContent =
        tipo.nombre;


    // ICONO DE LA ACTIVIDAD //

    const iconoContenedor =
        document.createElement("div");

    iconoContenedor.className =
        "activity-preview-icon";

    const icono =
        crearIconoDashboard(tipo.icono);

    iconoContenedor.appendChild(icono);


    // AGREGAR ELEMENTOS //

    fecha.append(
        dia,
        mes
    );

    informacion.append(
        titulo,
        descripcion,
        categoria
    );

    elemento.append(
        fecha,
        informacion,
        iconoContenedor
    );

    return elemento;

}


// OBTENER NOMBRE DE LA MATERIA //

function obtenerNombreMateriaDashboard(
    materiaId,
    materias
) {

    if (
        materiaId === null ||
        materiaId === undefined
    ) {

        return "Sin materia asociada";

    }


    // BUSCAR MATERIA //

    const materia = materias.find(

        elemento =>
            Number(elemento.id) ===
            Number(materiaId)

    );


    // RETORNAR NOMBRE //

    return materia

        ? materia.name

        : "Materia no disponible";

}


// CONVERTIR FECHA //

function convertirFechaDashboard(valor) {

    if (!valor) {

        return null;

    }


    // CONVERTIR FECHAS SIN HORA //

    if (
        typeof valor === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(valor)
    ) {

        const [anio, mes, dia] =
            valor.split("-").map(Number);

        const fecha =
            new Date(anio, mes - 1, dia);


        // VALIDAR FECHA LOCAL //

        if (
            fecha.getFullYear() !== anio ||
            fecha.getMonth() !== mes - 1 ||
            fecha.getDate() !== dia
        ) {

            return null;

        }

        return fecha;

    }


    // CONVERTIR FECHAS CON HORA //

    const fecha = new Date(valor);

    return Number.isNaN(fecha.getTime())

        ? null

        : fecha;

}


// OBTENER INICIO DEL DIA //

function obtenerInicioDiaDashboard(fecha) {

    const resultado = new Date(fecha);

    resultado.setHours(0, 0, 0, 0);

    return resultado;

}


// SUMAR DIAS A UNA FECHA //

function sumarDiasDashboard(fecha, cantidad) {

    const resultado = new Date(fecha);

    resultado.setDate(
        resultado.getDate() + cantidad
    );

    return resultado;

}


// COMPROBAR ACTIVIDAD DENTRO DE UN RANGO //

function actividadEnRangoDashboard(
    inicio,
    fin,
    inicioRango,
    finRango
) {

    // ACTIVIDADES SIN FECHA DE FINALIZACION //

    if (!fin || fin <= inicio) {

        return (

            inicio >= inicioRango &&

            inicio < finRango

        );

    }


    // ACTIVIDADES CON DURACION //

    return (

        inicio < finRango &&

        fin > inicioRango

    );

}


// FORMATEAR FECHA //

function formatearFechaDashboard(fecha) {

    return fecha.toLocaleDateString(

        "es-CO",

        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }

    );

}


// FORMATEAR HORA //

function formatearHoraDashboard(fecha) {

    return fecha.toLocaleTimeString(

        "es-CO",

        {
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        }

    );

}


// CREAR ICONO //

function crearIconoDashboard(nombre) {

    const icono =
        document.createElement("i");

    icono.setAttribute(
        "data-lucide",
        nombre
    );

    icono.setAttribute(
        "aria-hidden",
        "true"
    );

    return icono;

}


// MOSTRAR ESTADO VACIO //

function mostrarEstadoVacioDashboard(
    contenedor,
    icono,
    titulo,
    descripcion
) {

    contenedor.replaceChildren();


    // CREAR CONTENEDOR //

    const elemento =
        document.createElement("div");

    elemento.className =
        "dashboard-empty-state";


    // CREAR ICONO //

    const iconoContenedor =
        document.createElement("div");

    iconoContenedor.className =
        "dashboard-empty-icon";

    iconoContenedor.appendChild(
        crearIconoDashboard(icono)
    );


    // CREAR TITULO //

    const encabezado =
        document.createElement("h3");

    encabezado.textContent = titulo;


    // CREAR DESCRIPCION //

    const mensaje =
        document.createElement("p");

    mensaje.textContent = descripcion;


    // AGREGAR ELEMENTOS //

    elemento.append(
        iconoContenedor,
        encabezado,
        mensaje
    );

    contenedor.appendChild(elemento);

}


// MOSTRAR ERROR DE CARGA //

function mostrarErrorCargaDashboard() {

    // RESTABLECER INDICADORES //

    const indicadores = [

        "total-subjects",

        "pending-tasks",

        "completed-tasks",

        "today-classes",

        "academic-average",

        "today-events"

    ];

    indicadores.forEach(id => {

        const elemento =
            document.getElementById(id);

        elemento.textContent = "—";

    });


    // RESTABLECER PANELES //

    const paneles = [

        "upcoming-tasks",

        "academic-progress",

        "academic-performance",

        "upcoming-activities"

    ];

    paneles.forEach(id => {

        const contenedor =
            document.getElementById(id);

        mostrarEstadoVacioDashboard(
            contenedor,
            "circle-alert",
            "Información no disponible",
            "No se pudo cargar la información. Intenta recargar la página."
        );

    });


    // MOSTRAR MENSAJE GENERAL //

    mostrarMensajeDashboard(
        "No se pudo cargar la información académica. Verifica la conexión con el servidor.",
        "error"
    );

}


// MOSTRAR MENSAJE DEL DASHBOARD //

function mostrarMensajeDashboard(mensaje, tipo) {

    const contenedor =
        document.getElementById("dashboard-message");

    contenedor.className =
        `dashboard-message ${tipo}`;

    contenedor.textContent = mensaje;

    contenedor.hidden = false;

}


// LIMPIAR MENSAJE DEL DASHBOARD //

function limpiarMensajeDashboard() {

    const contenedor =
        document.getElementById("dashboard-message");

    contenedor.className = "dashboard-message";

    contenedor.textContent = "";

    contenedor.hidden = true;

}


// ACTUALIZAR ICONOS //

function actualizarIconosDashboard() {

    if (window.lucide) {

        window.lucide.createIcons();

    }

}
