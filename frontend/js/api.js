
// OBTENER TOKEN JWT //

function getToken() {

    return sessionStorage.getItem(CONFIG.TOKEN_KEY);

}

// GUARDAR TOKEN JWT //

function saveToken(accessToken, tokenType = "bearer") {

    sessionStorage.setItem(
        CONFIG.TOKEN_KEY,
        accessToken
    );

    sessionStorage.setItem(
        CONFIG.TOKEN_TYPE_KEY,
        tokenType
    );

}

// ELIMINAR TOKEN JWT //

function removeToken() {

    sessionStorage.removeItem(CONFIG.TOKEN_KEY);

    sessionStorage.removeItem(CONFIG.TOKEN_TYPE_KEY);

}

// COMPROBAR EXISTENCIA DEL TOKEN //

function hasToken() {

    return Boolean(getToken());

}

// CERRAR SESION //

function logout() {

    removeToken();

    window.location.replace("login.html");

}

// REALIZAR SOLICITUDES A LA API //

async function apiRequest(endpoint, options = {}) {

    const token = getToken();

    const headers = new Headers(options.headers || {});

    // AGREGAR TOKEN DE AUTENTICACION //

    if (token) {

        headers.set(
            "Authorization",
            `Bearer ${token}`
        );

    }

    // REALIZAR PETICION HTTP //

    const response = await fetch(
        `${CONFIG.API_URL}${endpoint}`,
        {
            ...options,
            headers: headers
        }
    );

    // CONTROLAR SESION INVALIDA //

    if (response.status === 401) {

        logout();

        throw new Error(
            "La sesión no es válida o ha expirado."
        );

    }

    // RESPUESTA SIN CONTENIDO //

    if (response.status === 204) {

        return null;

    }

    // PROCESAR RESPUESTA //

    const data = await response.json();

    // CONTROLAR ERRORES //

    if (!response.ok) {

        throw new Error(
            typeof data.detail === "string"
                ? data.detail
                : "Error en la solicitud."
        );

    }

    return data;

}

// OBTENER PERFIL DEL USUARIO //

async function getCurrentUser() {

    return await apiRequest("/usuarios/me");

}
