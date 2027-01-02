
// VARIABLES GLOBALES //

let swagger = null;

let especificacion = null;

let seccionActual = "introduction";

let moduloActual = null;

let observador = null;

let framePendiente = false;

const consultaMovil = window.matchMedia("(max-width: 768px)");


// INICIALIZACION DEL PORTAL //

document.addEventListener("DOMContentLoaded", async () => {

    inicializarTema();

    inicializarEventos();

    actualizarUrlBase();

    actualizarMenu();

    await cargarOpenAPI();

});


// CONFIGURACION DEL TEMA //

function inicializarTema() {

    let tema = "dark";

    try {

        tema = localStorage.getItem("studyhub_api_theme") || "dark";

    } catch (error) {

        console.warn("No se pudo recuperar el tema.");

    }

    aplicarTema(tema === "light" ? "light" : "dark");

}


// APLICAR TEMA //

function aplicarTema(tema) {

    document.documentElement.dataset.theme = tema;

    const boton = document.getElementById("theme-toggle");

    const logo = document.querySelector(".sidebar-brand img");

    // ACTUALIZAR ICONO DEL TEMA //

    boton.textContent = tema === "dark" ? "☀" : "☾";

    boton.setAttribute(
        "aria-label",
        tema === "dark"
            ? "Activar tema claro"
            : "Activar tema oscuro"
    );

    // ACTUALIZAR LOGO SEGUN EL TEMA //

    if (logo) {

        logo.src = tema === "light"

            ? "/static/swagger/logo-light.svg"

            : "/static/swagger/logo.svg";

    }

    // GUARDAR PREFERENCIA DEL TEMA //

    try {

        localStorage.setItem("studyhub_api_theme", tema);

    } catch (error) {

        console.warn("No se pudo guardar el tema.");

    }

}


// CAMBIAR TEMA //

function cambiarTema() {

    const temaActual = document.documentElement.dataset.theme;

    aplicarTema(temaActual === "dark" ? "light" : "dark");

}


// CONFIGURACION DE EVENTOS //

function inicializarEventos() {

    document.getElementById("theme-toggle")
        .addEventListener("click", cambiarTema);

    document.getElementById("sidebar-toggle")
        .addEventListener("click", alternarMenu);

    document.getElementById("sidebar-overlay")
        .addEventListener("click", cerrarMenuMovil);

    document.getElementById("explore-button")
        .addEventListener("click", () => {

            mostrarSeccion("endpoints");

        });

    document.getElementById("authentication-button")
        .addEventListener("click", () => {

            mostrarSeccion("endpoints");

        });

    document.getElementById("endpoint-search")
        .addEventListener("input", aplicarFiltros);

    document.getElementById("copy-url-button")
        .addEventListener("click", (evento) => {

            copiarTexto(window.location.origin, evento.currentTarget);

        });

    document.querySelectorAll("[data-section]")
        .forEach(boton => {

            boton.addEventListener("click", () => {

                mostrarSeccion(boton.dataset.section);

            });

        });

    document.querySelectorAll("[data-copy]")
        .forEach(boton => {

            boton.addEventListener("click", () => {

                copiarTexto(boton.dataset.copy, boton);

            });

        });

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {

            cerrarMenuMovil();

        }

    });

    consultaMovil.addEventListener("change", () => {

        cerrarMenuMovil();

        actualizarMenu();

    });

}


// CONFIGURACION DEL MENU LATERAL //

function alternarMenu() {

    const layout = document.getElementById("portal-layout");

    if (consultaMovil.matches) {

        layout.classList.toggle("mobile-sidebar-open");

    } else {

        layout.classList.toggle("sidebar-collapsed");

    }

    actualizarMenu();

}


function cerrarMenuMovil() {

    document.getElementById("portal-layout")
        .classList.remove("mobile-sidebar-open");

    actualizarMenu();

}


function actualizarMenu() {

    const layout = document.getElementById("portal-layout");

    const boton = document.getElementById("sidebar-toggle");

    const overlay = document.getElementById("sidebar-overlay");

    const sidebar = document.getElementById("sidebar");

    const abierto = consultaMovil.matches

        ? layout.classList.contains("mobile-sidebar-open")

        : !layout.classList.contains("sidebar-collapsed");

    boton.setAttribute("aria-expanded", String(abierto));

    sidebar.inert = !abierto;

    overlay.hidden = !(consultaMovil.matches && abierto);

}


// CARGA DE OPENAPI //

async function cargarOpenAPI() {

    try {

        const respuesta = await fetch("/openapi.json", {

            cache: "no-store"

        });

        if (!respuesta.ok) {

            throw new Error(`Error HTTP ${respuesta.status}`);

        }

        especificacion = await respuesta.json();

        if (!especificacion.paths) {

            throw new Error("La especificación OpenAPI no es válida.");

        }

        actualizarEstadisticas();

        generarMenuAPI();

        inicializarSwagger();

        actualizarEstadoConexion(true);

    } catch (error) {

        console.error("Error al cargar OpenAPI:", error);

        actualizarEstadoConexion(false);

        mostrarMensaje(
            "No se pudo inicializar la documentación: " + error.message
        );

    }

}


