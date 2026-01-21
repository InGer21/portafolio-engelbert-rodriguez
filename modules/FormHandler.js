/**
 * FormHandler - Módulo para manejo de formularios
 * Gestiona validación en tiempo real y envío del formulario de contacto
 */
const FormHandler = (function() {
    'use strict';

    // Referencias a elementos del DOM (privadas)
    let contactForm = null;
    let nameInput = null;
    let emailInput = null;
    let emailFeedback = null;

    /**
     * Muestra feedback visual para el campo de email
     * @param {object} result - Resultado de la validación
     */
    function showEmailFeedback(result) {
        try {
            if (!emailFeedback) {
                throw new Error('Elemento de feedback no encontrado');
            }

            if (result.isValid) {
                emailFeedback.textContent = result.message;
                emailFeedback.className = 'feedback-message success';
            } else {
                emailFeedback.textContent = result.message;
                emailFeedback.className = 'feedback-message error';
            }
        } catch (error) {
            console.error('Error en FormHandler.showEmailFeedback:', error.message);
        }
    }

    /**
     * Limpia el feedback del email
     */
    function clearEmailFeedback() {
        try {
            if (emailFeedback) {
                emailFeedback.textContent = '';
                emailFeedback.className = 'feedback-message';
            }
        } catch (error) {
            console.error('Error al limpiar feedback:', error.message);
        }
    }

    /**
     * Valida el email en tiempo real mientras el usuario escribe
     * @param {Event} event - Evento de input
     */
    function handleEmailInput(event) {
        try {
            const value = event.target.value;

            // Si el campo está vacío, no mostrar feedback
            if (value.length === 0) {
                clearEmailFeedback();
                return;
            }

            // Validar usando ValidationUtils
            if (typeof ValidationUtils === 'undefined') {
                throw new Error('ValidationUtils no está disponible');
            }

            const result = ValidationUtils.validateField(value, 'email');
            showEmailFeedback(result);
        } catch (error) {
            console.error('Error en validación en tiempo real:', error.message);
        }
    }

    /**
     * Configura la validación en tiempo real para el email
     */
    function setupRealTimeValidation() {
        try {
            if (emailInput && emailFeedback) {
                emailInput.addEventListener('input', handleEmailInput);
                console.log('Validación en tiempo real configurada');
            }
        } catch (error) {
            console.error('Error al configurar validación en tiempo real:', error.message);
        }
    }

    /**
     * Maneja el envío del formulario
     * @param {Event} event - Evento de submit
     */
    function handleSubmit(event) {
        try {
            event.preventDefault();

            // Verificar que los inputs existan
            if (!nameInput || !emailInput) {
                throw new Error('Campos del formulario no encontrados');
            }

            // Eliminar feedback anterior si existe
            let feedback = document.getElementById('feedback');
            if (feedback) {
                feedback.remove();
            }

            // Crear contenedor de feedback
            feedback = document.createElement('div');
            feedback.id = 'feedback';
            feedback.className = 'feedback-container';
            contactForm.appendChild(feedback);

            // Validaciones usando ValidationUtils
            let valid = true;
            feedback.innerHTML = "";

            // Validar nombre
            if (ValidationUtils.validateInput(nameInput.value)) {
                feedback.innerHTML += "<p class='success'>Nombre válido.</p>";
            } else {
                feedback.innerHTML += "<p class='error'>Por favor, ingresa tu nombre.</p>";
                valid = false;
            }

            // Validar email
            if (ValidationUtils.validateEmail(emailInput.value)) {
                feedback.innerHTML += "<p class='success'>Correo válido.</p>";
            } else {
                feedback.innerHTML += "<p class='error'>Por favor, ingresa un correo electrónico válido.</p>";
                valid = false;
            }

            // Si todo es válido, mostrar éxito y resetear
            if (valid) {
                feedback.innerHTML = "<p class='success'>¡Formulario enviado con éxito!</p>";
                contactForm.reset();
                clearEmailFeedback();
                console.log('Formulario enviado exitosamente');
            }
        } catch (error) {
            console.error('Error al procesar formulario:', error.message);
        }
    }

    /**
     * Inicializa el módulo - busca elementos y configura event listeners
     */
    function init() {
        try {
            // Obtener referencias a elementos del DOM
            contactForm = document.getElementById('contactForm');
            nameInput = document.getElementById('name');
            emailInput = document.getElementById('email');
            emailFeedback = document.getElementById('email-feedback');

            // Configurar event listener para el formulario
            if (contactForm) {
                contactForm.addEventListener('submit', handleSubmit);
            } else {
                throw new Error('Formulario de contacto no encontrado');
            }

            // Configurar validación en tiempo real
            setupRealTimeValidation();

            console.log('FormHandler inicializado correctamente');
        } catch (error) {
            console.error('Error al inicializar FormHandler:', error.message);
        }
    }

    // API pública del módulo
    return {
        init: init,
        handleSubmit: handleSubmit,
        clearEmailFeedback: clearEmailFeedback
    };
})();
