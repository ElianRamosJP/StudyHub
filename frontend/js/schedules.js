
// VARIABLES GLOBALES //

let horarios = [];
let materias = [];
let horarioSeleccionado = null;
let operacionEnCurso = false;

const DIAS = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
    "Domingo"
];

const COLORES_MATERIAS = [
    "#8B5CF6",
    "#3B82F6",
    "#14B8A6",
    "#F59E0B",
    "#EC4899",
    "#22C55E",
    "#6366F1",
    "#F97316"
];


// INICIALIZACION DE LA PAGINA //

document.addEventListener("DOMContentLoaded", async () => {

    const usuario = await requireAuth();

    if (!usuario) {
        document.getElementById("session-message").textContent =
            "No se pudo verificar la sesión.";
        return;
    }

    mostrarUsuario(usuario);

    inicializarEventos();

    document.getElementById("session-message").hidden = true;

    document.getElementById("app-layout").hidden = false;

    await cargarDatos();

    actualizarIconos();

});


// MOSTRAR INFORMACION DEL USUARIO //

function mostrarUsuario(usuario) {

    const nombre = [
        usuario.first_name,
        usuario.last_name
    ].filter(Boolean).join(" ");

    document.getElementById("user-name").textContent =
        nombre || "Usuario";

    document.getElementById("user-avatar").textContent =
        (usuario.first_name || "U").charAt(0).toUpperCase();

}


// INICIALIZACION DE EVENTOS //

function inicializarEventos() {

    document.getElementById("logout-button")
        .addEventListener("click", logout);

    document.getElementById("new-schedule-button")
        .addEventListener("click", abrirModalRegistro);

    document.getElementById("close-modal-button")
        .addEventListener("click", cerrarModal);

    document.getElementById("cancel-modal-button")
        .addEventListener("click", cerrarModal);

    document.getElementById("schedule-form")
        .addEventListener("submit", guardarHorario);

    document.getElementById("subject-filter")
        .addEventListener("change", filtrarHorarios);

    document.getElementById("day-filter")
        .addEventListener("change", filtrarHorarios);

    document.getElementById("clear-filters-button")
        .addEventListener("click", limpiarFiltros);

    document.getElementById("cancel-delete-button")
        .addEventListener("click", cerrarModalEliminar);

    document.getElementById("confirm-delete-button")
        .addEventListener("click", eliminarHorario);

    document.querySelectorAll(".schedule-modal")
        .forEach(modal => {

            modal.addEventListener("cancel", evento => {

                if (operacionEnCurso) {
                    evento.preventDefault();
                }

            });

        });

}


// CARGAR DATOS DESDE LA API //

async function cargarDatos() {

    try {

        const [respuestaHorarios, respuestaMaterias] =
            await Promise.all([

                apiRequest("/horarios"),

                apiRequest("/materias")

            ]);

        horarios = respuestaHorarios;

        materias = respuestaMaterias;

        actualizarEstadisticas();

        cargarSelectoresMaterias();

        filtrarHorarios();

        document.getElementById("new-schedule-button").disabled =
            materias.length === 0 || operacionEnCurso;

        if (materias.length === 0) {

            mostrarMensaje(
                "Debes registrar una materia antes de crear un horario.",
                "warning"
            );

        }

        return true;

    } catch (error) {

        mostrarMensaje(
            "No se pudieron cargar los datos: " + error.message,
            "error"
        );

        return false;

    }

}


// ACTUALIZAR ICONOS //

function actualizarIconos() {

    if (window.lucide) {
        window.lucide.createIcons();
    }

}


// OBTENER MATERIA //

function obtenerMateria(id) {

    return materias.find(
        materia => Number(materia.id) === Number(id)
    );

}


// OBTENER NOMBRE DE MATERIA //

function obtenerNombreMateria(id) {

    return obtenerMateria(id)?.name || "Materia no disponible";

}


// OBTENER COLOR DE MATERIA //

function obtenerColorMateria(id) {

    const indice = Number(id) % COLORES_MATERIAS.length;

    return COLORES_MATERIAS[indice] || COLORES_MATERIAS[0];

}


// OBTENER DIA ACTUAL //

function obtenerDiaActual() {

    const dia = new Date().getDay();

    return dia === 0 ? 7 : dia;

}


