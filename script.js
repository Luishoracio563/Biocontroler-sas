document.addEventListener('DOMContentLoaded', () => {
    // Definición del número de teléfono (¡ACTUALIZA ESTE NÚMERO!)
    const phoneNumber = '573022697183'; 
    
    // Seleccionamos ambos tipos de botones
    const productButtons = document.querySelectorAll('.whatsapp-btn');
    const navButton = document.querySelector('.whatsapp-nav-btn');

    // Función para manejar el clic en los botones de productos (más específicos)
    productButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productName = button.getAttribute('data-product');
            const message = `¡Hola! Soy un agricultor interesado en la asesoría de BioControl SAS. Quiero consultar el precio y disponibilidad de "${productName}".`;
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    });

    // Función para manejar el clic en el botón de navegación (más general)
    if (navButton) {
        navButton.addEventListener('click', () => {
            const message = `¡Hola! Soy un cliente que visita la página y me gustaría contactar con BioControl SAS para una asesoría general o cotización.`;
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        });
    }
});