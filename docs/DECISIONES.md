# Decisiones

## D-01 · Electron sin framework

- **Decisión:** HTML, CSS y JavaScript con módulos ES.
- **Por qué:** la app tiene una sola pantalla y así hay menos configuración y dependencias.
- **Se descartó:** React y TypeScript.

## D-02 · Evaluador propio

- **Decisión:** el cálculo se implementa en `src/core/`, sin `eval` ni librerías.
- **Por qué:** evita ejecutar texto como código y permite controlar la precedencia y los errores.
- **Se descartó:** `eval`, `new Function` y librerías matemáticas.

## D-03 · Los errores de cálculo se devuelven, no se lanzan

- **Decisión:** `calcular` devuelve `{ ok, resultado }` o `{ ok, error }`.
- **Por qué:** un error del usuario es un caso normal, y la interfaz lo resuelve sin `try/catch`.
- **Se descartó:** excepciones con códigos de error.

## D-04 · Los resultados se pueden volver a ingresar

- **Decisión:** los números muy grandes o chicos se muestran como `1,5×10^12`.
- **Por qué:** usa los mismos símbolos que las expresiones, así el historial puede reutilizarlos.
- **Se descartó:** la notación `1,5e12`.

## D-05 · jsdom para probar la interfaz

- **Decisión:** se suma `jsdom` como dependencia de desarrollo.
- **Por qué:** permite tener un test automático por cada CA de la interfaz sin abrir Electron.
- **Se descartó:** pruebas de punta a punta, más lentas y con más configuración.

## D-06 · Supuestos de la ERS

- **Decisión:** Jorge aprobó los supuestos S-01 a S-06 el 2026-12-08.
- **Falta:** que Alejandro los revise junto con los contratos.

## D-07 · Reparto

- **Decisión:** Jorge se ocupa de E1 Cálculo. Alejandro, de E2 Interfaz y E3 Historial. Jorge tiene 20 CA y Alejandro, 22.
- **Sprint 1:** Jorge, HU-01 y HU-02. Alejandro, HU-06 y HU-07.
- **Sprint 2:** Jorge, HU-03, HU-04 y HU-05. Alejandro, HU-08, HU-09 y HU-10.
- **Por qué:** los dos módulos se conectan solo por `calcular`, y el stub permite avanzar en paralelo.

## D-08 · Seguir escribiendo después de un resultado

- **Decisión:** un número empieza una expresión nueva y un operador continúa desde el resultado (HU-06, CA5 y CA6).
- **Por qué:** permite encadenar cuentas sin tener que borrar la pantalla antes de cada una.
- **Se descartó:** seguir editando la expresión anterior, porque `7+2` seguido de `5` quedaría `7+25`.

## D-09 · Tolerancia de punto flotante en sumas y restas

- **Decisión:** si el total de una cadena de sumas y restas es menor que 10⁻¹⁵ veces el mayor valor que intervino (términos o totales parciales), vale `0`. Está en `src/core/evaluar.js` (`TOLERANCIA`).
- **Por qué:** redondear a 10 cifras (RNF-04) no alcanza cuando los términos se cancelan: `0,3−0,1−0,2` mostraba un resto de alrededor de 10⁻¹⁷ en lugar de `0`.
- **Costo:** se pierden diferencias reales más allá de unas 15 cifras, cerca del límite de precisión de los números de JavaScript.
- **Se descartó:** comparar solo los dos últimos valores, porque no resuelve `100,1−100−0,1`, y sumar una librería de decimales, por D-02.
