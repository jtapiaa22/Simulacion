// Contrato §1 · Dueño: Jorge

// STUB: respuestas fijas para que la interfaz avance sin esperar el motor de cálculo.
const RESPUESTAS = {
  '7+2': { ok: true, resultado: '9' },
  '8÷0': { ok: false, error: 'No se puede dividir por cero' },
};

/**
 * @param {string} expresion
 * @param {'DEG' | 'RAD'} [unidad]
 * @returns {{ ok: true, resultado: string } | { ok: false, error: string }}
 */
export function calcular(expresion, unidad = 'DEG') {
  return RESPUESTAS[expresion] ?? { ok: false, error: 'Expresión inválida' };
}
