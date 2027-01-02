

// VARIABLES GLOBALES //

let materias = [];
let periodos = [];
let calificaciones = [];
let rendimiento = null;

let materiaSeleccionada = null;
let periodoSeleccionado = null;
let elementoEliminar = null;

let operacionEnCurso = false;
let versionCarga = 0;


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

    await cargarMaterias();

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

    document.getElementById("subject-filter")
        .addEventListener("change", cambiarMateria);

    document.getElementById("new-period-button")
        .addEventListener("click", () => abrirModalPeriodo());

    document.getElementById("new-grade-button")
        .addEventListener("click", () => abrirModalCalificacion());

    document.getElementById("period-form")
        .addEventListener("submit", guardarPeriodo);

    document.getElementById("grade-form")
        .addEventListener("submit", guardarCalificacion);

    document.getElementById("grade-search")
        .addEventListener("input", renderizarCalificaciones);

    document.getElementById("grade-status-filter")
        .addEventListener("change", renderizarCalificaciones);

    document.getElementById("clear-grade-filters")
        .addEventListener("click", limpiarFiltros);

    document.getElementById("close-period-modal")
        .addEventListener("click", cerrarModalPeriodo);

    document.getElementById("cancel-period-button")
        .addEventListener("click", cerrarModalPeriodo);

    document.getElementById("close-grade-modal")
        .addEventListener("click", cerrarModalCalificacion);

    document.getElementById("cancel-grade-button")
        .addEventListener("click", cerrarModalCalificacion);

    document.getElementById("cancel-delete-button")
        .addEventListener("click", cerrarModalEliminar);

    document.getElementById("confirm-delete-button")
        .addEventListener("click", eliminarElemento);

    inicializarModales();

}


// CONFIGURACION DE MODALES //

function inicializarModales() {

    const modales = [

        document.getElementById("period-modal"),
        document.getElementById("grade-modal"),
        document.getElementById("delete-modal")

    ];

    modales.forEach(modal => {

        modal.addEventListener("cancel", evento => {

            if (operacionEnCurso) {

                evento.preventDefault();

            }

        });

    });

}


// CARGAR MATERIAS //

async function cargarMaterias() {

    try {

        cambiarEstadoCarga(true);

        materias = await apiRequest("/materias");

        renderizarSelectorMaterias();

        if (materias.length === 0) {

            limpiarDatos();

            mostrarMensaje(
                "grades-message",
                "Debes registrar una materia antes de crear periodos académicos."
            );

            return;

        }

        materiaSeleccionada = Number(materias[0].id);

        document.getElementById("subject-filter").value =
            String(materiaSeleccionada);

        await cargarDatosMateria();

    } catch (error) {

        mostrarMensaje(
            "grades-message",
            obtenerMensajeError(error),
            "error"
        );

    } finally {

        cambiarEstadoCarga(false);

    }

}


// RENDERIZAR SELECTOR DE MATERIAS //

function renderizarSelectorMaterias() {

    const selector = document.getElementById("subject-filter");

    selector.replaceChildren();

    const opcionInicial = document.createElement("option");

    opcionInicial.value = "";
    opcionInicial.textContent = "Selecciona una materia";

    selector.appendChild(opcionInicial);

    materias.forEach(materia => {

        const opcion = document.createElement("option");

        opcion.value = materia.id;
        opcion.textContent = materia.name;

        selector.appendChild(opcion);

    });

}


// CAMBIAR MATERIA //

async function cambiarMateria() {

    if (operacionEnCurso) {

        return;

    }

    const valor = document.getElementById("subject-filter").value;

    materiaSeleccionada = valor ? Number(valor) : null;

    periodoSeleccionado = null;

    limpiarMensaje("grades-message");

    restablecerFiltros();

    await cargarDatosMateria();

}


// CARGAR DATOS DE LA MATERIA //

