
// CONFIGURACION DE TIPOS DE ACTIVIDADES //

const TIPOS_ACTIVIDAD = {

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


// VARIABLES GLOBALES //

let materias = [];
let eventos = [];
let tareas = [];
let calificaciones = [];
let periodos = [];
let actividades = [];

let fechaActual = new Date();

let mesVisible = new Date(
    fechaActual.getFullYear(),
    fechaActual.getMonth(),
    1
);

let fechaSeleccionada = obtenerInicioDia(fechaActual);

let actividadSeleccionada = null;
let eventoEliminar = null;

let operacionEnCurso = false;
let datosCargados = false;


// INICIALIZACION DEL MODULO //

document.addEventListener("DOMContentLoaded", async () => {

    const usuario = await requireAuth();

    if (!usuario) {

        return;

    }

    mostrarUsuario(usuario);

    inicializarEventos();

    document.getElementById("session-message").hidden = true;

    document.getElementById("app-layout").hidden = false;

    actualizarInterfaz();

    await cargarDatosCalendario();

    actualizarIconos();

});


// INFORMACION DEL USUARIO //

function mostrarUsuario(usuario) {

    const nombre = usuario.first_name || "Usuario";

    const apellido = usuario.last_name || "";

    document.getElementById("user-name").textContent =
        `${nombre} ${apellido}`.trim();

    document.getElementById("user-avatar").textContent =
        nombre.charAt(0).toUpperCase();

}


// INICIALIZACION DE EVENTOS //

function inicializarEventos() {

    document.getElementById("previous-month-button")
        .addEventListener("click", () => cambiarMes(-1));

    document.getElementById("next-month-button")
        .addEventListener("click", () => cambiarMes(1));

    document.getElementById("today-button")
        .addEventListener("click", regresarHoy);

    document.getElementById("subject-filter")
        .addEventListener("change", aplicarFiltros);

    document.getElementById("activity-filter")
        .addEventListener("change", aplicarFiltros);

    document.getElementById("event-type-filter")
        .addEventListener("change", aplicarFiltros);

    document.getElementById("clear-calendar-filters")
        .addEventListener("click", limpiarFiltros);

    document.getElementById("new-event-button")
        .addEventListener("click", () => abrirModalEvento());

    document.getElementById("add-day-event-button")
        .addEventListener("click", () => abrirModalEvento());

    document.getElementById("event-form")
        .addEventListener("submit", guardarEvento);

    document.getElementById("close-event-modal")
        .addEventListener("click", cerrarModalEvento);

    document.getElementById("cancel-event-button")
        .addEventListener("click", cerrarModalEvento);

    document.getElementById("close-activity-modal")
        .addEventListener("click", cerrarModalActividad);

    document.getElementById("cancel-activity-button")
        .addEventListener("click", cerrarModalActividad);

    document.getElementById("edit-activity-button")
        .addEventListener("click", editarActividadSeleccionada);

    document.getElementById("delete-activity-button")
        .addEventListener("click", eliminarActividadSeleccionada);

    document.getElementById("cancel-delete-event-button")
        .addEventListener("click", cerrarModalEliminar);

    document.getElementById("confirm-delete-event-button")
        .addEventListener("click", eliminarEvento);

    inicializarModales();

}


// CONFIGURACION DE MODALES //

function inicializarModales() {

    const modales = [

        "event-modal",

        "activity-modal",

        "delete-event-modal"

    ];

    modales.forEach(id => {

        document.getElementById(id)
            .addEventListener("cancel", evento => {

                if (operacionEnCurso) {

                    evento.preventDefault();

                }

            });

    });

    document.getElementById("activity-modal")
        .addEventListener("close", () => {

            actividadSeleccionada = null;

        });

    document.getElementById("delete-event-modal")
        .addEventListener("close", () => {

            eventoEliminar = null;

        });

}


// CARGAR DATOS DEL CALENDARIO //

async function cargarDatosCalendario() {

    cambiarEstadoCarga(true);

    limpiarMensaje("calendar-message");

    try {

        const resultados = await Promise.all([

            apiRequest("/materias"),

            apiRequest("/eventos"),

            apiRequest("/tareas"),

            apiRequest("/calificaciones"),

            apiRequest("/periodos")

        ]);

        materias = resultados[0];

        eventos = resultados[1];

        tareas = resultados[2];

        calificaciones = resultados[3];

        periodos = resultados[4];

        construirActividades();

        renderizarSelectoresMaterias();

        datosCargados = true;

        actualizarInterfaz();

        return true;

    } catch (error) {

        mostrarMensaje(

            "calendar-message",

            obtenerMensajeError(error),

            "error"

        );

        return false;

    } finally {

        cambiarEstadoCarga(false);

    }

}


// CONSTRUIR ACTIVIDADES DEL CALENDARIO //

function construirActividades() {

    actividades = [

        ...normalizarEventos(),

        ...normalizarTareas(),

        ...normalizarCalificaciones()

    ];

    actividades = actividades.filter(actividad =>

        actividad.inicio instanceof Date &&

        !Number.isNaN(actividad.inicio.getTime())

    );

    actividades.sort(compararActividades);

}


// NORMALIZAR EVENTOS //

function normalizarEventos() {

    return eventos.map(evento => ({

        id: evento.id,

        origen: "events",

        categoria: TIPOS_ACTIVIDAD[evento.event_type]
            ? evento.event_type
            : "other",

        titulo: evento.title,

        descripcion: evento.description || "",

        materiaId: evento.subject_id === null ||
            evento.subject_id === undefined
                ? null
                : Number(evento.subject_id),

        inicio: new Date(evento.start_at),

        fin: evento.end_at
            ? new Date(evento.end_at)
            : null,

        ubicacion: evento.location || "",

        diaCompleto: false,

        completada: false,

        datosOriginales: evento

    }));

}


// NORMALIZAR TAREAS //

function normalizarTareas() {

    return tareas

        .filter(tarea => tarea.due_date)

        .map(tarea => ({

            id: tarea.id,

            origen: "tasks",

            categoria: "task",

            titulo: tarea.title,

            descripcion: tarea.description || "",

            materiaId: Number(tarea.subject_id),

            inicio: new Date(tarea.due_date),

            fin: null,

            ubicacion: "",

            diaCompleto: false,

            completada: Boolean(tarea.is_completed),

            datosOriginales: tarea

        }));

}


// NORMALIZAR CALIFICACIONES //

function normalizarCalificaciones() {

    return calificaciones

        .filter(calificacion => calificacion.evaluation_date)

        .map(calificacion => {

            const periodo = periodos.find(elemento =>

                Number(elemento.id) ===
                Number(calificacion.period_id)

            );

            return {

                id: calificacion.id,

                origen: "grades",

                categoria: "grade",

                titulo: calificacion.title,

                descripcion: calificacion.description || "",

                materiaId: periodo
                    ? Number(periodo.subject_id)
                    : null,

                inicio: convertirFechaLocal(
                    calificacion.evaluation_date
                ),

                fin: null,

                ubicacion: "",

                diaCompleto: true,

                completada: false,

                datosOriginales: calificacion

            };

        });

}


// COMPARAR ACTIVIDADES //

function compararActividades(a, b) {

    const diferencia = a.inicio.getTime() - b.inicio.getTime();

    if (diferencia !== 0) {

        return diferencia;

    }

    return a.titulo.localeCompare(b.titulo, "es");

}


// OBTENER NOMBRE DE MATERIA //

function obtenerNombreMateria(idMateria) {

    if (idMateria === null || idMateria === undefined) {

        return "Sin materia asociada";

    }

    const materia = materias.find(elemento =>

        Number(elemento.id) === Number(idMateria)

    );

    return materia?.name || "Materia no disponible";

}


// RENDERIZAR SELECTORES DE MATERIAS //

function renderizarSelectoresMaterias() {

    const filtro = document.getElementById("subject-filter");

    const selector = document.getElementById("event-subject");

    const filtroAnterior = filtro.value;

    filtro.replaceChildren();

    selector.replaceChildren();

    filtro.append(

        crearOpcion("all", "Todas las materias"),

        crearOpcion("none", "Sin materia asociada")

    );

    selector.appendChild(

        crearOpcion("", "Sin materia asociada")

    );

    materias.forEach(materia => {

        filtro.appendChild(

            crearOpcion(materia.id, materia.name)

        );

        selector.appendChild(

            crearOpcion(materia.id, materia.name)

        );

    });

    const existeFiltro = Array.from(filtro.options).some(opcion =>

        opcion.value === filtroAnterior

    );

    filtro.value = existeFiltro ? filtroAnterior : "all";

}


// CREAR OPCIONES //

function crearOpcion(valor, texto) {

    const opcion = document.createElement("option");

    opcion.value = valor;

    opcion.textContent = texto;

    return opcion;

}


// APLICAR FILTROS //

function aplicarFiltros() {

    const actividad =
        document.getElementById("activity-filter").value;

    const tipo =
        document.getElementById("event-type-filter");

    if (actividad === "tasks" || actividad === "grades") {

        tipo.value = "all";

        tipo.disabled = true;

    } else {

        tipo.disabled = false;

    }

    actualizarInterfaz();

}


// LIMPIAR FILTROS //

function limpiarFiltros() {

    document.getElementById("subject-filter").value = "all";

    document.getElementById("activity-filter").value = "all";

    document.getElementById("event-type-filter").value = "all";

    aplicarFiltros();

}


// OBTENER ACTIVIDADES FILTRADAS //

function obtenerActividadesFiltradas() {

    const materia =
        document.getElementById("subject-filter").value;

    const origen =
        document.getElementById("activity-filter").value;

    const tipo =
        document.getElementById("event-type-filter").value;

    return actividades.filter(actividad => {

        const coincideMateria =

            materia === "all" ||

            (materia === "none" && actividad.materiaId === null) ||

            (String(actividad.materiaId) === materia);

        const coincideOrigen =

            origen === "all" ||

            actividad.origen === origen;

        const coincideTipo =

            tipo === "all" ||

            (

                actividad.origen === "events" &&

                actividad.categoria === tipo

            );

        return coincideMateria &&
            coincideOrigen &&
            coincideTipo;

    });

}


// ACTUALIZAR INTERFAZ //

function actualizarInterfaz() {

    fechaActual = new Date();

    actualizarEstadisticas();

    renderizarCalendario();

    renderizarAgenda();

    renderizarProximasActividades();

    actualizarBotones();

    actualizarIconos();

}


// ACTUALIZAR ESTADISTICAS //

function actualizarEstadisticas() {

    const filtradas = obtenerActividadesFiltradas();

    const inicioMes = new Date(

        mesVisible.getFullYear(),

        mesVisible.getMonth(),

        1

    );

    const finMes = new Date(

        mesVisible.getFullYear(),

        mesVisible.getMonth() + 1,

        1

    );

    const eventosMes = filtradas.filter(actividad =>

        actividad.origen === "events" &&

        actividadCoincideRango(
            actividad,
            inicioMes,
            finMes
        )

    );

    const actividadesHoy = obtenerActividadesDia(

        fechaActual,

        filtradas

    );

    const proximas = obtenerProximasActividades(filtradas);

    const tareasPendientes = filtradas.filter(actividad =>

        actividad.origen === "tasks" &&

        !actividad.completada

    );

    document.getElementById("month-events-count").textContent =
        eventosMes.length;

    document.getElementById("upcoming-events-count").textContent =
        proximas.length;

    document.getElementById("today-events-count").textContent =
        actividadesHoy.length;

    document.getElementById("pending-tasks-count").textContent =
        tareasPendientes.length;

}


// CAMBIAR MES //

function cambiarMes(direccion) {

    mesVisible = new Date(

        mesVisible.getFullYear(),

        mesVisible.getMonth() + direccion,

        1

    );

    const hoy = new Date();

    const esMesActual =

        mesVisible.getFullYear() === hoy.getFullYear() &&

        mesVisible.getMonth() === hoy.getMonth();

    fechaSeleccionada = esMesActual

        ? obtenerInicioDia(hoy)

        : new Date(

            mesVisible.getFullYear(),

            mesVisible.getMonth(),

            1

        );

    actualizarInterfaz();

}


// REGRESAR AL DIA ACTUAL //

function regresarHoy() {

    fechaActual = new Date();

    mesVisible = new Date(

        fechaActual.getFullYear(),

        fechaActual.getMonth(),

        1

    );

    fechaSeleccionada = obtenerInicioDia(fechaActual);

    actualizarInterfaz();

}


// SELECCIONAR FECHA //

function seleccionarFecha(fecha) {

    fechaSeleccionada = obtenerInicioDia(fecha);

    mesVisible = new Date(

        fecha.getFullYear(),

        fecha.getMonth(),

        1

    );

    actualizarInterfaz();

    const boton = document.querySelector(

        `.calendar-day[data-date="${obtenerClaveFecha(fecha)}"]`

    );

    boton?.focus({ preventScroll: true });

}


// RENDERIZAR CALENDARIO MENSUAL //

function renderizarCalendario() {

    const contenedor =
        document.getElementById("calendar-days");

    const titulo =
        document.getElementById("calendar-month-title");

    contenedor.replaceChildren();

    titulo.textContent = new Intl.DateTimeFormat("es-CO", {

        month: "long",

        year: "numeric"

    }).format(mesVisible);

    const anio = mesVisible.getFullYear();

    const mes = mesVisible.getMonth();

    const primerDia = new Date(anio, mes, 1);

    const ultimoDia = new Date(anio, mes + 1, 0);

    const desplazamiento = (primerDia.getDay() + 6) % 7;

    const cantidadDias = ultimoDia.getDate();

    const cantidadCeldas = Math.ceil(

        (desplazamiento + cantidadDias) / 7

    ) * 7;

    const filtradas = obtenerActividadesFiltradas();

    const fragmento = document.createDocumentFragment();

    for (let indice = 0; indice < cantidadCeldas; indice++) {

        const fecha = new Date(

            anio,

            mes,

            indice - desplazamiento + 1

        );

        fragmento.appendChild(

            crearCeldaCalendario(fecha, filtradas)

        );

    }

    contenedor.appendChild(fragmento);

}


// CREAR CELDA DEL CALENDARIO //

function crearCeldaCalendario(fecha, filtradas) {

    const actividadesDia = obtenerActividadesDia(

        fecha,

        filtradas

    );

    const celda = crearElemento(

        "button",

        "calendar-day"

    );

    celda.type = "button";

    celda.dataset.date = obtenerClaveFecha(fecha);

    const fueraDelMes =

        fecha.getMonth() !== mesVisible.getMonth() ||

        fecha.getFullYear() !== mesVisible.getFullYear();

    const esHoy = mismaFecha(fecha, fechaActual);

    const seleccionada = mismaFecha(

        fecha,

        fechaSeleccionada

    );

    celda.classList.toggle("outside-month", fueraDelMes);

    celda.classList.toggle("today", esHoy);

    celda.classList.toggle("selected", seleccionada);

    celda.setAttribute(

        "aria-pressed",

        String(seleccionada)

    );

    celda.setAttribute(

        "aria-label",

        `${formatearFechaCompleta(fecha)}, ` +

        `${actividadesDia.length} actividades`

    );

    if (esHoy) {

        celda.setAttribute("aria-current", "date");

    }


    // ENCABEZADO DEL DIA //

    const encabezado = crearElemento(

        "span",

        "calendar-day-header"

    );

    encabezado.appendChild(

        crearElemento(

            "span",

            "calendar-day-number",

            fecha.getDate()

        )

    );

    if (actividadesDia.length > 0) {

        encabezado.appendChild(

            crearElemento(

                "span",

                "calendar-day-count",

                actividadesDia.length

            )

        );

    }


    // ACTIVIDADES DEL DIA //

    const listado = crearElemento(

        "span",

        "calendar-day-activities"

    );

    actividadesDia.slice(0, 3).forEach(actividad => {

        listado.appendChild(

            crearActividadCalendario(actividad)

        );

    });

    if (actividadesDia.length > 3) {

        listado.appendChild(

            crearElemento(

                "span",

                "calendar-day-more",

                `+${actividadesDia.length - 3} más`

            )

        );

    }

    celda.append(encabezado, listado);

    celda.addEventListener("click", () => {

        seleccionarFecha(fecha);

    });

    return celda;

}


// CREAR ACTIVIDAD DENTRO DEL CALENDARIO //

function crearActividadCalendario(actividad) {

    const elemento = crearElemento(

        "span",

        `calendar-day-event ${actividad.categoria}`

    );

    elemento.classList.toggle(

        "completed",

        actividad.completada

    );

    elemento.title = actividad.titulo;

    elemento.append(

        crearIcono(

            TIPOS_ACTIVIDAD[actividad.categoria].icono

        ),

        crearElemento(

            "span",

            "",

            actividad.titulo

        )

    );

    return elemento;

}


// OBTENER ACTIVIDADES DE UN DIA //

function obtenerActividadesDia(fecha, listado = actividades) {

    const inicio = obtenerInicioDia(fecha);

    const fin = sumarDias(inicio, 1);

    return listado.filter(actividad =>

        actividadCoincideRango(actividad, inicio, fin)

    ).sort(compararActividades);

}


// VERIFICAR ACTIVIDADES DENTRO DE UN RANGO //

function actividadCoincideRango(actividad, inicio, fin) {

    if (

        actividad.fin instanceof Date &&

        !Number.isNaN(actividad.fin.getTime()) &&

        actividad.fin > actividad.inicio

    ) {

        return actividad.inicio < fin &&

            actividad.fin > inicio;

    }

    return actividad.inicio >= inicio &&

        actividad.inicio < fin;

}


// RENDERIZAR AGENDA DIARIA //

function renderizarAgenda() {

    const contenedor =
        document.getElementById("calendar-agenda-list");

    const estadoVacio =
        document.getElementById("calendar-agenda-empty");

    const filtradas = obtenerActividadesFiltradas();

    const actividadesDia = obtenerActividadesDia(

        fechaSeleccionada,

        filtradas

    );

    document.getElementById("selected-date-title").textContent =
        "Actividades del día";

    document.getElementById("selected-date-day").textContent =
        String(fechaSeleccionada.getDate()).padStart(2, "0");

    document.getElementById("selected-date-weekday").textContent =

        new Intl.DateTimeFormat("es-CO", {

            weekday: "long"

        }).format(fechaSeleccionada);

    document.getElementById("selected-date-month").textContent =

        new Intl.DateTimeFormat("es-CO", {

            month: "long",

            year: "numeric"

        }).format(fechaSeleccionada);

    document.getElementById("selected-date-count").textContent =
        actividadesDia.length;

    contenedor.replaceChildren();

    contenedor.hidden = actividadesDia.length === 0;

    estadoVacio.hidden = actividadesDia.length > 0;

    if (actividadesDia.length === 0) {

        document.getElementById(
            "calendar-agenda-empty-message"
        ).textContent =

            "No hay actividades para esta fecha " +

            "con los filtros seleccionados.";

        return;

    }

    actividadesDia.forEach(actividad => {

        contenedor.appendChild(

            crearActividadAgenda(actividad)

        );

    });

}


// CREAR ACTIVIDAD DE LA AGENDA //

function crearActividadAgenda(actividad) {

    const tarjeta = crearElemento(

        "button",

        `calendar-agenda-item ${actividad.categoria}`

    );

    tarjeta.type = "button";

    tarjeta.classList.toggle(

        "completed",

        actividad.completada

    );

    const icono = crearElemento(

        "span",

        "calendar-activity-icon"

    );

    icono.appendChild(

        crearIcono(

            TIPOS_ACTIVIDAD[actividad.categoria].icono

        )

    );

    const informacion = crearInformacionActividad(

        actividad,

        fechaSeleccionada

    );

    const flecha = crearElemento(

        "span",

        "calendar-activity-arrow"

    );

    flecha.appendChild(crearIcono("chevron-right"));

    tarjeta.append(icono, informacion, flecha);

    tarjeta.addEventListener("click", () => {

        abrirModalActividad(actividad);

    });

    return tarjeta;

}


// CREAR INFORMACION DE ACTIVIDAD //

function crearInformacionActividad(actividad, fechaReferencia = null) {

    const informacion = crearElemento(

        "span",

        "calendar-activity-info"

    );

    const titulo = crearElemento(

        "strong",

        "calendar-activity-title",

        actividad.titulo

    );

    const materia = crearElemento(

        "span",

        "calendar-activity-subject",

        obtenerNombreMateria(actividad.materiaId)

    );

    const horario = crearElemento(

        "span",

        "calendar-activity-time"

    );

    horario.append(

        crearIcono("clock"),

        crearElemento(

            "span",

            "",

            formatearHorarioActividad(

                actividad,

                fechaReferencia

            )

        )

    );

    const tipo = crearElemento(

        "span",

        "calendar-activity-type",

        TIPOS_ACTIVIDAD[actividad.categoria].nombre

    );

    informacion.append(

        titulo,

        materia,

        horario,

        tipo

    );

    return informacion;

}


// OBTENER PROXIMAS ACTIVIDADES //

function obtenerProximasActividades(listado = actividades) {

    const inicio = obtenerInicioDia(new Date());

    const fin = sumarDias(inicio, 7);

    return listado.filter(actividad =>

        !actividad.completada &&

        actividadCoincideRango(actividad, inicio, fin)

    ).sort(compararActividades);

}


// RENDERIZAR PROXIMAS ACTIVIDADES //

function renderizarProximasActividades() {

    const contenedor =
        document.getElementById("calendar-upcoming-list");

    const estadoVacio =
        document.getElementById("calendar-upcoming-empty");

    const proximas = obtenerProximasActividades(

        obtenerActividadesFiltradas()

    );

    contenedor.replaceChildren();

    contenedor.hidden = proximas.length === 0;

    estadoVacio.hidden = proximas.length > 0;

    proximas.forEach(actividad => {

        contenedor.appendChild(

            crearProximaActividad(actividad)

        );

    });

}


// CREAR TARJETA DE PROXIMA ACTIVIDAD //

function crearProximaActividad(actividad) {

    const tarjeta = crearElemento(

        "button",

        `calendar-upcoming-item ${actividad.categoria}`

    );

    tarjeta.type = "button";

    const fecha = crearElemento(

        "span",

        "calendar-upcoming-date"

    );

    const hoy = obtenerInicioDia(new Date());

    const fechaMostrar = actividad.inicio < hoy

        ? hoy

        : actividad.inicio;

    fecha.append(

        crearElemento(

            "strong",

            "",

            String(fechaMostrar.getDate()).padStart(2, "0")

        ),

        crearElemento(

            "span",

            "",

            new Intl.DateTimeFormat("es-CO", {

                month: "short"

            }).format(fechaMostrar)

        )

    );

    const informacion = crearInformacionActividad(

        actividad,

        fechaMostrar

    );

    const flecha = crearElemento(

        "span",

        "calendar-activity-arrow"

    );

    flecha.appendChild(crearIcono("chevron-right"));

    tarjeta.append(fecha, informacion, flecha);

    tarjeta.addEventListener("click", () => {

        abrirModalActividad(actividad);

    });

    return tarjeta;

}


// ABRIR MODAL DE EVENTO //

function abrirModalEvento(evento = null) {

    if (!datosCargados || operacionEnCurso) {

        return;

    }

    const formulario =
        document.getElementById("event-form");

    formulario.reset();

    limpiarMensaje("event-form-message");

    document.getElementById("event-id").value =
        evento?.id ?? "";

    document.getElementById("event-modal-title").textContent =
        evento ? "Editar evento" : "Nuevo evento";

    document.getElementById("event-title").value =
        evento?.title ?? "";

    document.getElementById("event-type").value =
        evento?.event_type ?? "";

    document.getElementById("event-location").value =
        evento?.location ?? "";

    document.getElementById("event-description").value =
        evento?.description ?? "";

    const materiaFiltro =
        document.getElementById("subject-filter").value;

    document.getElementById("event-subject").value = evento

        ? evento.subject_id ?? ""

        : (

            materiaFiltro !== "all" &&

            materiaFiltro !== "none"

                ? materiaFiltro

                : ""

        );


    // FECHA Y HORA DE INICIO //

    const inicio = evento

        ? new Date(evento.start_at)

        : new Date(

            fechaSeleccionada.getFullYear(),

            fechaSeleccionada.getMonth(),

            fechaSeleccionada.getDate(),

            8,

            0

        );

    document.getElementById("event-start-date").value =
        obtenerClaveFecha(inicio);

    document.getElementById("event-start-time").value =
        obtenerHoraInput(inicio);


    // FECHA Y HORA DE FINALIZACION //

    const fin = evento?.end_at

        ? new Date(evento.end_at)

        : null;

    document.getElementById("event-end-date").value = fin

        ? obtenerClaveFecha(fin)

        : "";

    document.getElementById("event-end-time").value = fin

        ? obtenerHoraInput(fin)

        : "";

    document.getElementById("event-modal").showModal();

    document.getElementById("event-title").focus();

    actualizarIconos();

}


// CERRAR MODAL DE EVENTO //

function cerrarModalEvento() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("event-modal").close();

}


