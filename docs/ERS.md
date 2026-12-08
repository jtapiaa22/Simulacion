# ERS · Calculadora científica de escritorio

Versión 1.0 (aprobada por Jorge; falta la revisión de Alejandro) · 2026-12-08

## 1. Introducción

### 1.1 Propósito

Este documento define qué tiene que hacer la primera versión de la calculadora y cómo se verifica. Está dirigido a las dos personas del equipo y a las IAs con las que trabajan.

### 1.2 Alcance

**Incluye**

- Suma, resta, multiplicación y división con decimales.
- Paréntesis y precedencia de operadores.
- Potencias, raíz cuadrada, seno, coseno, tangente, logaritmo decimal y logaritmo natural.
- Ángulos en grados o radianes.
- Ingreso con botones; números, operadores y paréntesis también con teclado.
- Historial de las últimas 50 operaciones, que se conserva al cerrar la app.

**No incluye**

- Gráficos de funciones.
- Conversión de monedas o de unidades.
- Cuentas de usuario, sincronización o conexión a internet.
- Instalador: esta versión se ejecuta desde el código con `npm start`.
- Versiones para macOS, Linux, web o móvil.

### 1.3 Descripción general

- **Perspectiva:** aplicación de escritorio independiente, hecha con Electron. Funciona sin conexión.
- **Usuarios:** estudiantes de matemática, física o ingeniería que necesitan resolver cálculos durante la cursada. No hace falta que sepan programar para usarla.
- **Restricciones:** HTML, CSS y JavaScript sin framework; Windows 10 y 11.

### 1.4 Definiciones

| Término | Significado |
|---|---|
| Expresión | Texto del cálculo que ingresa el usuario, por ejemplo `2+3×(4−1)` |
| Operación | Expresión ya calculada, junto con su resultado |
| DEG / RAD | Unidad de ángulo: grados / radianes |
| log / ln | Logaritmo en base 10 / logaritmo natural |
| CA | Criterio de aceptación |

## 2. Referencias

- ISO/IEC/IEEE 29148, ingeniería de requisitos.
- Material de la cátedra Ingeniería de Software I (UNCA).
- Sommerville, *Ingeniería de software*: clasificación de requisitos no funcionales.

## 3. Requisitos específicos

### 3.1 Requisitos de usuario (RU)

Redactados a partir de las respuestas de la elicitación.

| ID | Requisito |
|---|---|
| RU-01 | "Quiero hacer las cuentas básicas, también con decimales." |
| RU-02 | "Quiero escribir la cuenta completa, con paréntesis, y que respete el orden de las operaciones." |
| RU-03 | "Quiero usar las funciones científicas que me piden en la cursada." |
| RU-04 | "Quiero poder usarla con el teclado." |
| RU-05 | "Quiero ver las cuentas anteriores y volver a usar sus resultados, aunque haya cerrado la app." |

### 3.2 Requisitos funcionales (RF)

| ID | Requisito | Traza |
|---|---|---|
| RF-01 | El sistema permitirá sumar, restar, multiplicar y dividir números enteros y decimales, positivos y negativos. | RU-01 |
| RF-02 | El sistema mostrará un mensaje de error cuando la expresión no se pueda calcular y conservará la expresión para corregirla. | RU-01, RU-02, RU-03 |
| RF-03 | El sistema permitirá ingresar una expresión con botones, borrar su último elemento, borrarla completa y continuar el cálculo a partir del resultado. | RU-01 |
| RF-04 | El sistema evaluará expresiones con paréntesis, respetando la precedencia de operadores. | RU-02 |
| RF-05 | El sistema permitirá calcular potencias y raíces cuadradas. | RU-03 |
| RF-06 | El sistema permitirá calcular seno, coseno y tangente, y usar la constante π. | RU-03 |
| RF-07 | El sistema permitirá elegir entre grados y radianes, y mostrará la unidad activa. | RU-03 |
| RF-08 | El sistema permitirá calcular logaritmos decimales y naturales. | RU-03 |
| RF-09 | El sistema permitirá ingresar números, operadores y paréntesis, calcular y borrar con el teclado. | RU-04 |
| RF-10 | El sistema mostrará las operaciones anteriores y permitirá reutilizar sus resultados. | RU-05 |
| RF-11 | El sistema registrará en el equipo las últimas 50 operaciones y permitirá borrarlas. | RU-05 |

