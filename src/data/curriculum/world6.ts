import { LevelNode } from '../../types/game';

const RUNNERS_DB = `
  CREATE TABLE runners (id INTEGER PRIMARY KEY, nombre TEXT, nivel INTEGER, sector TEXT);
  INSERT INTO runners VALUES (1, 'Kael', 12, 'Nucleo');
  INSERT INTO runners VALUES (2, 'Nova', 9, 'Frontend');
  INSERT INTO runners VALUES (3, 'Bitling', 3, 'Aldea');
  INSERT INTO runners VALUES (4, 'Lyra', 6, 'Datos');
  INSERT INTO runners VALUES (5, 'Taro', 4, 'Aldea');
`;

export const WORLD6_LEVELS: LevelNode[] = [
  {
    id: 'w6-1',
    worldId: 6,
    order: 1,
    title: 'Ver toda una tabla (SELECT *)',
    kind: 'lesson',
    language: 'sql',
    x: 14,
    y: 70,
    connectsTo: ['w6-2'],
    xpReward: 70,
    coinReward: 40,
    speaker: 'kael',
    story:
      'Una base de datos es como una hoja de cálculo ordenada en columnas y filas. Con **SQL** le pides información en inglés sencillo.',
    theory: {
      summary:
        '`SELECT *` significa "muéstrame todas las columnas" y `FROM runners;` significa "de la tabla llamada `runners`".',
      exampleTitle: 'Ejemplo: ver toda una tabla',
      exampleCode: `SELECT *\nFROM usuarios;`,
      keyTakeaways: [
        'El asterisco `*` significa "todo".',
        'Termina cada consulta SQL con punto y coma `;`.',
      ],
    },
    objectives: [
      'Escribe `SELECT * FROM runners;` para ver todas las filas y columnas de la tabla `runners`.',
    ],
    hints: [
      'Escribe exactamente: `SELECT * FROM runners;`',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Muestra todas las columnas de la tabla runners\nSELECT *\nFROM ;`,
    solutionCode: `SELECT * FROM runners;`,
    tests: [
      {
        id: 't1',
        name: 'Devuelve las 5 filas y 4 columnas de la tabla runners',
        assertion: `if (!results.length) return false; return results[0].columns.length === 4 && results[0].values.length === 5;`,
        failMessage: 'Escribe `SELECT * FROM runners;` para ver toda la tabla.',
      },
    ],
  },
  {
    id: 'w6-2',
    worldId: 6,
    order: 2,
    title: 'Elegir columnas específicas',
    kind: 'lesson',
    language: 'sql',
    x: 30,
    y: 44,
    connectsTo: ['w6-3'],
    xpReward: 80,
    coinReward: 45,
    speaker: 'kael',
    story:
      'A veces una tabla tiene demasiadas columnas y solo quieres ver dos: el `nombre` y el `nivel`.',
    theory: {
      summary:
        'En lugar de `*`, escribe los nombres de las columnas que quieres separados por una coma: `SELECT nombre, sector FROM runners;`.',
      exampleTitle: 'Ejemplo: pedir solo dos columnas',
      exampleCode: `SELECT nombre, sector\nFROM runners;`,
      keyTakeaways: [
        'Separa cada columna con una coma `,`.',
      ],
    },
    objectives: [
      'Consulta únicamente las columnas `nombre` y `nivel` de la tabla `runners`.',
    ],
    hints: [
      'Cambia `*` por `nombre, nivel`: `SELECT nombre, nivel FROM runners;`',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Cambia * por las columnas nombre y nivel:\nSELECT *\nFROM runners;`,
    solutionCode: `SELECT nombre, nivel FROM runners;`,
    tests: [
      {
        id: 't1',
        name: 'Muestra exactamente las columnas nombre y nivel',
        assertion: `if (!results.length) return false; const cols = results[0].columns; return cols.length === 2 && cols[0] === 'nombre' && cols[1] === 'nivel' && results[0].values.length === 5;`,
        failMessage: 'Selecciona solo `nombre, nivel`: `SELECT nombre, nivel FROM runners;`',
      },
    ],
  },
  {
    id: 'w6-3',
    worldId: 6,
    order: 3,
    title: 'Filtrar resultados (WHERE)',
    kind: 'lesson',
    language: 'sql',
    x: 46,
    y: 66,
    connectsTo: ['w6-4'],
    xpReward: 90,
    coinReward: 50,
    speaker: 'kael',
    story:
      'Para encontrar solo a los personajes de un lugar específico (por ejemplo, del sector `Aldea`), usamos la palabra `WHERE` ("donde...").',
    theory: {
      summary:
        '`WHERE` funciona como un filtro. Si buscas un texto, ponlo entre comillas simples, por ejemplo `WHERE sector = \'Aldea\'`.',
      exampleTitle: 'Ejemplo: filtrar por texto',
      exampleCode: `SELECT nombre, sector\nFROM runners\nWHERE sector = 'Nucleo';`,
      keyTakeaways: [
        'En SQL los textos van entre comillas simples `\'Aldea\'`.',
      ],
    },
    objectives: [
      'Selecciona `nombre` de `runners` filtrando solo quienes estén en `WHERE sector = \'Aldea\'`.',
    ],
    hints: [
      'Escribe: `SELECT nombre FROM runners WHERE sector = \'Aldea\';`',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Filtra solo los runners cuyo sector sea 'Aldea'\nSELECT nombre\nFROM runners;`,
    solutionCode: `SELECT nombre FROM runners WHERE sector = 'Aldea';`,
    tests: [
      {
        id: 't1',
        name: 'Devuelve exactamente los 2 runners de Aldea (Bitling y Taro)',
        assertion: `if (!results.length) return false; const names = results[0].values.map(r => r[0]).sort(); return names.length === 2 && names[0] === 'Bitling' && names[1] === 'Taro';`,
        failMessage: "Agrega `WHERE sector = 'Aldea'` antes del punto y coma.",
      },
    ],
  },
  {
    id: 'w6-4',
    worldId: 6,
    order: 4,
    title: 'Ordenar de mayor a menor (ORDER BY)',
    kind: 'lesson',
    language: 'sql',
    x: 62,
    y: 38,
    connectsTo: ['w6-5'],
    xpReward: 95,
    coinReward: 55,
    speaker: 'nova',
    story:
      'Si quieres hacer una tabla de clasificación (ranking) con el nivel más alto arriba, usamos `ORDER BY`.',
    theory: {
      summary:
        '`ORDER BY nivel DESC` ordena las filas de mayor a menor (`DESC` = descendente). Si quieres de menor a mayor, usas `ASC`.',
      exampleTitle: 'Ejemplo: ordenar del más alto al más bajo',
      exampleCode: `SELECT nombre, nivel\nFROM runners\nORDER BY nivel DESC;`,
      keyTakeaways: [
        '`DESC` pone primero el número más grande.',
      ],
    },
    objectives: [
      'Selecciona `nombre` y `nivel` de `runners` ordenados por `nivel DESC`.',
    ],
    hints: [
      'Agrega `ORDER BY nivel DESC` al final de la consulta.',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Ordena los runners del nivel más alto al más bajo\nSELECT nombre, nivel\nFROM runners;`,
    solutionCode: `SELECT nombre, nivel FROM runners ORDER BY nivel DESC;`,
    tests: [
      {
        id: 't1',
        name: 'Ordena correctamente de Kael (12) hasta Bitling (3)',
        assertion: `if (!results.length) return false; const rows = results[0].values; return rows.length === 5 && rows[0][0] === 'Kael' && rows[4][0] === 'Bitling';`,
        failMessage: 'Agrega `ORDER BY nivel DESC;` al final de la consulta.',
      },
    ],
  },
  {
    id: 'w6-5',
    worldId: 6,
    order: 5,
    title: 'Contar filas automáticamente (COUNT)',
    kind: 'lesson',
    language: 'sql',
    x: 76,
    y: 66,
    connectsTo: ['w6-6'],
    xpReward: 105,
    coinReward: 60,
    speaker: 'kael',
    story:
      'Cuando una tabla tiene miles de filas, no las cuentas a mano: le pides a SQL que las cuente al instante con `COUNT(*)`.',
    theory: {
      summary:
        '`SELECT COUNT(*) FROM runners;` devuelve un solo número con el total de filas que cumplen la consulta.',
      exampleTitle: 'Ejemplo: contar filas',
      exampleCode: `SELECT COUNT(*)\nFROM runners;`,
      keyTakeaways: [
        '`COUNT(*)` cuenta cuántas filas hay en total.',
      ],
    },
    objectives: [
      'Usa `SELECT COUNT(*) FROM runners;` para contar cuántos runners existen en la tabla.',
    ],
    hints: [
      'Cambia `*` por `COUNT(*)`: `SELECT COUNT(*) FROM runners;`',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Usa COUNT(*) para contar cuántas filas tiene runners\nSELECT *\nFROM runners;`,
    solutionCode: `SELECT COUNT(*) FROM runners;`,
    tests: [
      {
        id: 't1',
        name: 'Devuelve el conteo exacto: 5',
        assertion: `if (!results.length) return false; return results[0].values.length === 1 && results[0].values[0][0] === 5;`,
        failMessage: 'Escribe `SELECT COUNT(*) FROM runners;` para obtener el número 5.',
      },
    ],
  },
  {
    id: 'w6-6',
    worldId: 6,
    order: 6,
    title: 'Proyecto Final: Reporte filtrado y ordenado',
    kind: 'boss',
    language: 'sql',
    x: 88,
    y: 44,
    xpReward: 160,
    coinReward: 110,
    gemReward: 4,
    speaker: 'kael',
    story:
      '¡Proyecto final de SQL! Combina todo lo aprendido: `SELECT`, `FROM`, `WHERE` y `ORDER BY DESC` en una sola consulta limpia.',
    theory: {
      summary:
        'El orden en SQL siempre es: primero `SELECT`, luego `FROM`, después `WHERE` para filtrar y al final `ORDER BY` para ordenar.',
      exampleTitle: 'Ejemplo: consulta completa',
      exampleCode: `SELECT nombre, nivel\nFROM runners\nWHERE nivel >= 5\nORDER BY nivel DESC;`,
      keyTakeaways: [
        'Recuerda el orden: `SELECT` → `FROM` → `WHERE` → `ORDER BY`.',
      ],
    },
    objectives: [
      'Selecciona `nombre` y `nivel` de `runners`, filtra `WHERE nivel >= 5` y ordena con `ORDER BY nivel DESC`.',
    ],
    hints: [
      'Escribe: `SELECT nombre, nivel FROM runners WHERE nivel >= 5 ORDER BY nivel DESC;`',
    ],
    setupSql: RUNNERS_DB,
    starterCode: `-- Proyecto Final SQL: filtra nivel >= 5 y ordena de mayor a menor\nSELECT nombre, nivel\nFROM runners;`,
    solutionCode: `SELECT nombre, nivel FROM runners WHERE nivel >= 5 ORDER BY nivel DESC;`,
    tests: [
      {
        id: 't1',
        name: 'Muestra a Kael (12), Nova (9) y Lyra (6) ordenados de mayor a menor',
        assertion: `if (!results.length) return false; const rows = results[0].values; return rows.length === 3 && rows[0][0] === 'Kael' && rows[1][0] === 'Nova' && rows[2][0] === 'Lyra';`,
        failMessage: 'Agrega `WHERE nivel >= 5 ORDER BY nivel DESC;` antes del punto y coma.',
      },
    ],
  },
];