// GUARDAR EVENTO //

async function guardarEvento(evento) {

    evento.preventDefault();

    if (operacionEnCurso) {

        return;

    }

    limpiarMensaje("event-form-message");

    const id =
        document.getElementById("event-id").value;

    const titulo =
        document.getElementById("event-title").value.trim();

    const materia =
        document.getElementById("event-subject").value;

    const tipo =
        document.getElementById("event-type").value;

    const fechaInicio =
        document.getElementById("event-start-date").value;

    const horaInicio =
        document.getElementById("event-start-time").value;

    const fechaFin =
        document.getElementById("event-end-date").value;

    const horaFin =
        document.getElementById("event-end-time").value;

    const ubicacion =
        document.getElementById("event-location").value.trim();

    const descripcion =
        document.getElementById("event-description").value.trim();


    // VALIDAR TITULO //

    if (!titulo || titulo.length > 150) {

        mostrarMensaje(

            "event-form-message",

            "El nombre del evento es obligatorio y debe " +

            "tener máximo 150 caracteres.",

            "error"

        );

        return;

    }


    // VALIDAR TIPO DE EVENTO //

    const tiposPermitidos = [

        "exam",

        "meeting",

        "conference",

        "reminder",

        "personal",

        "other"

    ];

    if (!tiposPermitidos.includes(tipo)) {

        mostrarMensaje(

            "event-form-message",

            "Selecciona un tipo de evento válido.",

            "error"

        );

        return;

    }


    // VALIDAR FECHA Y HORA DE INICIO //

    if (!fechaInicio || !horaInicio) {

        mostrarMensaje(

            "event-form-message",

            "La fecha y hora de inicio son obligatorias.",

            "error"

        );

        return;

    }

    const inicio = construirFechaHora(

        fechaInicio,

        horaInicio

    );

    if (!inicio) {

        mostrarMensaje(

            "event-form-message",

            "La fecha de inicio no es válida.",

            "error"

        );

        return;

    }


    // VALIDAR FECHA Y HORA DE FINALIZACION //

    if (Boolean(fechaFin) !== Boolean(horaFin)) {

        mostrarMensaje(

            "event-form-message",

            "Debes completar tanto la fecha como la hora " +

            "de finalización, o dejar ambas vacías.",

            "error"

        );

        return;

    }

    let fin = null;

    if (fechaFin && horaFin) {

        fin = construirFechaHora(fechaFin, horaFin);

        if (!fin || fin <= inicio) {

            mostrarMensaje(

                "event-form-message",

                "La finalización debe ser posterior al inicio.",

                "error"

            );

            return;

        }

    }


    // DATOS DEL EVENTO //

    const datos = {

        subject_id: materia ? Number(materia) : null,

        title: titulo,

        description: descripcion || null,

        start_at: inicio.toISOString(),

        end_at: fin ? fin.toISOString() : null,

        event_type: tipo,

        location: ubicacion || null

    };

    cambiarEstadoOperacion(true, "save-event-button");

    try {

        // ENVIAR DATOS A LA API EN FORMATO JSON //

        await apiRequest(

            id ? `/eventos/${id}` : "/eventos",

            {

                method: id ? "PUT" : "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(datos)

            }

        );


        // CERRAR MODAL //

        document.getElementById("event-modal").close();


        // MOSTRAR FECHA DEL EVENTO //

        fechaSeleccionada = obtenerInicioDia(inicio);

        mesVisible = new Date(

            inicio.getFullYear(),

            inicio.getMonth(),

            1

        );


        // ACTUALIZAR DATOS //

        const actualizado = await cargarDatosCalendario();

        if (actualizado) {

            mostrarMensaje(

                "calendar-message",

                id

                    ? "Evento actualizado correctamente."

                    : "Evento registrado correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "calendar-message",

                "El evento fue guardado, pero no se pudieron " +

                "actualizar los datos. Recarga la página.",

                "error"

            );

        }

    } catch (error) {

        mostrarMensaje(

            "event-form-message",

            obtenerMensajeError(error),

            "error"

        );

    } finally {

        cambiarEstadoOperacion(false, "save-event-button");

    }

}