async function cargarDatosMateria(conservarPeriodo = false) {

    const cargaActual = ++versionCarga;

    if (!materiaSeleccionada) {

        limpiarDatos();

        cambiarEstadoCarga(false);

        return;

    }

    const idMateria = materiaSeleccionada;

    const periodoAnterior = conservarPeriodo
        ? periodoSeleccionado
        : null;

    limpiarDatos();

    cambiarEstadoCarga(true);

    try {

        const resultados = await Promise.all([

            apiRequest(`/periodos?subject_id=${idMateria}`),

            apiRequest(`/calificaciones?subject_id=${idMateria}`),

            apiRequest(`/calificaciones/resumen/${idMateria}`)

        ]);

        if (cargaActual !== versionCarga) {

            return;

        }

        periodos = resultados[0];

        calificaciones = resultados[1];

        rendimiento = resultados[2];

        const existePeriodo = periodos.some(periodo =>

            Number(periodo.id) === periodoAnterior

        );

        if (existePeriodo) {

            periodoSeleccionado = periodoAnterior;

        } else {

            periodoSeleccionado = periodos.length > 0
                ? Number(periodos[0].id)
                : null;

        }

        actualizarInterfaz();

    } catch (error) {

        if (cargaActual !== versionCarga) {

            return;

        }

        limpiarDatos();

        mostrarMensaje(
            "grades-message",
            obtenerMensajeError(error),
            "error"
        );

    } finally {

        if (cargaActual === versionCarga) {

            cambiarEstadoCarga(false);

        }

    }

}


// ACTUALIZAR INTERFAZ //

function actualizarInterfaz() {

    actualizarEstadisticas();

    actualizarResumenAcademico();

    actualizarPorcentajesPeriodos();

    renderizarPeriodos();

    actualizarDetallePeriodo();

    renderizarCalificaciones();

    actualizarBotones();

    actualizarIconos();

}


// ESTADISTICAS ACADEMICAS //

function actualizarEstadisticas() {

    document.getElementById("current-average").textContent =
        formatearNota(rendimiento?.current_average);

    document.getElementById("total-evaluations").textContent =
        rendimiento?.total_evaluations ?? 0;

    document.getElementById("graded-evaluations").textContent =
        rendimiento?.graded_evaluations ?? 0;

    document.getElementById("pending-evaluations").textContent =
        rendimiento?.pending_evaluations ?? 0;

}


// RESUMEN ACADEMICO //

function actualizarResumenAcademico() {

    document.getElementById("performance-subject-name").textContent =
        rendimiento?.subject_name || "Selecciona una materia";

    document.getElementById("accumulated-score").textContent =
        formatearNota(rendimiento?.accumulated_score);

    document.getElementById("assigned-weight").textContent =
        formatearPorcentaje(rendimiento?.assigned_weight ?? 0);

    document.getElementById("evaluated-weight").textContent =
        formatearPorcentaje(rendimiento?.evaluated_weight ?? 0);

    actualizarEstadoAcademico();

    actualizarProgresoAcademico();

}


// ESTADO ACADEMICO //

function actualizarEstadoAcademico() {

    const elemento = document.getElementById("academic-status");

    elemento.classList.remove(
        "status-complete",
        "status-progress",
        "status-empty"
    );

    if (!rendimiento || rendimiento.total_periods === 0) {

        elemento.textContent = "Sin datos";

        elemento.classList.add("status-empty");

        return;

    }

    if (rendimiento.is_complete) {

        elemento.textContent = "Completado";

        elemento.classList.add("status-complete");

        return;

    }

    elemento.textContent = "En progreso";

    elemento.classList.add("status-progress");

}


// PROGRESO ACADEMICO //

function actualizarProgresoAcademico() {

    const porcentaje = limitarPorcentaje(
        rendimiento?.evaluated_weight ?? 0
    );

    document.getElementById("academic-progress-value").textContent =
        formatearPorcentaje(porcentaje);

    document.getElementById("academic-progress-fill").style.width =
        `${porcentaje}%`;

    document.getElementById("academic-progress-track")
        .setAttribute("aria-valuenow", String(porcentaje));

}


// PORCENTAJES DE PERIODOS //

function actualizarPorcentajesPeriodos() {

    const asignado = Number(rendimiento?.assigned_weight ?? 0);

    const disponible = Math.max(0, 100 - asignado);

    document.getElementById("period-assigned-weight").textContent =
        formatearPorcentaje(asignado);

    document.getElementById("period-available-weight").textContent =
        formatearPorcentaje(disponible);

}


// OBTENER RENDIMIENTO DEL PERIODO //

function obtenerRendimientoPeriodo(idPeriodo) {

    return rendimiento?.periods?.find(periodo =>

        Number(periodo.period_id) === Number(idPeriodo)

    ) || null;

}


// RENDERIZAR PERIODOS //

