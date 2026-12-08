import { describe, expect, it } from 'vitest';
import { agregarOperacion, MAXIMO_OPERACIONES } from '../../src/renderer/historial.js';

describe('Contrato §4: historial', () => {
  it('agrega la operación al principio sin modificar la lista original', () => {
    const anterior = [{ expresion: '1+1', resultado: '2' }];
    const nueva = { expresion: '7+2', resultado: '9' };

    expect(agregarOperacion(anterior, nueva)).toEqual([nueva, ...anterior]);
    expect(anterior).toHaveLength(1);
  });

  it('define un máximo de 50 operaciones', () => {
    expect(MAXIMO_OPERACIONES).toBe(50);
  });
});

describe('HU-10 · Conservar y borrar el historial', () => {
  it.todo('HU-10 CA2: con 50 operaciones, agrega la nueva y elimina la más antigua');
});
