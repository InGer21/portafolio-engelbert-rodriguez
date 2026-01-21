/**
 * UIController - Módulo para control de elementos de interfaz
 * Maneja el toggle de imágenes (perfil y proyecto)
 */
const UIController = (function() {
    'use strict';

    // Referencias a elementos del DOM (privadas)
    let profileImage = null;
    let projectImage = null;
    let toggleProfileButton = null;
    let toggleProjectButton = null;

    /**
     * Alterna la visibilidad de un elemento de imagen
     * @param {HTMLElement} imageElement - Elemento de imagen a alternar
     * @param {string} imageName - Nombre para logging
     */
    function toggleImageVisibility(imageElement, imageName) {
        try {
            if (!imageElement) {
                throw new Error(`Elemento de imagen "${imageName}" no encontrado en el DOM`);
            }
            
            if (imageElement.style.display === 'none' || imageElement.style.display === '') {
                imageElement.style.display = 'block';
                console.log(`${imageName} ahora visible`);
            } else {
                imageElement.style.display = 'none';
                console.log(`${imageName} ahora oculta`);
            }
        } catch (error) {
            console.error('Error en UIController.toggleImageVisibility:', error.message);
        }
    }

    /**
     * Alterna la visibilidad de la foto de perfil
     */
    function toggleProfileImage() {
        toggleImageVisibility(profileImage, 'Foto de perfil');
    }

    /**
     * Alterna la visibilidad de la imagen del proyecto
     */
    function toggleProjectImage() {
        toggleImageVisibility(projectImage, 'Imagen del proyecto');
    }

    /**
     * Inicializa el módulo - busca elementos y configura event listeners
     */
    function init() {
        try {
            // Obtener referencias a elementos del DOM
            profileImage = document.getElementById('profileImage');
            projectImage = document.getElementById('projectImage');
            toggleProfileButton = document.getElementById('toggleProfileButton');
            toggleProjectButton = document.getElementById('toggleProjectButton');

            // Configurar event listener para toggle de perfil
            if (toggleProfileButton) {
                toggleProfileButton.addEventListener('click', toggleProfileImage);
            } else {
                console.warn('UIController: Botón de toggle de perfil no encontrado');
            }

            // Configurar event listener para toggle de proyecto
            if (toggleProjectButton) {
                toggleProjectButton.addEventListener('click', toggleProjectImage);
            } else {
                console.warn('UIController: Botón de toggle de proyecto no encontrado');
            }

            console.log('UIController inicializado correctamente');
        } catch (error) {
            console.error('Error al inicializar UIController:', error.message);
        }
    }

    // API pública del módulo
    return {
        init: init,
        toggleProfileImage: toggleProfileImage,
        toggleProjectImage: toggleProjectImage
    };
})();
