// Conecta los módulos reales. No lleva lógica.
import { calcular } from '../core/calcular.js';
import { iniciarApp } from './app.js';

iniciarApp({
  documento: document,
  calcular,
  historial: window.api.historial,
  confirmar: (mensaje) => window.confirm(mensaje),
});
