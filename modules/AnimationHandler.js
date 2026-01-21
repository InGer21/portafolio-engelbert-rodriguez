/**
 * AnimationHandler - Módulo para efectos visuales y animaciones
 * Maneja animaciones de aparición y efectos de scroll
 */
const AnimationHandler = (function() {
    'use strict';

    // Referencias a elementos del DOM (privadas)
    let aboutSection = null;
    let allH2 = null;

    /**
     * Inicializa la animación de aparición de la sección "Sobre Mí"
     * Usa setTimeout para crear un efecto dramático después de 2 segundos
     */
    function initSectionAnimation() {
        try {
            aboutSection = document.getElementById('about');
            
            if (!aboutSection) {
                throw new Error('Sección "Sobre Mí" no encontrada');
            }

            // Estado inicial: invisible y reducido
            aboutSection.style.opacity = '0';
            aboutSection.style.transform = 'scale(0.9) translateY(30px)';
            aboutSection.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
            aboutSection.style.backgroundColor = '#fff';

            // Después de 2 segundos, hacer aparecer con efecto dramático
            setTimeout(function() {
                try {
                    aboutSection.style.opacity = '1';
                    aboutSection.style.transform = 'scale(1) translateY(0)';
                    aboutSection.style.backgroundColor = '#f0fff4'; // Verde suave
                    aboutSection.style.boxShadow = '0 4px 15px rgba(40, 167, 69, 0.2)';
                    console.log('Animación de aparición completada después de 2 segundos');
                } catch (error) {
                    console.error('Error durante la animación:', error.message);
                }
            }, 2000);

            console.log('Animación de sección configurada');
        } catch (error) {
            console.error('Error al inicializar animación de sección:', error.message);
        }
    }

    /**
     * Maneja el evento de scroll para actualizar los efectos de los h2
     */
    function handleScroll() {
        try {
            if (!allH2 || allH2.length === 0) {
                return;
            }

            allH2.forEach(function(h2) {
                try {
                    const rect = h2.getBoundingClientRect();
                    const elementTop = rect.top;

                    // Si el elemento está visible en el viewport (en la mitad superior)
                    if (elementTop < window.innerHeight / 2 && elementTop > 0) {
                        h2.classList.add('scroll-active');
                    } else {
                        h2.classList.remove('scroll-active');
                    }
                } catch (error) {
                    console.error('Error al procesar elemento h2:', error.message);
                }
            });
        } catch (error) {
            console.error('Error en manejador de scroll:', error.message);
        }
    }

    /**
     * Configura los efectos de scroll para los títulos h2
     */
    function setupScrollEffects() {
        try {
            allH2 = document.querySelectorAll('h2');

            if (!allH2 || allH2.length === 0) {
                throw new Error('No se encontraron elementos h2');
            }

            // Añadir clase de transición a todos los h2
            allH2.forEach(function(h2) {
                h2.classList.add('scroll-color-transition');
            });

            // Configurar event listener para scroll
            window.addEventListener('scroll', handleScroll);

            console.log('Efectos de scroll configurados para', allH2.length, 'elementos h2');
        } catch (error) {
            console.error('Error al configurar efectos de scroll:', error.message);
        }
    }

    /**
     * Limpia los event listeners (útil para cleanup)
     */
    function destroy() {
        try {
            window.removeEventListener('scroll', handleScroll);
            console.log('AnimationHandler destruido');
        } catch (error) {
            console.error('Error al destruir AnimationHandler:', error.message);
        }
    }

    /**
     * Inicializa el módulo completo
     */
    function init() {
        try {
            initSectionAnimation();
            setupScrollEffects();
            console.log('AnimationHandler inicializado correctamente');
        } catch (error) {
            console.error('Error al inicializar AnimationHandler:', error.message);
        }
    }

    // API pública del módulo
    return {
        init: init,
        destroy: destroy,
        initSectionAnimation: initSectionAnimation,
        setupScrollEffects: setupScrollEffects
    };
})();
