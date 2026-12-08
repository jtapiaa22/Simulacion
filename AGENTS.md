# Calculadora científica · Reglas para las IAs

App de escritorio en Electron para estudiantes. Equipo: Jorge (cálculo) y Alejandro (interfaz e historial).

- `docs/ERS.md`: qué hay que hacer (HU y CA).
- `docs/CONTRATOS.md`: firmas de los módulos y dueño de cada uno.
- `docs/DECISIONES.md`: por qué se eligió cada cosa.

## Antes de programar

1. Leé la HU asignada y todos sus CA.
2. Leé los contratos que usa.
3. Proponé un plan corto y esperá el OK.
4. Tocá solo los archivos del módulo de la persona con la que trabajás y sus tests.

Si la HU o un contrato no alcanza para decidir, preguntá. No agregues comportamiento que no esté en la ERS.

## Stack

Electron, HTML, CSS y JavaScript con módulos ES. Vitest, jsdom, ESLint y Prettier para desarrollo. No agregues dependencias, frameworks ni TypeScript si la tarea no lo pide.

## Estructura

| Carpeta | Contenido | Dueño |
|---|---|---|
| `src/core/` | Cálculo puro: sin DOM, Node ni Electron | Jorge |
| `src/renderer/` | Interfaz, teclado y lógica del historial | Alejandro |
| `src/main/archivo-historial.js` | Lectura y escritura del historial | Alejandro |
| `src/main/main.js`, `src/main/preload.cjs`, `src/renderer/arranque.js` | Conexión entre módulos | Compartidos |
| `tests/` | Misma estructura que `src/` | El dueño del módulo |

Cambiar un archivo compartido o un contrato requiere un PR propio, aprobado por los dos.

## Código

- Nombres, comentarios y mensajes en español. Archivos en `kebab-case`, funciones en `camelCase`.
- Símbolos de las expresiones: `+ − × ÷ ^ ( ) , √( sen( cos( tan( log( ln( π`. El menos es `−` (U+2212), no el guion del teclado.
- Prohibido `eval`, `new Function` e `innerHTML` con datos. Para mostrar texto, usá `textContent`.
- No cambies `contextIsolation`, `nodeIntegration`, `sandbox` ni la política de seguridad de `index.html`.
- La app no hace solicitudes de red.
- Al implementar un módulo, sacá las marcas `STUB`.

## Tests

- Cada CA tiene al menos un test con su código: `it('HU-02 CA1: …')`.
- Los CA pendientes ya figuran como `it.todo`. Reemplazalos por el test real; no los borres.
- Los tests de "Contrato" tienen que seguir pasando.
- La interfaz se prueba con dependencias inyectadas, sin abrir Electron.

## Comandos

| Comando | Uso |
|---|---|
| `npm start` | Abre la app. La primera vez descarga Electron |
| `npm test` | Corre los tests |
| `npm run lint` | Revisa el código |
| `npm run format` | Aplica el formato |
| `npm run format:check` | Comprueba el formato, como en el CI |

## Dependencias y entorno

- Node 24.15 o superior de la rama 24. Al clonar: `npm ci`, `npm test`, `npm start` y `git status` limpio.
- Nunca ejecutes `npm audit fix`, con o sin `--force`. Actualizar dependencias es una tarea `T-XX`, con su rama y su PR.
- Los avisos `deprecated` y `vulnerabilities` de npm no bloquean el trabajo.
- No toques `package.json` ni `package-lock.json` salvo que la tarea agregue una dependencia. Si cambiaron solos, revisá el `git diff` y avisá.
- En Windows, si todos los tests fallan con `Cannot read properties of undefined (reading 'config')`, la terminal está en una ruta con la unidad en minúscula (`e:\`). Entrá de nuevo con mayúscula, por ejemplo `cd E:\Proyectos\Simulacion`, y repetí `npm test`.
- Si algo falla por el entorno, frená y explicá la causa. No lo arregles cambiando versiones.

## Git

- Nada de commits directos a `main`, salvo el commit inicial del Sprint 0.
- Ramas: `feat/HU-XX-nombre` para historias y `chore/T-XX-nombre` para tareas técnicas.
- Commits convencionales en español: `feat: agrega la división (HU-01)`.
- Un PR por HU, con la plantilla completa.

## Definición de Hecho

- Los CA se cumplen y tienen tests que pasan.
- El job `test` del CI está en verde.
- La otra persona aprobó el PR.
- La planilla de trazabilidad está al día, y la ERS también si cambió el alcance.
