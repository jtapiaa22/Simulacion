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
  const texto = (id) => document.getElementById(id).textContent;

  function presionar(...botones) {
    for (const nombre of botones) {
      const boton = [...document.querySelectorAll('#botonera button')].find(
        (candidato) => candidato.textContent.trim() === nombre,
      );
      boton.click();
    }
  }

  async function iniciar(respuesta = { ok: true, resultado: '9' }) {
    const calcular = vi.fn(() => respuesta);
    await iniciarApp({
      documento: document,
      calcular,
      historial: { leer: vi.fn(async () => []), guardar: vi.fn(async () => {}) },
      confirmar: vi.fn(() => true),
    });
    return calcular;
  }

  it('HU-06 CA1: 7, +, 2 e = muestran 7+2 y 9', async () => {
    const calcular = await iniciar();
    presionar('7', '+', '2', '=');
    expect(calcular.mock.calls[0][0]).toBe('7+2');
    expect(texto('expresion')).toBe('7+2');
    expect(texto('resultado')).toBe('9');
    expect(texto('error')).toBe('');
  });

  it('HU-06 CA2: borrar el último elemento de 12+3 deja 12+', async () => {
    await iniciar();
    presionar('1', '2', '+', '3', '⌫');
    expect(texto('expresion')).toBe('12+');
  });

  it('HU-06 CA3: C borra la expresión y el resultado', async () => {
    await iniciar();
    presionar('7', '+', '2', '=', 'C');
    expect(texto('expresion')).toBe('');
    expect(texto('resultado')).toBe('');
  });

  it('HU-06 CA4: ante un error, muestra el mensaje y conserva la expresión', async () => {
    await iniciar({ ok: false, error: 'No se puede dividir por cero' });
    presionar('8', '÷', '0', '=');
    expect(texto('error')).toBe('No se puede dividir por cero');
    expect(texto('expresion')).toBe('8÷0');
    expect(texto('resultado')).toBe('');
  });

  it.each([
    ['5', '5'],
    [',', ','],
    ['sen', 'sen('],
    ['π', 'π'],
    ['(', '('],
  ])('HU-06 CA5: %s después de un resultado empieza una expresión nueva', async (boton, nueva) => {
    await iniciar();
    presionar('7', '+', '2', '=', boton);
    expect(texto('expresion')).toBe(nueva);
    expect(texto('resultado')).toBe('');
  });

  it.each(['+', '−', '×', '÷', '^'])(
    'HU-06 CA6: %s después de un resultado continúa desde ese resultado',
    async (operador) => {
      await iniciar();
      presionar('7', '+', '2', '=', operador);
      expect(texto('expresion')).toBe('9' + operador);
      expect(texto('resultado')).toBe('');
    },
  );

  it('continúa desde un resultado negativo entre paréntesis', async () => {
    await iniciar({ ok: true, resultado: '−2' });
    presionar('3', '−', '5', '=', '^');
    expect(texto('expresion')).toBe('(−2)^');
  });

  it('continúa desde un resultado igual a 0', async () => {
    await iniciar({ ok: true, resultado: '0' });
    presionar('2', '−', '2', '=', '+');
    expect(texto('expresion')).toBe('0+');
  });

  it('después de un error, la expresión se sigue editando y el mensaje se borra', async () => {
    await iniciar({ ok: false, error: 'Expresión inválida' });
    presionar('5', '+', '=', '2');
    expect(texto('expresion')).toBe('5+2');
    expect(texto('error')).toBe('');
  });

  it('borrar el último elemento después de un resultado corrige la expresión', async () => {
    await iniciar();
    presionar('7', '+', '2', '=', '⌫');
    expect(texto('expresion')).toBe('7+');
    expect(texto('resultado')).toBe('');
  });

  it('cada botón agrega su elemento del contrato', async () => {
    await iniciar();
    const botones = [...document.querySelectorAll('#botonera [data-elemento]')];
    const agregados = botones.map((boton) => {
      presionar('C');
      boton.click();
      return texto('expresion');
    });
    const esperados = [...'0123456789,+−×÷^()π', '√(', 'sen(', 'cos(', 'tan(', 'log(', 'ln('];
    expect(agregados.sort()).toEqual(esperados.sort());
  });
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
