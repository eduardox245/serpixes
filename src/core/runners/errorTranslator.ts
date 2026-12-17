/**
 * Translates common Python, JavaScript/TypeScript, and SQL error messages
 * into clear, friendly Spanish explanations for beginners.
 */
export function translateRuntimeError(rawError: string): string {
  const msg = rawError.trim();
  if (!msg) return 'Ocurrió un error al ejecutar tu código.';

  if (/timed out|timeout|tiempo límite/i.test(msg)) {
    return 'Tu código tardó más de 4 segundos en terminar. Revisa si hay un bucle que nunca termina.';
  }

  // Python errors
  const nameErr = msg.match(/NameError:\s*name\s+['"]([^'"]+)['"]\s+is not defined/i);
  if (nameErr) {
    return `Python no reconoce \`${nameErr[1]}\`. Revisa si escribiste bien el nombre o si olvidaste definir esa variable antes de usarla.`;
  }

  if (/IndentationError/i.test(msg)) {
    return 'Hay un problema con los espacios al inicio de una línea (sangría). En Python, las líneas dentro de `if`, `for` o `def` deben llevar la misma cantidad de espacios.';
  }

  if (/ZeroDivisionError/i.test(msg)) {
    return 'Intentaste dividir un número entre cero, lo cual no es posible en matemáticas ni en programación.';
  }

  if (/IndexError/i.test(msg)) {
    return 'Intentaste acceder a una posición que no existe en la lista. Recuerda que las listas empiezan a contar desde 0.';
  }

  if (/KeyError/i.test(msg)) {
    return 'La clave que buscas no existe dentro del diccionario. Revisa que esté escrita exactamente igual.';
  }

  if (/SyntaxError/i.test(msg)) {
    if (/unterminated string|EOL while scanning string/i.test(msg)) {
      return 'Falta cerrar unas comillas (`"` o `\'`) en un texto.';
    }
    if (/expected ':'/i.test(msg)) {
      return 'Faltan dos puntos (`:`) al final de una instrucción como `if`, `else`, `for` o `def`.';
    }
    if (/was never closed|unexpected EOF/i.test(msg)) {
      return 'Falta cerrar un paréntesis `)`, corchete `]` o llave `}`.';
    }
    return 'Hay un error de escritura (sintaxis) en tu código. Revisa paréntesis, comillas y signos de puntuación.';
  }

  // JavaScript / TypeScript errors
  const refErr = msg.match(/ReferenceError:\s*([a-zA-Z_$][\w$]*)\s+is not defined/i);
  if (refErr) {
    return `JavaScript no encuentra \`${refErr[1]}\`. Asegúrate de declararlo antes con \`const\` o \`let\` y revisar cómo está escrito.`;
  }

  if (/TypeError/i.test(msg)) {
    if (/not a function/i.test(msg)) {
      return 'Intentaste usar algo como si fuera una función `()`, pero no lo es. Revisa el nombre de la función.';
    }
    if (/can only concatenate str|unsupported operand type/i.test(msg)) {
      return 'Intentaste combinar dos tipos de datos incompatibles (por ejemplo, texto con número).';
    }
    return 'Usaste un valor de un tipo distinto al esperado (por ejemplo, leer una propiedad de algo vacío).';
  }

  // SQL errors
  const noTable = msg.match(/no such table:\s*([^\s]+)/i);
  if (noTable) {
    return `La tabla \`${noTable[1]}\` no existe en la base de datos. Revisa el nombre exacto de la tabla.`;
  }

  const noCol = msg.match(/no such column:\s*([^\s]+)/i);
  if (noCol) {
    return `La columna \`${noCol[1]}\` no existe en esa tabla. Verifica cómo se llama la columna.`;
  }

  if (/near\s+"[^"]+":\s*syntax error/i.test(msg)) {
    return 'Hay un error de sintaxis en tu consulta SQL. Revisa las palabras clave (`SELECT`, `FROM`, `WHERE`) y las comas.';
  }

  return `Error al ejecutar: ${msg}`;
}
