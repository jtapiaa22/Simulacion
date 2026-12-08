# Contratos entre módulos

Cada módulo tiene un dueño, que decide cómo implementarlo. La firma y el comportamiento descritos acá no se cambian sin un PR propio aprobado por Jorge y Alejandro.

| § | Módulo | Dueño | Lo usa |
|---|---|---|---|
| 1 | `src/core/calcular.js` | Jorge | Interfaz |
| 2 | `src/renderer/expresion.js` | Alejandro | Interfaz |
| 3 | `src/renderer/teclado.js` | Alejandro | Interfaz |
| 4 | `src/renderer/historial.js` | Alejandro | Interfaz |
| 5 | `src/main/archivo-historial.js` y `window.api` | Alejandro | Proceso principal e interfaz |
| 6 | `src/renderer/app.js` | Alejandro | `arranque.js` |

## Formato de las expresiones

Una expresión es un texto de hasta 200 caracteres formado por estos elementos:

- Dígitos `0` a `9` y coma decimal `,`.
- Operadores `+`, `−` (U+2212), `×`, `÷` y `^`.
- Paréntesis `(` y `)`.
- Funciones, siempre con su paréntesis: `√(`, `sen(`, `cos(`, `tan(`, `log(` y `ln(`.
- Constante `π`.

No hay espacios ni multiplicación implícita: `2(3)` y `2π` son inválidas.

## §1 · `calcular(expresion, unidad = 'DEG')`

- `expresion`: texto con el formato anterior.
- `unidad`: `'DEG'` o `'RAD'`. Solo afecta a `sen`, `cos` y `tan`.
- **Devuelve** `{ ok: true, resultado: string }` o `{ ok: false, error: string }`.
- **No lanza excepciones** por una expresión incorrecta.

**Precedencia**, de mayor a menor: paréntesis y funciones; `^`, de derecha a izquierda; `−` como signo; `×` y `÷`; `+` y `−`. El signo `−` también se acepta después de un operador: `5×−2` y `10^−7` son válidas.

**Resultado:** texto redondeado a 10 cifras significativas, sin ceros sobrantes, con coma decimal y `−` (U+2212). Si el valor absoluto es 10¹⁰ o más, o menor que 10⁻⁶ y distinto de cero, se escribe como `1,5×10^12` o `2×10^−7`. Nunca devuelve `−0`.

**Errores**, con el texto exacto que ve el usuario:

| Error | Cuándo |
|---|---|
| `Expresión inválida` | Vacía, incompleta, con elementos desconocidos o de más de 200 caracteres |
| `No se puede dividir por cero` | El divisor es cero |
| `Operación no definida` | Fuera del dominio (`√(−4)`, `log(0)`, `tan(90)` en DEG) o resultado fuera del rango numérico |

```js
calcular('2+3×4'); // { ok: true, resultado: '14' }
calcular('sen(π÷2)', 'RAD'); // { ok: true, resultado: '1' }
calcular('8÷0'); // { ok: false, error: 'No se puede dividir por cero' }
```

**Stub:** responde solo a `7+2` y `8÷0`. Cualquier otra expresión devuelve `Expresión inválida`.

## §2 · Edición de la expresión

Funciones puras: reciben la expresión y devuelven una nueva. Si el resultado superaría los 200 caracteres, devuelven la expresión sin cambios.

- **`agregarElemento(expresion, elemento)`** agrega un elemento al final. No valida la sintaxis; de eso se ocupa `calcular`.
- **`borrarUltimo(expresion)`** quita el último elemento. Una función se borra entera. Con `''` devuelve `''`.
- **`insertarResultado(expresion, resultado)`** agrega un resultado del historial. Si empieza con `−` o contiene `×`, lo agrega entre paréntesis para no alterar la precedencia.

```js
agregarElemento('2+', 'sen('); // '2+sen('
borrarUltimo('2+sen('); // '2+'
insertarResultado('5+', '9'); // '5+9'
insertarResultado('5×', '−2'); // '5×(−2)'
```

## §3 · `traducirTecla(tecla)`

Recibe `KeyboardEvent.key` y devuelve la acción correspondiente, o `null` si la tecla no tiene función.

| Tecla | Devuelve |
|---|---|
| `0` a `9`, `(`, `)`, `+`, `^` | `{ tipo: 'agregar', elemento: <la misma tecla> }` |
| `-`, `*`, `/` | `{ tipo: 'agregar', elemento: '−' }`, `'×'` o `'÷'` |
| `,` y `.` | `{ tipo: 'agregar', elemento: ',' }` |
| `Enter` | `{ tipo: 'calcular' }` |
| `Backspace` | `{ tipo: 'borrarUltimo' }` |
| `Escape` | `{ tipo: 'borrarTodo' }` |

En el teclado en español, `^` puede llegar como `Dead`. La interfaz tiene que contemplarlo al implementar HU-07.

## §4 · `agregarOperacion(operaciones, nueva)`

- Una **operación** es `{ expresion: string, resultado: string }`.
- Devuelve una lista nueva con `nueva` al principio y un máximo de `MAXIMO_OPERACIONES` (50). Elimina las más antiguas.
- No modifica la lista recibida.

## §5 · Archivo del historial

En el proceso principal:

- **`leerHistorial(ruta)`** devuelve `Promise<Operacion[]>`, de la más nueva a la más antigua. Si el archivo no existe o está dañado, devuelve `[]`.
- **`guardarHistorial(ruta, operaciones)`** devuelve `Promise<void>` y reemplaza el contenido. Si no puede escribir, la promesa se rechaza.

En la interfaz, a través del preload:

- **`window.api.historial.leer()`** devuelve `Promise<Operacion[]>`.
- **`window.api.historial.guardar(operaciones)`** devuelve `Promise<void>`. Para borrar el historial se guarda `[]`.

El archivo es `historial.json`, en la carpeta de datos de la app (`app.getPath('userData')`).

## §6 · `iniciarApp({ documento, calcular, historial, confirmar })`

Conecta la interfaz con los demás módulos y devuelve `Promise<void>`. Recibe todo por parámetro para poder probarla sin Electron:

- `documento`: el `document` de la página.
- `calcular`: la función de §1.
- `historial`: un objeto con `leer` y `guardar`, como en §5.
- `confirmar(mensaje)`: devuelve `true` si el usuario acepta.

**Después de un resultado válido**, con botones o con teclado:

- Un operador (`+`, `−`, `×`, `÷` o `^`) continúa desde el resultado: la expresión pasa a ser `insertarResultado('', resultado)` más el operador. Por ejemplo, `9×` o `(−2)^`.
- Un número, la coma, una función, `π` o un paréntesis empieza una expresión nueva.

Después de un error, la expresión se sigue editando.

`index.html` mantiene estos identificadores: `unidad`, `expresion`, `resultado`, `error`, `botonera` e `historial`.