// ABRIR MODAL DE DETALLES //

function abrirModalActividad(actividad) {

    if (operacionEnCurso) {

        return;

    }

    actividadSeleccionada = actividad;

    const tipo = TIPOS_ACTIVIDAD[actividad.categoria];

    const icono =
        document.getElementById("activity-detail-icon");

    icono.className =

        `activity-detail-icon ${actividad.categoria}`;

    icono.replaceChildren(crearIcono(tipo.icono));

    document.getElementById("activity-detail-type").textContent =
        tipo.nombre;

    document.getElementById("activity-detail-title").textContent =
        actividad.titulo;

    document.getElementById("activity-detail-subject").textContent =
        obtenerNombreMateria(actividad.materiaId);

    document.getElementById("activity-detail-start").textContent =

        actividad.diaCompleto

            ? formatearFechaCompleta(actividad.inicio)

            : formatearFechaHora(actividad.inicio);

    document.getElementById("activity-detail-description").textContent =

        actividad.descripcion || "Sin descripción.";


    // FINALIZACION //

    document.getElementById("activity-detail-end-row").hidden =
        !actividad.fin;

    document.getElementById("activity-detail-end").textContent =

        actividad.fin

            ? formatearFechaHora(actividad.fin)

            : "";


    // UBICACION //

    document.getElementById("activity-detail-location-row").hidden =
        !actividad.ubicacion;

    document.getElementById("activity-detail-location").textContent =
        actividad.ubicacion;


    // ESTADO DE LA ACTIVIDAD //

    actualizarEstadoActividad(actividad);


    // ACCIONES DISPONIBLES //

    const esEvento = actividad.origen === "events";

    document.getElementById("edit-activity-button").hidden =
        !esEvento;

    document.getElementById("delete-activity-button").hidden =
        !esEvento;

    const enlace =
        document.getElementById("open-activity-module");

    enlace.hidden = esEvento;

    if (actividad.origen === "tasks") {

        enlace.href = "tasks.html";

        enlace.querySelector("span").textContent =
            "Ir a Tareas";

    } else if (actividad.origen === "grades") {

        enlace.href = "grades.html";

        enlace.querySelector("span").textContent =
            "Ir a Calificaciones";

    } else {

        enlace.removeAttribute("href");

    }

    document.getElementById("activity-modal").showModal();

    actualizarIconos();

}


