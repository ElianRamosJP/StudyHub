
// VARIABLES GLOBALES //

let materias = [];

let materiaSeleccionada = null;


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

    const logoutButton =
        document.getElementById("logout-button");


    // VALIDAR SESION //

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


    // MOSTRAR PAGINA //

    sessionMessage.hidden = true;

    appLayout.hidden = false;


    // INICIALIZAR EVENTOS //

    inicializarEventos();


    // CARGAR MATERIAS //

    await cargarMaterias();


    // INICIALIZAR ICONOS //

    if (window.lucide) {

        window.lucide.createIcons();

    }

});


// CARGAR MATERIAS DESDE LA API //

async function cargarMaterias() {

    try {

        mostrarMensaje(
            "Cargando materias...",
            "loading"
        );


        // CONSULTAR API //

        materias = await apiRequest("/materias");


        // ACTUALIZAR INTERFAZ //

        actualizarEstadisticas();

        actualizarFiltroSemestres();

        filtrarMaterias();


        // LIMPIAR MENSAJE //

        mostrarMensaje("", "");

    } catch (error) {

        console.error(
            "Error al cargar materias:",
            error.message
        );

        mostrarMensaje(
            "No se pudieron cargar las materias.",
            "error"
        );

    }

}


// ACTUALIZAR ESTADISTICAS //

function actualizarEstadisticas() {

    // CALCULAR TOTAL DE MATERIAS //

    const totalMaterias = materias.length;


    // CALCULAR TOTAL DE CREDITOS //

    const totalCreditos = materias.reduce(
        (total, materia) => total + Number(materia.credits),
        0
    );


    // CALCULAR SEMESTRES DIFERENTES //

    const semestres = new Set(
        materias.map(materia => materia.semester)
    );


    // ACTUALIZAR ELEMENTOS //

    document.getElementById("total-subjects")
        .textContent = totalMaterias;

    document.getElementById("total-credits")
        .textContent = totalCreditos;

    document.getElementById("total-semesters")
        .textContent = semestres.size;

}


// ACTUALIZAR FILTRO DE SEMESTRES //

function actualizarFiltroSemestres() {

    const filtro =
        document.getElementById("semester-filter");

    const valorAnterior = filtro.value;


    // OBTENER SEMESTRES UNICOS //

    const semestres = [
        ...new Set(
            materias.map(materia => materia.semester)
        )
    ].sort((a, b) => a - b);


    // LIMPIAR OPCIONES //

    filtro.replaceChildren();


    // CREAR OPCION GENERAL //

    const opcionGeneral =
        document.createElement("option");

    opcionGeneral.value = "all";

    opcionGeneral.textContent =
        "Todos los semestres";

    filtro.appendChild(opcionGeneral);


    // GENERAR OPCIONES //

    semestres.forEach(semestre => {

        const opcion =
            document.createElement("option");

        opcion.value = String(semestre);

        opcion.textContent =
            `Semestre ${semestre}`;

        filtro.appendChild(opcion);

    });


    // CONSERVAR FILTRO ANTERIOR //

    const existeOpcion = Array.from(filtro.options)
        .some(opcion => opcion.value === valorAnterior);

    filtro.value = existeOpcion
        ? valorAnterior
        : "all";

}


// MOSTRAR MATERIAS //

function mostrarMaterias(listaMaterias) {

    const contenedor =
        document.getElementById("subjects-grid");

    const estadoVacio =
        document.getElementById("subjects-empty");


    // LIMPIAR CONTENEDOR //

    contenedor.replaceChildren();


    // COMPROBAR EXISTENCIA DE MATERIAS //

    if (listaMaterias.length === 0) {

        contenedor.hidden = true;

        estadoVacio.hidden = false;

        return;

    }


    // MOSTRAR CONTENEDOR //

    contenedor.hidden = false;

    estadoVacio.hidden = true;


    // GENERAR TARJETAS //

    listaMaterias.forEach(materia => {

        const tarjeta = crearTarjetaMateria(materia);

        contenedor.appendChild(tarjeta);

    });


    // ACTUALIZAR ICONOS //

    if (window.lucide) {

        window.lucide.createIcons();

    }

}


// CREAR TARJETA DE MATERIA //

