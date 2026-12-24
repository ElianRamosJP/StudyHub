
// VARIABLES GLOBALES //

let tareas = [];

let materias = [];

let tareaSeleccionada = null;

let operacionEnCurso = false;


// EVENTO PRINCIPAL //

document.addEventListener("DOMContentLoaded", async () => {

    const appLayout = document.getElementById("app-layout");

    const sessionMessage = document.getElementById("session-message");

    const userName = document.getElementById("user-name");

    const userAvatar = document.getElementById("user-avatar");

    const logoutButton = document.getElementById("logout-button");


    // VERIFICAR SESION //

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
        `${usuario.first_name[0]}${usuario.last_name[0]}`
            .toUpperCase();


    // CERRAR SESION //

    logoutButton.addEventListener("click", () => {

        logout();

    });


    // MOSTRAR INTERFAZ //

    sessionMessage.hidden = true;

    appLayout.hidden = false;


    // INICIALIZAR MODULO //

    inicializarEventos();

    await cargarDatos();


    // CARGAR ICONOS //

    actualizarIconos();

});


// INICIALIZAR EVENTOS //

function inicializarEventos() {

    document
        .getElementById("new-task-button")
        .addEventListener("click", abrirModalCreacion);

    document
        .getElementById("close-modal-button")
        .addEventListener("click", cerrarModalTarea);

    document
        .getElementById("cancel-modal-button")
        .addEventListener("click", cerrarModalTarea);

    document
        .getElementById("task-form")
        .addEventListener("submit", guardarTarea);

    document
        .getElementById("search-task")
        .addEventListener("input", filtrarTareas);

    document
        .getElementById("subject-filter")
        .addEventListener("change", filtrarTareas);

    document
        .getElementById("priority-filter")
        .addEventListener("change", filtrarTareas);

    document
        .getElementById("status-filter")
        .addEventListener("change", filtrarTareas);

    document
        .getElementById("clear-filters-button")
        .addEventListener("click", limpiarFiltros);

    document
        .getElementById("cancel-delete-button")
        .addEventListener("click", cerrarModalEliminacion);

    document
        .getElementById("confirm-delete-button")
        .addEventListener("click", eliminarTarea);

    document
        .getElementById("delete-modal")
        .addEventListener("close", () => {

            tareaSeleccionada = null;

        });

    document
        .getElementById("task-modal")
        .addEventListener("cancel", impedirCierre);

    document
        .getElementById("delete-modal")
        .addEventListener("cancel", impedirCierre);

}


// CARGAR DATOS DESDE LA API //

async function cargarDatos() {

    try {

        mostrarMensaje("Cargando tareas...", "loading");


        // CONSULTAR TAREAS Y MATERIAS //

        const [datosTareas, datosMaterias] = await Promise.all([

            apiRequest("/tareas"),

            apiRequest("/materias")

        ]);


        // ALMACENAR RESULTADOS //

        tareas = datosTareas;

        materias = datosMaterias;


        // ACTUALIZAR INTERFAZ //

        actualizarEstadisticas();

        actualizarFiltroMaterias();

        actualizarSelectorMaterias();

        filtrarTareas();

        mostrarMensaje("", "");


        // CONTROLAR DISPONIBILIDAD DE MATERIAS //

        const nuevoBoton =
            document.getElementById("new-task-button");

        nuevoBoton.disabled = materias.length === 0;

        if (materias.length === 0) {

            mostrarMensaje(
                "Debes registrar una materia antes de crear tareas.",
                "loading"
            );

        }

        return true;

    } catch (error) {

        console.error(
            "Error al cargar los datos:",
            error.message
        );

        mostrarMensaje(
            "No se pudieron cargar las tareas y materias.",
            "error"
        );

        document.getElementById("new-task-button").disabled = true;

        return false;

    }

}


// ACTUALIZAR ESTADISTICAS //