// INICIALIZACION DE SWAGGER //

function inicializarSwagger() {

    if (typeof SwaggerUIBundle !== "function") {

        throw new Error("Swagger UI no se encuentra disponible.");

    }

    swagger = SwaggerUIBundle({

        spec: especificacion,

        dom_id: "#swagger-ui",

        deepLinking: false,

        docExpansion: "list",

        defaultModelsExpandDepth: 0,

        defaultModelExpandDepth: 1,

        displayRequestDuration: true,

        persistAuthorization: false,

        filter: false,

        validatorUrl: null,

        tryItOutEnabled: false,

        oauth2RedirectUrl:
            window.location.origin + "/docs/oauth2-redirect",

        presets: [

            SwaggerUIBundle.presets.apis

        ],

        layout: "BaseLayout",

        onComplete: () => {

            observarSwagger();

            aplicarFiltros();

        }

    });

    window.ui = swagger;

}


// OBTENER OPERACIONES //

function obtenerOperaciones() {

    const operaciones = [];

    const metodos = [

        "get",
        "post",
        "put",
        "patch",
        "delete",
        "head",
        "options",
        "trace"

    ];

    for (const [ruta, contenido] of Object.entries(
        especificacion.paths || {}
    )) {

        for (const metodo of metodos) {

            const operacion = contenido[metodo];

            if (!operacion) {

                continue;

            }

            operaciones.push({

                ruta: ruta,

                metodo: metodo.toUpperCase(),

                etiquetas: operacion.tags?.length
                    ? operacion.tags
                    : ["default"]

            });

        }

    }

    return operaciones;

}


// OBTENER MODULOS //

function obtenerModulos() {

    const modulos = new Set();

    obtenerOperaciones().forEach(operacion => {

        operacion.etiquetas.forEach(etiqueta => {

            modulos.add(etiqueta);

        });

    });

    // ORDEN DE LOS MODULOS //

    const orden = [

        "default",
        "usuarios",
        "materias",
        "tareas",
        "horarios",
        "periodos academicos",
        "calificaciones",
        "eventos"

    ];

    // OBTENER POSICION DEL MODULO //

    function obtenerPosicion(modulo) {

        const posicion = orden.indexOf(
            normalizarTexto(modulo)
        );

        return posicion === -1
            ? orden.length
            : posicion;

    }

    // ORDENAR MODULOS //

    return Array.from(modulos).sort((a, b) => {

        return obtenerPosicion(a)
            - obtenerPosicion(b);

    });

}


// ACTUALIZAR ESTADISTICAS //

function actualizarEstadisticas() {

    document.getElementById("endpoint-count").textContent =

        obtenerOperaciones().length;

    document.getElementById("module-count").textContent =

        obtenerModulos().length;

    document.getElementById("api-version").textContent =

        "v" + (especificacion.info?.version || "1.0.0");

}


// OBTENER NOMBRE VISIBLE DEL MODULO //

function obtenerNombreModulo(modulo) {

    const nombres = {

        "default": "General",

        "usuarios": "Usuarios",

        "materias": "Materias",

        "tareas": "Tareas",

        "horarios": "Horarios",

        "periodos academicos": "Periodos académicos",

        "calificaciones": "Calificaciones",

        "eventos": "Eventos"

    };

    return nombres[normalizarTexto(modulo)]
        || modulo;

}


// GENERAR MENU DINAMICO //

function generarMenuAPI() {

    const navegacion = document.getElementById(
        "api-navigation"
    );

    navegacion.replaceChildren();

    // ICONOS DE LOS MODULOS //

    const iconos = {

        "default": "⌂",

        "usuarios": "◎",

        "materias": "▤",

        "tareas": "✓",

        "horarios": "▦",

        "periodos academicos": "▧",

        "calificaciones": "▥",

        "calendario": "□",

        "eventos": "◇"

    };

    // GENERAR BOTONES //

    obtenerModulos().forEach(modulo => {

        const boton = document.createElement("button");

        boton.type = "button";

        boton.className = "nav-link";

        boton.dataset.module = modulo;

        // ICONO DEL MODULO //

        const icono = document.createElement("span");

        icono.className = "nav-icon";

        icono.textContent =
            iconos[normalizarTexto(modulo)] || "◇";

        icono.setAttribute("aria-hidden", "true");

        // NOMBRE DEL MODULO //

        const texto = document.createElement("span");

        texto.textContent = obtenerNombreModulo(
            modulo
        );

        // CONSTRUIR BOTON //

        boton.append(icono, texto);

        boton.addEventListener("click", () => {

            mostrarSeccion("module", modulo);

        });

        navegacion.appendChild(boton);

    });

}


// NAVEGACION ENTRE SECCIONES //

