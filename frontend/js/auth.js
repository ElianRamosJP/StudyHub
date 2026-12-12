
// EVENTO PRINCIPAL //

document.addEventListener("DOMContentLoaded", () => {

    // INICIALIZAR ICONOS //

    if (window.lucide) {

        window.lucide.createIcons();
    }

    // OBTENER ELEMENTOS //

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

        loginForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (formMessage) {

                formMessage.textContent =
                    "Formulario validado. Conexión con la API pendiente.";
            }
        });
    }

});