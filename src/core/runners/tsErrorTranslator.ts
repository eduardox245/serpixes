/**
 * Translates the 30 most common beginner TypeScript compiler errors into
 * clear Spanish explanations using the course's analogies (cajas etiquetadas,
 * contrato de interfaz, aduana de tipos, molde genérico).
 *
 * Rules:
 * - Always sorted by line number (ascending), then column.
 * - Shows at most 2 errors at a time so beginners aren't overwhelmed.
 * - Any untranslated error code falls back to a clear generic message with
 *   the line number, TS code, and original English description.
 */

export interface RawTsDiagnostic {
  code: number;
  line: number; // 1-based
  character: number; // 1-based
  message: string;
}

export const MAX_VISIBLE_TS_ERRORS = 2;

/**
 * Standard JS/Web globals intentionally omitted from `tsMinimalLib.ts` to keep
 * the offline TypeScript compiler fast and lightweight. When a student uses one
 * of these, we explain clearly that it is not available in this editor instead
 * of blaming them for forgetting `let`/`const`.
 */
export const UNSUPPORTED_TS_GLOBALS = new Set<string>([
  'Map',
  'Set',
  'WeakMap',
  'WeakSet',
  'Promise',
  'Date',
  'Intl',
  'BigInt',
  'Proxy',
  'Reflect',
  'URL',
  'URLSearchParams',
  'fetch',
  'Request',
  'Response',
  'Headers',
  'AbortController',
  'window',
  'document',
  'navigator',
  'location',
  'localStorage',
  'sessionStorage',
  'setTimeout',
  'setInterval',
  'clearTimeout',
  'clearInterval',
  'TextEncoder',
  'TextDecoder',
  'crypto',
  'structuredClone',
  'queueMicrotask',
  'Buffer',
  'process',
]);

type TranslatorFn = (msg: string) => string;

function extractQuoted(msg: string): string[] {
  const matches = msg.match(/'([^']+)'/g);
  return matches ? matches.map((m) => m.slice(1, -1)) : [];
}

/**
 * Map of 30 common beginner TypeScript diagnostic codes -> Spanish translator.
 */