### 3.3 Requisitos no funcionales (RNF)

| ID | Tipo | Requisito | Cómo se mide |
|---|---|---|---|
| RNF-01 | Producto · usabilidad | Al menos 4 de 5 estudiantes resuelven 3 cálculos dados en menos de 2 minutos en total y sin ayuda. | Prueba con 5 estudiantes antes de cerrar la versión |
| RNF-02 | Producto · eficiencia | El resultado de una expresión de hasta 200 caracteres se muestra en menos de 100 ms. | Medición desde la acción de calcular hasta que se ve el resultado |
| RNF-03 | Producto · eficiencia | La app queda lista para usar en menos de 3 s. | Promedio de 5 arranques en la PC de cada integrante |
| RNF-04 | Producto · confiabilidad | Los resultados se muestran redondeados a 10 cifras significativas. | Tests automáticos; `0,1+0,2` muestra `0,3` |
| RNF-05 | Producto · seguridad | Las expresiones se evalúan sin `eval` ni `new Function`. La ventana usa `contextIsolation: true` y `nodeIntegration: false`. | Regla de lint y revisión del PR |
| RNF-06 | Organización · stack | Electron con HTML, CSS y JavaScript; Vitest con jsdom, ESLint y Prettier. No se agregan otras dependencias sin una tarea que lo indique. | Revisión de `package.json` en cada PR |
| RNF-07 | Organización · proceso | El 100 % de los CA tiene un test automático, y cada PR tiene el CI en verde y la aprobación de la otra persona. | Planilla de trazabilidad y PR |
| RNF-08 | Externo · privacidad | La app no pide datos personales y hace 0 solicitudes de red. El historial se guarda solo en el equipo. | Revisión del código y prueba sin conexión |

### 3.4 Product Backlog (MoSCoW)

| Prioridad | Ítem | Épica | Responsable | Sprint |
|---|---|---|---|---|
| Must | T-01 · Contratos, reglas del repo y esqueleto con stubs | Técnica | Jorge y Alejandro | 0 |
| Must | T-02 · Lint, tests, CI y plantillas de PR e issues | Técnica | Jorge y Alejandro | 0 |
| Must | HU-01 · Operaciones básicas | E1 Cálculo | Jorge | 1 |
| Must | HU-02 · Paréntesis y precedencia | E1 Cálculo | Jorge | 1 |
| Must | HU-06 · Ingreso con botones | E2 Interfaz | Alejandro | 1 |
| Must | HU-07 · Ingreso con teclado | E2 Interfaz | Alejandro | 1 |
| Must | HU-03 · Potencias y raíces | E1 Cálculo | Jorge | 2 |
| Must | HU-04 · Trigonometría | E1 Cálculo | Jorge | 2 |
| Must | HU-05 · Logaritmos | E1 Cálculo | Jorge | 2 |
| Must | HU-08 · Unidad de ángulo | E2 Interfaz | Alejandro | 2 |
| Must | HU-09 · Ver y reutilizar el historial | E3 Historial | Alejandro | 2 |
| Must | HU-10 · Conservar y borrar el historial | E3 Historial | Alejandro | 2 |
| Must | T-03 · Prueba de usabilidad con 5 estudiantes | Técnica | Jorge y Alejandro | 2 |
| Won't | Gráficos de funciones | — | — | — |
| Won't | Conversores de monedas y unidades | — | — | — |
| Won't | Cuentas, nube y conexión a internet | — | — | — |
| Won't | Instalador para Windows (candidato para la próxima versión) | — | — | — |
| Won't | macOS, Linux, web y móvil | — | — | — |

