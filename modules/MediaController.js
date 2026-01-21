/**
 * MediaController - Módulo para control de audio/video
 * Maneja la reproducción de elementos multimedia
 */
const MediaController = (function() {
    'use strict';

    // Referencias a elementos del DOM (privadas)
    let mediaPlayer = null;
    let playButton = null;
    let pauseButton = null;

    /**
     * Reproduce el elemento multimedia
     */
    function play() {
        try {
            if (!mediaPlayer) {
                throw new Error('Reproductor de media no encontrado');
            }
            
            mediaPlayer.play()
                .then(function() {
                    console.log('Audio reproduciendo...');
                })
                .catch(function(error) {
                    console.error('Error al reproducir audio:', error.message);
                });
        } catch (error) {
            console.error('Error en MediaController.play:', error.message);
        }
    }

    /**
     * Pausa el elemento multimedia
     */
    function pause() {
        try {
            if (!mediaPlayer) {
                throw new Error('Reproductor de media no encontrado');
            }
            
            mediaPlayer.pause();
            console.log('Audio pausado.');
        } catch (error) {
            console.error('Error en MediaController.pause:', error.message);
        }
    }

    /**
     * Simula la carga de un recurso multimedia externo (promesa que puede fallar)
     * Ejemplo de manejo de errores con promesas
     * @param {string} url - URL del recurso a cargar
     * @returns {Promise} - Promesa que resuelve con el recurso o null si falla
     */
    async function loadExternalMedia(url) {
        try {
            console.log('Intentando cargar recurso externo:', url);
            
            // Simular una petición que puede fallar
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            const blob = await response.blob();
            console.log('Recurso cargado exitosamente');
            return blob;
        } catch (error) {
            console.error('Error al cargar media externa:', error.message);
            // Retornar null en caso de error en lugar de propagar la excepción
            return null;
        }
    }

    /**
     * Simula una promesa fallida para demostrar manejo de errores
     * @returns {Promise} - Promesa que siempre rechaza
     */
    function simulateFailedPromise() {
        return new Promise(function(resolve, reject) {
            setTimeout(function() {
                reject(new Error('Simulación: El servidor no respondió'));
            }, 1000);
        });
    }

    /**
     * Demuestra el manejo de una promesa fallida
     */
    async function demonstrateErrorHandling() {
        try {
            console.log('Iniciando demostración de manejo de errores con promesa...');
            await simulateFailedPromise();
        } catch (error) {
            // Usando console.warn para que no aparezca rojo en el Console
            console.warn('✓ Demostración try...catch: Promesa fallida capturada correctamente →', error.message);
            console.log('El sistema continúa funcionando después del error.');
        }
    }

    /**
     * Inicializa el módulo - busca elementos y configura event listeners
     */
    function init() {
        try {
            // Obtener referencias a elementos del DOM
            mediaPlayer = document.getElementById('mediaPlayer');
            playButton = document.getElementById('playButton');
            pauseButton = document.getElementById('pauseButton');

            // Configurar event listener para play
            if (playButton && mediaPlayer) {
                playButton.addEventListener('click', play);
            } else {
                console.warn('MediaController: Botón de play o reproductor no encontrado');
            }

            // Configurar event listener para pause
            if (pauseButton && mediaPlayer) {
                pauseButton.addEventListener('click', pause);
            } else {
                console.warn('MediaController: Botón de pause no encontrado');
            }

            console.log('MediaController inicializado correctamente');
            
            // Ejecutar demostración de manejo de errores al inicializar
            // Esto muestra que el sistema maneja promesas fallidas correctamente
            demonstrateErrorHandling();
        } catch (error) {
            console.error('Error al inicializar MediaController:', error.message);
        }
    }

    // API pública del módulo
    return {
        init: init,
        play: play,
        pause: pause,
        loadExternalMedia: loadExternalMedia,
        demonstrateErrorHandling: demonstrateErrorHandling
    };
})();