// OBTENER NOMBRE DEL DIA //

function obtenerNombreDia(dia) {

    return DIAS[Number(dia) - 1] || "Día desconocido";

}


// CONVERTIR HORAS A MINUTOS //

function convertirAMinutos(hora) {

    const partes = String(hora).split(":");

    const horas = Number(partes[0]);

    const minutos = Number(partes[1]);

    const segundos = Number(partes[2] || 0);

    return horas * 60 + minutos + segundos / 60;

}


// FORMATEAR HORA //

function formatearHora(hora) {

    return String(hora).substring(0, 5);

}


// FORMATEAR DURACION //

function formatearDuracion(minutos) {

    const total = Math.round(minutos);

    const horas = Math.floor(total / 60);

    const restantes = total % 60;

    if (restantes === 0) {
        return `${horas} h`;
    }

    if (horas === 0) {
        return `${restantes} min`;
    }

    return `${horas} h ${restantes} min`;

}


// ACTUALIZAR ESTADISTICAS //

function actualizarEstadisticas() {

    const totalHorarios = horarios.length;

    const totalMinutos = horarios.reduce((total, horario) => {

        const inicio = convertirAMinutos(horario.start_time);

        const fin = convertirAMinutos(horario.end_time);

        return total + (fin - inicio);

    }, 0);

    const materiasProgramadas = new Set(

        horarios.map(horario => horario.subject_id)

    ).size;

    const clasesHoy = horarios.filter(horario =>

        Number(horario.day_of_week) === obtenerDiaActual()

    ).length;

    document.getElementById("total-schedules").textContent =
        totalHorarios;

    document.getElementById("weekly-hours").textContent =
        formatearDuracion(totalMinutos);

    document.getElementById("scheduled-subjects").textContent =
        materiasProgramadas;

    document.getElementById("today-schedules").textContent =
        clasesHoy;

}


// CARGAR SELECTORES DE MATERIAS //

function cargarSelectoresMaterias() {

    const filtro = document.getElementById("subject-filter");

    const selector = document.getElementById("schedule-subject");

    const filtroAnterior = filtro.value;

    const seleccionAnterior = selector.value;

    filtro.replaceChildren();

    selector.replaceChildren();

    filtro.add(new Option("Todas las materias", "all"));

    selector.add(new Option("Selecciona una materia", ""));

    materias.forEach(materia => {

        filtro.add(

            new Option(materia.name, materia.id)

        );

        selector.add(

            new Option(materia.name, materia.id)

        );

    });

    filtro.value = Array.from(filtro.options).some(

        opcion => opcion.value === filtroAnterior

    ) ? filtroAnterior : "all";

    selector.value = Array.from(selector.options).some(

        opcion => opcion.value === seleccionAnterior

    ) ? seleccionAnterior : "";

}


// FILTRAR HORARIOS //

function filtrarHorarios() {

    const materia = document.getElementById("subject-filter").value;

    const dia = document.getElementById("day-filter").value;

    const resultados = horarios.filter(horario => {

        const coincideMateria =

            materia === "all" ||

            Number(horario.subject_id) === Number(materia);

        const coincideDia =

            dia === "all" ||

            Number(horario.day_of_week) === Number(dia);

        return coincideMateria && coincideDia;

    });

    resultados.sort((a, b) => {

        return Number(a.day_of_week) - Number(b.day_of_week)

            || convertirAMinutos(a.start_time)

            - convertirAMinutos(b.start_time)

            || Number(a.id) - Number(b.id);

    });

    renderizarHorarioSemanal(resultados);

    renderizarListado(resultados);

    renderizarLeyenda(resultados);

    actualizarIconos();

}


// LIMPIAR FILTROS //

function limpiarFiltros() {

    document.getElementById("subject-filter").value = "all";

    document.getElementById("day-filter").value = "all";

    filtrarHorarios();

}


// CALCULAR RANGO DEL HORARIO //

function calcularRangoHorario() {

    let horaInicio = 7;

    let horaFin = 19;

    horarios.forEach(horario => {

        const inicio = Math.floor(

            convertirAMinutos(horario.start_time) / 60

        );

        const fin = Math.ceil(

            convertirAMinutos(horario.end_time) / 60

        );

        horaInicio = Math.min(horaInicio, inicio);

        horaFin = Math.max(horaFin, fin);

    });

    return {

        inicio: Math.max(0, horaInicio),

        fin: Math.min(24, horaFin)

    };

}


