// Manejo del formulario de contacto
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const feedback = document.createElement('div');
    feedback.id = 'feedback';
    feedback.className = 'feedback-container'; 
    document.body.appendChild(feedback);

    // Validaciones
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
    }
});

// Funciones de validación
function validateInput(input) {
    return input.trim() !== ""; 
}

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Funcionalidad para mostrar/ocultar imágenes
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