function actualizarEstadisticas() {

    const totalTareas = tareas.length;

    const tareasCompletadas = tareas.filter(tarea => {

        return tarea.is_completed === true;

    }).length;

    const tareasPendientes =
        totalTareas - tareasCompletadas;

    const progreso = totalTareas > 0

        ? Math.round(
            (tareasCompletadas / totalTareas) * 100
        )

        : 0;


    // ACTUALIZAR INDICADORES //

    document.getElementById("total-tasks").textContent =
        totalTareas;

    document.getElementById("pending-tasks").textContent =
        tareasPendientes;

    document.getElementById("completed-tasks").textContent =
        tareasCompletadas;

    document.getElementById("task-progress").textContent =
        `${progreso}%`;


    // ACTUALIZAR BARRA DE PROGRESO //

    document.getElementById("progress-bar").value =
        progreso;

    document.getElementById("progress-percentage").textContent =
        `${progreso}%`;

    document.getElementById("progress-description").textContent =
        `${tareasCompletadas} de ${totalTareas} tareas completadas`;

}


// ACTUALIZAR FILTRO DE MATERIAS //

function actualizarFiltroMaterias() {

    const filtro = document.getElementById("subject-filter");

    const valorAnterior = filtro.value;

    filtro.replaceChildren();


    // OPCION GENERAL //

    const opcionGeneral = document.createElement("option");

    opcionGeneral.value = "all";

    opcionGeneral.textContent = "Todas las materias";

    filtro.appendChild(opcionGeneral);


    // AGREGAR MATERIAS //

    materias.forEach(materia => {

        const opcion = document.createElement("option");

        opcion.value = String(materia.id);

        opcion.textContent = materia.name;

        filtro.appendChild(opcion);

    });


    // CONSERVAR FILTRO ANTERIOR //

    const existeOpcion = Array.from(filtro.options).some(opcion => {

        return opcion.value === valorAnterior;

    });

    filtro.value = existeOpcion ? valorAnterior : "all";

}


// ACTUALIZAR SELECTOR DE MATERIAS //

function actualizarSelectorMaterias() {

    const selector = document.getElementById("task-subject");

    const valorAnterior = selector.value;

    selector.replaceChildren();


    // OPCION INICIAL //

    const opcionInicial = document.createElement("option");

    opcionInicial.value = "";

    opcionInicial.textContent = "Selecciona una materia";

    selector.appendChild(opcionInicial);


    // AGREGAR MATERIAS DISPONIBLES //

    materias.forEach(materia => {

        const opcion = document.createElement("option");

        opcion.value = String(materia.id);

        opcion.textContent = materia.name;

        selector.appendChild(opcion);

    });


    // CONSERVAR SELECCION //

    const existeOpcion = Array.from(selector.options).some(opcion => {

        return opcion.value === valorAnterior;

    });

    selector.value = existeOpcion ? valorAnterior : "";

}


// OBTENER NOMBRE DE LA MATERIA //

function obtenerNombreMateria(materiaId) {

    const materia = materias.find(materia => {

        return Number(materia.id) === Number(materiaId);

    });

    return materia ? materia.name : "Materia no disponible";

}


// VERIFICAR SI UNA TAREA ESTA VENCIDA //

function tareaVencida(tarea) {

    if (tarea.is_completed || !tarea.due_date) {

        return false;

    }

    const fechaEntrega = new Date(tarea.due_date);

    if (Number.isNaN(fechaEntrega.getTime())) {

        return false;

    }

    return fechaEntrega.getTime() < Date.now();

}


// OBTENER ESTADO DE LA TAREA //

function obtenerEstado(tarea) {

    if (tarea.is_completed) {

        return {

            texto: "Completada",

            clase: "status-completed"

        };

    }

    if (tareaVencida(tarea)) {

        return {

            texto: "Vencida",

            clase: "status-overdue"

        };

    }

    return {

        texto: "Pendiente",

        clase: "status-pending"

    };

}


// OBTENER PRIORIDAD //

function obtenerPrioridad(prioridad) {

    const prioridades = {

        low: {

            texto: "Baja",

            clase: "priority-low"

        },

        medium: {

            texto: "Media",

            clase: "priority-medium"

        },

        high: {

            texto: "Alta",

            clase: "priority-high"

        }

    };

    return prioridades[prioridad] || prioridades.medium;

}


// FORMATEAR FECHA DE ENTREGA //

function formatearFecha(fecha) {

    if (!fecha) {

        return "Sin fecha de entrega";

    }

    const fechaConvertida = new Date(fecha);

    if (Number.isNaN(fechaConvertida.getTime())) {

        return "Fecha no disponible";

    }

    return new Intl.DateTimeFormat("es-CO", {

        day: "numeric",

        month: "short",

        year: "numeric",

        hour: "2-digit",

        minute: "2-digit"

    }).format(fechaConvertida);

}