function crearTarjetaMateria(materia) {

    const tarjeta = document.createElement("article");

    tarjeta.className = "subject-card";


    // ENCABEZADO //

    const encabezado = document.createElement("div");

    encabezado.className = "subject-card-header";


    const icono = document.createElement("div");

    icono.className = "subject-card-icon";

    icono.appendChild(
        crearIcono("book-open")
    );


    const semestre = document.createElement("span");

    semestre.className = "subject-semester-badge";

    semestre.textContent =
        `Semestre ${materia.semester}`;


    encabezado.append(icono, semestre);


    // INFORMACION PRINCIPAL //

    const informacion = document.createElement("div");

    informacion.className = "subject-card-info";


    const nombre = document.createElement("h2");

    nombre.textContent = materia.name;


    const descripcion = document.createElement("p");

    descripcion.className = "subject-card-description";

    descripcion.textContent =
        materia.description || "Sin descripción";


    informacion.append(nombre, descripcion);


    // INFORMACION ADICIONAL //

    const detalles = document.createElement("div");

    detalles.className = "subject-card-details";


    const docente = crearDetalle(
        "user-round",
        materia.teacher || "Sin docente asignado"
    );


    const creditos = crearDetalle(
        "graduation-cap",
        `${materia.credits} créditos`
    );


    detalles.append(docente, creditos);


    // ACCIONES //

    const acciones = document.createElement("div");

    acciones.className = "subject-card-actions";


    // BOTON EDITAR //

    const editar = document.createElement("button");

    editar.type = "button";

    editar.className = "subject-edit-button";

    editar.dataset.id = materia.id;

    editar.append(
        crearIcono("pencil"),
        document.createTextNode("Editar")
    );

    editar.addEventListener("click", () => {

        abrirModalEdicion(materia);

    });


    // BOTON ELIMINAR //

    const eliminar = document.createElement("button");

    eliminar.type = "button";

    eliminar.className = "subject-delete-button";

    eliminar.dataset.id = materia.id;

    eliminar.append(
        crearIcono("trash-2"),
        document.createTextNode("Eliminar")
    );

    eliminar.addEventListener("click", () => {

        abrirModalEliminacion(materia);

    });


    acciones.append(editar, eliminar);


    // CONSTRUIR TARJETA //

    tarjeta.append(
        encabezado,
        informacion,
        detalles,
        acciones
    );

    return tarjeta;

}


// CREAR DETALLE DE MATERIA //

function crearDetalle(nombreIcono, contenido) {

    const detalle = document.createElement("div");

    detalle.className = "subject-detail";


    const texto = document.createElement("span");

    texto.textContent = contenido;


    detalle.append(
        crearIcono(nombreIcono),
        texto
    );

    return detalle;

}


// CREAR ICONOS //

function crearIcono(nombre) {

    const icono = document.createElement("i");

    icono.setAttribute("data-lucide", nombre);

    icono.setAttribute("aria-hidden", "true");

    return icono;

}


// MOSTRAR MENSAJES //

function mostrarMensaje(mensaje, tipo) {

    const contenedor =
        document.getElementById("subjects-message");

    contenedor.textContent = mensaje;

    contenedor.className =
        `subjects-message ${tipo}`.trim();

}


// INICIALIZAR EVENTOS //

function inicializarEventos() {

    const nuevoBoton =
        document.getElementById("new-subject-button");

    const cerrarBoton =
        document.getElementById("close-modal-button");

    const cancelarBoton =
        document.getElementById("cancel-modal-button");

    const formulario =
        document.getElementById("subject-form");


    // EVENTOS DE BUSQUEDA Y FILTRADO //

    document.getElementById("search-subject")
        .addEventListener("input", filtrarMaterias);

    document.getElementById("semester-filter")
        .addEventListener("change", filtrarMaterias);


    // ABRIR FORMULARIO //

    nuevoBoton.addEventListener(
        "click",
        abrirModalCreacion
    );


    // CERRAR FORMULARIO //

    cerrarBoton.addEventListener(
        "click",
        cerrarModalMateria
    );

    cancelarBoton.addEventListener(
        "click",
        cerrarModalMateria
    );


    // ENVIAR FORMULARIO //

    formulario.addEventListener(
        "submit",
        guardarMateria
    );


    // EVENTOS DE ELIMINACION //

    document.getElementById("cancel-delete-button")
        .addEventListener(
            "click",
            cerrarModalEliminacion
        );

    document.getElementById("confirm-delete-button")
        .addEventListener(
            "click",
            eliminarMateria
        );


    // LIMPIAR MATERIA SELECCIONADA //

    document.getElementById("delete-modal")
        .addEventListener("close", () => {

            materiaSeleccionada = null;

        });

}


// ABRIR MODAL DE CREACION //

function abrirModalCreacion() {

    const modal =
        document.getElementById("subject-modal");

    const formulario =
        document.getElementById("subject-form");


    // LIMPIAR FORMULARIO //

    formulario.reset();

    document.getElementById("subject-id").value = "";


    // CONFIGURAR TITULO //

    document.getElementById("modal-title")
        .textContent = "Nueva materia";


    // LIMPIAR MENSAJES //

    mostrarMensajeFormulario("", "");


    // ABRIR MODAL //

    modal.showModal();

    document.getElementById("subject-name").focus();

}


