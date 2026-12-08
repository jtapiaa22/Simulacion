// Contrato §4 · Dueño: Alejandro

export const MAXIMO_OPERACIONES = 50;

/**
 * @typedef {{ expresion: string, resultado: string }} Operacion
 */

/**
 * @param {Operacion[]} operaciones
 * @param {Operacion} nueva
 * @returns {Operacion[]}
 */
export function agregarOperacion(operaciones, nueva) {
  return [nueva, ...operaciones]; // STUB: falta el máximo de operaciones.
}
