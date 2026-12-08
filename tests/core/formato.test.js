import { describe, expect, it } from 'vitest';
import { formatear } from '../../src/core/formato.js';

describe('RNF-04 · Formato del resultado', () => {
  it.each([
    [50, '50'],
    [-2.5, '−2,5'],
    [0.1 + 0.2, '0,3'],
    [2 / 3, '0,6666666667'],
    [-0, '0'],
    [9999999999, '9999999999'],
    [0.000001, '0,000001'],
    [1e10, '1×10^10'],
    [9999999999.9, '1×10^10'],
    [1.5e12, '1,5×10^12'],
    [2e-7, '2×10^−7'],
    [-1.5e-7, '−1,5×10^−7'],
  ])('formatea %d como %s', (numero, esperado) => {
    expect(formatear(numero)).toBe(esperado);
  });
});
