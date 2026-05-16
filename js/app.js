document.getElementById('btnVerificar').addEventListener('click', () => {
    const inputFrase = document.getElementById('frase').value;
    const divResultado = document.getElementById('resultado');

    // 1. Limpiar el texto: minúsculas, quitar acentos, espacios y puntuación
    const textoLimpio = inputFrase
        .toLowerCase()
        .normalize("NFD") // Separa las letras de sus acentos
        .replace(/[\u0300-\u036f]/g, "") // Elimina los acentos analizados
        .replace(/[^a-z0-9]/g, ""); // Borra todo lo que no sea letra o número

    // Validar si el usuario ingresó algo válido
    if (textoLimpio.length === 0) {
        mostrarResultado("Por favor, escribe una frase válida.", "text-yellow-600");
        return;
    }

    // 2. Comprobar palíndromo con un bucle for
    let esPalindromo = true;
    const largo = textoLimpio.length;

    for (let i = 0; i < largo / 2; i++) {
        // Compara el carácter inicial con su opuesto al final
        if (textoLimpio[i] !== textoLimpio[largo - 1 - i]) {
            esPalindromo = false;
            break; // Rompe el bucle si encuentra una diferencia
        }
    }

    // 3. Mostrar el resultado visual en la pantalla
    if (esPalindromo) {
        mostrarResultado("¡Sí es un palíndromo!", "text-green-600");
    } else {
        mostrarResultado("No es un palíndromo.", "text-red-600");
    }
});

// Función auxiliar para actualizar el contenedor de resultados
function mostrarResultado(mensaje, claseColor) {
    const divResultado = document.getElementById('resultado');
    divResultado.innerText = mensaje;
    divResultado.className = `mt-4 text-center font-bold text-lg ${claseColor}`;
}

