import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { guardarHistorial, leerHistorial } from '../../src/main/archivo-historial.js';

let carpeta;

beforeEach(async () => {
  carpeta = await mkdtemp(path.join(os.tmpdir(), 'calculadora-'));
});

afterEach(async () => {
  await rm(carpeta, { recursive: true, force: true });
});

describe('Contrato §5: archivo del historial', () => {
  it('leer devuelve una lista vacía si el archivo no existe', async () => {
    await expect(leerHistorial(path.join(carpeta, 'historial.json'))).resolves.toEqual([]);
  });

  it('guardar no devuelve ningún valor', async () => {
    const ruta = path.join(carpeta, 'historial.json');
    await expect(guardarHistorial(ruta, [])).resolves.toBeUndefined();
  });
});

describe('HU-10 · Conservar y borrar el historial', () => {
  it.todo('HU-10 CA1: lo guardado se lee igual y en el mismo orden');
  it.todo('HU-10 CA5: un archivo inexistente o dañado da un historial vacío');
});