// CERRAR MODAL DE MATERIA //

function cerrarModalMateria() {

    const modal =
        document.getElementById("subject-modal");

    modal.close();

}


// MOSTRAR MENSAJES DEL FORMULARIO //

function mostrarMensajeFormulario(mensaje, tipo) {

    const contenedor =
        document.getElementById("subject-form-message");

    contenedor.textContent = mensaje;

    contenedor.className =
        `subjects-message ${tipo}`.trim();

}


// GUARDAR MATERIA //

async function guardarMateria(evento) {

    evento.preventDefault();


    // EVITAR ENVIOS DUPLICADOS //

    if (document.getElementById("save-subject-button").disabled) {

        return;

    }


    // IDENTIFICAR OPERACION //

    const materiaId =
        document.getElementById("subject-id").value;

    const esEdicion = materiaId !== "";

    const endpoint = esEdicion
        ? `/materias/${materiaId}`
        : "/materias";

    const metodo = esEdicion
        ? "PUT"
        : "POST";


    // OBTENER DATOS DEL FORMULARIO //

    const nombre = document.getElementById("subject-name")
        .value.trim();

    const creditos = Number(
        document.getElementById("subject-credits").value
    );

    const semestre = Number(
        document.getElementById("subject-semester").value
    );

    const docente = document.getElementById("subject-teacher")
        .value.trim();

    const descripcion = document.getElementById("subject-description")
        .value.trim();


    // VALIDAR NOMBRE //

    if (!nombre || nombre.length > 100) {

        mostrarMensajeFormulario(
            "Introduce un nombre válido para la materia.",
            "error"
        );

        return;

    }


    // VALIDAR CREDITOS //

    if (!Number.isInteger(creditos) ||
        creditos < 1 ||
        creditos > 32767) {

        mostrarMensajeFormulario(
            "Introduce una cantidad válida de créditos.",
            "error"
        );

        return;

    }


    // VALIDAR SEMESTRE //

    if (!Number.isInteger(semestre) ||
        semestre < 1 ||
        semestre > 32767) {

        mostrarMensajeFormulario(
            "Introduce un semestre válido.",
            "error"
        );

        return;

    }


    // VALIDAR DOCENTE //

    if (docente.length > 100) {

        mostrarMensajeFormulario(
            "El nombre del docente es demasiado largo.",
            "error"
        );

        return;

    }


    // CONSTRUIR OBJETO //

    const datos = {

        name: nombre,
        credits: creditos,
        semester: semestre,
        teacher: docente || null,
        description: descripcion || null

    };


    // OBTENER BOTONES Y MODAL //

    const botonGuardar =
        document.getElementById("save-subject-button");

    const botonCerrar =
        document.getElementById("close-modal-button");

    const botonCancelar =
        document.getElementById("cancel-modal-button");

    const modal =
        document.getElementById("subject-modal");


    // IMPEDIR CIERRE DURANTE EL REGISTRO //

    const impedirCierre = evento => evento.preventDefault();

    modal.addEventListener("cancel", impedirCierre);


    try {

        // BLOQUEAR BOTONES //

        botonGuardar.disabled = true;

        botonCerrar.disabled = true;

        botonCancelar.disabled = true;


        // MOSTRAR MENSAJE DE CARGA //

        mostrarMensajeFormulario(
            esEdicion
                ? "Actualizando materia..."
                : "Guardando materia...",
            "loading"
        );


        // ENVIAR DATOS A LA API //

        await apiRequest(endpoint, {

            method: metodo,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(datos)

        });


        // ACTUALIZAR LISTADO //

        await cargarMaterias();


        // CERRAR FORMULARIO //

        cerrarModalMateria();


        // MOSTRAR MENSAJE DE EXITO //

        if (!document.getElementById("subjects-message")
            .classList.contains("error")) {

            mostrarMensaje(
                esEdicion
                    ? "Materia actualizada correctamente."
                    : "Materia registrada correctamente.",
                "success"
            );

        }

    } catch (error) {

        console.error(
            "Error al guardar materia:",
            error.message
        );

        mostrarMensajeFormulario(
            error.message,
            "error"
        );

    } finally {

        // HABILITAR BOTONES //

        botonGuardar.disabled = false;

        botonCerrar.disabled = false;

        botonCancelar.disabled = false;

        modal.removeEventListener("cancel", impedirCierre);

    }

}


