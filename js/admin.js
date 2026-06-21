const btnFiltrar = document.getElementById('btn-filtrar');
const listaAdmin = document.getElementById('lista-admin');

function generarReporte() {
    const fechaFiltro = document.getElementById('filtro-fecha').value;
    const unidadFiltro = document.getElementById('filtro-unidad').value;
    
    let visitas = obtenerVisitasLocal();
    
    // Aplicar los filtros cruzados según lo exigido [cite: 75]
    if (fechaFiltro !== '') {
        visitas = visitas.filter(v => v.fecha === fechaFiltro);
    }
    if (unidadFiltro !== 'Todas') {
        visitas = visitas.filter(v => v.unidad === unidadFiltro);
    }

    listaAdmin.innerHTML = '';

    if (visitas.length === 0) {
        listaAdmin.innerHTML = '<p>No se encontraron registros con los filtros aplicados.</p>';
        return;
    }

    visitas.forEach(visita => {
        const div = document.createElement('div');
        div.style.border = "1px solid #ccc";
        div.style.padding = "15px";
        div.style.marginBottom = "10px";
        div.style.borderRadius = "5px";
        div.style.backgroundColor = visita.estado === 'Asistió' ? '#e8f8f5' : '#fef9e7';
        
        div.innerHTML = `
            <strong>${visita.nombre}</strong> - ${visita.fecha}<br>
            Unidad: ${visita.unidad} | Documento: ${visita.documento}<br>
            Estado en Portería: <strong>${visita.estado}</strong>
        `;
        listaAdmin.appendChild(div);
    });
}

// Ejecutar el reporte al hacer clic
btnFiltrar.addEventListener('click', generarReporte);

// Mostrar todas las visitas por defecto al entrar
generarReporte();