// CONVERTIR FECHA PARA EL FORMULARIO //

function convertirFechaLocal(fecha) {

    if (!fecha) {

        return "";

    }

    const fechaOriginal = new Date(fecha);

    if (Number.isNaN(fechaOriginal.getTime())) {

        return "";

    }

    const diferenciaHoraria =
        fechaOriginal.getTimezoneOffset() * 60000;

    const fechaLocal = new Date(

        fechaOriginal.getTime() - diferenciaHoraria

    );

    return fechaLocal.toISOString().slice(0, 16);

}


// NORMALIZAR TEXTO DE BUSQUEDA //

function normalizarTexto(texto) {

    return String(texto || "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}


// FILTRAR TAREAS //

function filtrarTareas() {

    const busqueda = normalizarTexto(

        document.getElementById("search-task").value

    );

    const materia = document.getElementById("subject-filter").value;

    const prioridad = document.getElementById("priority-filter").value;

    const estado = document.getElementById("status-filter").value;


    // APLICAR FILTROS //

    const tareasFiltradas = tareas.filter(tarea => {

        const coincideBusqueda =

            normalizarTexto(tarea.title).includes(busqueda) ||

            normalizarTexto(tarea.description).includes(busqueda) ||

            normalizarTexto(
                obtenerNombreMateria(tarea.subject_id)
            ).includes(busqueda);

        const coincideMateria =

            materia === "all" ||

            String(tarea.subject_id) === materia;

        const coincidePrioridad =

            prioridad === "all" ||

            tarea.priority === prioridad;

        let coincideEstado = true;


        // FILTRAR POR ESTADO //

        if (estado === "pending") {

            coincideEstado = !tarea.is_completed;

        } else if (estado === "completed") {

            coincideEstado = tarea.is_completed === true;

        } else if (estado === "overdue") {

            coincideEstado = tareaVencida(tarea);

        }

        return (

            coincideBusqueda &&

            coincideMateria &&

            coincidePrioridad &&

            coincideEstado

        );

    });


    // ORDENAR RESULTADOS //

    tareasFiltradas.sort((primera, segunda) => {

        // MOSTRAR PENDIENTES PRIMERO //

        if (primera.is_completed !== segunda.is_completed) {

            return Number(primera.is_completed) -
                Number(segunda.is_completed);

        }


        // MOSTRAR FECHAS MAS PROXIMAS //

        const fechaPrimera = primera.due_date

            ? new Date(primera.due_date).getTime()

            : Infinity;

        const fechaSegunda = segunda.due_date

            ? new Date(segunda.due_date).getTime()

            : Infinity;

        if (fechaPrimera !== fechaSegunda) {

            return fechaPrimera - fechaSegunda;

        }

        return Number(segunda.id) - Number(primera.id);

    });


    // MOSTRAR RESULTADOS //

    mostrarTareas(tareasFiltradas);

}


// LIMPIAR FILTROS //

function limpiarFiltros() {

    document.getElementById("search-task").value = "";

    document.getElementById("subject-filter").value = "all";

    document.getElementById("priority-filter").value = "all";

    document.getElementById("status-filter").value = "all";

    filtrarTareas();

}


// MOSTRAR TAREAS //

function mostrarTareas(listaTareas) {

    const contenedor = document.getElementById("tasks-list");

    const estadoVacio = document.getElementById("tasks-empty");

    contenedor.replaceChildren();


    // VERIFICAR RESULTADOS //

    if (listaTareas.length === 0) {

        contenedor.hidden = true;

        estadoVacio.hidden = false;

        actualizarIconos();

        return;

    }

    contenedor.hidden = false;

    estadoVacio.hidden = true;


    // CREAR TARJETAS //

    listaTareas.forEach(tarea => {

        const tarjeta = crearTarjetaTarea(tarea);

        contenedor.appendChild(tarjeta);

    });

    actualizarIconos();

}


// CREAR TARJETA DE TAREA //

function crearTarjetaTarea(tarea) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "task-card";

    if (tarea.is_completed) {

        tarjeta.classList.add("completed");

    } else if (tareaVencida(tarea)) {

        tarjeta.classList.add("overdue");

    }


    // BOTON DE CAMBIO DE ESTADO //

    const botonEstado = document.createElement("button");

    botonEstado.type = "button";

    botonEstado.className = "task-toggle-button";

    botonEstado.setAttribute(
        "aria-pressed",
        String(tarea.is_completed)
    );

    botonEstado.setAttribute(

        "aria-label",

        tarea.is_completed

            ? `Marcar ${tarea.title} como pendiente`

            : `Completar ${tarea.title}`

    );

    botonEstado.title = tarea.is_completed

        ? "Marcar como pendiente"

        : "Marcar como completada";

    if (tarea.is_completed) {

        botonEstado.classList.add("is-completed");

        botonEstado.appendChild(crearIcono("check"));

    }

    botonEstado.addEventListener("click", () => {

        cambiarEstadoTarea(tarea, botonEstado);

    });


    // INFORMACION PRINCIPAL //

    const informacion = document.createElement("div");

    informacion.className = "task-card-info";

    const titulo = document.createElement("h2");

    titulo.className = "task-card-title";

    titulo.textContent = tarea.title;


    // DETALLES //

    const detalles = document.createElement("div");

    detalles.className = "task-card-details";

    const detalleMateria = crearDetalle(

        "book-open",

        obtenerNombreMateria(tarea.subject_id)

    );

    const detalleFecha = crearDetalle(

        "calendar-days",

        formatearFecha(tarea.due_date)

    );

    if (tareaVencida(tarea)) {

        detalleFecha.classList.add("overdue-date");

    }

    detalles.append(detalleMateria, detalleFecha);


    // DESCRIPCION //

    const descripcion = document.createElement("p");

    descripcion.className = "task-card-description";

    descripcion.textContent =
        tarea.description || "Sin descripción";


    // ETIQUETAS DE PRIORIDAD Y ESTADO //

    const etiquetas = document.createElement("div");

    etiquetas.className = "task-card-badges";

    const prioridad = obtenerPrioridad(tarea.priority);

    const estado = obtenerEstado(tarea);

    const etiquetaPrioridad = crearEtiqueta(

        `Prioridad ${prioridad.texto.toLowerCase()}`,

        prioridad.clase

    );

    const etiquetaEstado = crearEtiqueta(

        estado.texto,

        estado.clase

    );

    etiquetas.append(etiquetaPrioridad, etiquetaEstado);


    // AGREGAR INFORMACION //

    informacion.append(

        titulo,

        detalles,

        descripcion,

        etiquetas

    );


    // ACCIONES //

    const acciones = document.createElement("div");

    acciones.className = "task-card-actions";


    // BOTON EDITAR //

    const editar = document.createElement("button");

    editar.type = "button";

    editar.className = "task-edit-button";

    editar.append(

        crearIcono("pencil"),

        document.createTextNode("Editar")

    );

    editar.addEventListener("click", () => {

        abrirModalEdicion(tarea);

    });


    // BOTON ELIMINAR //

    const eliminar = document.createElement("button");

    eliminar.type = "button";

    eliminar.className = "task-delete-button";

    eliminar.append(

        crearIcono("trash-2"),

        document.createTextNode("Eliminar")

    );

    eliminar.addEventListener("click", () => {

        abrirModalEliminacion(tarea);

    });


    // CONSTRUIR TARJETA //

    acciones.append(editar, eliminar);

    tarjeta.append(

        botonEstado,

        informacion,

        acciones

    );

    return tarjeta;

}


// CREAR DETALLE //

function crearDetalle(nombreIcono, contenido) {

    const detalle = document.createElement("div");

    detalle.className = "task-detail";

    const texto = document.createElement("span");

    texto.textContent = contenido;

    detalle.append(

        crearIcono(nombreIcono),

        texto

    );

    return detalle;

}


// CREAR ETIQUETA //

function crearEtiqueta(contenido, clase) {

    const etiqueta = document.createElement("span");

    etiqueta.className = `task-badge ${clase}`;

    etiqueta.textContent = contenido;

    return etiqueta;

}


// CREAR ICONO //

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

function mostrarMensaje(mensaje, tipo) {

    const contenedor = document.getElementById("tasks-message");

    contenedor.textContent = mensaje;

    contenedor.className = `tasks-message ${tipo}`.trim();

}


// MOSTRAR MENSAJES DEL FORMULARIO //

function mostrarMensajeFormulario(mensaje, tipo) {

    const contenedor =
        document.getElementById("task-form-message");

    contenedor.textContent = mensaje;

    contenedor.className = `tasks-message ${tipo}`.trim();

}


// ABRIR MODAL DE CREACION //

function abrirModalCreacion() {

    if (operacionEnCurso) {

        return;

    }

    if (materias.length === 0) {

        mostrarMensaje(

            "Debes crear una materia antes de registrar tareas.",

            "error"

        );

        return;

    }

    const modal = document.getElementById("task-modal");

    const formulario = document.getElementById("task-form");

    formulario.reset();

    document.getElementById("task-id").value = "";

    document.getElementById("task-priority").value = "medium";

    document.getElementById("task-subject").value = "";

    document.getElementById("modal-title").textContent =
        "Nueva tarea";

    mostrarMensajeFormulario("", "");

    modal.showModal();

    document.getElementById("task-title").focus();

}


// ABRIR MODAL DE EDICION //

function abrirModalEdicion(tarea) {

    if (operacionEnCurso) {

        return;

    }

    const modal = document.getElementById("task-modal");

    document.getElementById("modal-title").textContent =
        "Editar tarea";

    document.getElementById("task-id").value =
        tarea.id;

    document.getElementById("task-title").value =
        tarea.title;

    document.getElementById("task-subject").value =
        String(tarea.subject_id);

    document.getElementById("task-priority").value =
        tarea.priority;

    document.getElementById("task-description").value =
        tarea.description || "";

    document.getElementById("task-due-date").value =
        convertirFechaLocal(tarea.due_date);

    mostrarMensajeFormulario("", "");

    modal.showModal();

    document.getElementById("task-title").focus();

}


// CERRAR MODAL DE TAREA //

function cerrarModalTarea() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("task-modal").close();

}