// CREAR ELEMENTO HTML //

function crearElemento(etiqueta, clase = "", texto = "") {

    const elemento = document.createElement(etiqueta);

    if (clase) {
        elemento.className = clase;
    }

    if (texto) {
        elemento.textContent = texto;
    }

    return elemento;

}


// CREAR ICONO //

function crearIcono(nombre) {

    const icono = document.createElement("i");

    icono.setAttribute("data-lucide", nombre);

    icono.setAttribute("aria-hidden", "true");

    return icono;

}


// RENDERIZAR HORARIO SEMANAL //

function renderizarHorarioSemanal(resultados) {

    const contenedor = document.getElementById("weekly-schedule");

    contenedor.replaceChildren();

    const rango = calcularRangoHorario();

    const cantidadHoras = rango.fin - rango.inicio;

    const diaActual = obtenerDiaActual();

    contenedor.style.setProperty(

        "--schedule-hours",

        cantidadHoras

    );

    // ENCABEZADO DE HORAS //

    const esquina = crearElemento(

        "div",

        "schedule-corner",

        "Hora"

    );

    contenedor.appendChild(esquina);

    // ENCABEZADOS DE LOS DIAS //

    DIAS.forEach((dia, indice) => {

        const encabezado = crearElemento(

            "div",

            "schedule-day-header",

            dia

        );

        if (indice + 1 === diaActual) {

            encabezado.classList.add("is-today");

        }

        contenedor.appendChild(encabezado);

    });

    // COLUMNA DE HORAS //

    const columnaHoras = crearElemento(

        "div",

        "schedule-time-column"

    );

    for (let hora = rango.inicio; hora < rango.fin; hora++) {

        const texto = `${String(hora).padStart(2, "0")}:00`;

        const etiqueta = crearElemento(

            "div",

            "schedule-time-label",

            texto

        );

        columnaHoras.appendChild(etiqueta);

    }

    contenedor.appendChild(columnaHoras);

    // COLUMNAS DE LOS DIAS //

    for (let dia = 1; dia <= 7; dia++) {

        const columna = crearElemento(

            "div",

            "schedule-day-column"

        );

        if (dia === diaActual) {

            columna.classList.add("is-today");

        }

        const clasesDelDia = resultados.filter(

            horario => Number(horario.day_of_week) === dia

        );

        clasesDelDia.forEach(horario => {

            const bloque = crearBloqueHorario(

                horario,

                rango.inicio,

                cantidadHoras

            );

            columna.appendChild(bloque);

        });

        contenedor.appendChild(columna);

    }

}


// CREAR BLOQUE DEL HORARIO //

function crearBloqueHorario(horario, horaInicio, cantidadHoras) {

    const bloque = crearElemento(

        "button",

        "schedule-event"

    );

    bloque.type = "button";

    const inicio = convertirAMinutos(horario.start_time);

    const fin = convertirAMinutos(horario.end_time);

    const minutosTotales = cantidadHoras * 60;

    const posicion = (

        (inicio - horaInicio * 60) / minutosTotales

    ) * 100;

    const altura = (

        (fin - inicio) / minutosTotales

    ) * 100;

   bloque.style.top = `${posicion}%`;

   bloque.style.height = `${altura}%`;

   // ADAPTAR BLOQUE SEGUN SU DURACION //

    const duracion = fin - inicio;

        if (duracion < 25) {

           bloque.classList.add("is-mini");

        } else if (duracion < 45) {

       bloque.classList.add("is-compact");

    }

    bloque.style.setProperty(

        "--subject-color",

        obtenerColorMateria(horario.subject_id)

    );

    const nombre = obtenerNombreMateria(horario.subject_id);

    const rangoHoras =

        `${formatearHora(horario.start_time)} - ` +

        `${formatearHora(horario.end_time)}`;

    const titulo = crearElemento(

        "span",

        "schedule-event-title",

        nombre

    );

    const horas = crearElemento(

        "span",

        "schedule-event-time",

        rangoHoras

    );

    bloque.append(titulo, horas);

    if (horario.classroom) {

        const salon = crearElemento(

            "span",

            "schedule-event-classroom",

            horario.classroom

        );

        bloque.appendChild(salon);

    }

    bloque.title = [

        nombre,

        rangoHoras,

        horario.classroom || "Sin salón asignado"

    ].join(" | ");

    bloque.setAttribute(

        "aria-label",

        `Editar ${nombre}, ${obtenerNombreDia(horario.day_of_week)}, ${rangoHoras}`

    );

    bloque.addEventListener("click", () => {

        abrirModalEdicion(horario);

    });

    return bloque;

}


