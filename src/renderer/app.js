// Contrato §6 · Dueño: Alejandro

/**
 * @param {object} dependencias
 * @param {Document} dependencias.documento
 * @param {typeof import('../core/calcular.js').calcular} dependencias.calcular
 * @param {{ leer: () => Promise<object[]>, guardar: (operaciones: object[]) => Promise<void> }} dependencias.historial
 * @param {(mensaje: string) => boolean} dependencias.confirmar
 * @returns {Promise<void>}
 */
export async function iniciarApp({ documento, calcular, historial, confirmar }) {
  // STUB: la interfaz se implementa a partir de HU-06.
}
