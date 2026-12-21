# Límites del compilador TypeScript offline en Serpixes

El curso **TypeScript Práctico** usa el compilador real de TypeScript (`typescript@5.7.3`) en un Web Worker con carga diferida, configurado con `strict: true`, `noEmit: true` y `noLib: true`, apoyado en declaraciones mínimas escritas a mano ([src/core/runners/tsMinimalLib.ts](../src/core/runners/tsMinimalLib.ts)).

Esta decisión mantiene el compilador 100 % offline, ligero y rápido tanto en escritorio como en WebView móvil, pero implica que **no todas las APIs estándar de navegadores o Node.js están declaradas**.

---

## 1. Qué SÍ está disponible en este editor

- **Consola:** `console.log`, `console.info`, `console.warn`, `console.error`.
- **Tipos primitivos y métodos habituales:** `string` (`length`, `trim`, `toUpperCase`, `toLowerCase`, `includes`, `startsWith`, `endsWith`, `slice`, `split`, `replace`, `charAt`, `indexOf`, `padStart`, `padEnd`, `repeat`), `number` (`toFixed`, `toString`, `Number.isNaN`, `Number.isFinite`, `parseInt`, `parseFloat`, `isNaN`), `boolean`.
- **Arreglos e iteración (`for...of`):** `Array<T>` y `ReadonlyArray<T>` con `Symbol.iterator`, `length`, `push`, `pop`, `shift`, `unshift`, `concat`, `join`, `slice`, `splice`, `includes`, `indexOf`, `forEach`, `map`, `filter`, `find`, `some`, `every`, `reduce`, `sort`, `reverse` y `Array.isArray`.
- **Objetos y utilidades:** `Object` (`keys`, `values`, `entries`, `assign`), `Math` (`PI`, `abs`, `ceil`, `floor`, `round`, `max`, `min`, `pow`, `sqrt`, `random`), `JSON` (`parse`, `stringify`), `RegExp` (`test`), `Error`.
- **Tipos utilitarios de TypeScript:** `Partial<T>`, `Required<T>`, `Readonly<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, T>`, `Exclude<T, U>`, `Extract<T, U>`, `NonNullable<T>`, `ReturnType<T>`.
- **Lenguaje completo de TypeScript:** anotaciones de tipo, inferencia, `const`/`let`, arreglos, funciones tipadas, parámetros opcionales y por defecto, `interface`, `readonly`, `type`, uniones (`|`), literales, narrowing de `null`/`undefined` y genéricos (`<T>`).

---

## 2. Qué globales y tipos NO están disponibles

Los siguientes globales y APIs no forman parte de `tsMinimalLib.ts` (ni se cargan archivos `lib.dom.d.ts` / `lib.es2020.d.ts` externos):

| Categoría | Globales / tipos NO disponibles |
| :--- | :--- |
| **Colecciones ES6+** | `Map`, `Set`, `WeakMap`, `WeakSet` |
| **Asincronía** | `Promise`, funciones `async`/`await`, `queueMicrotask` |
| **Fechas e internacionalización** | `Date`, `Intl` |
| **Red y URLs** | `fetch`, `Request`, `Response`, `Headers`, `URL`, `URLSearchParams`, `AbortController`, `WebSocket`, `XMLHttpRequest` |
| **DOM y almacenamiento Web** | `window`, `document`, `navigator`, `location`, `localStorage`, `sessionStorage` |
| **Temporizadores** | `setTimeout`, `setInterval`, `clearTimeout`, `clearInterval` |
| **Números y metaprogramación** | `BigInt`, `Proxy`, `Reflect`, `Symbol` (excepto `Symbol.iterator` interno para `for...of`) |
| **Binarios / Cripto / Node** | `TextEncoder`, `TextDecoder`, `crypto`, `structuredClone`, `ArrayBuffer`, `Uint8Array`, `Buffer`, `process` |

---

## 3. Comprobación en el curso **TypeScript Práctico**

Se auditó el 100 % de las 12 lecciones y 96 ejercicios (`content/typescript/unidad-1/lecciones.ts` y `unidad-2/lecciones.ts`):
- **0 lecciones** y **0 ejercicios** usan ni requieren ninguno de los globales no disponibles listados arriba.
- Todas las soluciones de `type_code`, `mini_project` y `find_bug` se verifican automáticamente con el compilador real en `npm run test:content`.

---

## 4. Comportamiento si un alumno intenta usar algo no soportado

En [src/core/runners/tsErrorTranslator.ts](../src/core/runners/tsErrorTranslator.ts) se añadió la lista `UNSUPPORTED_TS_GLOBALS` y manejo específico para `TS2304`, `TS2583`, `TS2705` y `TS1055`:

- **Nunca culpa al alumno** (no dice *"olvidaste declararlo con let/const"*).
- En su lugar muestra un aviso claro en español:
  > `Línea 1: "Map" no está disponible en este editor offline de TypeScript. No es un error tuyo: este editor incluye solo los tipos básicos, arreglos, funciones e interfaces del curso.`
- Para funciones `async` / `Promise`:
  > `Línea 1: Las funciones "async" y "Promise" no están disponibles en este editor offline de TypeScript. No es un error tuyo: en este curso practicamos código síncrono paso a paso.`