// RENDERIZAR LEYENDA //

function renderizarLeyenda(resultados) {

    const contenedor = document.getElementById("schedule-legend");

    contenedor.replaceChildren();

    const identificadores = new Set(

        resultados.map(horario => horario.subject_id)

    );

    identificadores.forEach(id => {

        const elemento = crearElemento(

            "div",

            "schedule-legend-item"

        );

        const color = crearElemento(

            "span",

            "schedule-legend-color"

        );

        color.style.setProperty(

            "--subject-color",

            obtenerColorMateria(id)

        );

        const nombre = crearElemento(

            "span",

            "",

            obtenerNombreMateria(id)

        );

        elemento.append(color, nombre);

        contenedor.appendChild(elemento);

    });

}


// RENDERIZAR LISTADO DE HORARIOS //

function renderizarListado(resultados) {

    const contenedor = document.getElementById("schedules-list");

    const estadoVacio = document.getElementById("schedules-empty");

    contenedor.replaceChildren();

    estadoVacio.hidden = resultados.length !== 0;

    resultados.forEach(horario => {

        contenedor.appendChild(

            crearTarjetaHorario(horario)

        );

    });

}


// CREAR DETALLE DEL HORARIO //

function crearDetalle(icono, texto) {

    const detalle = crearElemento(

        "span",

        "schedule-detail"

    );

    detalle.append(

        crearIcono(icono),

        crearElemento("span", "", texto)

    );

    return detalle;

}


// CREAR BOTON DE ACCION //

function crearBotonAccion(clase, icono, etiqueta, accion) {

    const boton = crearElemento(

        "button",

        `schedule-action-button ${clase}`

    );

    boton.type = "button";

    boton.title = etiqueta;

    boton.setAttribute("aria-label", etiqueta);

    boton.appendChild(crearIcono(icono));

    boton.addEventListener("click", accion);

    return boton;

}


// CREAR TARJETA DE HORARIO //

function crearTarjetaHorario(horario) {

    const tarjeta = crearElemento(

        "article",

        "schedule-card"

    );

    tarjeta.style.setProperty(

        "--subject-color",

        obtenerColorMateria(horario.subject_id)

    );

    // ICONO //

    const icono = crearElemento(

        "div",

        "schedule-card-icon"

    );

    icono.appendChild(crearIcono("book-open"));

    // INFORMACION //

    const informacion = crearElemento(

        "div",

        "schedule-card-info"

    );

    const titulo = crearElemento(

        "h3",

        "",

        obtenerNombreMateria(horario.subject_id)

    );

    const detalles = crearElemento(

        "div",

        "schedule-card-details"

    );

    detalles.append(

        crearDetalle(

            "calendar-days",

            obtenerNombreDia(horario.day_of_week)

        ),

        crearDetalle(

            "clock",

            `${formatearHora(horario.start_time)} - ${formatearHora(horario.end_time)}`

        ),

        crearDetalle(

            "map-pin",

            horario.classroom || "Sin salón asignado"

        )

    );

    if (Number(horario.day_of_week) === obtenerDiaActual()) {

        const etiqueta = crearElemento(

            "span",

            "schedule-today-badge",

            "Hoy"

        );

        detalles.appendChild(etiqueta);

    }

    informacion.append(titulo, detalles);

    // ACCIONES //

    const acciones = crearElemento(

        "div",

        "schedule-card-actions"

    );

    const editar = crearBotonAccion(

        "edit",

        "pencil",

        "Editar horario",

        () => abrirModalEdicion(horario)

    );

    const eliminar = crearBotonAccion(

        "delete",

        "trash-2",

        "Eliminar horario",

        () => abrirModalEliminar(horario)

    );

    acciones.append(editar, eliminar);

    tarjeta.append(icono, informacion, acciones);

    return tarjeta;

}


