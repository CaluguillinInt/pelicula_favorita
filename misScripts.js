function recomendar(genero) {

    let edadInput = document.getElementById("edad").value;
    let edad = parseInt(edadInput);
    let recomendacion = document.getElementById("recomendacion");

  
    if (edadInput === "" || isNaN(edad) || edad < 1) {
        recomendacion.textContent = " Por favor, ingresa una edad válida";
        return;
    }

    switch (genero) {
        case "drama":
            if (edad < 13) {
                recomendacion.textContent = "El Rey León (1994)";
            } else if (edad < 18) {
                recomendacion.textContent = "Forrest Gump";
            } else {
                recomendacion.textContent = "El Padrino";
            }
            break;

        case "comedia":
            if (edad < 13) {
                recomendacion.textContent = "Mi villano favorito";
            } else if (edad < 18) {
                recomendacion.textContent = "La era de hielo";
            } else {
                recomendacion.textContent = "Superbad";
            }
            break;

        case "musical":
            if (edad < 13) {
                recomendacion.textContent = "Frozen: Una aventura congelada";
            } else if (edad < 18) {
                recomendacion.textContent = "High School Musical";
            } else {
                recomendacion.textContent = "La La Land";
            }
            break;

        case "crimen":
            if (edad < 13) {
                recomendacion.textContent = "¡No hay películas de crimen para menores de 13! Prueba otro género ";
            } else if (edad < 18) {
                recomendacion.textContent = "Catch Me If You Can (Atrápame si puedes)";
            } else {
                recomendacion.textContent = "Pulp Fiction";
            }
            break;

        default:
            recomendacion.textContent = "Género no disponible";
    }
}



