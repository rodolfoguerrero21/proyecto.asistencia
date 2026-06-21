function cargarVisitasHoy() {
    const contenedor = document.getElementById('lista-guardia');
    contenedor.innerHTML = '';
    
    const todasLasVisitas = obtenerVisitasLocal();
    
    // Obtener la fecha de hoy 
    const hoy = new Date().toISOString().split('T')[0];
    
    // Filtrar para mostrar exclusivamente las de hoy [cite: 58, 80]
    const visitasHoy = todasLasVisitas.filter(v => v.fecha === hoy);

    if (visitasHoy.length === 0) {
        contenedor.innerHTML = '<p>No hay visitas agendadas para hoy.</p>';
        return;
    }

    visitasHoy.forEach(visita => {
        const div = document.createElement('div');
        div.style.border = "1px solid #ccc";
        div.style.padding = "15px";
        div.style.marginBottom = "10px";
        div.style.borderRadius = "5px";
        
        // Color verde si ya ingresó, naranja si está pendiente
        if (visita.estado === 'Asistió') {
            div.style.borderLeft = "5px solid #27ae60";
        } else {
            div.style.borderLeft = "5px solid #f39c12";
        }

        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>${visita.nombre}</strong> (${visita.documento})<br>
                    Unidad: ${visita.unidad} | Motivo: ${visita.motivo}<br>
                    ${visita.vehiculo ? `🚗 Auto: ${visita.vehiculo.marca} - Patente: ${visita.vehiculo.patente}` : '🚶 Viene a pie'}
                </div>
                <div>
                    ${visita.estado === 'Asistió' 
                        ? '<span style="color: #27ae60; font-weight: bold;">✔ Ingreso Efectivo</span>' 
                        : `<button class="btn-principal" style="width: auto; background-color: #27ae60;" onclick="marcarLlegada(${visita.id})">Registrar Ingreso</button>`
                    }
                </div>
            </div>
        `;
        contenedor.appendChild(div);
    });
}

// Función para registrar el ingreso efectivo en portería [cite: 47, 49]
function marcarLlegada(idVisita) {
    let visitas = obtenerVisitasLocal();
    
    for (let i = 0; i < visitas.length; i++) {
        if (visitas[i].id === idVisita) {
            visitas[i].estado = 'Asistió'; // Cambiamos el estado
            break;
        }
    }
    
    localStorage.setItem('visitas_sede', JSON.stringify(visitas));
    cargarVisitasHoy(); // Recargamos la vista
}

// Ejecutar al abrir la página
cargarVisitasHoy();