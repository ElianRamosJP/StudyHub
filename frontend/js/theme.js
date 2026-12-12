
// CONFIGURACION DEL TEMA //

const THEME_KEY = "studyhub-theme";

// OBTENER TEMA GUARDADO //

function getSavedTheme() {

    const savedTheme = localStorage.getItem(THEME_KEY);

    return savedTheme === "light" ? "light" : "dark";
}

// APLICAR TEMA //

function applyTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );
}

// CARGAR TEMA INICIAL //

applyTheme(getSavedTheme());

// ACTUALIZAR ICONO //

function updateThemeIcon() {

    const button = document.getElementById("theme-toggle");

    if (!button) return;

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const icon = currentTheme === "dark" ? "sun" : "moon";

    button.innerHTML = `<i data-lucide="${icon}"></i>`;

    button.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "Activar modo claro"
            : "Activar modo oscuro"
    );

    if (window.lucide) {

        window.lucide.createIcons();
    }
}

// CAMBIAR TEMA //

function toggleTheme() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);

    localStorage.setItem(THEME_KEY, newTheme);

    updateThemeIcon();
}

// EVENTOS //

document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("theme-toggle");

    if (button) {

        button.addEventListener("click", toggleTheme);
    }

    updateThemeIcon();
});