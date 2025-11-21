
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('email');
    const emailFeedback = document.getElementById('email-feedback');
    
    // Validación en tiempo real mientras el usuario escribe
    if (emailInput && emailFeedback) {
        emailInput.addEventListener('input', function() {
            const value = emailInput.value;
            
            // Si el campo está vacío, no mostrar feedback
            if (value.length === 0) {
                emailFeedback.textContent = '';
                emailFeedback.className = 'feedback-message';
                return;
            }
            
            // Validar usando la función de utils.js
            const result = validateField(value, 'email');
            
            // Mostrar feedback visual
            if (result.isValid) {
                emailFeedback.textContent = result.message;
                emailFeedback.className = 'feedback-message success';
            } else {
                emailFeedback.textContent = result.message;
                emailFeedback.className = 'feedback-message error';
            }
        });
    }
});


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    
    // Eliminar feedback anterior si existe
    let feedback = document.getElementById('feedback');
    if (feedback) {
        feedback.remove();
    }
    
    // Crear contenedor de feedback
    feedback = document.createElement('div');
    feedback.id = 'feedback';
    feedback.className = 'feedback-container'; 
    this.appendChild(feedback);

    // Validaciones usando funciones de utils.js
    let valid = true;
    feedback.innerHTML = ""; 

    if (validateInput(nameInput.value)) {
        feedback.innerHTML += "<p class='success'>Nombre válido.</p>";
    } else {
        feedback.innerHTML += "<p class='error'>Por favor, ingresa tu nombre.</p>";
        valid = false;
    }

    if (validateEmail(emailInput.value)) {
        feedback.innerHTML += "<p class='success'>Correo válido.</p>";
    } else {
        feedback.innerHTML += "<p class='error'>Por favor, ingresa un correo electrónico válido.</p>";
        valid = false;
    }

    if (valid) {
        feedback.innerHTML = "<p class='success'>¡Formulario enviado con éxito!</p>";
        this.reset();
        
        // Limpiar feedback interactivo
        const emailFeedback = document.getElementById('email-feedback');
        if (emailFeedback) {
            emailFeedback.textContent = '';
            emailFeedback.className = 'feedback-message';
        }
    }
});

const toggleProfileButton = document.getElementById('toggleProfileButton');
const profileImage = document.getElementById('profileImage');

if (toggleProfileButton) {
    toggleProfileButton.addEventListener('click', function() {
        if (profileImage.style.display === 'none' || profileImage.style.display === '') {
            profileImage.style.display = 'block';
        } else {
            profileImage.style.display = 'none';
        }
    });
}

const toggleProjectButton = document.getElementById('toggleProjectButton');
const projectImage = document.getElementById('projectImage');

if (toggleProjectButton) {
    toggleProjectButton.addEventListener('click', function() {
        if (projectImage.style.display === 'none' || projectImage.style.display === '') {
            projectImage.style.display = 'block';
        } else {
            projectImage.style.display = 'none';
        }
    });
}