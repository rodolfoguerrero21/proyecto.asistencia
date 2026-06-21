// Función para guardar una visita nueva en la memoria del navegador
function guardarVisitaLocal(nuevaVisita) {
    // 1. Obtenemos las visitas que ya existen
    let visitas = obtenerVisitasLocal();
    
    // 2. Agregamos la nueva a la lista
    visitas.push(nuevaVisita);
    
    // 3. Guardamos la lista completa de vuelta en el LocalStorage
    localStorage.setItem('visitas_sede', JSON.stringify(visitas));
}

// Función para recuperar todas las visitas guardadas
function obtenerVisitasLocal() {
    // Leemos el LocalStorage
    const datos = localStorage.getItem('visitas_sede');
    
    // Si hay datos, los convertimos a un arreglo normal. Si no hay nada, devolvemos un arreglo vacío []
    if (datos) {
        return JSON.parse(datos);
    } else {
        return [];
    }
}