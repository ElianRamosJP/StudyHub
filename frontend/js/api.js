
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

    let body = options.body;


    // AGREGAR TOKEN DE AUTENTICACION //

    if (token) {

        headers.set(
            "Authorization",
            `Bearer ${token}`
        );

    }


    // PROCESAR CUERPO DE LA SOLICITUD //

    if (body !== undefined && body !== null) {

        // CONVERTIR OBJETOS JAVASCRIPT A JSON //

        if (
            typeof body === "object" &&
            (
                Object.getPrototypeOf(body) === Object.prototype ||
                Object.getPrototypeOf(body) === null ||
                Array.isArray(body)
            )
        ) {

            body = JSON.stringify(body);

            if (!headers.has("Content-Type")) {

                headers.set(
                    "Content-Type",
                    "application/json"
                );

            }

        }


        // RECONOCER DATOS JSON YA SERIALIZADOS //

        else if (typeof body === "string") {

            try {

                JSON.parse(body);

                if (!headers.has("Content-Type")) {

                    headers.set(
                        "Content-Type",
                        "application/json"
                    );

                }

            } catch {

                // CONSERVAR EL FORMATO ORIGINAL //

            }

        }

    }


    // REALIZAR PETICION HTTP //

    const response = await fetch(
        `${CONFIG.API_URL}${endpoint}`,
        {
            ...options,
            headers: headers,
            body: body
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

    const contentType =
        response.headers.get("Content-Type") || "";

    const data = contentType.includes("application/json")
        ? await response.json()
        : await response.text();


    // CONTROLAR ERRORES //

    if (!response.ok) {

        let mensaje = "Error en la solicitud.";


        // ERRORES PERSONALIZADOS DE FASTAPI //

        if (typeof data?.detail === "string") {

            mensaje = data.detail;

        }


        // ERRORES DE VALIDACION DE PYDANTIC //

        else if (Array.isArray(data?.detail)) {

            mensaje = data.detail.map(error => {

                const campo = Array.isArray(error.loc)
                    ? error.loc
                        .filter(elemento => elemento !== "body")
                        .join(".")
                    : "";

                return campo
                    ? `${campo}: ${error.msg}`
                    : error.msg;

            }).join(" | ");

        }


        // ERRORES EN FORMATO TEXTO //

        else if (typeof data === "string" && data.trim()) {

            mensaje = data;

        }

        throw new Error(mensaje);

    }

    return data;

}


// OBTENER PERFIL DEL USUARIO //

async function getCurrentUser() {

    return await apiRequest("/usuarios/me");

}