function renderizarPeriodos() {

    const contenedor = document.getElementById("periods-list");

    const estadoVacio = document.getElementById("periods-empty-state");

    const mensajeVacio = document.getElementById("periods-empty-message");

    contenedor.replaceChildren();

    contenedor.hidden = periodos.length === 0;

    estadoVacio.hidden = periodos.length > 0;

    if (periodos.length === 0) {

        mensajeVacio.textContent = materiaSeleccionada
            ? "Registra el primer periodo académico de esta materia."
            : "Selecciona una materia para comenzar.";

        actualizarIconos();

        return;

    }

    periodos.forEach(periodo => {

        contenedor.appendChild(crearTarjetaPeriodo(periodo));

    });

    actualizarIconos();

}


// CREAR TARJETA DE PERIODO //

function crearTarjetaPeriodo(periodo) {

    const resumen = obtenerRendimientoPeriodo(periodo.id);

    const seleccionado =
        Number(periodo.id) === periodoSeleccionado;

    const tarjeta = crearElemento("article", "period-card");

    if (seleccionado) {

        tarjeta.classList.add("active");

    }


    // ENCABEZADO //

    const encabezado = crearElemento("div", "period-card-header");

    const titulo = crearElemento(
        "h3",
        "period-card-title",
        periodo.name
    );

    const porcentaje = crearElemento(
        "span",
        "period-weight-badge",
        formatearPorcentaje(periodo.weight)
    );

    encabezado.append(titulo, porcentaje);


    // FECHAS //

    const fechas = crearElemento("div", "period-card-dates");

    fechas.append(

        crearIcono("calendar-days"),

        crearElemento(
            "span",
            "",
            formatearRangoFechas(
                periodo.start_date,
                periodo.end_date
            )
        )

    );


    // PROMEDIO //

    const promedio = crearElemento("div", "period-average");

    promedio.append(

        crearElemento("span", "", "Promedio actual"),

        crearElemento(
            "strong",
            "",
            formatearNota(resumen?.current_average)
        )

    );


    // PROGRESO //

    const progreso = crearElemento("div", "period-card-progress");

    const informacion = crearElemento("div", "period-progress-info");

    const pesoEvaluado = limitarPorcentaje(
        resumen?.evaluated_weight ?? 0
    );

    informacion.append(

        crearElemento(
            "span",
            "",
            `${formatearPorcentaje(pesoEvaluado)} evaluado`
        ),

        crearElemento(
            "span",
            "",
            `${resumen?.graded_evaluations ?? 0}/${resumen?.total_evaluations ?? 0}`
        )

    );

    const barra = crearElemento("div", "grade-progress-track");

    barra.setAttribute("role", "progressbar");

    barra.setAttribute(
        "aria-label",
        `Progreso de ${periodo.name}`
    );

    barra.setAttribute("aria-valuemin", "0");

    barra.setAttribute("aria-valuemax", "100");

    barra.setAttribute("aria-valuenow", String(pesoEvaluado));

    const relleno = crearElemento("div", "grade-progress-fill");

    relleno.style.width = `${pesoEvaluado}%`;

    barra.appendChild(relleno);

    progreso.append(informacion, barra);


    // ACCIONES //

    const footer = crearElemento("div", "period-card-footer");

    const botonSeleccionar = crearElemento(
        "button",
        "period-select-button"
    );

    botonSeleccionar.type = "button";

    botonSeleccionar.setAttribute(
        "aria-pressed",
        String(seleccionado)
    );

    botonSeleccionar.append(

        crearIcono(seleccionado ? "circle-check" : "arrow-right"),

        crearElemento(
            "span",
            "",
            seleccionado ? "Seleccionado" : "Ver evaluaciones"
        )

    );

    botonSeleccionar.addEventListener("click", () => {

        seleccionarPeriodo(periodo.id);

    });

    const acciones = crearElemento("div", "grade-actions");

    acciones.append(

        crearBotonAccion(
            "pencil",
            "Editar periodo",
            "edit",
            () => abrirModalPeriodo(periodo)
        ),

        crearBotonAccion(
            "trash-2",
            "Eliminar periodo",
            "delete",
            () => abrirModalEliminar("periodo", periodo)
        )

    );

    footer.append(botonSeleccionar, acciones);

    tarjeta.append(
        encabezado,
        fechas,
        promedio,
        progreso,
        footer
    );

    return tarjeta;

}


// SELECCIONAR PERIODO //

function seleccionarPeriodo(idPeriodo) {

    if (operacionEnCurso) {

        return;

    }

    periodoSeleccionado = Number(idPeriodo);

    restablecerFiltros();

    renderizarPeriodos();

    actualizarDetallePeriodo();

    renderizarCalificaciones();

    actualizarBotones();

    actualizarIconos();

}


// DETALLE DEL PERIODO //