function mostrarSeccion(seccion, modulo = null) {

    seccionActual = seccion;

    moduloActual = modulo;

    const introduccion = document.getElementById(
        "introduction-section"
    );

    const autenticacion = document.getElementById(
        "authentication-section"
    );

    const api = document.getElementById("api-section");

    introduccion.hidden = seccion !== "introduction";

    autenticacion.hidden = seccion !== "authentication";

    api.hidden = !["endpoints", "module"].includes(seccion);

    // TITULOS DE LAS SECCIONES //

    const titulos = {

        introduction: "Introducción",

        authentication: "Autenticación",

        endpoints: "Todos los endpoints"

    };

    const titulo = seccion === "module"

        ? obtenerNombreModulo(modulo)

        : titulos[seccion];

    // ACTUALIZAR ENCABEZADOS //

    document.getElementById("breadcrumb-title").textContent = titulo;

    document.getElementById("section-title").textContent = titulo;

    document.getElementById("endpoint-search").value = "";

    // ACTUALIZAR ENLACE ACTIVO //

    document.querySelectorAll(".nav-link").forEach(enlace => {

        const activo = seccion === "module"

            ? enlace.dataset.module === modulo

            : enlace.dataset.section === seccion;

        enlace.classList.toggle("active", activo);

        if (activo) {

            enlace.setAttribute("aria-current", "page");

        } else {

            enlace.removeAttribute("aria-current");

        }

    });

    aplicarFiltros();

    cerrarMenuMovil();

    window.scrollTo({

        top: 0,

        behavior: "auto"

    });

}


// NORMALIZAR TEXTO //

function normalizarTexto(texto) {

    return String(texto || "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}


// FILTRAR MODULOS Y ENDPOINTS //

function aplicarFiltros() {

    const busqueda = normalizarTexto(

        document.getElementById("endpoint-search").value

    );

    const grupos = document.querySelectorAll(

        "#swagger-ui .opblock-tag-section"

    );

    let coincidencias = 0;

    grupos.forEach(grupo => {

        const etiqueta = grupo.querySelector(".opblock-tag");

        const nombreModulo = etiqueta?.getAttribute("data-tag")

            || etiqueta?.querySelector("a")?.textContent

            || etiqueta?.textContent

            || "";

        const coincideModulo = !moduloActual

            || normalizarTexto(nombreModulo)

                === normalizarTexto(moduloActual);

        const operaciones = grupo.querySelectorAll(".opblock");

        let visibles = 0;

        operaciones.forEach(operacion => {

            const resumen = operacion.querySelector(".opblock-summary");

            const contenido = normalizarTexto(

                resumen?.textContent || operacion.textContent

            );

            const coincideBusqueda = !busqueda

                || busqueda.split(/\s+/).every(termino =>

                    contenido.includes(termino)

                    || normalizarTexto(nombreModulo).includes(termino)

                );

            const visible = coincideModulo && coincideBusqueda;

            operacion.hidden = !visible;

            if (visible) {

                visibles++;

                coincidencias++;

            }

        });

        grupo.hidden = !coincideModulo

            || (operaciones.length > 0 && visibles === 0);

    });

    // MOSTRAR U OCULTAR ESQUEMAS //

    const modelos = document.querySelector("#swagger-ui section.models");

    if (modelos) {

        modelos.hidden = Boolean(moduloActual || busqueda);

    }

    // MOSTRAR MENSAJE SIN RESULTADOS //

    document.getElementById("search-message").hidden =

        !busqueda || coincidencias > 0;

}


// OBSERVAR CAMBIOS EN SWAGGER //

function observarSwagger() {

    if (observador) {

        observador.disconnect();

    }

    const contenedor = document.getElementById("swagger-ui");

    observador = new MutationObserver(() => {

        if (framePendiente) {

            return;

        }

        framePendiente = true;

        requestAnimationFrame(() => {

            framePendiente = false;

            aplicarFiltros();

        });

    });

    observador.observe(contenedor, {

        childList: true,

        subtree: true

    });

}


// ACTUALIZAR URL BASE //

function actualizarUrlBase() {

    document.getElementById("base-url").textContent =

        window.location.origin;

}


// ESTADO DE CONEXION //

function actualizarEstadoConexion(conectado) {

    const estado = document.getElementById("connection-status");

    const indicador = document.getElementById("status-dot");

    estado.textContent = conectado

        ? "API disponible"

        : "API no disponible";

    indicador.classList.toggle("online", conectado);

    indicador.classList.toggle("offline", !conectado);

}


// COPIAR TEXTO //

async function copiarTexto(texto, boton) {

    try {

        await navigator.clipboard.writeText(texto);

        const textoOriginal = boton.textContent;

        boton.textContent = "Copiado";

        setTimeout(() => {

            boton.textContent = textoOriginal;

        }, 1500);

    } catch (error) {

        mostrarMensaje("No se pudo copiar automáticamente.");

    }

}


// MOSTRAR MENSAJES //

function mostrarMensaje(mensaje) {

    document.getElementById("portal-message").textContent = mensaje;

}