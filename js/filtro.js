// FILTRO DE OBRAS POR TECNOLOGÍA (archivo.html)

// Capturo los elementos del DOM que voy a usar
const botones = document.querySelectorAll(".btn-filtro");
const fichas = document.querySelectorAll(".ficha");
const contador = document.querySelector("#contador");

// Función que muestra solo las obras de la tecnología elegida
function filtrarObras(tecnologia) {
    let visibles = 0;

    // Recorro todas las fichas una por una
    for (let i = 0; i < fichas.length; i++) {
        // Si eligió "todas" o la ficha tiene la clase de esa tecnología, la muestro
        if (tecnologia === "todas" || fichas[i].classList.contains(tecnologia)) {
            fichas[i].classList.remove("oculto");
            visibles++;
        } else {
            fichas[i].classList.add("oculto");
        }
    }

    // Actualizo el texto del contador
    contador.innerText = "Mostrando " + visibles + " de " + fichas.length + " obras";
}

// A cada botón le agrego un evento click
for (let i = 0; i < botones.length; i++) {
    botones[i].addEventListener("click", () => {
        // Le saco la clase "activo" a todos los botones
        for (let j = 0; j < botones.length; j++) {
            botones[j].classList.remove("activo");
        }

        // Marco el botón que se tocó
        botones[i].classList.add("activo");

        // Leo el value del botón y filtro las obras
        filtrarObras(botones[i].value);
    });
}