function actualizarDetallePeriodo() {

    const periodo = periodos.find(elemento =>

        Number(elemento.id) === periodoSeleccionado

    );

    const resumen = obtenerRendimientoPeriodo(periodoSeleccionado);

    document.getElementById("selected-period-name").textContent =
        periodo
            ? periodo.name
            : "Selecciona un periodo académico.";

    document.getElementById("period-detail-summary").hidden =
        !periodo;

    document.getElementById("grade-filters").hidden =
        !periodo;

    document.getElementById("period-current-average").textContent =
        formatearNota(resumen?.current_average);

    document.getElementById("grade-assigned-weight").textContent =
        formatearPorcentaje(resumen?.assigned_weight ?? 0);

    document.getElementById("grade-available-weight").textContent =
        formatearPorcentaje(resumen?.available_weight ?? 100);

    document.getElementById("period-evaluated-weight").textContent =
        formatearPorcentaje(resumen?.evaluated_weight ?? 0);

}


// FILTRAR CALIFICACIONES //

function obtenerCalificacionesFiltradas() {

    const busqueda = normalizarTexto(

        document.getElementById("grade-search").value

    );

    const estado =
        document.getElementById("grade-status-filter").value;

    return calificaciones.filter(calificacion => {

        const pertenecePeriodo =
            Number(calificacion.period_id) === periodoSeleccionado;

        const texto = normalizarTexto(

            `${calificacion.title} ${calificacion.description || ""}`

        );

        const coincideBusqueda = texto.includes(busqueda);

        const calificada = tieneCalificacion(calificacion);

        const coincideEstado =

            estado === "all" ||

            (estado === "graded" && calificada) ||

            (estado === "pending" && !calificada);

        return pertenecePeriodo &&
            coincideBusqueda &&
            coincideEstado;

    });

}


// RENDERIZAR CALIFICACIONES //

function renderizarCalificaciones() {

    const contenedor = document.getElementById("grades-list");

    const tabla = document.getElementById("grades-table-container");

    const estadoVacio = document.getElementById("grades-empty-state");

    const mensajeVacio = document.getElementById("grades-empty-message");

    contenedor.replaceChildren();

    const resultados = obtenerCalificacionesFiltradas();

    tabla.hidden = resultados.length === 0;

    estadoVacio.hidden = resultados.length > 0;

    if (resultados.length === 0) {

        const existenEvaluaciones = calificaciones.some(calificacion =>

            Number(calificacion.period_id) === periodoSeleccionado

        );

        if (!periodoSeleccionado) {

            mensajeVacio.textContent =
                "Selecciona un periodo para consultar sus evaluaciones.";

        } else if (existenEvaluaciones) {

            mensajeVacio.textContent =
                "No se encontraron evaluaciones con los filtros seleccionados.";

        } else {

            mensajeVacio.textContent =
                "Registra la primera evaluación de este periodo.";

        }

        actualizarIconos();

        return;

    }

    resultados.forEach(calificacion => {

        contenedor.appendChild(
            crearFilaCalificacion(calificacion)
        );

    });

    actualizarIconos();

}


// CREAR FILA DE CALIFICACION //

function crearFilaCalificacion(calificacion) {

    const fila = document.createElement("tr");

    const calificada = tieneCalificacion(calificacion);


    // TITULO Y DESCRIPCION //

    const celdaTitulo = document.createElement("td");

    const informacion = crearElemento("div", "grade-title-cell");

    informacion.appendChild(

        crearElemento("strong", "", calificacion.title)

    );

    if (calificacion.description) {

        const descripcion = crearElemento(
            "small",
            "",
            calificacion.description
        );

        descripcion.title = calificacion.description;

        informacion.appendChild(descripcion);

    }

    celdaTitulo.appendChild(informacion);


    // FECHA //

    const celdaFecha = document.createElement("td");

    celdaFecha.appendChild(

        crearElemento(
            "span",
            "grade-date-value",
            formatearFecha(calificacion.evaluation_date)
        )

    );


    // PORCENTAJE //

    const celdaPorcentaje = document.createElement("td");

    celdaPorcentaje.appendChild(

        crearElemento(
            "span",
            "grade-weight-value",
            formatearPorcentaje(calificacion.weight)
        )

    );


    // CALIFICACION //

    const celdaNota = document.createElement("td");

    const nota = crearElemento(
        "span",
        "grade-score-value",
        formatearNota(calificacion.score)
    );

    if (!calificada) {

        nota.classList.add("pending");

    }

    celdaNota.appendChild(nota);


    // ESTADO //

    const celdaEstado = document.createElement("td");

    const estado = crearElemento(
        "span",
        `grade-status-badge ${calificada ? "graded" : "pending"}`
    );

    estado.append(

        crearIcono(calificada ? "circle-check" : "clock"),

        crearElemento(
            "span",
            "",
            calificada ? "Calificada" : "Pendiente"
        )

    );

    celdaEstado.appendChild(estado);


    // ACCIONES //

    const celdaAcciones = document.createElement("td");

    const acciones = crearElemento("div", "grade-actions");

    acciones.append(

        crearBotonAccion(
            "pencil",
            "Editar evaluación",
            "edit",
            () => abrirModalCalificacion(calificacion)
        ),

        crearBotonAccion(
            "trash-2",
            "Eliminar evaluación",
            "delete",
            () => abrirModalEliminar("calificacion", calificacion)
        )

    );

    celdaAcciones.appendChild(acciones);

    fila.append(
        celdaTitulo,
        celdaFecha,
        celdaPorcentaje,
        celdaNota,
        celdaEstado,
        celdaAcciones
    );

    return fila;

}


