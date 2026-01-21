/**
 * ValidationUtils - Módulo de utilidades de validación
 * Patrón IIFE para encapsulación de funciones
 */
const ValidationUtils = (function () {
  "use strict";

  /**
   * Valida que un input no esté vacío
   * @param {string} input - Valor del input a validar
   * @returns {boolean} - true si es válido, false si está vacío
   */
  function validateInput(input) {
    try {
      if (typeof input !== "string") {
        throw new Error("El input debe ser una cadena de texto");
      }
      return input.trim() !== "";
    } catch (error) {
      console.error("Error en validateInput:", error.message);
      return false;
    }
  }

  /**
   * Valida el formato de un email con restricciones estrictas
   * @param {string} email - Email a validar
   * @returns {boolean} - true si el formato es válido
   */
  function validateEmail(email) {
    try {
      if (typeof email !== "string") {
        throw new Error("El email debe ser una cadena de texto");
      }
      const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
      return regex.test(email);
    } catch (error) {
      console.error("Error en validateEmail:", error.message);
      return false;
    }
  }

  /**
   * Valida un campo completo y retorna un objeto con el resultado
   * @param {string} value - Valor a validar
   * @param {string} type - Tipo de campo ('text' o 'email')
   * @returns {object} - Objeto con isValid y message
   */
  function validateField(value, type = "text") {
    try {
      if (!validateInput(value)) {
        return {
          isValid: false,
          message: "Este campo no puede estar vacío.",
        };
      }

      if (type === "email" && !validateEmail(value)) {
        return {
          isValid: false,
          message: "Por favor, ingresa un correo electrónico válido.",
        };
      }

      return {
        isValid: true,
        message: "✓ Campo válido",
      };
    } catch (error) {
      console.error("Error en validateField:", error.message);
      return {
        isValid: false,
        message: "Error al validar el campo.",
      };
    }
  }

  // API pública del módulo
  return {
    validateInput: validateInput,
    validateEmail: validateEmail,
    validateField: validateField,
  };
})();

// Exportar para compatibilidad global
if (typeof window !== "undefined") {
  window.ValidationUtils = ValidationUtils;
}