// ABRIR MODAL DE REGISTRO //

function abrirModalRegistro() {

    if (operacionEnCurso || materias.length === 0) {
        return;
    }

    horarioSeleccionado = null;

    document.getElementById("schedule-form").reset();

    document.getElementById("schedule-id").value = "";

    document.getElementById("modal-title").textContent =
        "Nuevo horario";

    document.getElementById("schedule-day").value =
        obtenerDiaActual();

    mostrarMensajeFormulario("");

    document.getElementById("schedule-modal").showModal();

    actualizarIconos();

}


// ABRIR MODAL DE EDICION //

function abrirModalEdicion(horario) {

    if (operacionEnCurso) {
        return;
    }

    horarioSeleccionado = horario;

    document.getElementById("modal-title").textContent =
        "Editar horario";

    document.getElementById("schedule-id").value =
        horario.id;

    document.getElementById("schedule-subject").value =
        horario.subject_id;

    document.getElementById("schedule-day").value =
        horario.day_of_week;

    document.getElementById("schedule-start").value =
        formatearHora(horario.start_time);

    document.getElementById("schedule-end").value =
        formatearHora(horario.end_time);

    document.getElementById("schedule-classroom").value =
        horario.classroom || "";

    mostrarMensajeFormulario("");

    document.getElementById("schedule-modal").showModal();

    actualizarIconos();

}


// CERRAR MODAL //

function cerrarModal() {

    if (operacionEnCurso) {
        return;
    }

    document.getElementById("schedule-modal").close();

    document.getElementById("schedule-form").reset();

    horarioSeleccionado = null;

    mostrarMensajeFormulario("");

}


// VERIFICAR CONFLICTOS DE HORARIOS //

function verificarConflicto(datos, id = null) {

    const inicio = convertirAMinutos(datos.start_time);

    const fin = convertirAMinutos(datos.end_time);

    return horarios.find(horario => {

        if (id !== null && Number(horario.id) === Number(id)) {
            return false;
        }

        if (Number(horario.day_of_week) !== datos.day_of_week) {
            return false;
        }

        const inicioExistente = convertirAMinutos(

            horario.start_time

        );

        const finExistente = convertirAMinutos(

            horario.end_time

        );

        return inicio < finExistente

            && fin > inicioExistente;

    });

}


// GUARDAR HORARIO //

async function guardarHorario(evento) {

    evento.preventDefault();

    if (operacionEnCurso) {
        return;
    }

    mostrarMensajeFormulario("");

    const id = document.getElementById("schedule-id").value;

    const subjectId = Number(

        document.getElementById("schedule-subject").value

    );

    const dia = Number(

        document.getElementById("schedule-day").value

    );

    const inicio = document.getElementById("schedule-start").value;

    const fin = document.getElementById("schedule-end").value;

    const salon = document.getElementById(

        "schedule-classroom"

    ).value.trim();

    // VALIDACION DE MATERIA //

    if (!obtenerMateria(subjectId)) {

        mostrarMensajeFormulario(

            "Selecciona una materia válida.",

            "error"

        );

        return;

    }

    // VALIDACION DEL DIA //

    if (!Number.isInteger(dia) || dia < 1 || dia > 7) {

        mostrarMensajeFormulario(

            "Selecciona un día válido.",

            "error"

        );

        return;

    }

    // VALIDACION DE HORAS //

    if (!inicio || !fin) {

        mostrarMensajeFormulario(

            "Debes ingresar la hora de inicio y finalización.",

            "error"

        );

        return;

    }

    if (convertirAMinutos(fin) <= convertirAMinutos(inicio)) {

        mostrarMensajeFormulario(

            "La hora de finalización debe ser posterior a la inicial.",

            "error"

        );

        return;

    }

    // VALIDACION DEL SALON //

    if (salon.length > 50) {

        mostrarMensajeFormulario(

            "El salón no puede superar los 50 caracteres.",

            "error"

        );

        return;

    }

    // DATOS DEL HORARIO //

    const datos = {

        subject_id: subjectId,

        day_of_week: dia,

        start_time: `${inicio}:00`,

        end_time: `${fin}:00`,

        classroom: salon || null

    };

    // VALIDACION DE CONFLICTOS //

    const conflicto = verificarConflicto(

        datos,

        id ? Number(id) : null

    );

    if (conflicto) {

        mostrarMensajeFormulario(

            `Existe un conflicto con ${obtenerNombreMateria(conflicto.subject_id)} ` +

            `de ${formatearHora(conflicto.start_time)} ` +

            `a ${formatearHora(conflicto.end_time)}.`,

            "error"

        );

        return;

    }

    // SOLICITUD A LA API //

    bloquearOperaciones(true);

    try {

        const endpoint = id

            ? `/horarios/${id}`

            : "/horarios";

        const metodo = id ? "PUT" : "POST";

        await apiRequest(endpoint, {

            method: metodo,

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(datos)

        });

        document.getElementById("schedule-modal").close();

        document.getElementById("schedule-form").reset();

        horarioSeleccionado = null;

        const actualizado = await cargarDatos();

        if (actualizado) {

            mostrarMensaje(

                id

                    ? "Horario actualizado correctamente."

                    : "Horario registrado correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "El horario se guardó, pero no se pudo actualizar la vista. Recarga la página.",

                "warning"

            );

        }

    } catch (error) {

        mostrarMensajeFormulario(

            error.message,

            "error"

        );

    } finally {

        bloquearOperaciones(false);

    }

}


