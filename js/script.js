// Definimos las variables
const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const textoPrincipal = document.getElementById('texto-principal');
const imagen = document.getElementById('imagen-gato');

// Lista de textos para cuando dicen que NO
const frasesTristes = [
    "¿Seguro que no quieres volver?",
    "¿No extrañas lo nuestro?",
    "Piénsalo bien...",
    "Me harías muy feliz...",
    "No me hagas esto 😭",
    "¡Por favor!",
    "Voy a llorar...",
    "Está bien, tú ganas..."
];

// Lista de imágenes para cuando dicen que NO (Asegúrate de tener estas fotos en tu carpeta img)
const imagenesTristes = [
    "img/gato1.jpg", 
    "img/gato2.jpg",
    "img/gato3.jpg", 
    "img/gato4.jpg"
];

let contadorClicks = 0;

// Función cuando clickean "No"
btnNo.addEventListener('click', function() {
    // 1. Cambiar el texto del botón NO (opcional, para moverlo de lugar si quisieras)
    // Pero aquí haremos lo del video: agrandar el botón SÍ.
    
    contadorClicks++;

    // Aumentar el tamaño del botón SÍ
    let tamañoActual = 1.2 + (contadorClicks * 0.5); // Aumenta 0.5rem cada vez
    btnSi.style.fontSize = `${tamañoActual}rem`;
    btnSi.style.padding = `${10 + (contadorClicks * 5)}px ${30 + (contadorClicks * 10)}px`;

    // Cambiar el texto principal por una frase triste aleatoria o en orden
    if (contadorClicks < frasesTristes.length) {
        textoPrincipal.innerText = frasesTristes[contadorClicks];
    } else {
        textoPrincipal.innerText = "¡Ya di que sí por favor! 😠";
    }

    // Cambiar la imagen (bucle entre las imágenes que tengas)
    // El % asegura que si se acaban las fotos, vuelva a empezar la lista
    let indiceImagen = contadorClicks % imagenesTristes.length; 
    imagen.src = imagenesTristes[indiceImagen];
});

// Función cuando clickean "Sí"
btnSi.addEventListener('click', function() {
    // Ocultar botones y cambiar todo
    document.querySelector('.botones').style.display = 'none';
    textoPrincipal.innerText = "¡Sabía que aceptarías! ❤️ Te quiero mucho.";
    imagen.src = "img/gato-feliz.jpg"; // Pon aquí tu gif de celebración
    
    // Opcional: Lanzar confeti o música aquí si quisieras agregar más adelante
});