export const TS_ERROR_TRANSLATORS: Record<number, TranslatorFn> = {
  // 1. Type 'X' is not assignable to type 'Y'
  2322: (msg) => {
    const [from, to] = extractQuoted(msg);
    if (from && to) {
      return `No puedes guardar un valor de tipo "${from}" en una caja etiquetada como "${to}". Cambia el valor o ajusta la etiqueta de tipo.`;
    }
    return 'El tipo del valor no coincide con la etiqueta de tipo de esta caja (variable o propiedad).';
  },

  // 2. Property 'X' does not exist on type 'Y'
  2339: (msg) => {
    const [prop, typeName] = extractQuoted(msg);
    if (prop && typeName) {
      return `La propiedad "${prop}" no existe en el contrato de tipo "${typeName}". Revisa si escribiste bien el nombre o agrégala a la interfaz.`;
    }
    return 'Estás intentando leer una propiedad que no figura en el contrato de este objeto.';
  },

  // 3. Argument of type 'X' is not assignable to parameter of type 'Y'
  2345: (msg) => {
    const [from, to] = extractQuoted(msg);
    if (from && to) {
      return `Le pasaste un dato "${from}", pero esta función pide "${to}" en su puerta de entrada.`;
    }
    return 'El dato que pasaste a la función no coincide con el tipo que espera su parámetro.';
  },

  // 4. Expected N arguments, but got M
  2554: (msg) => {
    const nums = msg.match(/\d+/g);
    if (nums && nums.length >= 2) {
      return `Esta función espera ${nums[0]} dato(s) de entrada, pero le enviaste ${nums[1]}.`;
    }
    return 'La cantidad de datos que enviaste a la función no coincide con los parámetros que pide.';
  },

  // 5. Cannot find name 'X'
  2304: (msg) => {
    const [name] = extractQuoted(msg);
    if (name && UNSUPPORTED_TS_GLOBALS.has(name)) {
      return `"${name}" no está disponible en este editor offline de TypeScript. No es un error tuyo: este editor incluye solo los tipos básicos, arreglos, funciones e interfaces del curso.`;
    }
    return name
      ? `No encuentro "${name}". Revisa si olvidaste declararlo con let/const o si tiene una letra mal escrita.`
      : 'Usaste un nombre que todavía no fue declarado en este archivo.';
  },

  // 5b. Cannot find name 'X'. Do you need to change your target library? (e.g. Map/Set/Promise)
  2583: (msg) => {
    const [name] = extractQuoted(msg);
    if (name) {
      return `"${name}" no está disponible en este editor offline de TypeScript. No es un error tuyo: este editor usa un conjunto ligero enfocado en el contenido del curso.`;
    }
    return 'Esta función estándar no está disponible en este editor offline de TypeScript.';
  },

  // 5c. Async functions require Promise (not in minimal lib)
  2705: () =>
    'Las funciones "async" y "Promise" no están disponibles en este editor offline de TypeScript. No es un error tuyo: en este curso practicamos código síncrono paso a paso.',
  1055: () =>
    'Las funciones "async" y "Promise" no están disponibles en este editor offline de TypeScript. No es un error tuyo: en este curso practicamos código síncrono paso a paso.',

  // 6. Cannot find name 'X'. Did you mean 'Y'?
  2552: (msg) => {
    const [name, suggestion] = extractQuoted(msg);
    if (name && suggestion) {
      return `No existe "${name}". ¿Quisiste escribir "${suggestion}"?`;
    }
    return 'Hay un nombre mal escrito. Revisa las mayúsculas y letras exactas.';
  },

  // 7. Property 'X' does not exist on type 'Y'. Did you mean 'Z'?
  2551: (msg) => {
    const [prop, , suggestion] = extractQuoted(msg);
    if (prop && suggestion) {
      return `La propiedad "${prop}" no existe. ¿Quisiste escribir "${suggestion}"?`;
    }
    return 'Escribiste mal el nombre de una propiedad del objeto.';
  },

  // 8. 'X' is possibly 'null'
  18047: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `"${name}" podría estar vacío (null). Como en una caja que puede venir vacía, compruébalo con un if antes de usarlo.`
      : 'Este valor podría ser null. Comprueba que existe antes de usarlo.';
  },

  // 9. 'X' is possibly 'undefined'
  18048: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `"${name}" podría ser undefined (no venir definido). Comprueba con un if o usa un valor por defecto antes de usarlo.`
      : 'Este valor podría ser undefined. Verifícalo antes de operar con él.';
  },

  // 10. Object is possibly 'null'
  2531: () =>
    'Este objeto podría ser null. Verifícalo con un if antes de acceder a sus propiedades.',

  // 11. Object is possibly 'undefined'
  2532: () =>
    'Este valor podría ser undefined (opcional). Comprueba si existe antes de usarlo.',

  // 12. Property 'X' is missing in type 'Y' but required in type 'Z'
  2741: (msg) => {
    const [prop, , target] = extractQuoted(msg);
    if (prop && target) {
      return `Te falta la propiedad obligatoria "${prop}" que exige el contrato "${target}".`;
    }
    return 'Al objeto le falta una propiedad obligatoria definida en su interfaz.';
  },

  // 13. Type 'X' is missing the following properties from type 'Y': ...
  2739: (msg) => {
    const [, target] = extractQuoted(msg);
    return target
      ? `Al objeto le faltan varias propiedades obligatorias del contrato "${target}".`
      : 'Al objeto le faltan propiedades obligatorias de su interfaz.';
  },

  // 14. Object literal may only specify known properties, and 'X' does not exist in type 'Y'
  2353: (msg) => {
    const [prop, target] = extractQuoted(msg);
    if (prop && target) {
      return `La propiedad "${prop}" sobra: no forma parte del contrato "${target}". Quítala o revisa cómo se escribe.`;
    }
    return 'Agregaste una propiedad que no existe en el contrato de esta interfaz.';
  },

  // 15. Cannot assign to 'X' because it is a constant
  2588: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `No puedes cambiar "${name}" porque se declaró con const (caja sellada). Si necesita cambiar, usa let.`
      : 'No puedes reasignar una variable declarada con const; usa let si va a cambiar.';
  },

  // 16. Cannot assign to 'X' because it is a read-only property
  2540: (msg) => {
    const [prop] = extractQuoted(msg);
    return prop
      ? `La propiedad "${prop}" está marcada como readonly (solo lectura): puedes leerla, pero no modificarla.`
      : 'Esta propiedad es de solo lectura (readonly) y no puede modificarse.';
  },

  // 17. Operator '+' cannot be applied to types 'X' and 'Y'
  2365: (msg) => {
    const [op, left, right] = extractQuoted(msg);
    if (op && left && right) {
      return `No puedes usar el operador "${op}" entre "${left}" y "${right}". Convierte ambos al mismo tipo primero.`;
    }
    return 'No puedes aplicar este operador entre dos tipos incompatibles.';
  },

  // 18. The left-hand side of an arithmetic operation must be of type 'any', 'number'...
  2362: () =>
    'El lado izquierdo de esta operación matemática debe ser un número (number).',

  // 19. The right-hand side of an arithmetic operation must be of type 'any', 'number'...
  2363: () =>
    'El lado derecho de esta operación matemática debe ser un número (number).',

  // 20. This comparison appears to be unintentional because the types 'X' and 'Y' have no overlap
  2367: (msg) => {
    const [left, right] = extractQuoted(msg);
    if (left && right) {
      return `Estás comparando "${left}" con "${right}", que nunca pueden ser iguales porque son tipos distintos.`;
    }
    return 'Esta comparación siempre será falsa porque comparas dos tipos incompatibles.';
  },

  // 21. A function whose declared type is neither 'undefined', 'void', nor 'any' must return a value
  2355: () =>
    'Prometiste que esta función devolvería un valor, pero falta un return en algún camino.',

  // 22. Parameter 'X' implicitly has an 'any' type
  7006: (msg) => {
    const [param] = extractQuoted(msg);
    return param
      ? `El parámetro "${param}" no tiene etiqueta de tipo. En modo estricto debes escribir, por ejemplo, "${param}: string" o "${param}: number".`
      : 'Falta indicar el tipo de este parámetro (por ejemplo, `: number` o `: string`).';
  },

  // 23. Duplicate identifier 'X'
  2300: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `El nombre "${name}" ya está declarado dos veces. Usa nombres distintos.`
      : 'Declaraste el mismo nombre dos veces en el mismo bloque.';
  },

  // 24. Cannot redeclare block-scoped variable 'X'
  2451: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `La variable "${name}" ya fue declarada antes en este bloque. Si quieres cambiar su valor, quita let/const.`
      : 'Ya declaraste esta variable antes en el mismo bloque.';
  },

  // 25. This expression is not callable
  2349: () =>
    'Intentaste llamar con paréntesis `()` a algo que no es una función.',

  // 26. Variable 'X' is used before being assigned
  2454: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `Usaste la caja "${name}" antes de guardar un valor dentro de ella.`
      : 'Estás usando una variable antes de asignarle un valor inicial.';
  },

  // 27. Generic type 'X' requires N type argument(s)
  2314: (msg) => {
    const [name] = extractQuoted(msg);
    return name
      ? `El molde genérico "${name}" necesita que indiques el tipo entre ángulos, por ejemplo "${name}<string>".`
      : 'Este tipo genérico necesita que indiques qué tipo va dentro de `< >`.';
  },

  // 28. No overload matches this call
  2769: () =>
    'Los datos que enviaste a esta función no coinciden con ninguna de las formas válidas de llamarla.',

  // 29. ';' or token expected (syntax error)
  1005: (msg) => {
    const [expected] = extractQuoted(msg);
    return expected
      ? `Error de escritura: falta "${expected}" cerca de esta línea.`
      : 'Error de escritura (sintaxis): revisa llaves, paréntesis, dos puntos o comillas.';
  },

  // 30. Expression expected (syntax error)
  1109: () =>
    'Error de escritura: aquí falta un valor o expresión válida. Revisa si dejaste un símbolo suelto.',
};

export function translateSingleTsDiagnostic(diag: RawTsDiagnostic): string {
  const translator = TS_ERROR_TRANSLATORS[diag.code];
  if (translator) {
    return `Línea ${diag.line}: ${translator(diag.message)}`;
  }
  return `Línea ${diag.line}: Error de tipos (TS${diag.code}) — ${diag.message}`;
}

/**
 * Sorts diagnostics by line & column, keeps at most MAX_VISIBLE_TS_ERRORS (2),
 * and formats them into a clear Spanish message for the student.
 */
export function formatTsDiagnostics(diagnostics: RawTsDiagnostic[]): string {
  if (diagnostics.length === 0) return '';

  const sorted = [...diagnostics].sort((a, b) =>
    a.line !== b.line ? a.line - b.line : a.character - b.character
  );

  const visible = sorted.slice(0, MAX_VISIBLE_TS_ERRORS);
  return visible.map(translateSingleTsDiagnostic).join('\n');
}