Carga por persona: Jorge tiene 20 CA (8 en el Sprint 1 y 12 en el Sprint 2) y Alejandro tiene 22 CA (10 y 12).

### 3.5 Historias de usuario

#### HU-01 · Operaciones básicas (Ref. RU-01)

Épica: E1 Cálculo · Usuario: estudiante

Como estudiante, quiero sumar, restar, multiplicar y dividir, para resolver cuentas sin hacerlas a mano.

- **CA1:** Dado que ingresé `12,5×4`, cuando calculo, entonces el resultado es `50`.
- **CA2:** Dado que ingresé `0,1+0,2`, cuando calculo, entonces el resultado es `0,3`.
- **CA3:** Dado que ingresé `−5+3`, cuando calculo, entonces el resultado es `−2`.
- **CA4:** Dado que ingresé `8÷0`, cuando calculo, entonces obtengo el error "No se puede dividir por cero".

Detalles: RNF-02, RNF-04, RNF-05.

#### HU-02 · Paréntesis y precedencia (Ref. RU-02)

Épica: E1 Cálculo · Usuario: estudiante

Como estudiante, quiero calcular una expresión completa, para no tener que anotar resultados intermedios.

- **CA1:** Dado que ingresé `2+3×4`, cuando calculo, entonces el resultado es `14`.
- **CA2:** Dado que ingresé `2+3×(4−1)`, cuando calculo, entonces el resultado es `11`.
- **CA3:** Dado que ingresé `10−4−3`, cuando calculo, entonces el resultado es `3`.
- **CA4:** Dado que ingresé una expresión incompleta o con paréntesis sin cerrar, como `(2+3` o `5+`, cuando calculo, entonces obtengo el error "Expresión inválida".

Detalles: RNF-02, RNF-05.

#### HU-03 · Potencias y raíces (Ref. RU-03)

Épica: E1 Cálculo · Usuario: estudiante

Como estudiante, quiero calcular potencias y raíces cuadradas, para resolver ejercicios de la cursada.

- **CA1:** Dado que ingresé `2^10`, cuando calculo, entonces el resultado es `1024`.
- **CA2:** Dado que ingresé `2^3^2`, cuando calculo, entonces el resultado es `512`, porque las potencias se agrupan de derecha a izquierda.
- **CA3:** Dado que ingresé `−2^2`, cuando calculo, entonces el resultado es `−4`; y si ingresé `(−2)^2`, el resultado es `4`.
- **CA4:** Dado que ingresé `√(2)`, cuando calculo, entonces el resultado es `1,414213562`.
- **CA5:** Dado que ingresé `√(−4)`, cuando calculo, entonces obtengo el error "Operación no definida".

Detalles: RNF-02, RNF-04.

#### HU-04 · Trigonometría (Ref. RU-03)

Épica: E1 Cálculo · Usuario: estudiante

Como estudiante, quiero calcular seno, coseno y tangente, para resolver problemas con ángulos.

- **CA1:** Dado que la unidad es DEG, cuando calculo `sen(90)`, `cos(60)` y `tan(45)`, entonces los resultados son `1`, `0,5` y `1`.
- **CA2:** Dado que la unidad es RAD, cuando calculo `sen(π÷2)`, entonces el resultado es `1`.
- **CA3:** Dado que la unidad es DEG, cuando calculo `sen(180)`, entonces el resultado es exactamente `0`.
- **CA4:** Dado que la unidad es DEG, cuando calculo `tan(90)`, entonces obtengo el error "Operación no definida".

Detalles: RNF-02, RNF-04.

#### HU-05 · Logaritmos (Ref. RU-03)

Épica: E1 Cálculo · Usuario: estudiante

Como estudiante, quiero calcular logaritmos decimales y naturales, para resolver ecuaciones exponenciales.