// RESTABLECER FILTROS //

function restablecerFiltros() {

    document.getElementById("grade-search").value = "";

    document.getElementById("grade-status-filter").value = "all";

}


// LIMPIAR FILTROS //

function limpiarFiltros() {

    restablecerFiltros();

    renderizarCalificaciones();

}


// ABRIR MODAL DE PERIODO //

function abrirModalPeriodo(periodo = null) {

    if (!materiaSeleccionada || !rendimiento || operacionEnCurso) {

        return;

    }

    const formulario = document.getElementById("period-form");

    formulario.reset();

    limpiarMensaje("period-form-message");

    document.getElementById("period-id").value =
        periodo?.id ?? "";

    document.getElementById("period-modal-title").textContent =
        periodo ? "Editar periodo" : "Nuevo periodo";

    document.getElementById("period-name").value =
        periodo?.name ?? "";

    document.getElementById("period-weight").value =
        periodo?.weight ?? "";

    document.getElementById("period-start-date").value =
        periodo?.start_date ?? "";

    document.getElementById("period-end-date").value =
        periodo?.end_date ?? "";

    document.getElementById("period-modal").showModal();

    document.getElementById("period-name").focus();

    actualizarIconos();

}


// CERRAR MODAL DE PERIODO //

function cerrarModalPeriodo() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("period-modal").close();

}


// GUARDAR PERIODO //

async function guardarPeriodo(evento) {

    evento.preventDefault();

    if (operacionEnCurso || !materiaSeleccionada) {

        return;

    }

    limpiarMensaje("period-form-message");

    const id = document.getElementById("period-id").value;

    const nombre =
        document.getElementById("period-name").value.trim();

    const peso =
        document.getElementById("period-weight").value;

    const fechaInicio =
        document.getElementById("period-start-date").value;

    const fechaFin =
        document.getElementById("period-end-date").value;


    // VALIDAR NOMBRE //

    if (!nombre) {

        mostrarMensaje(
            "period-form-message",
            "El nombre del periodo es obligatorio.",
            "error"
        );

        return;

    }


    // VALIDAR PORCENTAJE //

    if (!pesoValido(peso)) {

        mostrarMensaje(
            "period-form-message",
            "El porcentaje debe ser mayor que 0 y menor o igual a 100.",
            "error"
        );

        return;

    }

    const porcentajeDisponible =
        obtenerPesoDisponiblePeriodos(id);

    if (convertirACentesimas(peso) > porcentajeDisponible) {

        mostrarMensaje(
            "period-form-message",
            `El porcentaje disponible es ${formatearPorcentaje(porcentajeDisponible / 100)}.`,
            "error"
        );

        return;

    }


    // VALIDAR FECHAS //

    if (fechaInicio && fechaFin && fechaFin < fechaInicio) {

        mostrarMensaje(
            "period-form-message",
            "La fecha de finalización no puede ser anterior a la fecha de inicio.",
            "error"
        );

        return;

    }


    // DATOS DEL PERIODO //

    const datos = {

        subject_id: materiaSeleccionada,

        name: nombre,

        weight: peso,

        start_date: fechaInicio || null,

        end_date: fechaFin || null

    };

    cambiarEstadoOperacion(true, "save-period-button");

    try {

        // ENVIAR DATOS A LA API EN FORMATO JSON //

        const respuesta = await apiRequest(

            id ? `/periodos/${id}` : "/periodos",

            {

                method: id ? "PUT" : "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(datos)

            }

        );


        // CERRAR MODAL //

        document.getElementById("period-modal").close();


        // SELECCIONAR PERIODO REGISTRADO //

        periodoSeleccionado = Number(respuesta.id);


        // ACTUALIZAR DATOS //

        await cargarDatosMateria(true);


        // MOSTRAR MENSAJE DE EXITO //

        if (rendimiento) {

            mostrarMensaje(
                "grades-message",
                id
                    ? "Periodo actualizado correctamente."
                    : "Periodo registrado correctamente.",
                "success"
            );

        }

    } catch (error) {

        mostrarMensaje(
            "period-form-message",
            obtenerMensajeError(error),
            "error"
        );

    } finally {

        cambiarEstadoOperacion(false, "save-period-button");

    }

}


