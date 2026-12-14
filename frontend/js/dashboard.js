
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

    // MOSTRAR NOMBRE DEL USUARIO //

    userName.textContent =
        `${usuario.first_name} ${usuario.last_name}`;

    // GENERAR INICIALES DEL USUARIO //

    userAvatar.textContent =
        `${usuario.first_name[0]}${usuario.last_name[0]}`
            .toUpperCase();

    // PERSONALIZAR MENSAJE DE BIENVENIDA //

    welcomeTitle.textContent =
        `¡Bienvenido, ${usuario.first_name}!`;

    // CERRAR SESION //

    logoutButton.addEventListener("click", () => {

        logout();

    });

    // MOSTRAR DASHBOARD //

    sessionMessage.hidden = true;

    appLayout.hidden = false;

    // CARGAR ESTADISTICAS //

    await cargarEstadisticas();

    // INICIALIZAR ICONOS //

    if (window.lucide) {

        window.lucide.createIcons();

    }

});


// CARGAR ESTADISTICAS DEL DASHBOARD //

async function cargarEstadisticas() {

    try {

        // CONSULTAR API //

        const [materias, tareas] = await Promise.all([

            apiRequest("/materias"),
            apiRequest("/tareas")

        ]);


        // CLASIFICAR TAREAS //

        const pendientes = tareas.filter(
            tarea => tarea.status === false
        );

        const realizadas = tareas.filter(
            tarea => tarea.status === true
        );


        // ACTUALIZAR INDICADORES //

        document.getElementById("total-subjects")
            .textContent = materias.length;

        document.getElementById("pending-tasks")
            .textContent = pendientes.length;

        document.getElementById("completed-tasks")
            .textContent = realizadas.length;


        // MOSTRAR INFORMACION ADICIONAL //

        mostrarProximasTareas(pendientes);

        mostrarProgresoAcademico(
            tareas.length,
            realizadas.length
        );

    } catch (error) {

        console.error(
            "Error al cargar estadísticas:",
            error.message
        );

        document.getElementById("upcoming-tasks")
            .textContent = "No se pudieron cargar las tareas.";

        document.getElementById("academic-progress")
            .textContent = "No se pudo cargar el progreso.";

    }

}


// MOSTRAR PROXIMAS TAREAS //

function mostrarProximasTareas(tareas) {

    const contenedor =
        document.getElementById("upcoming-tasks");

    contenedor.replaceChildren();


    // FILTRAR Y ORDENAR POR FECHA //

    const proximas = tareas
        .filter(tarea =>
            tarea.due_date &&
            new Date(tarea.due_date) >= new Date()
        )
        .sort((a, b) =>
            new Date(a.due_date) - new Date(b.due_date)
        )
        .slice(0, 5);


    // COMPROBAR EXISTENCIA DE TAREAS //

    if (proximas.length === 0) {

        const mensaje = document.createElement("p");

        mensaje.textContent =
            "No tienes próximas tareas.";

        contenedor.appendChild(mensaje);

        return;

    }


    // GENERAR ELEMENTOS //

    proximas.forEach(tarea => {

        const elemento = document.createElement("div");

        elemento.className = "task-preview";


        const informacion = document.createElement("div");

        informacion.className = "task-preview-info";


        const titulo = document.createElement("h3");

        titulo.textContent = tarea.title;


        const fecha = document.createElement("p");

        fecha.textContent = new Date(
            tarea.due_date
        ).toLocaleDateString("es-CO");


        const prioridad = document.createElement("span");

        const prioridades = {
            low: "Baja",
            medium: "Media",
            high: "Alta"
        };

        prioridad.className = "task-priority";

        prioridad.dataset.priority = tarea.priority;

        prioridad.textContent =
            prioridades[tarea.priority] || "Sin prioridad";


        informacion.append(titulo, fecha);

        elemento.append(informacion, prioridad);

        contenedor.appendChild(elemento);

    });

}

// MOSTRAR PROGRESO ACADEMICO //

function mostrarProgresoAcademico(total, realizadas) {

    const contenedor =
        document.getElementById("academic-progress");

    contenedor.replaceChildren();

    // CALCULAR PORCENTAJE //

    const porcentaje = total > 0
        ? Math.round((realizadas / total) * 100)
        : 0;

    // CREAR GRAFICO CIRCULAR //

    const circulo = document.createElement("div");

    circulo.className = "progress-circle";

    circulo.style.setProperty(
        "--progress",
        `${porcentaje}%`
    );

    const valor = document.createElement("span");

    valor.textContent = `${porcentaje}%`;


    const descripcion = document.createElement("p");

    descripcion.className = "progress-description";

    descripcion.textContent =
        `${realizadas} de ${total} tareas completadas`;


    circulo.appendChild(valor);

    contenedor.append(circulo, descripcion);

}

