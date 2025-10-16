document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Funcionalidad: Scroll Suave entre Secciones
    // -------------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Evita el comportamiento de salto predeterminado
            e.preventDefault();

            // Obtiene el destino (el id de la sección)
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Realiza el scroll suave
                window.scrollTo({
                    top: targetElement.offsetTop - 56, // Descuenta la altura del navbar fijo (56px)
                    behavior: 'smooth'
                });

                // Cierra el menú en móviles después de hacer click
                const navbarCollapse = document.getElementById('navbarResponsive');
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                     // Solo cierra si está visible
                    if (navbarCollapse.classList.contains('show')) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // -------------------------------------------------------------------------
    // 2. Lógica para el Efecto Hover en Cards de Servicio
    // -------------------------------------------------------------------------
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        // Obtener la URL de la imagen del atributo de datos
        const imageUrl = card.getAttribute('data-bg-url');
        const beforeElement = card.querySelector('::before');
        
        // Establecer la imagen de fondo en el pseudo-elemento ::before (se usa CSS para el estilo, aquí JS solo para la URL)
        // Ya que no podemos modificar directamente un pseudo-elemento con JS, se usa una clase o se inyecta un estilo.
        // Lo más limpio es usar una variable CSS o inyectar el estilo con una clase, pero en este caso haremos una pequeña inyección directa
        // para la URL específica, asumiendo que el CSS ya maneja el resto de los estilos del ::before.
        // NOTA: Para este ejemplo, la inyección directa al estilo 'before' no es posible con JS simple.
        // La mejor solución es generar el estilo dinámico o usar un elemento interno.
        
        // SOLUCIÓN ALTERNATIVA (Más simple y funcional para el scope): Creamos un div interno y lo usamos como fondo.
        const bgDiv = document.createElement('div');
        bgDiv.classList.add('card-bg-overlay');
        bgDiv.style.backgroundImage = `url('${imageUrl}')`;
        card.prepend(bgDiv); // Añadir el div de fondo al inicio de la card
    });

    // Añadir estilo CSS dinámico para el nuevo div de fondo (requiere CSS adicional)
    const style = document.createElement('style');
    style.textContent = `
        .card-bg-overlay {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            filter: brightness(0.4) grayscale(100%);
            opacity: 0;
            transition: opacity 0.4s;
            z-index: 1;
        }
        .service-card:hover .card-bg-overlay {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);


    // -------------------------------------------------------------------------
    // 3. Funcionalidad: Validación y Simulación de Envío de Formulario
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const mensajeInput = document.getElementById('mensaje');
    const confirmModal = new bootstrap.Modal(document.getElementById('confirmModal'));
    
    // Función de validación de Email
    const isValidEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Función de validación del formulario
    const validateForm = () => {
        let isValid = true;
        
        // Validación de Nombre (Bootstrap ya lo maneja con 'required' y 'minlength')
        const nombreInput = document.getElementById('nombre');
        if (!nombreInput.checkValidity()) {
            nombreInput.classList.add('is-invalid');
            isValid = false;
        } else {
            nombreInput.classList.remove('is-invalid');
        }

        // Validación de Email personalizada
        if (!isValidEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            isValid = false;
        } else {
            emailInput.classList.remove('is-invalid');
        }

        // Validación de Mensaje (Bootstrap ya lo maneja con 'required' y 'minlength')
        if (!mensajeInput.checkValidity()) {
            mensajeInput.classList.add('is-invalid');
            isValid = false;
        } else {
            mensajeInput.classList.remove('is-invalid');
        }
        
        return isValid;
    };


    contactForm.addEventListener('submit', function (e) {
        e.preventDefault(); // Detener el envío por defecto

        // Ejecutar validación
        if (validateForm()) {
            // El formulario es válido, SIMULAR ENVÍO
            console.log('Formulario Válido. Simulando envío...');

            // Lógica para abrir el cliente de correo por defecto
            const mailtoLink = `mailto:info@cardio-plus.com?subject=Consulta de ${nombreInput.value}&body=Mensaje de: ${nombreInput.value} (%0A)%0ACorreo: ${emailInput.value}%0A%0AMensaje:%0A${mensajeInput.value}`;
            
            // Abrir el enlace mailto en una nueva ventana/pestaña (o la app de correo)
            window.open(mailtoLink, '_blank'); 

            // Mostrar el Modal de Confirmación
            confirmModal.show(); 

            // Limpiar el formulario y quitar las clases de validación después del "envío"
            contactForm.reset();
            document.querySelectorAll('.form-control').forEach(el => el.classList.remove('is-invalid'));
            
        } else {
            // El formulario no es válido
            console.log('Formulario Inválido. Revisar campos.');
            // Agregar la clase 'was-validated' de Bootstrap para mostrar todos los mensajes de error
            contactForm.classList.add('was-validated');
        }
    });

    // Remover 'is-invalid' y 'was-validated' al escribir
    document.querySelectorAll('.form-control').forEach(input => {
        input.addEventListener('input', () => {
            if (input.checkValidity()) {
                input.classList.remove('is-invalid');
            }
            // Validación de Email al escribir
            if (input.id === 'email' && isValidEmail(input.value)) {
                input.classList.remove('is-invalid');
            }
        });
    });

    // -------------------------------------------------------------------------
    // 4. Integración del "Latido" del Modal de Confirmación
    // -------------------------------------------------------------------------
    // El modal se muestra después de intentar abrir el 'mailto'.
    // Esto SIMULA la detección de la apertura de la app de correo (aunque la detección real es compleja).
    // La clave es que el modal se muestra justo después del window.open(mailto:).
});