// ABRIR MODAL DE ELIMINACION //

function abrirModalEliminar(horario) {

    if (operacionEnCurso) {
        return;
    }

    horarioSeleccionado = horario;

    const nombre = obtenerNombreMateria(horario.subject_id);

    document.getElementById("delete-schedule-message").textContent =

        `¿Deseas eliminar el horario de ${nombre} ` +

        `del día ${obtenerNombreDia(horario.day_of_week)} ` +

        `de ${formatearHora(horario.start_time)} ` +

        `a ${formatearHora(horario.end_time)}?`;

    document.getElementById("delete-modal").showModal();

    actualizarIconos();

}


// CERRAR MODAL DE ELIMINACION //

function cerrarModalEliminar() {

    if (operacionEnCurso) {
        return;
    }

    document.getElementById("delete-modal").close();

    horarioSeleccionado = null;

}


// ELIMINAR HORARIO //

async function eliminarHorario() {

    if (!horarioSeleccionado || operacionEnCurso) {
        return;
    }

    const id = horarioSeleccionado.id;

    bloquearOperaciones(true);

    try {

        await apiRequest(`/horarios/${id}`, {

            method: "DELETE"

        });

        document.getElementById("delete-modal").close();

        horarioSeleccionado = null;

        const actualizado = await cargarDatos();

        if (actualizado) {

            mostrarMensaje(

                "Horario eliminado correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "El horario se eliminó, pero no se pudo actualizar la vista. Recarga la página.",

                "warning"

            );

        }

    } catch (error) {

        document.getElementById("delete-modal").close();

        horarioSeleccionado = null;

        mostrarMensaje(error.message, "error");

    } finally {

        bloquearOperaciones(false);

    }

}


// BLOQUEAR OPERACIONES //

function bloquearOperaciones(estado) {

    operacionEnCurso = estado;

    const botones = [

        "save-schedule-button",

        "confirm-delete-button",

        "cancel-modal-button",

        "close-modal-button",

        "cancel-delete-button"

    ];

    botones.forEach(id => {

        document.getElementById(id).disabled = estado;

    });

    document.getElementById("new-schedule-button").disabled =

        estado || materias.length === 0;

    document.querySelectorAll(

        ".schedule-action-button, .schedule-event"

    ).forEach(boton => {

        boton.disabled = estado;

    });

}


// MOSTRAR MENSAJES GENERALES //

function mostrarMensaje(mensaje, tipo = "") {

    const elemento = document.getElementById("schedules-message");

    elemento.className = "schedules-message";

    elemento.textContent = mensaje;

    if (tipo) {

        elemento.classList.add(tipo);

    }

}


// MOSTRAR MENSAJES DEL FORMULARIO //

function mostrarMensajeFormulario(mensaje, tipo = "") {

    const elemento = document.getElementById(

        "schedule-form-message"

    );

    elemento.className = "schedules-message";

    elemento.textContent = mensaje;

    if (tipo) {

        elemento.classList.add(tipo);

    }

}