// ACTUALIZAR ESTADO DE ACTIVIDAD //

function actualizarEstadoActividad(actividad) {

    const fila =
        document.getElementById("activity-detail-status-row");

    const estado =
        document.getElementById("activity-detail-status");

    fila.hidden = actividad.origen === "events";

    if (actividad.origen === "tasks") {

        estado.textContent = actividad.completada

            ? "Completada"

            : "Pendiente";

    } else if (actividad.origen === "grades") {

        const nota = actividad.datosOriginales.score;

        const calificada =

            nota !== null &&

            nota !== undefined;

        estado.textContent = calificada

            ? `Calificada: ${Number(nota).toFixed(2)} / 5.0`

            : "Pendiente de calificación";

    } else {

        estado.textContent = "";

    }

}


// CERRAR MODAL DE ACTIVIDAD //

function cerrarModalActividad() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("activity-modal").close();

    actividadSeleccionada = null;

}


// EDITAR ACTIVIDAD SELECCIONADA //

function editarActividadSeleccionada() {

    if (

        !actividadSeleccionada ||

        actividadSeleccionada.origen !== "events" ||

        operacionEnCurso

    ) {

        return;

    }

    const evento = actividadSeleccionada.datosOriginales;

    cerrarModalActividad();

    abrirModalEvento(evento);

}


