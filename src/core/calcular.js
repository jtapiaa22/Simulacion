// Contrato §1 · Dueño: Jorge
import { ErrorDeCalculo, evaluar } from './evaluar.js';
import { formatear } from './formato.js';

const MAXIMO_CARACTERES = 200;

/**
 * @param {string} expresion
 * @param {'DEG' | 'RAD'} [unidad]
 * @returns {{ ok: true, resultado: string } | { ok: false, error: string }}
 */
export function calcular(expresion, unidad = 'DEG') {
  if (expresion.length > MAXIMO_CARACTERES) return { ok: false, error: 'Expresión inválida' };
  try {
    return { ok: true, resultado: formatear(evaluar(expresion)) };
  } catch (error) {
    if (error instanceof ErrorDeCalculo) return { ok: false, error: error.message };
    throw error;
  }
}
