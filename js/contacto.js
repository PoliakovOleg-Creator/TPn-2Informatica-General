// VALIDACIÓN DEL FORMULARIO DE CONTACTO (contacto.html)

// Capturo el formulario, sus campos y el mensaje final
const formulario = document.querySelector("#formContacto");
const campoNombre = document.querySelector("#nombre");
const campoEmail = document.querySelector("#email");
const campoMotivo = document.querySelector("#motivo");
const campoMensaje = document.querySelector("#mensaje");
const mensajeOk = document.querySelector("#mensajeOk");

// Expresión regular para el email: texto + @ + texto + . + texto (sin espacios)
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Función para mostrar un error debajo de un campo
function mostrarError(campo, idError, texto) {
    const parrafoError = document.querySelector(idError);
    parrafoError.innerText = texto;
    parrafoError.classList.remove("oculto");
    campo.classList.add("is-invalid");
}

// Función para borrar el error de un campo
function limpiarError(campo, idError) {
    const parrafoError = document.querySelector(idError);
    parrafoError.innerText = "";
    parrafoError.classList.add("oculto");
    campo.classList.remove("is-invalid");
}

// Cuando se intenta enviar el formulario
formulario.addEventListener("submit", (evento) => {
    // Evito que el formulario se envíe y la página se recargue
    evento.preventDefault();

    // Leo los valores y saco los espacios del principio y del final
    const nombre = campoNombre.value.trim();
    const email = campoEmail.value.trim();
    const motivo = campoMotivo.value;
    const mensaje = campoMensaje.value.trim();

    // Empiezo suponiendo que todo está bien
    let formularioValido = true;
    mensajeOk.classList.add("oculto");

    // 1. Nombre: obligatorio, entre 3 y 50 caracteres
    if (nombre === "") {
        mostrarError(campoNombre, "#errorNombre", "Escribí tu nombre.");
        formularioValido = false;
    } else if (nombre.length < 3 || nombre.length > 50) {
        mostrarError(campoNombre, "#errorNombre", "El nombre debe tener entre 3 y 50 caracteres.");
        formularioValido = false;
    } else {
        limpiarError(campoNombre, "#errorNombre");
    }

    // 2. Email: obligatorio y con formato correcto (uso la expresión regular)
    if (email === "") {
        mostrarError(campoEmail, "#errorEmail", "Escribí tu correo electrónico.");
        formularioValido = false;
    } else if (!regexEmail.test(email)) {
        mostrarError(campoEmail, "#errorEmail", "El correo no es válido. Ejemplo: nombre@correo.com");
        formularioValido = false;
    } else {
        limpiarError(campoEmail, "#errorEmail");
    }

    // 3. Motivo: hay que elegir una opción
    if (motivo === "") {
        mostrarError(campoMotivo, "#errorMotivo", "Elegí un motivo de consulta.");
        formularioValido = false;
    } else {
        limpiarError(campoMotivo, "#errorMotivo");
    }

    // 4. Mensaje: obligatorio, entre 10 y 500 caracteres
    if (mensaje === "") {
        mostrarError(campoMensaje, "#errorMensaje", "Escribí un mensaje.");
        formularioValido = false;
    } else if (mensaje.length < 10 || mensaje.length > 500) {
        mostrarError(campoMensaje, "#errorMensaje", "El mensaje debe tener entre 10 y 500 caracteres. Ahora tiene " + mensaje.length + ".");
        formularioValido = false;
    } else {
        limpiarError(campoMensaje, "#errorMensaje");
    }

    // Si todo está bien, muestro un aviso y vacío el formulario
    if (formularioValido) {
        mensajeOk.innerText = "¡Gracias, " + nombre + "! Tu mensaje fue enviado correctamente.";
        mensajeOk.classList.remove("oculto");
        formulario.reset();
    }
});