// IMPEDIR CIERRE DURANTE UNA OPERACION //

function impedirCierre(evento) {

    if (operacionEnCurso) {

        evento.preventDefault();

    }

}


// CONTROLAR OPERACIONES //

function bloquearOperaciones(bloquear) {

    operacionEnCurso = bloquear;

    const botones = [

        "save-task-button",

        "close-modal-button",

        "cancel-modal-button",

        "confirm-delete-button",

        "cancel-delete-button"

    ];

    botones.forEach(id => {

        document.getElementById(id).disabled = bloquear;

    });

    document
        .getElementById("new-task-button")
        .disabled = bloquear || materias.length === 0;

    document.querySelectorAll(

        ".task-toggle-button, .task-edit-button, .task-delete-button"

    ).forEach(boton => {

        boton.disabled = bloquear;

    });

}


// GUARDAR TAREA //

async function guardarTarea(evento) {

    evento.preventDefault();

    if (operacionEnCurso) {

        return;

    }


    // OBTENER DATOS DEL FORMULARIO //

    const tareaId = document.getElementById("task-id").value;

    const titulo =
        document.getElementById("task-title").value.trim();

    const materiaId =
        Number(document.getElementById("task-subject").value);

    const prioridad =
        document.getElementById("task-priority").value;

    const descripcion =
        document.getElementById("task-description").value.trim();

    const fecha =
        document.getElementById("task-due-date").value;


    // VALIDAR TITULO //

    if (!titulo || titulo.length > 150) {

        mostrarMensajeFormulario(

            "Introduce un título válido para la tarea.",

            "error"

        );

        return;

    }


    // VALIDAR MATERIA //

    const materiaValida = materias.some(materia => {

        return Number(materia.id) === materiaId;

    });

    if (!Number.isInteger(materiaId) || !materiaValida) {

        mostrarMensajeFormulario(

            "Selecciona una materia válida.",

            "error"

        );

        return;

    }


    // VALIDAR PRIORIDAD //

    const prioridadesValidas = ["low", "medium", "high"];

    if (!prioridadesValidas.includes(prioridad)) {

        mostrarMensajeFormulario(

            "Selecciona una prioridad válida.",

            "error"

        );

        return;

    }


    // VALIDAR Y CONVERTIR FECHA //

    let fechaEntrega = null;

    if (fecha) {

        const fechaConvertida = new Date(fecha);

        if (Number.isNaN(fechaConvertida.getTime())) {

            mostrarMensajeFormulario(

                "Introduce una fecha válida.",

                "error"

            );

            return;

        }

        fechaEntrega = fechaConvertida.toISOString();

    }


    // CONSTRUIR OBJETO //

    const datos = {

        subject_id: materiaId,

        title: titulo,

        description: descripcion || null,

        priority: prioridad,

        due_date: fechaEntrega

    };


    // DETERMINAR OPERACION //

    const esEdicion = tareaId !== "";

    const endpoint = esEdicion

        ? `/tareas/${tareaId}`

        : "/tareas";

    const metodo = esEdicion ? "PUT" : "POST";


    // ENVIAR SOLICITUD //

    try {

        bloquearOperaciones(true);

        mostrarMensajeFormulario(

            esEdicion

                ? "Actualizando tarea..."

                : "Guardando tarea...",

            "loading"

        );

        await apiRequest(endpoint, {

            method: metodo,

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(datos)

        });


        // ACTUALIZAR DATOS //

        const datosActualizados = await cargarDatos();

        document.getElementById("task-modal").close();

        if (datosActualizados) {

            mostrarMensaje(

                esEdicion

                    ? "Tarea actualizada correctamente."

                    : "Tarea registrada correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "La tarea se guardó, pero no se pudo actualizar el listado. Recarga la página.",

                "error"

            );

        }

    } catch (error) {

        console.error(

            "Error al guardar la tarea:",

            error.message

        );

        mostrarMensajeFormulario(

            error.message,

            "error"

        );

    } finally {

        bloquearOperaciones(false);

    }

}