// ABRIR MODAL DE CALIFICACION //

function abrirModalCalificacion(calificacion = null) {

    if (!periodoSeleccionado || operacionEnCurso) {

        return;

    }

    const formulario = document.getElementById("grade-form");

    formulario.reset();

    limpiarMensaje("grade-form-message");

    document.getElementById("grade-id").value =
        calificacion?.id ?? "";

    document.getElementById("grade-modal-title").textContent =
        calificacion ? "Editar evaluación" : "Nueva evaluación";

    document.getElementById("grade-title").value =
        calificacion?.title ?? "";

    document.getElementById("grade-score").value =
        calificacion?.score ?? "";

    document.getElementById("grade-weight").value =
        calificacion?.weight ?? "";

    document.getElementById("grade-date").value =
        calificacion?.evaluation_date ?? "";

    document.getElementById("grade-description").value =
        calificacion?.description ?? "";

    document.getElementById("grade-modal").showModal();

    document.getElementById("grade-title").focus();

    actualizarIconos();

}


// CERRAR MODAL DE CALIFICACION //

function cerrarModalCalificacion() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("grade-modal").close();

}


// GUARDAR CALIFICACION //

async function guardarCalificacion(evento) {

    evento.preventDefault();

    if (operacionEnCurso || !periodoSeleccionado) {

        return;

    }

    limpiarMensaje("grade-form-message");

    const id = document.getElementById("grade-id").value;

    const titulo =
        document.getElementById("grade-title").value.trim();

    const nota =
        document.getElementById("grade-score").value;

    const peso =
        document.getElementById("grade-weight").value;

    const fecha =
        document.getElementById("grade-date").value;

    const descripcion =
        document.getElementById("grade-description").value.trim();


    // VALIDAR TITULO //

    if (!titulo) {

        mostrarMensaje(
            "grade-form-message",
            "El nombre de la evaluación es obligatorio.",
            "error"
        );

        return;

    }


    // VALIDAR CALIFICACION //

    if (

        nota !== "" &&

        (

            !Number.isFinite(Number(nota)) ||

            Number(nota) < 0 ||

            Number(nota) > 5

        )

    ) {

        mostrarMensaje(
            "grade-form-message",
            "La calificación debe estar entre 0 y 5.",
            "error"
        );

        return;

    }


    // VALIDAR PORCENTAJE //

    if (!pesoValido(peso)) {

        mostrarMensaje(
            "grade-form-message",
            "El porcentaje debe ser mayor que 0 y menor o igual a 100.",
            "error"
        );

        return;

    }

    const porcentajeDisponible =
        obtenerPesoDisponibleCalificaciones(id);

    if (convertirACentesimas(peso) > porcentajeDisponible) {

        mostrarMensaje(
            "grade-form-message",
            `El porcentaje disponible es ${formatearPorcentaje(porcentajeDisponible / 100)}.`,
            "error"
        );

        return;

    }


    // DATOS DE LA CALIFICACION //

    const datos = {

        period_id: periodoSeleccionado,

        title: titulo,

        score: nota === "" ? null : nota,

        weight: peso,

        evaluation_date: fecha || null,

        description: descripcion || null

    };

    cambiarEstadoOperacion(true, "save-grade-button");

    try {

        // ENVIAR DATOS A LA API EN FORMATO JSON //

        await apiRequest(

            id ? `/calificaciones/${id}` : "/calificaciones",

            {

                method: id ? "PUT" : "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(datos)

            }

        );


        // CERRAR MODAL //

        document.getElementById("grade-modal").close();


        // RESTABLECER FILTROS //

        restablecerFiltros();


        // ACTUALIZAR DATOS //

        await cargarDatosMateria(true);


        // MOSTRAR MENSAJE DE EXITO //

        if (rendimiento) {

            mostrarMensaje(
                "grades-message",
                id
                    ? "Evaluación actualizada correctamente."
                    : "Evaluación registrada correctamente.",
                "success"
            );

        }

    } catch (error) {

        mostrarMensaje(
            "grade-form-message",
            obtenerMensajeError(error),
            "error"
        );

    } finally {

        cambiarEstadoOperacion(false, "save-grade-button");

    }

}


