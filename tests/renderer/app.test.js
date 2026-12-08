// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { iniciarApp } from '../../src/renderer/app.js';

const html = readFileSync(path.join(import.meta.dirname, '../../src/renderer/index.html'), 'utf-8');

beforeEach(() => {
  const pagina = new DOMParser().parseFromString(html, 'text/html');
  document.body.innerHTML = pagina.body.innerHTML;
});

describe('Contrato §6: interfaz', () => {
  it.each(['unidad', 'expresion', 'resultado', 'error', 'botonera', 'historial'])(
    'la página tiene el elemento #%s',
    (id) => {
      expect(document.getElementById(id)).not.toBeNull();
    },
  );

  it('inicia con las dependencias inyectadas', async () => {
    const dependencias = {
      documento: document,
      calcular: vi.fn(() => ({ ok: true, resultado: '9' })),
      historial: { leer: vi.fn(async () => []), guardar: vi.fn(async () => {}) },
      confirmar: vi.fn(() => true),
    };

    await expect(iniciarApp(dependencias)).resolves.toBeUndefined();
  });
});

describe('HU-06 · Ingreso con botones', () => {
  it.todo('HU-06 CA1: 7, +, 2 e = muestran 7+2 y 9');
  it.todo('HU-06 CA2: borrar el último elemento de 12+3 deja 12+');
  it.todo('HU-06 CA3: C borra la expresión y el resultado');
  it.todo('HU-06 CA4: ante un error, muestra el mensaje y conserva la expresión');
  it.todo('HU-06 CA5: un número después de un resultado empieza una expresión nueva');
  it.todo('HU-06 CA6: un operador después de un resultado continúa desde ese resultado');
});

describe('HU-08 · Unidad de ángulo', () => {
  it.todo('HU-08 CA1: al abrir, la unidad activa es DEG');
  it.todo('HU-08 CA2: el selector cambia a RAD y la unidad queda a la vista');
  it.todo('HU-08 CA3: calcula con la unidad activa');
});

describe('HU-09 · Ver y reutilizar el historial', () => {
  it.todo('HU-09 CA1: la última operación válida aparece primera');
  it.todo('HU-09 CA2: un cálculo con error no aparece');
  it.todo('HU-09 CA3: elegir una operación agrega su resultado a la expresión');
  it.todo('HU-09 CA4: sin operaciones, muestra "Todavía no hay operaciones"');
});

describe('HU-10 · Conservar y borrar el historial', () => {
  it.todo('HU-10 CA3: borrar y confirmar deja el historial vacío');
  it.todo('HU-10 CA4: cancelar no elimina ninguna operación');
});
