const catalogo = [
    "Espejo Mágico",
    "Cabina 360",
    "Letras gigantes",
    "Barra de bebidas",
    "Recuerdos personalizados",
    "Barra de snacks",
    "Corazón LED"
];

const seleccion = [];

function listarServicios() {
    let mensaje = "SERVICIOS DISPONIBLES EN FESTIV\n\n";
    let numero = 1;

    for (const servicio of catalogo) {
        mensaje += numero + ". " + servicio + "\n";
        numero++;
    }

    return mensaje;
}


function agregarServicio() {
    const respuesta = prompt(
        listarServicios() +
        "\n¿Qué número de servicio deseas agregar?"
    );

    if (respuesta === null) {
        alert("Cancelaste la selección del servicio.");
    } else {
        const numeroElegido = Number(respuesta);
        const indice = numeroElegido - 1;
        const servicioElegido = catalogo[indice];

        if (!catalogo.includes(servicioElegido)) {
            alert("Selecciona un número válido.");
        } else if (seleccion.includes(servicioElegido)) {
            alert("Este servicio ya está en tu selección.");
        } else {
            seleccion.push(servicioElegido);
            alert("Agregaste: " + servicioElegido);
        }
    }
}
function mostrarSeleccion() {
    let mensaje = "MI SELECCIÓN FESTIV\n\n";
    let numero = 1;

    if (seleccion.length === 0) {
        mensaje += "Todavía no has agregado servicios.";
    } else {
        for (const servicio of seleccion) {
            mensaje += numero + ". " + servicio + "\n";
            numero++;
        }
    }

    return mensaje;
}

function quitarUltimoServicio() {
    if (seleccion.length === 0) {
        alert("Todavía no tienes servicios para eliminar.");
    } else {
        const servicioEliminado = seleccion.pop();

        alert("Eliminaste de tu selección: " + servicioEliminado);
    }
}

function cambiarServicio() {
    if (seleccion.length === 0) {
        alert("Todavía no tienes servicios para cambiar.");
    } else {
        const respuesta = prompt(
            mostrarSeleccion() +
            "\n¿Qué número de servicio deseas cambiar?"
        );

        if (respuesta !== null) {
            const indice = Number(respuesta) - 1;
            const servicioAnterior = seleccion[indice];

            if (!seleccion.includes(servicioAnterior)) {
                alert("Selecciona un número válido.");
            } else {
                const nuevaRespuesta = prompt(
                    listarServicios() +
                    "\n¿Qué servicio deseas agregar en su lugar?"
                );

                if (nuevaRespuesta !== null) {
                    const nuevoIndice = Number(nuevaRespuesta) - 1;
                    const nuevoServicio = catalogo[nuevoIndice];

                    if (!catalogo.includes(nuevoServicio)) {
                        alert("Selecciona un número válido.");
                    } else if (seleccion.includes(nuevoServicio)) {
                        alert("Ese servicio ya está en tu selección.");
                    } else {
                        seleccion.splice(indice, 1, nuevoServicio);

                        alert(
                            "Cambiaste " + servicioAnterior +
                            " por " + nuevoServicio + "."
                        );
                    }
                }
            }
        }
    }
}

function buscarServicio() {
    const respuesta = prompt(
        listarServicios() +
        "\n¿Qué número de servicio deseas buscar en tu selección?"
    );

    if (respuesta !== null) {
        const indice = Number(respuesta) - 1;
        const servicioBuscado = catalogo[indice];

        if (!catalogo.includes(servicioBuscado)) {
            alert("Selecciona un número válido.");
        } else if (seleccion.includes(servicioBuscado)) {
            const posicion = seleccion.indexOf(servicioBuscado);

            alert(
                "Encontramos " + servicioBuscado +
                " en la posición " + (posicion + 1) +
                " de tu selección."
            );
        } else {
            alert("Este servicio todavía no está en tu selección.");
        }
    }
}

function administrarServicios() {
    let administrando = true;

    while (administrando) {
        const opcion = prompt(
            mostrarSeleccion() +
            "\n\nADMINISTRAR SERVICIOS FESTIV\n\n" +
            "1. Agregar servicio\n" +
            "2. Quitar el último servicio\n" +
            "3. Cambiar un servicio\n" +
            "4. Buscar un servicio\n" +
            "5. Volver al menú principal"
        );

        if (opcion === "1") {
            agregarServicio();
        } else if (opcion === "2") {
            quitarUltimoServicio();
        } else if (opcion === "3") {
            cambiarServicio();
        } else if (opcion === "4") {
            buscarServicio();
        } else if (opcion === "5" || opcion === null) {
            administrando = false;
        } else {
            alert("Selecciona una opción válida.");
        }
    }
}
let continuar = true;

while (continuar) {
    const opcion = prompt(
        "FESTIV - ORGANIZA TU EVENTO\n\n" +
        "1. Explorar y administrar servicios\n" +
        "2. Ver mi selección\n" +
        "3. Salir"
    );

    if (opcion === "1") {
        administrarServicios();
    } else if (opcion === "2") {
        alert(mostrarSeleccion());
    } else if (opcion === "3" || opcion === null) {
        continuar = false;
    } else {
        alert("Selecciona una opción válida.");
    }
}

alert("Gracias por visitar Festiv.");