// CAMBIAR ESTADO DE LA TAREA //

async function cambiarEstadoTarea(tarea, boton) {

    if (operacionEnCurso) {

        return;

    }

    const nuevoEstado = !tarea.is_completed;

    try {

        bloquearOperaciones(true);

        boton.disabled = true;

        mostrarMensaje(

            "Actualizando estado de la tarea...",

            "loading"

        );


        // ENVIAR NUEVO ESTADO //

        await apiRequest(

            `/tareas/${tarea.id}/completar`,

            {

                method: "PATCH",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    is_completed: nuevoEstado

                })

            }

        );


        // ACTUALIZAR INTERFAZ //

        const datosActualizados = await cargarDatos();

        if (datosActualizados) {

            mostrarMensaje(

                nuevoEstado

                    ? "Tarea marcada como completada."

                    : "Tarea marcada como pendiente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "El estado cambió, pero no se pudo actualizar el listado. Recarga la página.",

                "error"

            );

        }

    } catch (error) {

        console.error(

            "Error al cambiar el estado:",

            error.message

        );

        mostrarMensaje(

            `No se pudo actualizar la tarea: ${error.message}`,

            "error"

        );

    } finally {

        bloquearOperaciones(false);

    }

}


// ABRIR MODAL DE ELIMINACION //