// ELIMINAR ACTIVIDAD SELECCIONADA //

function eliminarActividadSeleccionada() {

    if (

        !actividadSeleccionada ||

        actividadSeleccionada.origen !== "events" ||

        operacionEnCurso

    ) {

        return;

    }

    const evento = actividadSeleccionada.datosOriginales;

    cerrarModalActividad();

    abrirModalEliminar(evento);

}


// ABRIR MODAL DE ELIMINACION //

function abrirModalEliminar(evento) {

    if (operacionEnCurso) {

        return;

    }

    eventoEliminar = evento;

    limpiarMensaje("delete-event-message");

    document.getElementById(

        "delete-event-modal-message"

    ).textContent =

        `¿Estás seguro de eliminar "${evento.title}"? ` +

        "Esta acción no se puede deshacer.";

    document.getElementById("delete-event-modal").showModal();

    document.getElementById("cancel-delete-event-button").focus();

    actualizarIconos();

}


// CERRAR MODAL DE ELIMINACION //

function cerrarModalEliminar() {

    if (operacionEnCurso) {

        return;

    }

    eventoEliminar = null;

    document.getElementById("delete-event-modal").close();

}


// ELIMINAR EVENTO //

async function eliminarEvento() {

    if (!eventoEliminar || operacionEnCurso) {

        return;

    }

    limpiarMensaje("delete-event-message");

    const id = eventoEliminar.id;

    cambiarEstadoOperacion(

        true,

        "confirm-delete-event-button"

    );

    try {

        await apiRequest(`/eventos/${id}`, {

            method: "DELETE"

        });

        document.getElementById("delete-event-modal").close();

        eventoEliminar = null;

        const actualizado = await cargarDatosCalendario();

        if (actualizado) {

            mostrarMensaje(

                "calendar-message",

                "Evento eliminado correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "calendar-message",

                "El evento fue eliminado, pero no se pudo " +

                "actualizar el calendario. Recarga la página.",

                "error"

            );

        }

    } catch (error) {

        mostrarMensaje(

            "delete-event-message",

            obtenerMensajeError(error),

            "error"

        );

    } finally {

        cambiarEstadoOperacion(

            false,

            "confirm-delete-event-button"

        );

    }

}


