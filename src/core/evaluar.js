// Evalúa una expresión con el formato de docs/CONTRATOS.md. Uso interno de calcular.js.

export class ErrorDeCalculo extends Error {}

const ELEMENTO = /\d+(?:,\d+)?|,\d+|[+−×÷()]/y;

// Un total más chico que esto, en relación con el mayor término, es un resto de punto flotante.
const TOLERANCIA = 1e-15;

/**
 * @param {string} expresion
 * @returns {number}
 * @throws {ErrorDeCalculo}
 */
export function evaluar(expresion) {
  const elementos = separar(expresion);
  let posicion = 0;

  function avanzarSi(...opciones) {
    return opciones.includes(elementos[posicion]) ? elementos[posicion++] : null;
  }

  function suma() {
    let total = producto();
    let mayor = Math.abs(total);
    let operador;
    while ((operador = avanzarSi('+', '−'))) {
      const termino = producto();
      total = operador === '+' ? total + termino : total - termino;
      mayor = Math.max(mayor, Math.abs(termino), Math.abs(total));
    }
    return Math.abs(total) < mayor * TOLERANCIA ? 0 : total;
  }

  function producto() {
    let total = conSigno();
    let operador;
    while ((operador = avanzarSi('×', '÷'))) {
      const factor = conSigno();
      if (operador === '÷' && factor === 0) {
        throw new ErrorDeCalculo('No se puede dividir por cero');
      }
      total = operador === '×' ? total * factor : total / factor;
    }
    return total;
  }

  function conSigno() {
    return avanzarSi('−') ? -valor() : valor();
  }

  function valor() {
    if (!avanzarSi('(')) return numero();
    const total = suma();
    if (!avanzarSi(')')) throw expresionInvalida();
    return total;
  }

  function numero() {
    const elemento = elementos[posicion++];
    if (elemento === undefined || !/\d/.test(elemento)) throw expresionInvalida();
    return Number(elemento.replace(',', '.'));
  }

  const total = suma();
  if (posicion < elementos.length) throw expresionInvalida();
  return total;
}

function separar(expresion) {
  const elementos = [];
  let posicion = 0;
  while (posicion < expresion.length) {
    ELEMENTO.lastIndex = posicion;
    const coincidencia = ELEMENTO.exec(expresion);
    if (!coincidencia) throw expresionInvalida();
    elementos.push(coincidencia[0]);
    posicion = ELEMENTO.lastIndex;
  }
  return elementos;
}

function expresionInvalida() {
  return new ErrorDeCalculo('Expresión inválida');
}
