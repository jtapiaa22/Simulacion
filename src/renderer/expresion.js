// Contrato §2 · Dueño: Alejandro

const MAXIMO_CARACTERES = 200;
const ULTIMO_ELEMENTO = /(?:(?:√|sen|cos|tan|log|ln)\(|.)$/u;

/**
 * @param {string} expresion
 * @param {string} elemento
 * @returns {string}
 */
export function agregarElemento(expresion, elemento) {
  const nueva = expresion + elemento;
  return nueva.length > MAXIMO_CARACTERES ? expresion : nueva;
}

/**
 * @param {string} expresion
 * @returns {string}
 */
export function borrarUltimo(expresion) {
  return expresion.replace(ULTIMO_ELEMENTO, '');
}

/**
 * @param {string} expresion
 * @param {string} resultado
 * @returns {string}
 */
export function insertarResultado(expresion, resultado) {
  const necesitaParentesis = resultado.startsWith('−') || resultado.includes('×');
  return agregarElemento(expresion, necesitaParentesis ? `(${resultado})` : resultado);
}