// ABRIR MODAL DE ELIMINACION //

function abrirModalEliminar(tipo, elemento) {

    if (operacionEnCurso) {

        return;

    }

    elementoEliminar = {

        tipo: tipo,

        id: elemento.id

    };

    limpiarMensaje("delete-form-message");

    const titulo = document.getElementById("delete-modal-title");

    const mensaje = document.getElementById("delete-modal-message");

    if (tipo === "periodo") {

        titulo.textContent = "Eliminar periodo académico";

        mensaje.textContent =

            `¿Estás seguro de eliminar "${elemento.name}"? ` +

            "También se eliminarán todas las evaluaciones asociadas. " +

            "Esta acción no se puede deshacer.";

    } else {

        titulo.textContent = "Eliminar evaluación";

        mensaje.textContent =

            `¿Estás seguro de eliminar "${elemento.title}"? ` +

            "Esta acción no se puede deshacer.";

    }

    document.getElementById("delete-modal").showModal();

    document.getElementById("cancel-delete-button").focus();

    actualizarIconos();

}


// CERRAR MODAL DE ELIMINACION //

function cerrarModalEliminar() {

    if (operacionEnCurso) {

        return;

    }

    elementoEliminar = null;

    document.getElementById("delete-modal").close();

}


// ELIMINAR ELEMENTO //

async function eliminarElemento() {

    if (!elementoEliminar || operacionEnCurso) {

        return;

    }

    limpiarMensaje("delete-form-message");

    const { tipo, id } = elementoEliminar;

    const endpoint = tipo === "periodo"

        ? `/periodos/${id}`

        : `/calificaciones/${id}`;

    cambiarEstadoOperacion(true, "confirm-delete-button");

    try {

        await apiRequest(endpoint, {

            method: "DELETE"

        });

        document.getElementById("delete-modal").close();

        elementoEliminar = null;

        if (

            tipo === "periodo" &&

            periodoSeleccionado === Number(id)

        ) {

            periodoSeleccionado = null;

        }

        await cargarDatosMateria(true);

        if (rendimiento) {

            mostrarMensaje(
                "grades-message",
                tipo === "periodo"
                    ? "Periodo eliminado correctamente."
                    : "Evaluación eliminada correctamente.",
                "success"
            );

        }

    } catch (error) {

        mostrarMensaje(
            "delete-form-message",
            obtenerMensajeError(error),
            "error"
        );

    } finally {

        cambiarEstadoOperacion(false, "confirm-delete-button");

    }

}


// PESO DISPONIBLE DE PERIODOS //

function obtenerPesoDisponiblePeriodos(idExcluir = null) {

    const pesoAsignado = periodos

        .filter(periodo =>

            !idExcluir || Number(periodo.id) !== Number(idExcluir)

        )

        .reduce((total, periodo) =>

            total + convertirACentesimas(periodo.weight),

            0

        );

    return Math.max(0, 10000 - pesoAsignado);

}


// PESO DISPONIBLE DE CALIFICACIONES //

function obtenerPesoDisponibleCalificaciones(idExcluir = null) {

    const pesoAsignado = calificaciones

        .filter(calificacion =>

            Number(calificacion.period_id) === periodoSeleccionado &&

            (

                !idExcluir ||

                Number(calificacion.id) !== Number(idExcluir)

            )

        )

        .reduce((total, calificacion) =>

            total + convertirACentesimas(calificacion.weight),

            0

        );

    return Math.max(0, 10000 - pesoAsignado);

}


// VALIDAR PORCENTAJES //

function pesoValido(valor) {

    const numero = Number(valor);

    return valor !== "" &&

        Number.isFinite(numero) &&

        numero > 0 &&

        numero <= 100;

}


// CONVERTIR PORCENTAJES A CENTESIMAS //

function convertirACentesimas(valor) {

    return Math.round(Number(valor) * 100);

}


// VERIFICAR SI EXISTE CALIFICACION //