- **CA1:** Dado que ingresé `log(1000)`, cuando calculo, entonces el resultado es `3`.
- **CA2:** Dado que ingresé `ln(10)`, cuando calculo, entonces el resultado es `2,302585093`.
- **CA3:** Dado que ingresé `log(0)` o `ln(−1)`, cuando calculo, entonces obtengo el error "Operación no definida".

Detalles: RNF-02, RNF-04.

#### HU-06 · Ingreso con botones (Ref. RU-01, RU-02, RU-03)

Épica: E2 Interfaz · Usuario: estudiante

Como estudiante, quiero armar y corregir la expresión con botones, para ver lo que estoy por calcular.

- **CA1:** Dado que la pantalla está vacía, cuando presiono `7`, `+`, `2` e `=`, entonces veo la expresión `7+2` y el resultado `9`.
- **CA2:** Dado que la expresión es `12+3`, cuando presiono el botón de borrar el último elemento, entonces queda `12+`.
- **CA3:** Dado que hay una expresión y un resultado, cuando presiono `C`, entonces ambos se borran.
- **CA4:** Dado que la expresión no se puede calcular, cuando presiono `=`, entonces veo el mensaje de error y la expresión sigue en pantalla.
- **CA5:** Dado que calculé `7+2` y veo el resultado `9`, cuando ingreso `5`, entonces empieza una expresión nueva, `5`, y el resultado anterior se borra de la pantalla.
- **CA6:** Dado que calculé `7+2` y veo el resultado `9`, cuando ingreso `×`, entonces la expresión pasa a ser `9×`.

Detalles: RNF-01, RNF-02.

#### HU-07 · Ingreso con teclado (Ref. RU-04)

Épica: E2 Interfaz · Usuario: estudiante

Como estudiante, quiero usar el teclado, para ingresar cuentas más rápido.

- **CA1:** Dado que la app está activa, cuando escribo números, paréntesis o los operadores `+ - * / ^`, entonces se agregan a la expresión; `*` se ve como `×` y `/` como `÷`.
- **CA2:** Dado que la app está activa, cuando presiono la coma o el punto, entonces se agrega una coma decimal.
- **CA3:** Dado que hay una expresión, cuando presiono Enter, entonces se calcula; con Retroceso se borra el último elemento y con Escape se borra todo.
- **CA4:** Dado que hay una expresión, cuando presiono una tecla sin función asignada, entonces la expresión no cambia.

Detalles: RNF-01, RNF-02. Las funciones científicas se ingresan con los botones.

#### HU-08 · Unidad de ángulo (Ref. RU-03)

Épica: E2 Interfaz · Usuario: estudiante

Como estudiante, quiero elegir entre grados y radianes, para trabajar con la unidad de cada ejercicio.

- **CA1:** Dado que abro la app, cuando aparece la pantalla, entonces la unidad activa es DEG, sin importar cuál usé la última vez.
- **CA2:** Dado que la unidad es DEG, cuando presiono el selector, entonces cambia a RAD y la unidad activa queda a la vista.
- **CA3:** Dado que cambié a RAD, cuando calculo una función trigonométrica, entonces el ángulo se interpreta en radianes.

Detalles: RNF-01.

#### HU-09 · Ver y reutilizar el historial (Ref. RU-05)

Épica: E3 Historial · Usuario: estudiante

Como estudiante, quiero ver mis operaciones anteriores, para volver a usar sus resultados.

- **CA1:** Dado que calculé una operación válida, cuando veo el historial, entonces aparece primera, con su expresión y su resultado.
- **CA2:** Dado que un cálculo terminó en error, cuando veo el historial, entonces ese cálculo no aparece.
- **CA3:** Dado que la expresión es `5+` y el historial tiene un resultado `9`, cuando elijo esa operación, entonces la expresión queda `5+9`.
- **CA4:** Dado que no hay operaciones, cuando veo el historial, entonces aparece el texto "Todavía no hay operaciones".

Detalles: RNF-01.

#### HU-10 · Conservar y borrar el historial (Ref. RU-05)

