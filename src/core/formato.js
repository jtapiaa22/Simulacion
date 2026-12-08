// Convierte un número en el texto que ve el usuario. Uso interno de calcular.js.

const CIFRAS = 10;

/**
 * @param {number} numero
 * @returns {string}
 */
export function formatear(numero) {
  const redondeado = Number(numero.toPrecision(CIFRAS));
  const absoluto = Math.abs(redondeado);
  if (absoluto === 0) return '0';

  let texto = String(redondeado);
  if (absoluto >= 1e10 || absoluto < 1e-6) {
    const [mantisa, exponente] = redondeado.toExponential().split('e');
    texto = `${mantisa}×10^${Number(exponente)}`;
  }
  return texto.replace('.', ',').replaceAll('-', '−');
}