function abrirModalEliminacion(tarea) {

    if (operacionEnCurso) {

        return;

    }

    tareaSeleccionada = tarea;

    const modal = document.getElementById("delete-modal");

    const mensaje = document.getElementById("delete-task-message");

    mensaje.textContent =

        `¿Estás seguro de eliminar "${tarea.title}"?`;

    modal.showModal();

    document.getElementById("cancel-delete-button").focus();

}


// CERRAR MODAL DE ELIMINACION //

function cerrarModalEliminacion() {

    if (operacionEnCurso) {

        return;

    }

    document.getElementById("delete-modal").close();

    tareaSeleccionada = null;

}


// ELIMINAR TAREA //

async function eliminarTarea() {

    if (!tareaSeleccionada || operacionEnCurso) {

        return;

    }

    const tareaId = tareaSeleccionada.id;

    const mensaje = document.getElementById("delete-task-message");

    try {

        bloquearOperaciones(true);

        mensaje.textContent = "Eliminando tarea...";


        // ENVIAR SOLICITUD DELETE //

        await apiRequest(

            `/tareas/${tareaId}`,

            {

                method: "DELETE"

            }

        );


        // ACTUALIZAR INTERFAZ //

        const datosActualizados = await cargarDatos();

        document.getElementById("delete-modal").close();

        tareaSeleccionada = null;

        if (datosActualizados) {

            mostrarMensaje(

                "Tarea eliminada correctamente.",

                "success"

            );

        } else {

            mostrarMensaje(

                "La tarea se eliminó, pero no se pudo actualizar el listado. Recarga la página.",

                "error"

            );

        }

    } catch (error) {

        console.error(

            "Error al eliminar la tarea:",

            error.message

        );

        mensaje.textContent =

            `No se pudo eliminar la tarea: ${error.message}`;

    } finally {

        bloquearOperaciones(false);

    }

}
