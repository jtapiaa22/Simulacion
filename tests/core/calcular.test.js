import { describe, expect, it } from 'vitest';
import { calcular } from '../../src/core/calcular.js';

describe('Contrato §1: calcular', () => {
  it('devuelve el resultado como texto', () => {
    expect(calcular('7+2', 'DEG')).toEqual({ ok: true, resultado: '9' });
  });

  it('devuelve el error sin lanzar una excepción', () => {
    expect(calcular('8÷0')).toEqual({ ok: false, error: 'No se puede dividir por cero' });
    expect(calcular('')).toEqual({ ok: false, error: 'Expresión inválida' });
  });
});

describe('HU-01 · Operaciones básicas', () => {
  it.todo('HU-01 CA1: 12,5×4 da 50');
  it.todo('HU-01 CA2: 0,1+0,2 da 0,3');
  it.todo('HU-01 CA3: −5+3 da −2');
  it.todo('HU-01 CA4: 8÷0 da el error de división por cero');
});

describe('HU-02 · Paréntesis y precedencia', () => {
  it.todo('HU-02 CA1: 2+3×4 da 14');
  it.todo('HU-02 CA2: 2+3×(4−1) da 11');
  it.todo('HU-02 CA3: 10−4−3 da 3');
  it.todo('HU-02 CA4: (2+3 y 5+ dan "Expresión inválida"');
});

describe('HU-03 · Potencias y raíces', () => {
  it.todo('HU-03 CA1: 2^10 da 1024');
  it.todo('HU-03 CA2: 2^3^2 da 512');
  it.todo('HU-03 CA3: −2^2 da −4 y (−2)^2 da 4');
  it.todo('HU-03 CA4: √(2) da 1,414213562');
  it.todo('HU-03 CA5: √(−4) da "Operación no definida"');
});

describe('HU-04 · Trigonometría', () => {
  it.todo('HU-04 CA1: en DEG, sen(90), cos(60) y tan(45) dan 1, 0,5 y 1');
  it.todo('HU-04 CA2: en RAD, sen(π÷2) da 1');
  it.todo('HU-04 CA3: en DEG, sen(180) da exactamente 0');
  it.todo('HU-04 CA4: en DEG, tan(90) da "Operación no definida"');
});

describe('HU-05 · Logaritmos', () => {
  it.todo('HU-05 CA1: log(1000) da 3');
  it.todo('HU-05 CA2: ln(10) da 2,302585093');
  it.todo('HU-05 CA3: log(0) y ln(−1) dan "Operación no definida"');
});
