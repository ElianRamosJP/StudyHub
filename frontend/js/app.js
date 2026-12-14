
// VALIDAR SESION DEL USUARIO //

async function requireAuth() {

    // COMPROBAR EXISTENCIA DEL TOKEN //

    if (!hasToken()) {

        logout();

        return null;

    }

    // VALIDAR TOKEN CON FASTAPI //

    try {

        const usuario = await getCurrentUser();

        return usuario;

    } catch (error) {

        console.error(
            "No se pudo validar la sesión:",
            error.message
        );

        return null;

    }

}