// OBTENER INICIO DEL DIA //

function obtenerInicioDia(fecha) {

    return new Date(

        fecha.getFullYear(),

        fecha.getMonth(),

        fecha.getDate()

    );

}


// SUMAR DIAS A UNA FECHA //

function sumarDias(fecha, cantidad) {

    const resultado = new Date(fecha);

    resultado.setDate(

        resultado.getDate() + cantidad

    );

    return resultado;

}


// COMPARAR FECHAS //

function mismaFecha(fechaA, fechaB) {

    return obtenerClaveFecha(fechaA) ===

        obtenerClaveFecha(fechaB);

}


// OBTENER CLAVE DE FECHA LOCAL //

function obtenerClaveFecha(fecha) {

    const anio = fecha.getFullYear();

    const mes = String(

        fecha.getMonth() + 1

    ).padStart(2, "0");

    const dia = String(

        fecha.getDate()

    ).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;

}


// CONVERTIR FECHA SIN ZONA HORARIA //

function convertirFechaLocal(valor) {

    if (!valor) {

        return null;

    }

    const partes = valor.split("-");

    if (partes.length !== 3) {

        return null;

    }

    const [anio, mes, dia] = partes.map(Number);

    const fecha = new Date(

        anio,

        mes - 1,

        dia

    );

    if (

        Number.isNaN(fecha.getTime()) ||

        fecha.getFullYear() !== anio ||

        fecha.getMonth() !== mes - 1 ||

        fecha.getDate() !== dia

    ) {

        return null;

    }

    return fecha;

}


