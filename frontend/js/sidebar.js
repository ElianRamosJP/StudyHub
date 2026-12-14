
// EVENTO PRINCIPAL //

document.addEventListener("DOMContentLoaded", () => {

    const appLayout =
        document.getElementById("app-layout");

    const sidebarToggle =
        document.getElementById("sidebar-toggle");

    const sidebarOverlay =
        document.getElementById("sidebar-overlay");

    const sidebar =
        document.getElementById("sidebar");

    if (!appLayout || !sidebarToggle || !sidebar) {

        return;

    }

    // DETECTAR TAMAÑO DE PANTALLA //

    const mobileQuery =
        window.matchMedia("(max-width: 768px)");

    // RECUPERAR PREFERENCIA //

    let isCollapsed =
        localStorage.getItem("sidebar_collapsed") === "true";


    // ACTUALIZAR INTERFAZ //

    function updateSidebar() {

        const isMobile = mobileQuery.matches;

        const mobileOpen = appLayout.classList.contains(
            "mobile-sidebar-open"
        );

        appLayout.classList.toggle(
            "sidebar-collapsed",
            !isMobile && isCollapsed
        );

        sidebar.inert = isMobile && !mobileOpen;

        const expanded = isMobile
            ? mobileOpen
            : !isCollapsed;

        sidebarToggle.setAttribute(
            "aria-expanded",
            String(expanded)
        );

        sidebarToggle.setAttribute(
            "aria-label",
            expanded ? "Cerrar menú" : "Abrir menú"
        );

        const iconName = expanded
            ? "panel-left-close"
            : "panel-left-open";

        sidebarToggle.innerHTML =
            `<i data-lucide="${iconName}"></i>`;

        if (window.lucide) {

            window.lucide.createIcons();

        }

    }

    // ABRIR O PLEGAR MENU //

    sidebarToggle.addEventListener("click", () => {

        if (mobileQuery.matches) {

            appLayout.classList.toggle(
                "mobile-sidebar-open"
            );

        } else {

            isCollapsed = !isCollapsed;

            localStorage.setItem(
                "sidebar_collapsed",
                String(isCollapsed)
            );

        }

        updateSidebar();

    });

    // CERRAR MENU MOVIL //

    function closeMobileSidebar() {

        appLayout.classList.remove(
            "mobile-sidebar-open"
        );

        updateSidebar();

        sidebarToggle.focus();

    }

    // CERRAR AL PULSAR EL FONDO //

    sidebarOverlay?.addEventListener(
        "click",
        closeMobileSidebar
    );

    // CERRAR CON LA TECLA ESCAPE //

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            appLayout.classList.contains("mobile-sidebar-open")
        ) {

            closeMobileSidebar();

        }

    });

    // DETECTAR CAMBIOS DE PANTALLA //

    mobileQuery.addEventListener("change", () => {

        appLayout.classList.remove(
            "mobile-sidebar-open"
        );

        updateSidebar();

    });

    // APLICAR ESTADO INICIAL //

    updateSidebar();

});
