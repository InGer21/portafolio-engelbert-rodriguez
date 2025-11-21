
/**
 * Valida que un input no esté vacío
 * @param {string} input - Valor del input a validar
 * @returns {boolean} - true si es válido, false si está vacío
 */
function validateInput(input) {
    return input.trim() !== "";
}

/**
 * Valida el formato de un email con restricciones estrictas
 * @param {string} email - Email a validar
 * @returns {boolean} - true si el formato es válido
 */
function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
}

/**
 * Valida un campo completo y retorna un objeto con el resultado
 * @param {string} value - Valor a validar
 * @param {string} type 
 * @returns {object} 
 */
function validateField(value, type = 'text') {
    if (!validateInput(value)) {
        return {
            isValid: false,
            message: 'Este campo no puede estar vacío.'
        };
    }
    
    if (type === 'email' && !validateEmail(value)) {
        return {
            isValid: false,
            message: 'Por favor, ingresa un correo electrónico válido.'
        };
    }
    
    return {
        isValid: true,
        message: '✓ Campo válido'
    };
}