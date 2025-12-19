// Función para manejar el click en los botones de reserva
function bookService(serviceName) {
    console.log(`Intentando reservar: ${serviceName}`);
    
    // Datos a enviar al backend
    function bookService(serviceName) {
    // 1. Envía los datos al backend como ya lo hacíamos
    fetch('http://localhost:3000/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service: serviceName, date: new Date() })
    })
    .then(() => {
        // 2. Una vez que el backend responde, redirigimos al usuario
        window.open('https://wa.me/573124432468', '_blank');
    });
}
    // Llamada al Backend (API)
    fetch('http://localhost:3000/api/book', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookingData)
    })
    .then(response => response.json())
    .then(data => {
        if(data.success) {
            alert(`¡Interés registrado para: ${serviceName}!\nNos pondremos en contacto.`);
        } else {
            alert("Hubo un error al procesar tu solicitud.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Error de conexión con el servidor (Asegúrate de ejecutar 'node server.js')");
    });
}

// Efecto simple de scroll suave para los enlaces del nav
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});