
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

// ============================================
// CONTROL DE AUDIO/VIDEO - play() y pause()
// ============================================
const mediaPlayer = document.getElementById('mediaPlayer');
const playButton = document.getElementById('playButton');
const pauseButton = document.getElementById('pauseButton');

if (playButton && mediaPlayer) {
    playButton.addEventListener('click', function() {
        mediaPlayer.play();
        console.log('Audio reproduciendo...');
    });
}

if (pauseButton && mediaPlayer) {
    pauseButton.addEventListener('click', function() {
        mediaPlayer.pause();
        console.log('Audio pausado.');
    });
}

// ============================================
// MANIPULACIÓN VISUAL CON JAVASCRIPT
// Cambio de estilo dinámico usando setTimeout y scroll
// ============================================

// 1. Cambio de opacidad después de 2 segundos con setTimeout - MÁS NOTORIO
const aboutSection = document.getElementById('about');
if (aboutSection) {
    // Inicialmente invisible y reducido
    aboutSection.style.opacity = '0';
    aboutSection.style.transform = 'scale(0.9) translateY(30px)';
    aboutSection.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
    aboutSection.style.backgroundColor = '#fff';
    
    // Después de 2 segundos, hacer aparecer con efecto dramático
    setTimeout(function() {
        aboutSection.style.opacity = '1';
        aboutSection.style.transform = 'scale(1) translateY(0)';
        aboutSection.style.backgroundColor = '#f0fff4'; // Verde suave
        aboutSection.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.2)';
        console.log('Animación de aparición completada después de 2 segundos');
    }, 2000);
}

// 2. Cambio de color gradual al hacer scroll (tratamiento de gráfica)
// Los títulos h2 cambian de color según la posición del scroll
const allH2 = document.querySelectorAll('h2');

// Añadir clase de transición a todos los h2
allH2.forEach(function(h2) {
    h2.classList.add('scroll-color-transition');
});

window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    allH2.forEach(function(h2) {
        const rect = h2.getBoundingClientRect();
        const elementTop = rect.top;
        
        // Si el elemento está visible en el viewport (en la mitad superior)
        if (elementTop < window.innerHeight / 2 && elementTop > 0) {
            h2.classList.add('scroll-active');
        } else {
            h2.classList.remove('scroll-active');
        }
    });
});