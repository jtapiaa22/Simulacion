import { describe, expect, it } from 'vitest';
import { traducirTecla } from '../../src/renderer/teclado.js';

describe('Contrato §3: teclado', () => {
  it('devuelve null para una tecla sin función asignada', () => {
    expect(traducirTecla('F5')).toBeNull();
  });
});

describe('HU-07 · Ingreso con teclado', () => {
  it.todo('HU-07 CA1: traduce números, paréntesis y operadores');
  it.todo('HU-07 CA2: la coma y el punto agregan una coma decimal');
  it.todo('HU-07 CA3: Enter calcula, Retroceso borra el último y Escape borra todo');
  it.todo('HU-07 CA4: una tecla sin función no cambia la expresión');
});
