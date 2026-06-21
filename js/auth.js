// Atrapamos el formulario de login usando su ID
const formularioLogin = document.getElementById('formulario-login');

// Le decimos que escuche cuando el usuario haga clic en el botón "Ingresar" (submit)
formularioLogin.addEventListener('submit', function(evento) {
    
    // Evitamos que la página parpadee o intente enviar datos a un servidor
    evento.preventDefault();

    // Capturamos qué rol eligió el usuario en la lista desplegable
    const rolElegido = document.getElementById('selector-rol').value;

    // Dependiendo del rol, lo mandamos a una página HTML distinta
    if (rolElegido === 'funcionario') {
        window.location.href = 'funcionario.html'; // Redirige a la vista del funcionario
    } 
    else if (rolElegido === 'guardia') {
        window.location.href = 'guardia.html'; // Redirige a portería
    } 
    else if (rolElegido === 'admin') {
        window.location.href = 'admin.html'; // Redirige a los reportes
    }
});