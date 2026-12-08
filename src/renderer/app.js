// Contrato §6 · Dueño: Alejandro
import { agregarElemento, borrarUltimo, insertarResultado } from './expresion.js';

const OPERADORES = ['+', '−', '×', '÷', '^'];

/**
 * @param {object} dependencias
 * @param {Document} dependencias.documento
 * @param {typeof import('../core/calcular.js').calcular} dependencias.calcular
 * @param {{ leer: () => Promise<object[]>, guardar: (operaciones: object[]) => Promise<void> }} dependencias.historial
 * @param {(mensaje: string) => boolean} dependencias.confirmar
 * @returns {Promise<void>}
 */
export async function iniciarApp({ documento, calcular, historial, confirmar }) {
  const pantalla = {
    expresion: documento.getElementById('expresion'),
    resultado: documento.getElementById('resultado'),
    error: documento.getElementById('error'),
  };
  let expresion = '';
  let resultado = '';

  function mostrar(nuevaExpresion, { resultado: nuevoResultado = '', error = '' } = {}) {
    expresion = nuevaExpresion;
    resultado = nuevoResultado;
    pantalla.expresion.textContent = expresion;
    pantalla.expresion.scrollTop = pantalla.expresion.scrollHeight; // Deja a la vista lo último.
    pantalla.resultado.textContent = resultado;
    pantalla.error.textContent = error;
  }

  const acciones = {
    agregar({ elemento }) {
      let base = expresion;
      if (resultado) base = OPERADORES.includes(elemento) ? insertarResultado('', resultado) : '';
      mostrar(agregarElemento(base, elemento));
    },
    calcular: () => mostrar(expresion, calcular(expresion)),
    borrarUltimo: () => mostrar(borrarUltimo(expresion)),
    borrarTodo: () => mostrar(''),
  };

  documento.getElementById('botonera').addEventListener('click', (evento) => {
    const boton = evento.target.closest('button');
    if (!boton) return;
    const { tipo = 'agregar', elemento } = boton.dataset;
    acciones[tipo]({ elemento });
  });
}