Épica: E3 Historial · Usuario: estudiante

Como estudiante, quiero conservar el historial al cerrar la app, para retomar un trabajo más tarde.

- **CA1:** Dado que hay operaciones en el historial, cuando cierro y vuelvo a abrir la app, entonces siguen ahí y en el mismo orden.
- **CA2:** Dado que el historial tiene 50 operaciones, cuando calculo una más, entonces se agrega la nueva y se elimina la más antigua.
- **CA3:** Dado que hay operaciones, cuando borro el historial y confirmo, entonces queda vacío, también después de reabrir la app.
- **CA4:** Dado que pedí borrar el historial, cuando cancelo, entonces no se elimina ninguna operación.
- **CA5:** Dado que el archivo del historial no existe o está dañado, cuando abro la app, entonces inicia con el historial vacío y se puede calcular.

Detalles: RNF-03, RNF-08.

## 4. Verificación

- Cada CA tiene al menos un test automático con su código en el nombre, por ejemplo `it('HU-02 CA1: respeta la precedencia', …)`.
- Los RNF se verifican con el método indicado en la tabla 3.3.
- Una HU está terminada cuando sus CA tienen tests que pasan, el CI está en verde y la otra persona aprobó el PR.

## 5. Apéndices

### 5.1 Supuestos y dependencias

Estos puntos no salieron de la elicitación. Jorge los aprobó el 2026-12-08; falta la revisión de Alejandro:

| ID | Supuesto |
|---|---|
| S-01 | El separador decimal en pantalla es la coma y no se usa separador de miles. |
| S-02 | La raíz es cuadrada. Las demás se calculan como potencia, por ejemplo `8^(1÷3)`. |
| S-03 | π es la única constante disponible, necesaria para trabajar en radianes. |
| S-04 | La multiplicación se escribe siempre: `2(3)` y `2π` son expresiones inválidas. |
| S-05 | La expresión admite hasta 200 caracteres. |
| S-06 | No hay funciones trigonométricas inversas, factorial, porcentaje ni memoria (M+, MR). |

Dependencias: Node.js y npm instalados en las PC del equipo, y un repositorio en GitHub para los issues, los PR y el CI.

### 5.2 Planilla de trazabilidad

Los tests de los CA figuran como pendientes (`it.todo`) hasta que se implemente cada HU.

| RU | RF | HU | Módulo | Test |
|---|---|---|---|---|
| RU-01 | RF-01, RF-02 | HU-01 | `src/core/calcular.js`, `evaluar.js`, `formato.js` | `tests/core/calcular.test.js`, `formato.test.js` |
| RU-02 | RF-02, RF-04 | HU-02 | `src/core/calcular.js` | `tests/core/calcular.test.js` |
| RU-03 | RF-02, RF-05 | HU-03 | `src/core/calcular.js` | `tests/core/calcular.test.js` |
| RU-03 | RF-02, RF-06 | HU-04 | `src/core/calcular.js` | `tests/core/calcular.test.js` |
| RU-03 | RF-02, RF-08 | HU-05 | `src/core/calcular.js` | `tests/core/calcular.test.js` |
| RU-01, RU-02, RU-03 | RF-02, RF-03 | HU-06 | `src/renderer/app.js`, `expresion.js` | `tests/renderer/app.test.js`, `expresion.test.js` |
| RU-04 | RF-09 | HU-07 | `src/renderer/teclado.js`, `app.js` | `tests/renderer/teclado.test.js` |
| RU-03 | RF-07 | HU-08 | `src/renderer/app.js` | `tests/renderer/app.test.js` |
| RU-05 | RF-10 | HU-09 | `src/renderer/app.js`, `historial.js`, `expresion.js` | `tests/renderer/app.test.js` |
| RU-05 | RF-11 | HU-10 | `src/main/archivo-historial.js`, `src/renderer/historial.js`, `app.js` | `tests/main/archivo-historial.test.js`, `tests/renderer/historial.test.js`, `app.test.js` |
