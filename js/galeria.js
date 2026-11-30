// GALERÍA DE OBRAS CON LA LIBRERÍA VENOBOX (obras.html)

// Creo la galería: VenoBox busca los enlaces con la clase "venobox"
// y hace que al tocarlos la imagen se abra ampliada sobre la página
new VenoBox({
    selector: ".venobox",       // qué enlaces abren la galería
    titleattr: "data-title",    // de qué atributo toma el título de cada imagen
    numeration: true,           // muestra el número de imagen, por ejemplo "2 / 6"
    infinigall: true,           // después de la última imagen vuelve a la primera
    spinner: "flow"             // animación mientras carga la imagen
});
