import { describe, expect, it } from 'vitest';
import { agregarElemento, borrarUltimo, insertarResultado } from '../../src/renderer/expresion.js';

describe('Contrato §2: expresión', () => {
  it('agrega un elemento al final', () => {
    expect(agregarElemento('2+', 'sen(')).toBe('2+sen(');
  });

  it('borra el último elemento y admite una expresión vacía', () => {
    expect(borrarUltimo('12+3')).toBe('12+');
    expect(borrarUltimo('')).toBe('');
  });

  it('inserta un resultado al final', () => {
    expect(insertarResultado('5+', '9')).toBe('5+9');
  });

  it.each(['√(', 'sen(', 'cos(', 'tan(', 'log(', 'ln('])(
    'borra entera la función %s',
    (funcion) => {
      expect(borrarUltimo('2+' + funcion)).toBe('2+');
    },
  );

  it('borra solo el paréntesis si no es de una función', () => {
    expect(borrarUltimo('2×(')).toBe('2×');
  });

  it('inserta entre paréntesis los resultados negativos o con ×10^', () => {
    expect(insertarResultado('5×', '−2')).toBe('5×(−2)');
    expect(insertarResultado('2^', '1,5×10^12')).toBe('2^(1,5×10^12)');
  });

  it('no cambia la expresión si supera los 200 caracteres', () => {
    const casiLlena = '1'.repeat(199);
    expect(agregarElemento(casiLlena, '2')).toBe(casiLlena + '2');
    expect(agregarElemento(casiLlena, 'sen(')).toBe(casiLlena);
    expect(insertarResultado(casiLlena, '−2')).toBe(casiLlena);
  });
});
