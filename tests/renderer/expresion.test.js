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

  it.todo('borra una función entera: 2+sen( queda 2+');
  it.todo('inserta entre paréntesis los resultados negativos o con ×10^');
  it.todo('no cambia la expresión si supera los 200 caracteres');
});
