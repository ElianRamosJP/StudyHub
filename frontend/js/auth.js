
// CONFIGURACION DE LA API //

// EVENTO PRINCIPAL //

document.addEventListener("DOMContentLoaded", () => {

    // INICIALIZAR ICONOS //

    if (window.lucide) {
        window.lucide.createIcons();
    }

    // OBTENER ELEMENTOS //

    const email = document.getElementById("email");

    const password = document.getElementById("password");

    const passwordToggle =
        document.getElementById("password-toggle");

    const loginForm =
        document.getElementById("login-form");

    const formMessage =
        document.getElementById("form-message");

    // MOSTRAR U OCULTAR CONTRASEÑA //

    if (password && passwordToggle) {

        passwordToggle.addEventListener("click", () => {

            const isHidden = password.type === "password";

            password.type = isHidden ? "text" : "password";

            passwordToggle.innerHTML = isHidden
                ? '<i data-lucide="eye-off"></i>'
                : '<i data-lucide="eye"></i>';

            passwordToggle.setAttribute(
                "aria-label",
                isHidden
                    ? "Ocultar contraseña"
                    : "Mostrar contraseña"
            );

            passwordToggle.setAttribute(
                "aria-pressed",
                String(isHidden)
            );

            if (window.lucide) {
                window.lucide.createIcons();
            }

        });

    }

    // CONTROLAR FORMULARIO //

    if (loginForm) {

        loginForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            // OBTENER CREDENCIALES //

            const correo = email.value.trim().toLowerCase();

            const contrasena = password.value;


            // VALIDAR CAMPOS //

            if (!correo || !contrasena) {

                mostrarMensaje(
                    "Completa todos los campos.",
                    "error"
                );

                return;

            }

            // PREPARAR DATOS //

            const datos = new URLSearchParams();

            datos.append("username", correo);

            datos.append("password", contrasena);

            // OBTENER BOTON //

            const submitButton =
                loginForm.querySelector('button[type="submit"]');

            submitButton.disabled = true;

            mostrarMensaje(
                "Verificando credenciales...",
                "loading"
            );

            // CONECTAR CON FASTAPI //

            try {

                const response = await fetch(
                    `${CONFIG.API_URL}/usuarios/login`,
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/x-www-form-urlencoded"
                        },

                        body: datos
                    }
                );

                // PROCESAR RESPUESTA //

                const resultado = await response.json();

                // VALIDAR RESPUESTA //

                if (!response.ok) {

                    const mensaje =
                        typeof resultado.detail === "string"
                            ? resultado.detail
                            : "No se pudo iniciar sesión.";

                    throw new Error(mensaje);

                }

                // VALIDAR TOKEN //

                if (!resultado.access_token) {

                    throw new Error(
                        "La API no devolvió un token válido."
                    );

                }

                // GUARDAR TOKEN JWT //

                saveToken(
                    resultado.access_token,
                    resultado.token_type
                );

                // MOSTRAR MENSAJE DE EXITO //

                mostrarMensaje(
                    "Inicio de sesión exitoso.",
                    "success"
                );

                // REDIRECCIONAR AL DASHBOARD //

                window.location.href = "dashboard.html";

            } catch (error) {

                if (error instanceof TypeError) {

                    mostrarMensaje(
                        "No se pudo conectar con el servidor.",
                        "error"
                    );

                } else {

                    mostrarMensaje(
                        error.message,
                        "error"
                    );

                }

            } finally {

                submitButton.disabled = false;

            }

        });

    }

    // MOSTRAR MENSAJES //

    function mostrarMensaje(mensaje, tipo) {

        if (!formMessage) {
            return;
        }

        formMessage.textContent = mensaje;

        formMessage.className = `form-message ${tipo}`;

    }

});
