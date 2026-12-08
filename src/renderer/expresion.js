// Contrato §2 · Dueño: Alejandro

/**
 * @param {string} expresion
 * @param {string} elemento
 * @returns {string}
 */
export function agregarElemento(expresion, elemento) {
  return expresion + elemento; // STUB: falta el límite de 200 caracteres.
}

/**
 * @param {string} expresion
 * @returns {string}
 */
export function borrarUltimo(expresion) {
  return expresion.slice(0, -1); // STUB: falta borrar funciones enteras, como "sen(".
}

/**
 * @param {string} expresion
 * @param {string} resultado
 * @returns {string}
 */
export function insertarResultado(expresion, resultado) {
  return expresion + resultado; // STUB: faltan los paréntesis y el límite.
}
