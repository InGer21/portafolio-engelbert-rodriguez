/**
 * App.js - Punto de entrada principal de la aplicación
 * 
 * Este archivo inicializa todos los módulos del portafolio en el orden correcto.
 * Arquitectura modular con separación de responsabilidades:
 * 
 * - ValidationUtils: Funciones de validación reutilizables
 * - UIController: Control de elementos de interfaz (toggle de imágenes)
 * - FormHandler: Manejo de formularios y validación en tiempo real
 * - MediaController: Control de reproducción de audio/video
 * - AnimationHandler: Efectos visuales y animaciones de scroll
 */

(function() {
    'use strict';

    /**
     * Inicializa todos los módulos de la aplicación
     */
    function initializeApp() {
        try {
            console.log('===========================================');
            console.log('Iniciando aplicación del Portafolio...');
            console.log('===========================================');

            // Verificar que los módulos estén disponibles
            if (typeof ValidationUtils === 'undefined') {
                throw new Error('ValidationUtils no está disponible');
            }
            if (typeof UIController === 'undefined') {
                throw new Error('UIController no está disponible');
            }
            if (typeof FormHandler === 'undefined') {
                throw new Error('FormHandler no está disponible');
            }
            if (typeof MediaController === 'undefined') {
                throw new Error('MediaController no está disponible');
            }
            if (typeof AnimationHandler === 'undefined') {
                throw new Error('AnimationHandler no está disponible');
            }

            // Inicializar módulos en orden
            console.log('1. Inicializando UIController...');
            UIController.init();

            console.log('2. Inicializando FormHandler...');
            FormHandler.init();

            console.log('3. Inicializando MediaController...');
            MediaController.init();

            console.log('4. Inicializando AnimationHandler...');
            AnimationHandler.init();

            console.log('===========================================');
            console.log('✓ Aplicación inicializada correctamente');
            console.log('===========================================');
            console.log('Módulos cargados:');
            console.log('  - ValidationUtils (utilidades de validación)');
            console.log('  - UIController (control de interfaz)');
            console.log('  - FormHandler (manejo de formularios)');
            console.log('  - MediaController (control de multimedia)');
            console.log('  - AnimationHandler (efectos visuales)');
            console.log('===========================================');

        } catch (error) {
            console.error('Error crítico al inicializar la aplicación:', error.message);
            console.error('Stack trace:', error.stack);
        }
    }

    // Esperar a que el DOM esté completamente cargado
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeApp);
    } else {
        // El DOM ya está cargado
        initializeApp();
    }

})();
