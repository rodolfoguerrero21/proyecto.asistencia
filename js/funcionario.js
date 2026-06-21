// Atrapamos los elementos de la pantalla
const formulario = document.getElementById('formulario-visita');
const checkAuto = document.getElementById('viene-auto');
const divVehiculo = document.getElementById('datos-vehiculo');

// EVENTO 1: Mostrar u ocultar los campos del auto si marcan la casilla
checkAuto.addEventListener('change', function() {
    if (checkAuto.checked === true) {
        divVehiculo.classList.remove('oculto');
    } else {
        divVehiculo.classList.add('oculto');
    }
});

// EVENTO 2: Validar y guardar cuando se envía el formulario
formulario.addEventListener('submit', function(evento) {
    evento.preventDefault(); // Evitamos que la página se recargue sola
    
    // Limpiamos los mensajes de error antiguos
    document.getElementById('err-motivo').innerText = '';
    document.getElementById('err-doc').innerText = '';
    document.getElementById('err-nombre').innerText = '';
    document.getElementById('err-fecha').innerText = '';
    document.getElementById('err-auto').innerText = '';

    // Capturamos los valores escritos
    const motivo = document.getElementById('motivo').value.trim();
    const tipoDoc = document.getElementById('tipo-doc').value;
    const documento = document.getElementById('documento').value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    const fecha = document.getElementById('fecha').value;
    const unidad = document.getElementById('unidad').value;
    
    let hayErrores = false;

    // --- REGLAS DE VALIDACIÓN (Rúbrica exige al menos 5) ---
    
    // Regla 1: Motivo obligatorio
    if (motivo === '') {
        document.getElementById('err-motivo').innerText = 'Debe indicar el motivo de la actividad.';
        hayErrores = true;
    }

    // Regla 2: Documento no puede estar vacío
    if (documento === '') {
        document.getElementById('err-doc').innerText = 'El documento es obligatorio.';
        hayErrores = true;
    }

    // Regla 3: Si es RUT, debe tener al menos 8 caracteres (validación básica)
    if (tipoDoc === 'RUT' && documento.length < 8 && documento !== '') {
        document.getElementById('err-doc').innerText = 'El RUT parece estar incompleto.';
        hayErrores = true;
    }

    // Regla 4: Nombre debe tener más de 3 letras
    if (nombre.length < 3) {
        document.getElementById('err-nombre').innerText = 'Ingrese el nombre completo (mínimo 3 letras).';
        hayErrores = true;
    }

    // Regla 5: Fecha obligatoria
    if (fecha === '') {
        document.getElementById('err-fecha').innerText = 'Debe seleccionar la fecha de la visita.';
        hayErrores = true;
    }

    // Regla 6: Si viene en auto, la patente es obligatoria
    let datosAuto = null;
    if (checkAuto.checked === true) {
        const patente = document.getElementById('patente').value.trim();
        const marca = document.getElementById('marca').value.trim();
        
        if (patente === '') {
            document.getElementById('err-auto').innerText = 'La patente es obligatoria si ingresa en vehículo.';
            hayErrores = true;
        } else {
            datosAuto = { marca: marca, patente: patente };
        }
    }

    // Si encontramos algún error, detenemos el código aquí mismo
    if (hayErrores === true) {
        return; 
    }

    // --- GUARDAR LOS DATOS ---
    // Si todo está correcto, armamos la visita
    const nuevaVisita = {
        id: Date.now(), // Un código único usando el reloj
        motivo: motivo,
        tipoDoc: tipoDoc,
        documento: documento,
        nombre: nombre,
        fecha: fecha,
        unidad: unidad,
        vehiculo: datosAuto,
        estado: 'Pendiente' // El guardia cambiará esto a "Asistió"
    };

    // Usamos la función que creamos en data.js para guardar
    guardarVisitaLocal(nuevaVisita);

    // Avisamos que salió todo bien y limpiamos la pantalla
    alert('¡Visita agendada correctamente!');
    formulario.reset();
    divVehiculo.classList.add('oculto');
});