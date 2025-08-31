document.addEventListener('DOMContentLoaded', function() {
    // --- Código para el año del pie de página ---
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Nuevo código para el reloj en tiempo real ---
    const dateElement = document.getElementById('clock-date');
    const timeElement = document.getElementById('clock-time');

    function updateClock() {
        const now = new Date();

        // Formato de fecha: DD/MM/YYYY
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0'); // Los meses son base 0
        const year = now.getFullYear();
        
        // Formato de hora: HH:MM:SS
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        // Actualizar el contenido
        if(dateElement) dateElement.textContent = `${day}/${month}/${year}`;
        if(timeElement) timeElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // Actualizar el reloj inmediatamente y luego cada segundo
    updateClock();
    setInterval(updateClock, 1000);
});