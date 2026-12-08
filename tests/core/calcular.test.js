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
  const resultado = (texto) => ({ ok: true, resultado: texto });
  const invalida = { ok: false, error: 'Expresión inválida' };

  it('HU-01 CA1: 12,5×4 da 50', () => {
    expect(calcular('12,5×4')).toEqual(resultado('50'));
  });

  it('HU-01 CA2: 0,1+0,2 da 0,3', () => {
    expect(calcular('0,1+0,2')).toEqual(resultado('0,3'));
  });

  it('HU-01 CA3: −5+3 da −2', () => {
    expect(calcular('−5+3')).toEqual(resultado('−2'));
  });

  it.each(['8÷0', '0÷0', '8÷−0', '1+8÷0,0'])(
    'HU-01 CA4: %s da el error de división por cero',
    (expresion) => {
      expect(calcular(expresion)).toEqual({ ok: false, error: 'No se puede dividir por cero' });
    },
  );

  it.each([
    ['7−10', '−3'],
    ['8÷4÷2', '1'],
    ['1÷3', '0,3333333333'],
    [',5+1', '1,5'],
    ['5×−2', '−10'],
    ['5−−2', '7'],
  ])('calcula %s = %s', (expresion, esperado) => {
    expect(calcular(expresion)).toEqual(resultado(esperado));
  });

  it.each(['0,3−0,1−0,2', '0,1×3−0,3', '100,1−100−0,1'])(
    'RNF-04: %s da 0, sin restos de punto flotante',
    (expresion) => {
      expect(calcular(expresion)).toEqual(resultado('0'));
    },
  );

  it('RNF-04: no confunde una diferencia chica con cero', () => {
    expect(calcular('123456789012345−123456789012344')).toEqual(resultado('1'));
  });

  it.each(['5,', '1,2,3', ',', '×5', '+5', '5×÷2', '−−5', '5−−−2', '5 + 2', '5-2', '1.5', 'hola'])(
    'rechaza %s',
    (expresion) => {
      expect(calcular(expresion)).toEqual(invalida);
    },
  );

  it('acepta hasta 200 caracteres', () => {
    const limite = '1+'.repeat(99) + '10';
    expect(limite).toHaveLength(200);
    expect(calcular(limite)).toEqual(resultado('109'));
    expect(calcular(limite + '0')).toEqual(invalida);
  });
});

describe('HU-02 · Paréntesis y precedencia', () => {
  it('HU-02 CA1: 2+3×4 da 14', () => {
    expect(calcular('2+3×4')).toEqual({ ok: true, resultado: '14' });
  });

  it('HU-02 CA2: 2+3×(4−1) da 11', () => {
    expect(calcular('2+3×(4−1)')).toEqual({ ok: true, resultado: '11' });
  });

  it('HU-02 CA3: 10−4−3 da 3', () => {
    expect(calcular('10−4−3')).toEqual({ ok: true, resultado: '3' });
  });

  it.each(['(2+3', '5+'])('HU-02 CA4: %s da "Expresión inválida"', (expresion) => {
    expect(calcular(expresion)).toEqual({ ok: false, error: 'Expresión inválida' });
  });

  it.each([
    ['(2+3)×4', '20'],
    ['((2+3)×(4−1))÷5', '3'],
    ['10−(4−3)', '9'],
    ['−(2+3)', '−5'],
    ['5×(−2)', '−10'],
    ['(7)', '7'],
  ])('calcula %s = %s', (expresion, esperado) => {
    expect(calcular(expresion)).toEqual({ ok: true, resultado: esperado });
  });

  it.each(['()', '2+3)', ')2+3(', '2(3)', '(2)3', '(2)(3)', '(5+)', '('])(
    'rechaza %s',
    (expresion) => {
      expect(calcular(expresion)).toEqual({ ok: false, error: 'Expresión inválida' });
    },
  );

  it('detecta un divisor que da cero entre paréntesis', () => {
    expect(calcular('1÷(0,1+0,2−0,3)')).toEqual({
      ok: false,
      error: 'No se puede dividir por cero',
    });
  });

  it('acepta paréntesis anidados hasta el límite de 200 caracteres', () => {
    const expresion = '('.repeat(99) + '12' + ')'.repeat(99);
    expect(expresion).toHaveLength(200);
    expect(calcular(expresion)).toEqual({ ok: true, resultado: '12' });
  });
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