// CONSTRUIR FECHA Y HORA LOCAL //

function construirFechaHora(fecha, hora) {

    const fechaLocal = convertirFechaLocal(fecha);

    if (!fechaLocal || !hora) {

        return null;

    }

    const partes = hora.split(":");

    const horas = Number(partes[0]);

    const minutos = Number(partes[1]);

    if (

        partes.length < 2 ||

        !Number.isInteger(horas) ||

        !Number.isInteger(minutos) ||

        horas < 0 ||

        horas > 23 ||

        minutos < 0 ||

        minutos > 59

    ) {

        return null;

    }

    fechaLocal.setHours(

        horas,

        minutos,

        0,

        0

    );

    return fechaLocal;

}


// OBTENER HORA PARA INPUT //

function obtenerHoraInput(fecha) {

    const horas = String(

        fecha.getHours()

    ).padStart(2, "0");

    const minutos = String(

        fecha.getMinutes()

    ).padStart(2, "0");

    return `${horas}:${minutos}`;

}


// FORMATEAR FECHA COMPLETA //

function formatearFechaCompleta(fecha) {

    if (!fecha || Number.isNaN(fecha.getTime())) {

        return "Sin fecha";

    }

    return new Intl.DateTimeFormat("es-CO", {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric"

    }).format(fecha);

}