// FILTRAR MATERIAS //

function filtrarMaterias() {

    // OBTENER VALORES DE LOS FILTROS //

    const busqueda = document.getElementById("search-subject")
        .value.trim().toLowerCase();

    const semestre = document.getElementById("semester-filter")
        .value;


    // FILTRAR LISTADO //

    const materiasFiltradas = materias.filter(materia => {

        const coincideBusqueda = materia.name
            .toLowerCase()
            .includes(busqueda);

        const coincideSemestre =
            semestre === "all" ||
            String(materia.semester) === semestre;

        return coincideBusqueda && coincideSemestre;

    });


    // MOSTRAR RESULTADOS //

    mostrarMaterias(materiasFiltradas);

}


// ABRIR MODAL DE EDICION //

function abrirModalEdicion(materia) {

    const modal =
        document.getElementById("subject-modal");


    // CONFIGURAR TITULO //

    document.getElementById("modal-title")
        .textContent = "Editar materia";


    // CARGAR IDENTIFICADOR //

    document.getElementById("subject-id")
        .value = materia.id;


    // CARGAR DATOS DE LA MATERIA //

    document.getElementById("subject-name")
        .value = materia.name;

    document.getElementById("subject-credits")
        .value = materia.credits;

    document.getElementById("subject-semester")
        .value = materia.semester;

    document.getElementById("subject-teacher")
        .value = materia.teacher || "";

    document.getElementById("subject-description")
        .value = materia.description || "";


    // LIMPIAR MENSAJES //

    mostrarMensajeFormulario("", "");


    // ABRIR MODAL //

    modal.showModal();

    document.getElementById("subject-name").focus();

}


// ABRIR MODAL DE ELIMINACION //

function abrirModalEliminacion(materia) {

    // ALMACENAR MATERIA SELECCIONADA //

    materiaSeleccionada = materia;


    // OBTENER ELEMENTOS //

    const modal =
        document.getElementById("delete-modal");

    const mensaje =
        document.getElementById("delete-subject-message");


    // CONFIGURAR MENSAJE //

    mensaje.textContent =
        `¿Estás seguro de eliminar "${materia.name}"?`;


    // ABRIR MODAL //

    modal.showModal();

    document.getElementById("cancel-delete-button")
        .focus();

}


// CERRAR MODAL DE ELIMINACION //

function cerrarModalEliminacion() {

    const modal =
        document.getElementById("delete-modal");


    // CERRAR MODAL //

    modal.close();


    // LIMPIAR MATERIA SELECCIONADA //

    materiaSeleccionada = null;

}


// ELIMINAR MATERIA //

async function eliminarMateria() {

    // VALIDAR MATERIA SELECCIONADA //

    if (!materiaSeleccionada) {

        return;

    }


    // OBTENER ELEMENTOS //

    const modal =
        document.getElementById("delete-modal");

    const botonConfirmar =
        document.getElementById("confirm-delete-button");

    const botonCancelar =
        document.getElementById("cancel-delete-button");

    const mensaje =
        document.getElementById("delete-subject-message");


    // EVITAR SOLICITUDES DUPLICADAS //

    if (botonConfirmar.disabled) {

        return;

    }


    // OBTENER IDENTIFICADOR //

    const materiaId = materiaSeleccionada.id;


    // IMPEDIR CIERRE DURANTE LA ELIMINACION //

    const impedirCierre = evento => evento.preventDefault();

    modal.addEventListener("cancel", impedirCierre);


    try {

        // BLOQUEAR BOTONES //

        botonConfirmar.disabled = true;

        botonCancelar.disabled = true;


        // MOSTRAR MENSAJE DE CARGA //

        mensaje.textContent = "Eliminando materia...";


        // ENVIAR SOLICITUD A LA API //

        await apiRequest(`/materias/${materiaId}`, {

            method: "DELETE"

        });


        // ACTUALIZAR LISTADO //

        await cargarMaterias();


        // CERRAR MODAL //

        cerrarModalEliminacion();


        // MOSTRAR MENSAJE DE EXITO //

        if (!document.getElementById("subjects-message")
            .classList.contains("error")) {

            mostrarMensaje(
                "Materia eliminada correctamente.",
                "success"
            );

        }

    } catch (error) {

        // MOSTRAR ERROR //

        console.error(
            "Error al eliminar materia:",
            error.message
        );

        mensaje.textContent =
            `No se pudo eliminar la materia: ${error.message}`;

    } finally {

        // HABILITAR BOTONES //

        botonConfirmar.disabled = false;

        botonCancelar.disabled = false;

        modal.removeEventListener("cancel", impedirCierre);

    }

}