function tieneCalificacion(calificacion) {

    return calificacion.score !== null &&

        calificacion.score !== undefined;

}


// ACTUALIZAR BOTONES //

function actualizarBotones() {

    const cargando = document.querySelector(".grades-content")
        .classList.contains("is-loading");

    document.getElementById("new-period-button").disabled =

        !materiaSeleccionada ||

        !rendimiento ||

        operacionEnCurso ||

        cargando;

    document.getElementById("new-grade-button").disabled =

        !periodoSeleccionado ||

        !rendimiento ||

        operacionEnCurso ||

        cargando;

    document.getElementById("subject-filter").disabled =
        operacionEnCurso;

}


// ESTADO DE CARGA //

function cambiarEstadoCarga(cargando) {

    const contenido = document.querySelector(".grades-content");

    contenido.classList.toggle("is-loading", cargando);

    contenido.setAttribute("aria-busy", String(cargando));

    actualizarBotones();

}


// ESTADO DE OPERACION //

function cambiarEstadoOperacion(estado, idBoton) {

    operacionEnCurso = estado;

    const boton = document.getElementById(idBoton);

    boton.disabled = estado;

    boton.setAttribute("aria-busy", String(estado));

    const botonesCerrar = [

        "close-period-modal",

        "cancel-period-button",

        "close-grade-modal",

        "cancel-grade-button",

        "cancel-delete-button"

    ];

    botonesCerrar.forEach(id => {

        document.getElementById(id).disabled = estado;

    });

    actualizarBotones();

}


// LIMPIAR DATOS //

function limpiarDatos() {

    periodos = [];

    calificaciones = [];

    rendimiento = null;

    periodoSeleccionado = null;

    actualizarInterfaz();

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


// CREAR BOTONES DE ACCION //

function crearBotonAccion(icono, titulo, clase, accion) {

    const boton = crearElemento(
        "button",
        `grade-action-button ${clase}`
    );

    boton.type = "button";

    boton.title = titulo;

    boton.setAttribute("aria-label", titulo);

    boton.appendChild(crearIcono(icono));

    boton.addEventListener("click", () => {

        if (!operacionEnCurso) {

            accion();

        }

    });

    return boton;

}


// ACTUALIZAR ICONOS //

function actualizarIconos() {

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


// FORMATEAR CALIFICACIONES //

function formatearNota(valor) {

    if (valor === null || valor === undefined || valor === "") {

        return "—";

    }

    const numero = Number(valor);

    return Number.isFinite(numero)

        ? numero.toFixed(2)

        : "—";

}


// FORMATEAR PORCENTAJES //

function formatearPorcentaje(valor) {

    const numero = Number(valor ?? 0);

    if (!Number.isFinite(numero)) {

        return "0%";

    }

    const redondeado = Number(numero.toFixed(2));

    return `${redondeado}%`;

}


// LIMITAR PORCENTAJES //

function limitarPorcentaje(valor) {

    const numero = Number(valor);

    if (!Number.isFinite(numero)) {

        return 0;

    }

    return Math.min(100, Math.max(0, numero));

}


// FORMATEAR FECHAS //

function formatearFecha(valor) {

    if (!valor) {

        return "Sin fecha";

    }

    const partes = valor.split("-");

    if (partes.length !== 3) {

        return "Sin fecha";

    }

    const [anio, mes, dia] = partes.map(Number);

    const fecha = new Date(anio, mes - 1, dia);

    if (Number.isNaN(fecha.getTime())) {

        return "Sin fecha";

    }

    return new Intl.DateTimeFormat("es-CO", {

        day: "2-digit",

        month: "short",

        year: "numeric"

    }).format(fecha);

}


// FORMATEAR RANGO DE FECHAS //

function formatearRangoFechas(inicio, fin) {

    if (inicio && fin) {

        return `${formatearFecha(inicio)} - ${formatearFecha(fin)}`;

    }

    if (inicio) {

        return `Desde ${formatearFecha(inicio)}`;

    }

    if (fin) {

        return `Hasta ${formatearFecha(fin)}`;

    }

    return "Sin fechas definidas";

}


// NORMALIZAR TEXTO //

function normalizarTexto(texto) {

    return String(texto ?? "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}


// MOSTRAR MENSAJES //

function mostrarMensaje(id, mensaje, tipo = "") {

    const elemento = document.getElementById(id);

    elemento.classList.remove("success", "error");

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

    if (typeof error?.message === "string" && error.message) {

        return error.message;

    }

    return "Ocurrió un error al realizar la operación.";

}