// FORMATEAR HORA //

function formatearHora(fecha) {

    if (!fecha || Number.isNaN(fecha.getTime())) {

        return "Sin hora";

    }

    return new Intl.DateTimeFormat("es-CO", {

        hour: "2-digit",

        minute: "2-digit",

        hourCycle: "h23"

    }).format(fecha);

}


// FORMATEAR FECHA Y HORA //

function formatearFechaHora(fecha) {

    return `${formatearFechaCompleta(fecha)} · ` +

        formatearHora(fecha);

}


// FORMATEAR HORARIO DE ACTIVIDAD //

function formatearHorarioActividad(

    actividad,

    fechaReferencia = null

) {

    if (actividad.diaCompleto) {

        return "Sin hora específica";

    }

    if (actividad.origen === "tasks") {

        return `Entrega: ${formatearHora(actividad.inicio)}`;

    }

    if (!actividad.fin) {

        return formatearHora(actividad.inicio);

    }

    if (mismaFecha(actividad.inicio, actividad.fin)) {

        return `${formatearHora(actividad.inicio)} - ` +

            formatearHora(actividad.fin);

    }

    if (fechaReferencia) {

        if (mismaFecha(fechaReferencia, actividad.inicio)) {

            return `Desde ${formatearHora(actividad.inicio)}`;

        }

        if (mismaFecha(fechaReferencia, actividad.fin)) {

            return `Hasta ${formatearHora(actividad.fin)}`;

        }

        return "Evento de varios días";

    }

    return "Evento de varios días";

}


// ACTUALIZAR BOTONES //

function actualizarBotones() {

    const cargando = document.querySelector(

        ".calendar-content"

    ).classList.contains("is-loading");

    const deshabilitado =

        !datosCargados ||

        operacionEnCurso ||

        cargando;

    document.getElementById("new-event-button").disabled =
        deshabilitado;

    document.getElementById("add-day-event-button").disabled =
        deshabilitado;

}


// CAMBIAR ESTADO DE CARGA //

function cambiarEstadoCarga(cargando) {

    const contenido =
        document.querySelector(".calendar-content");

    contenido.classList.toggle("is-loading", cargando);

    contenido.setAttribute(

        "aria-busy",

        String(cargando)

    );

    actualizarBotones();

}


// CAMBIAR ESTADO DE OPERACION //

function cambiarEstadoOperacion(estado, idBoton) {

    operacionEnCurso = estado;

    const boton = document.getElementById(idBoton);

    boton.disabled = estado;

    boton.setAttribute(

        "aria-busy",

        String(estado)

    );

    const botonesCerrar = [

        "close-event-modal",

        "cancel-event-button",

        "close-activity-modal",

        "cancel-activity-button",

        "cancel-delete-event-button"

    ];

    botonesCerrar.forEach(id => {

        document.getElementById(id).disabled = estado;

    });

    actualizarBotones();

}


// CREAR ELEMENTOS HTML //

function crearElemento(etiqueta, clase = "", texto = "") {

    const elemento = document.createElement(etiqueta);

    if (clase) {

        elemento.className = clase;

    }

    elemento.textContent = texto;

    return elemento;

}


// CREAR ICONOS //

function crearIcono(nombre) {

    const icono = document.createElement("i");

    icono.setAttribute("data-lucide", nombre);

    icono.setAttribute("aria-hidden", "true");

    return icono;

}


// ACTUALIZAR ICONOS //

function actualizarIconos() {

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


// MOSTRAR MENSAJES //

function mostrarMensaje(id, mensaje, tipo = "") {

    const elemento = document.getElementById(id);

    elemento.classList.remove(

        "success",

        "error"

    );

    elemento.textContent = mensaje;

    if (tipo) {

        elemento.classList.add(tipo);

    }

}


// LIMPIAR MENSAJES //

function limpiarMensaje(id) {

    mostrarMensaje(id, "");

}


// OBTENER MENSAJES DE ERROR //

function obtenerMensajeError(error) {

    if (

        typeof error?.message === "string" &&

        error.message

    ) {

        return error.message;

    }

    return "Ocurrió un error al realizar la operación.";

}
