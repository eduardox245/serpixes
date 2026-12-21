import type { Lesson } from '@/features/exercises/schema';

export const TYPESCRIPT_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Interfaces: el contrato de un objeto
  // =========================================================================
  {
    id: 'ts-u2-l1',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 1,
    title: 'Interfaces: el contrato de un objeto',
    subtitle: 'Define la forma exacta que debe tener cada objeto para evitar propiedades olvidadas o mal escritas.',
    gancho:
      'En una tienda escribes `producto.preico` por error. JavaScript devuelve `undefined` en silencio y arruina la boleta.',
    paraQue:
      'Esto sirve para revisar cada propiedad de tus objetos. Si falta un campo o hay tipeo, avisa al instante.',
    conceptAnalogy:
      'Una `interface` es el formulario oficial de registro. Exige exactamente nombre y precio, ni uno menos ni mal escritos.',
    dondeDejaDeParecerse:
      'Ojo: las interfaces solo existen al compilar. No ocupan memoria cuando el programa corre y no crean objetos por sí solas.',
    analogiaAlternativa:
      'Es como un plano de casa: describe cuántas habitaciones hay, aunque el plano mismo no es de ladrillo.',
    contextoLocal: 'Definir la ficha de cada producto del inventario de tu bodega',
    ejemploComentado: {
      title: 'Definir y usar una interface',
      language: 'typescript',
      lines: [
        {
          code: 'interface Producto {',
          explanation: 'Abre el contrato llamado `Producto` (con mayúscula inicial).',
        },
        {
          code: '  nombre: string;',
          explanation: 'Exige que todo producto tenga `nombre` de tipo texto.',
        },
        {
          code: '  precio: number;',
          explanation: 'Exige que todo producto tenga `precio` numérico.',
        },
        {
          code: '}',
          explanation: 'Cierra el contrato.',
        },
        {
          code: 'const leche: Producto = { nombre: "Leche", precio: 5.5 };',
          explanation: 'Cumple el contrato exacto; si faltara `precio`, daría TS2741.',
        },
        {
          code: 'console.log(leche.nombre, leche.precio);',
          explanation: 'Lee ambas propiedades validadas e imprime `Leche 5.5`.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'TypeScript registra el contrato `Producto`.',
        output: 'Contrato Producto registrado',
      },
      {
        lineIndex: 4,
        explanation: 'Verifica que `leche` tenga `nombre` (`string`) y `precio` (`number`).',
        output: 'Objeto leche válido ✓',
      },
      {
        lineIndex: 5,
        explanation: 'Ejecuta y muestra los dos campos en consola.',
        output: 'Leche 5.5',
      },
    ],
    erroresComunes: [
      'Olvidar una propiedad obligatoria del contrato (dispara TS2741).',
      'Escribir mal el nombre de una propiedad al leerla (dispara TS2339 o TS2551).',
    ],
    terminosGlosario: [
      {
        term: 'interface',
        simpleDefinition:
          'Contrato de TypeScript que describe qué propiedades y tipos debe tener un objeto.',
        example: 'interface Cliente { nombre: string; activo: boolean; }',
      },
    ],
    resumen: {
      learnedPoints: [
        'Una `interface` define el contrato exacto de propiedades y tipos de un objeto.',
        'Si falta una propiedad obligatoria o sobra una desconocida, el compilador avisa.',
        'Las interfaces desaparecen al compilar: cero peso extra en ejecución.',
      ],
      nextLessonTeaser:
        'En la próxima lección agregarás campos opcionales (`?`) y de solo lectura (`readonly`).',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u2-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Qué error detecta una `interface` cuando escribes `const item: Producto = { nombre: "Pan" }` y falta `precio`?',
        options: [
          { id: 'a', label: 'Avisa antes de ejecutar que falta la propiedad obligatoria `precio` (TS2741)', explanation: 'Correcto: impide objetos incompletos.' },
          { id: 'b', label: 'Rellena `precio` con 999 automáticamente', explanation: 'TypeScript nunca inventa valores.' },
          { id: 'c', label: 'No revisa objetos, solo números sueltos', explanation: 'Las interfaces existen justo para revisar objetos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del formulario oficial.',
          'Si falta un campo obligatorio, el compilador detiene el envío.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! TS2741 te avisa qué propiedad obligatoria faltó.',
        feedbackWrong:
          'Una `interface` avisa antes de ejecutar (TS2741) que falta la propiedad obligatoria `precio`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l1-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa el contrato de `Cliente` con `nombre` (texto) y `puntos` (número):',
        codeTemplate: '___ Cliente {\n  nombre: string;\n  puntos: ___;\n}',
        options: ['interface', 'number', 'let'],
        answer: ['interface', 'number'],
        hints: [
          'La palabra clave para el contrato de objeto es `interface`.',
          '`puntos` es numérico.',
          'Primero `interface`, luego `number`.',
        ],
        feedbackCorrect: '¡Muy bien! Contrato `Cliente` definido.',
        feedbackWrong:
          'Usa `interface` para abrir el contrato y `number` para `puntos`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l1-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que incumple el contrato de `Producto`:',
        lines: [
          'interface Producto {',
          '  nombre: string;',
          '  precio: number;',
          '}',
          'const pan: Producto = { nombre: "Pan" };',
          'console.log(pan.nombre);',
        ],
        bugLineIndex: 4,
        fixedLine: 'const pan: Producto = { nombre: "Pan", precio: 0.4 };',
        hints: [
          'Revisa qué exige `interface Producto`.',
          'Mira el objeto `pan` en la línea 5.',
          'Falta la propiedad `precio`.',
        ],
        feedbackCorrect: '¡Atrapado! TS2741 detectó que faltaba `precio`.',
        feedbackWrong:
          'En la línea 5 falta la propiedad obligatoria `precio` exigida por `Producto`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l1-e4',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea con una propiedad mal escrita que el compilador rechazará:',
        lines: [
          'interface Usuario {',
          '  nombre: string;',
          '}',
          'const u: Usuario = { nombre: "Camila" };',
          'console.log(u.nombe);',
        ],
        bugLineIndex: 4,
        fixedLine: 'console.log(u.nombre);',
        hints: [
          'Lee con calma el nombre de la propiedad en la última línea.',
          'Falta una letra "r".',
          'En la línea 5 dice `u.nombe` en vez de `u.nombre`.',
        ],
        feedbackCorrect: '¡Buen ojo! TS2551 incluso te sugiere `"nombre"`.',
        feedbackWrong:
          'En la línea 5 dice `u.nombe` en lugar de `u.nombre`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l1-e5',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Define `interface Plato { nombre: string; precio: number; }`, crea `const plato: Plato = { nombre: "Ceviche", precio: 28 };` e imprime `"Ceviche - S/ 28"`.',
        starterCode: 'interface Plato {\n  nombre: string;\n  precio: number;\n}\n// Crea plato e imprime "Ceviche - S/ 28"\n',
        solutionCode:
          'interface Plato {\n  nombre: string;\n  precio: number;\n}\nconst plato: Plato = { nombre: "Ceviche", precio: 28 };\nconsole.log(`${plato.nombre} - S/ ${plato.precio}`);',
        tests: [
          {
            id: 't1',
            description: 'Imprime "Ceviche - S/ 28"',
            expectedStdout: 'Ceviche - S/ 28',
          },
          {
            id: 't2',
            description: 'Usa el tipo `: Plato`',
            assertionCode: ': Plato',
          },
        ],
        hints: [
          'Declara `const plato: Plato = { nombre: "Ceviche", precio: 28 };`.',
          'Imprime con `console.log(`${plato.nombre} - S/ ${plato.precio}`);`.',
          'Solución: `const plato: Plato = { nombre: "Ceviche", precio: 28 }; console.log(\`${plato.nombre} - S/ ${plato.precio}\`);`.',
        ],
        feedbackCorrect: '¡Contrato cumplido! Compilación limpia.',
        feedbackWrong:
          'Declara `plato: Plato` con `"Ceviche"` y `28`, e imprime `Ceviche - S/ 28`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l1-e6',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime esta función que recibe una `interface`?',
        code: 'interface Libro { titulo: string; paginas: number; }\nfunction ficha(l: Libro): string {\n  return `${l.titulo} (${l.paginas}p)`;\n}\nconsole.log(ficha({ titulo: "Algoritmos", paginas: 120 }));',
        options: ['Algoritmos (120p)', '120 (Algoritmos)', 'Error de tipos'],
        correctOutput: 'Algoritmos (120p)',
        hints: [
          'El objeto cumple la interfaz `Libro`.',
          'Devuelve título seguido de páginas entre paréntesis.',
          'Resultado: `Algoritmos (120p)`.',
        ],
        feedbackCorrect: '¡Exacto! `Algoritmos (120p)`.',
        feedbackWrong:
          'La función imprime `Algoritmos (120p)`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l1-e7',
        type: 'match_pairs',
        prompt: 'Une cada error del compilador con su causa en una interfaz:',
        pairs: [
          { id: 'p1', left: 'TS2741', right: 'Falta una propiedad obligatoria' },
          { id: 'p2', left: 'TS2353', right: 'Agregaste una propiedad que no existe en el contrato' },
          { id: 'p3', left: 'TS2339', right: 'Intentas leer una propiedad inexistente' },
        ],
        hints: [
          'TS2741 = falta propiedad; TS2353 = sobra propiedad; TS2339 = lectura inexistente.',
          'Relaciona cada código con su causa.',
          'Empareja los tres códigos.',
        ],
        feedbackCorrect: '¡Excelente! Ya lees los códigos de error de interfaces.',
        feedbackWrong:
          'TS2741 falta propiedad, TS2353 sobra propiedad y TS2339 lectura inexistente.',
        xp: 15,
      },
      {
        id: 'ts-u2-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si agregas una propiedad extra `{ nombre: "Pan", precio: 1, color: "dorado" }` a un objeto literal tipado como `Producto` (que solo tiene nombre y precio)?',
        options: [
          { id: 'a', label: 'TypeScript marca error (TS2353) avisando que `color` no forma parte del contrato', explanation: 'Correcto: evita propiedades sobrantes o mal escritas.' },
          { id: 'b', label: 'TypeScript borra `nombre`', explanation: 'No borra propiedades.' },
          { id: 'c', label: 'La interfaz cambia sola para aceptar `color`', explanation: 'La interfaz es fija hasta que tú la edites.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el código TS2353 que acabas de ver.',
          'Las propiedades que no figuran en la interfaz son rechazadas.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Interfaces claras y estrictas.',
        feedbackWrong:
          'TypeScript avisa con TS2353 que `color` no existe en el contrato `Producto`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Propiedades opcionales (?) y readonly
  // =========================================================================
  {
    id: 'ts-u2-l2',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 2,
    title: 'Propiedades opcionales y readonly',
    subtitle: 'Protege campos que nunca deben cambiar con readonly y haz campos flexibles con `?`.',
    gancho:
      'El código `id` de una boleta jamás debe cambiar tras emitirse. En cambio, la `nota` del cliente sí es opcional.',
    paraQue:
      'Esto sirve para expresar reglas reales de tu negocio directo en el contrato de cada objeto.',
    conceptAnalogy:
      '`readonly` es tinta indeleble en un documento: se puede leer, nunca borrar ni sobreescribir. `?` es un casillero opcional.',
    dondeDejaDeParecerse:
      'Ojo: `readonly` protege al compilar en TypeScript, igual que `const` con variables. No congela el objeto en JavaScript si alguien salta los tipos.',
    analogiaAlternativa:
      '`readonly id: number` = grabado en piedra. `nota?: string` = puedes dejarlo en blanco.',
    contextoLocal: 'Proteger el número de boleta y permitir una nota opcional de entrega',
    ejemploComentado: {
      title: 'Tinta indeleble y campo opcional',
      language: 'typescript',
      lines: [
        {
          code: 'interface Pedido {',
          explanation: 'Abre el contrato de pedido.',
        },
        {
          code: '  readonly id: number;',
          explanation: 'Solo lectura: cambiar `p.id = 2` dará error TS2540.',
        },
        {
          code: '  cliente: string;',
          explanation: 'Obligatorio y editable.',
        },
        {
          code: '  nota?: string;',
          explanation: 'Opcional: puede venir o omitirse.',
        },
        {
          code: '}',
          explanation: 'Cierra el contrato.',
        },
        {
          code: 'const p: Pedido = { id: 101, cliente: "Luis" };',
          explanation: 'Válido sin `nota`, porque `nota` lleva `?`.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 1,
        explanation: 'Marca `id` como solo lectura (TS2540 si intentas reasignarlo).',
        output: 'id protegido ✓',
      },
      {
        lineIndex: 3,
        explanation: 'Marca `nota` como opcional con `?`.',
        output: 'nota opcional ✓',
      },
      {
        lineIndex: 5,
        explanation: 'Crea `p` sin `nota` y compila sin ningún error.',
        output: 'Pedido #101 válido',
      },
    ],
    erroresComunes: [
      'Intentar modificar una propiedad `readonly` después de crear el objeto (dispara TS2540).',
      'Escribir `?` después del tipo (`nota: string?`) en lugar de después del nombre (`nota?: string`).',
    ],
    terminosGlosario: [
      {
        term: 'readonly',
        simpleDefinition:
          'Modificador de propiedad en TypeScript que permite leer su valor pero impide modificarlo.',
        example: 'readonly id: number;',
      },
    ],
    resumen: {
      learnedPoints: [
        'Escribe `readonly` antes del nombre para impedir cambios accidentales (TS2540).',
        'Escribe `?` pegado al nombre (`nota?: string`) para propiedades opcionales.',
        'Combinar `readonly` y `?` hace tus interfaces fieles a las reglas reales.',
      ],
      nextLessonTeaser:
        'En la próxima lección usarás uniones (`|`) para aceptar solo valores permitidos.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u2-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Qué sucede si intentas ejecutar `pedido.id = 999` cuando `id` está declarado como `readonly id: number`?',
        options: [
          { id: 'a', label: 'TypeScript marca error TS2540 indicando que es de solo lectura', explanation: 'Correcto: protege el identificador contra cambios accidentales.' },
          { id: 'b', label: 'Se actualiza sin ningún aviso', explanation: '`readonly` impide modificarla.' },
          { id: 'c', label: 'Borra todo el objeto `pedido`', explanation: 'Solo avisa del error al compilar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de la tinta indeleble.',
          'Puedes leerla, no cambiarla.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Exacto! TS2540 bloquea la modificación.',
        feedbackWrong:
          '`readonly` hace que TypeScript marque TS2540 si intentas modificar esa propiedad.',
        xp: 10,
      },
      {
        id: 'ts-u2-l2-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa para que `codigo` sea solo lectura y `apodo` sea opcional:',
        codeTemplate: 'interface Socio {\n  ___ codigo: number;\n  apodo___: string;\n}',
        options: ['readonly', '?', 'const'],
        answer: ['readonly', '?'],
        hints: [
          'Solo lectura se escribe `readonly`.',
          'Opcional lleva `?` pegado al nombre.',
          'Primero `readonly`, luego `?`.',
        ],
        feedbackCorrect: '¡Perfecto! Modificadores en su sitio exacto.',
        feedbackWrong:
          'Usa `readonly` antes de `codigo` y `?` justo después de `apodo`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l2-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que el compilador bloqueará por intentar cambiar una propiedad `readonly`:',
        lines: [
          'interface Boleta {',
          '  readonly numero: number;',
          '  total: number;',
          '}',
          'const b: Boleta = { numero: 50, total: 20 };',
          'b.numero = 51;',
          'console.log(b.numero, b.total);',
        ],
        bugLineIndex: 5,
        fixedLine: 'b.total = 25;',
        hints: [
          'Mira qué propiedad tiene `readonly` en la línea 2.',
          'Revisa la línea 6.',
          '`b.numero` es solo lectura; `b.total` sí puede cambiar.',
        ],
        feedbackCorrect: '¡Atrapado! TS2540 protege `b.numero`.',
        feedbackWrong:
          'En la línea 6 se intenta modificar `b.numero`, que es `readonly`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l2-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Crea `interface Envio { readonly id: number; destino: string; nota?: string; }`, declara `const e: Envio = { id: 7, destino: "Lima" };` e imprime `"#7 -> Lima"`.',
        starterCode:
          'interface Envio {\n  readonly id: number;\n  destino: string;\n  nota?: string;\n}\n// Crea e e imprime "#7 -> Lima"\n',
        solutionCode:
          'interface Envio {\n  readonly id: number;\n  destino: string;\n  nota?: string;\n}\nconst e: Envio = { id: 7, destino: "Lima" };\nconsole.log(`#${e.id} -> ${e.destino}`);',
        tests: [
          {
            id: 't1',
            description: 'Imprime "#7 -> Lima"',
            expectedStdout: '#7 -> Lima',
          },
          {
            id: 't2',
            description: 'Usa `readonly` en la interfaz',
            assertionCode: 'readonly id',
          },
        ],
        hints: [
          'No hace falta escribir `nota` porque es opcional.',
          'Imprime con `` console.log(`#${e.id} -> ${e.destino}`); ``.',
          'Solución: `const e: Envio = { id: 7, destino: "Lima" }; console.log(\`#${e.id} -> ${e.destino}\`);`.',
        ],
        feedbackCorrect: '¡Compilado y limpio! `#7 -> Lima`.',
        feedbackWrong:
          'Crea `e: Envio` con `id: 7` y `destino: "Lima"`, e imprime `#7 -> Lima`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l2-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime este código con propiedad opcional y respaldo `??`?',
        code: 'interface Cuenta { nombre: string; mesa?: number; }\nconst c: Cuenta = { nombre: "Sofía" };\nconsole.log(c.nombre, c.mesa ?? 0);',
        options: ['Sofía 0', 'Sofía undefined', 'Error de tipos'],
        correctOutput: 'Sofía 0',
        hints: [
          '`c.mesa` no fue enviada, así que es `undefined`.',
          '`c.mesa ?? 0` devuelve `0` cuando el valor es `undefined`.',
          'Imprime `Sofía 0`.',
        ],
        feedbackCorrect: '¡Exacto! `??` da un respaldo limpio para propiedades opcionales.',
        feedbackWrong:
          'Como `c.mesa` es `undefined`, `c.mesa ?? 0` produce `0`, imprimiendo `Sofía 0`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l2-e6',
        type: 'match_pairs',
        prompt: 'Une cada declaración de propiedad con su regla:',
        pairs: [
          { id: 'p1', left: 'readonly dni: string', right: 'Obligatoria y no editable' },
          { id: 'p2', left: 'telefono?: string', right: 'Se puede omitir al crear el objeto' },
          { id: 'p3', left: 'saldo: number', right: 'Obligatoria y editable' },
        ],
        hints: [
          '`readonly` impide editar.',
          '`?` permite omitir.',
          'Relaciona cada una.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya distingues readonly, opcional y obligatorio.',
        feedbackWrong:
          '`readonly` no editable, `?` opcional y sin modificadores es obligatoria y editable.',
        xp: 15,
      },
      {
        id: 'ts-u2-l2-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas de una interfaz con campo `readonly` y campo opcional:',
        items: [
          '  notas?: string;',
          'interface Ficha {',
          '}',
          '  readonly id: number;',
        ],
        correctOrder: [
          'interface Ficha {',
          '  readonly id: number;',
          '  notas?: string;',
          '}',
        ],
        hints: [
          'Primero abre `interface Ficha {`.',
          'Luego las propiedades obligatorias y opcionales.',
          'Al final cierra `}`.',
        ],
        feedbackCorrect: '¡Orden limpio y profesional!',
        feedbackWrong:
          'Abre la interfaz, declara `readonly id`, luego `notas?` y cierra con `}`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Dónde se coloca el signo `?` para hacer opcional una propiedad de una interfaz?',
        options: [
          { id: 'a', label: 'Justo después del nombre de la propiedad (`nota?: string`)', explanation: 'Correcto: va pegado al nombre, antes de los dos puntos.' },
          { id: 'b', label: 'Después del tipo (`nota: string?`)', explanation: 'Eso produce error de escritura en TypeScript.' },
          { id: 'c', label: 'Antes de `interface` (`?interface`)', explanation: 'No va antes de `interface`.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'Va pegado al nombre: `nota?: string`.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para uniones de tipos.',
        feedbackWrong:
          'El signo `?` siempre va pegado al nombre de la propiedad: `nota?: string`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Uniones de tipos y literales (|)
  // =========================================================================
  {
    id: 'ts-u2-l3',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 3,
    title: 'Uniones y valores permitidos (|)',
    subtitle: 'Permite varios tipos o un conjunto cerrado de opciones exactas usando la barra `|`.',
    gancho:
      'Un pedido solo puede estar `"pendiente"`, `"pagado"` o `"enviado"`. Si alguien escribe `"pagdo"`, todo el filtro falla.',
    paraQue:
      'Esto sirve para restringir una variable a valores exactos permitidos y detectar errores de escritura al instante.',
    conceptAnalogy:
      'Una unión literal es un semáforo: solo acepta `"verde" | "amarillo" | "rojo"`. Cualquier otro color queda rechazado.',
    dondeDejaDeParecerse:
      'Ojo: las uniones literales distinguen mayúsculas y minúsculas. `"Pagado"` no es lo mismo que `"pagado"`.',
    analogiaAlternativa:
      'La barra `|` se lee como "o": `string | number` significa "acepta texto o número".',
    contextoLocal: 'Controlar el método de pago ("efectivo" | "tarjeta" | "billetera") en caja',
    ejemploComentado: {
      title: 'Alias `type` con unión literal',
      language: 'typescript',
      lines: [
        {
          code: 'type MetodoPago = "efectivo" | "tarjeta";',
          explanation: 'Crea un tipo cerrado: solo valen esos dos textos exactos.',
        },
        {
          code: 'const pago: MetodoPago = "tarjeta";',
          explanation: 'Válido porque `"tarjeta"` está en la unión.',
        },
        {
          code: 'let codigo: string | number = 104;',
          explanation: 'Acepta tanto texto como número.',
        },
        {
          code: 'console.log(pago, codigo);',
          explanation: 'Imprime `tarjeta 104` limpiamente.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Define el alias `MetodoPago` con solo dos opciones permitidas.',
        output: 'Unión registrada ✓',
      },
      {
        lineIndex: 1,
        explanation: 'Comprueba que `"tarjeta"` esté dentro de `MetodoPago`.',
        output: 'pago válido ✓',
      },
      {
        lineIndex: 3,
        explanation: 'Ejecuta sin errores e imprime el resultado.',
        output: 'tarjeta 104',
      },
    ],
    erroresComunes: [
      'Escribir una opción con tilde o mayúscula distinta a la unión (`"Tarjeta"` en vez de `"tarjeta"`).',
      'Usar `||` (dos barras) en vez de `|` (una barra) para unir tipos.',
    ],
    terminosGlosario: [
      {
        term: 'unión de tipos',
        simpleDefinition:
          'Tipo formado con `|` que permite que un valor pertenezca a una de varias opciones o tipos permitidos.',
        example: 'type Estado = "pendiente" | "pagado";',
      },
    ],
    resumen: {
      learnedPoints: [
        'La barra `|` significa "o" en tipos: `string | number`.',
        'Con `type` y literales (`"pendiente" | "pagado"`) cierras los valores permitidos.',
        'Cualquier texto fuera de la unión o mal escrito falla al compilar (TS2322).',
      ],
      nextLessonTeaser:
        'En la próxima lección manejarás `null` y `undefined` sin que tu app explote.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u2-l3-e1',
        type: 'multiple_choice',
        prompt: 'Dado `type Estado = "pendiente" | "pagado";`, ¿cuál asignación compila sin errores?',
        options: [
          { id: 'a', label: 'const e: Estado = "pagado";', explanation: 'Correcto: coincide exactamente con una opción permitida.' },
          { id: 'b', label: 'const e: Estado = "Pagado";', explanation: 'Distingue mayúsculas: `"Pagado"` no coincide.' },
          { id: 'c', label: 'const e: Estado = "cancelado";', explanation: '`"cancelado"` no está en la unión.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Las uniones literales distinguen mayúsculas y minúsculas.',
          'Busca la coincidencia exacta con `"pendiente"` o `"pagado"`.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Solo acepta las opciones exactas del semáforo.',
        feedbackWrong:
          'Solo `"pagado"` (en minúscula) coincide exactamente con `type Estado`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l3-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa el alias de tipo para aceptar solo `"chico"` o `"grande"`:',
        codeTemplate: '___ Tamano = "chico" ___ "grande";',
        options: ['type', '|', '||'],
        answer: ['type', '|'],
        hints: [
          'Los alias de unión se declaran con `type`.',
          'En tipos se usa una sola barra `|`.',
          'Primero `type`, luego `|`.',
        ],
        feedbackCorrect: '¡Muy bien! Una sola barra `|` une tipos.',
        feedbackWrong:
          'Usa `type` para crear el alias y una sola barra `|` para unir opciones.',
        xp: 10,
      },
      {
        id: 'ts-u2-l3-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que rompe la unión literal `Semaforo`:',
        lines: [
          'type Semaforo = "verde" | "amarillo" | "rojo";',
          'let luz: Semaforo = "verde";',
          'luz = "azul";',
          'console.log(luz);',
        ],
        bugLineIndex: 2,
        fixedLine: 'luz = "rojo";',
        hints: [
          'Mira los tres colores permitidos en la línea 1.',
          '¿Está `"azul"` permitido?',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! TS2322 rechaza `"azul"` antes de ejecutar.',
        feedbackWrong:
          'En la línea 3, `"azul"` no forma parte de `"verde" | "amarillo" | "rojo"`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l3-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Define `type Pago = "efectivo" | "tarjeta";`, crea `function etiquetaPago(p: Pago): string` que devuelva `"Pago: " + p` e imprime `etiquetaPago("efectivo")`.',
        starterCode: 'type Pago = "efectivo" | "tarjeta";\n// Crea etiquetaPago e imprime "Pago: efectivo"\n',
        solutionCode:
          'type Pago = "efectivo" | "tarjeta";\nfunction etiquetaPago(p: Pago): string {\n  return "Pago: " + p;\n}\nconsole.log(etiquetaPago("efectivo"));',
        tests: [
          {
            id: 't1',
            description: 'Imprime "Pago: efectivo"',
            expectedStdout: 'Pago: efectivo',
          },
          {
            id: 't2',
            description: 'Usa la unión `Pago`',
            assertionCode: 'p: Pago',
          },
        ],
        hints: [
          'Declara `function etiquetaPago(p: Pago): string { return "Pago: " + p; }`.',
          'Llama `console.log(etiquetaPago("efectivo"));`.',
          'Solución: `function etiquetaPago(p: Pago): string { return "Pago: " + p; } console.log(etiquetaPago("efectivo"));`.',
        ],
        feedbackCorrect: '¡Compilado y exacto! `Pago: efectivo`.',
        feedbackWrong:
          'Declara `etiquetaPago(p: Pago): string` y muestra `Pago: efectivo`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l3-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime esta función que acepta `string | number`?',
        code: 'function mostrarId(id: string | number): string {\n  return "ID-" + id;\n}\nconsole.log(mostrarId(42), mostrarId("A9"));',
        options: ['ID-42 ID-A9', '42 A9', 'Error de tipos'],
        correctOutput: 'ID-42 ID-A9',
        hints: [
          'Acepta tanto `42` (`number`) como `"A9"` (`string`).',
          'Antepone `"ID-"` a cada uno.',
          'Imprime `ID-42 ID-A9`.',
        ],
        feedbackCorrect: '¡Exacto! `ID-42 ID-A9`.',
        feedbackWrong:
          'Al aceptar `string | number`, devuelve `ID-42` y `ID-A9`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l3-e6',
        type: 'match_pairs',
        prompt: 'Une cada tipo unión con un valor válido:',
        pairs: [
          { id: 'p1', left: '"si" | "no"', right: '"no"' },
          { id: 'p2', left: 'number | boolean', right: 'true' },
          { id: 'p3', left: '1 | 2 | 3', right: '2' },
        ],
        hints: [
          '`1 | 2 | 3` acepta el número `2`.',
          '`number | boolean` acepta `true`.',
          'Relaciona cada unión con su valor.',
        ],
        feedbackCorrect: '¡Impecable! Emparejaste cada unión con su valor válido.',
        feedbackWrong:
          '`"si" | "no"` -> `"no"`, `number | boolean` -> `true`, `1 | 2 | 3` -> `2`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l3-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas para declarar un alias `Rol`, usarlo y mostrarlo:',
        items: [
          'console.log(miRol);',
          'type Rol = "admin" | "invitado";',
          'const miRol: Rol = "admin";',
        ],
        correctOrder: [
          'type Rol = "admin" | "invitado";',
          'const miRol: Rol = "admin";',
          'console.log(miRol);',
        ],
        hints: [
          'Primero defines `type Rol`.',
          'Luego creas `miRol`.',
          'Al final imprimes.',
        ],
        feedbackCorrect: '¡Orden perfecto!',
        feedbackWrong:
          'Define `type Rol`, luego `const miRol` y finalmente `console.log(miRol)`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Qué símbolo une dos opciones dentro de un tipo en TypeScript?',
        options: [
          { id: 'a', label: 'Una sola barra vertical `|`', explanation: 'Correcto: `"a" | "b"`.' },
          { id: 'b', label: 'Dos barras `||`', explanation: '`||` es para valores en ejecución, no para tipos.' },
          { id: 'c', label: 'Dos signos `==`', explanation: '`==` es comparación, no unión.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los errores comunes de esta lección.',
          'En tipos es solo una barra.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para `null` y `undefined` seguros.',
        feedbackWrong:
          'En tipos se usa una sola barra vertical `|`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Manejo seguro de null y undefined (narrowing)
  // =========================================================================
  {
    id: 'ts-u2-l4',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 4,
    title: 'Manejo seguro de null y undefined',
    subtitle: 'Evita pantallas en blanco comprobando cajas vacías antes de leer sus propiedades.',
    gancho:
      'Buscas un cliente en tu arreglo y no existe. En JavaScript leer `cliente.nombre` revienta toda la página con `TypeError`.',
    paraQue:
      'Esto sirve para que TypeScript te obligue a comprobar si un valor existe antes de usarlo.',
    conceptAnalogy:
      'Un tipo `string | null` es una caja que puede venir vacía. Antes de sacar lo de adentro, abres la tapa con `if`.',
    dondeDejaDeParecerse:
      'Ojo: esta protección exige modo estricto (`strict: true`, activado aquí). Dentro del `if (valor !== null)`, TypeScript estrecha el tipo automáticamente.',
    analogiaAlternativa:
      'El chequeo `if (texto !== null)` se llama estrechamiento (narrowing): elimina la duda y deja solo `string`.',
    contextoLocal: 'Buscar un producto por nombre y manejar el caso cuando no existe en tienda',
    ejemploComentado: {
      title: 'Comprobar antes de leer `.length`',
      language: 'typescript',
      lines: [
        {
          code: 'function largoSeguro(texto: string | null): number {',
          explanation: '`texto` puede ser un `string` o venir vacío (`null`).',
        },
        {
          code: '  if (texto === null) {',
          explanation: 'Comprobamos primero si la caja vino vacía.',
        },
        {
          code: '    return 0;',
          explanation: 'Si estaba vacía, devolvemos `0` sin fallar.',
        },
        {
          code: '  }',
          explanation: 'Aquí TypeScript ya sabe que `texto` es 100% `string`.',
        },
        {
          code: '  return texto.length;',
          explanation: 'Ahora leer `.length` compila sin error TS18047.',
        },
        {
          code: '}',
          explanation: 'Cierra la función.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Recibe `string | null`: podría venir vacío.',
        output: 'Tipo abierto: string | null',
      },
      {
        lineIndex: 1,
        explanation: 'Filtra el caso `null` devolviendo `0`.',
        output: 'Caso vacío cubierto ✓',
      },
      {
        lineIndex: 4,
        explanation: 'TypeScript estrechó el tipo a `string`; `.length` es seguro.',
        output: 'Compilación limpia ✓',
      },
    ],
    erroresComunes: [
      'Leer `texto.length` directo sobre `string | null` sin `if`: dispara TS18047.',
      'Usar `.find(...)` y olvidar que puede devolver `undefined` (dispara TS18048).',
    ],
    terminosGlosario: [
      {
        term: 'narrowing',
        simpleDefinition:
          'Estrechamiento de tipo: cuando compruebas con `if` que un valor no es `null` ni `undefined` y TypeScript lo trata como seguro.',
        example: 'if (valor !== null) { console.log(valor.toUpperCase()); }',
      },
    ],
    resumen: {
      learnedPoints: [
        'En modo estricto, TypeScript avisa (TS18047/TS18048) si usas un valor que puede ser `null` o `undefined`.',
        'Comprobar con `if (x === null)` o `if (x !== undefined)` estrecha el tipo (narrowing).',
        'El método `.find(...)` siempre puede devolver `undefined`: compruébalo antes de leer propiedades.',
      ],
      nextLessonTeaser:
        'En la próxima lección crearás moldes reutilizables con genéricos `<T>`.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u2-l4-e1',
        type: 'multiple_choice',
        prompt: 'Tienes `function mayus(t: string | null): string`. ¿Por qué `return t.toUpperCase();` sin `if` falla al compilar?',
        options: [
          { id: 'a', label: 'Porque `t` podría ser `null` y llamar `.toUpperCase()` fallaría en ejecución (TS18047)', explanation: 'Correcto: TypeScript exige comprobar `null` primero.' },
          { id: 'b', label: 'Porque `string` no tiene `.toUpperCase()`', explanation: '`string` sí tiene `.toUpperCase()`.' },
          { id: 'c', label: 'Porque `null` siempre se convierte en mayúsculas', explanation: '`null` no tiene métodos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la caja que puede venir vacía.',
          'Sin `if`, `t` puede ser `null`.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Exacto! TS18047 te salva de un crash en producción.',
        feedbackWrong:
          'Sin comprobar `null`, TypeScript bloquea `.toUpperCase()` con TS18047.',
        xp: 10,
      },
      {
        id: 'ts-u2-l4-e2',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea que dispara TS18047 por usar un valor que puede ser `null` sin comprobarlo:',
        lines: [
          'function contarLetras(nombre: string | null): number {',
          '  return nombre.length;',
          '}',
          'console.log(contarLetras("Ana"));',
        ],
        bugLineIndex: 1,
        fixedLine: '  return nombre === null ? 0 : nombre.length;',
        hints: [
          '`nombre` puede ser `string` o `null`.',
          'Mira la línea 2.',
          'Se lee `nombre.length` sin comprobar si es `null`.',
        ],
        feedbackCorrect: '¡Atrapado! Con el chequeo de `null` compila limpio.',
        feedbackWrong:
          'En la línea 2 se accede a `nombre.length` sin comprobar antes si `nombre` es `null`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l4-e3',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa el chequeo seguro antes de devolver el texto en mayúsculas:',
        codeTemplate: 'function gritar(t: string | null): string {\n  if (t === ___) return "VACIO";\n  return t.___();\n}',
        options: ['null', 'toUpperCase', 'number'],
        answer: ['null', 'toUpperCase'],
        hints: [
          'Primero descartas el caso `null`.',
          'Luego llamas al método de mayúsculas.',
          'Primero `null`, luego `toUpperCase`.',
        ],
        feedbackCorrect: '¡Muy bien! Estrechamiento limpio.',
        feedbackWrong:
          'Comprueba `t === null` y luego llama `t.toUpperCase()`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l4-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Completa `function mostrar(nombre: string | null): string` para devolver `"Invitado"` si es `null`, o `nombre.toUpperCase()` si es texto. Imprime `mostrar(null)` y `mostrar("sol")` separados por espacio.',
        starterCode:
          'function mostrar(nombre: string | null): string {\n  // Comprueba null antes de usar toUpperCase()\n}\nconsole.log(mostrar(null), mostrar("sol"));\n',
        solutionCode:
          'function mostrar(nombre: string | null): string {\n  if (nombre === null) return "Invitado";\n  return nombre.toUpperCase();\n}\nconsole.log(mostrar(null), mostrar("sol"));',
        tests: [
          {
            id: 't1',
            description: 'Imprime "Invitado SOL"',
            expectedStdout: 'Invitado SOL',
          },
          {
            id: 't2',
            description: 'Comprueba `null`',
            assertionCode: 'null',
          },
        ],
        hints: [
          'Escribe `if (nombre === null) return "Invitado";`.',
          'Después devuelve `nombre.toUpperCase();`.',
          'Solución: `if (nombre === null) return "Invitado"; return nombre.toUpperCase();`.',
        ],
        feedbackCorrect: '¡Compilación estricta limpia! `Invitado SOL`.',
        feedbackWrong:
          'Si `nombre === null` devuelve `"Invitado"`, si no devuelve `nombre.toUpperCase()`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l4-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime este código usando `.find(...)` y un chequeo de `undefined`?',
        code: 'const nombres: string[] = ["Ana", "Beto"];\nconst hallado = nombres.find((n) => n === "Luis");\nconsole.log(hallado !== undefined ? hallado : "No existe");',
        options: ['No existe', 'Luis', 'Error de tipos'],
        correctOutput: 'No existe',
        hints: [
          '"Luis" no está en el arreglo, así que `.find(...)` devuelve `undefined`.',
          'El chequeo `hallado !== undefined` es falso.',
          'Imprime `No existe`.',
        ],
        feedbackCorrect: '¡Exacto! `No existe`.',
        feedbackWrong:
          'Como `"Luis"` no está en `nombres`, `hallado` es `undefined` y muestra `No existe`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l4-e6',
        type: 'match_pairs',
        prompt: 'Une cada situación con su herramienta segura en TypeScript:',
        pairs: [
          { id: 'p1', left: 'if (x !== null)', right: 'Estrecha `string | null` a `string`' },
          { id: 'p2', left: 'valor ?? "Defecto"', right: 'Da respaldo cuando es `null` o `undefined`' },
          { id: 'p3', left: 'items.find(...)', right: 'Devuelve el ítem o `undefined`' },
        ],
        hints: [
          '`??` da valor de respaldo.',
          '`.find(...)` puede no encontrar nada (`undefined`).',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Tres defensas clave contra nulos.',
        feedbackWrong:
          '`if` estrecha tipos, `??` da respaldo y `.find(...)` puede devolver `undefined`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l4-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas para hacer narrowing seguro en una función:',
        items: [
          '  return texto.trim();',
          'function limpiar(texto: string | null): string {',
          '  if (texto === null) return "";',
          '}',
        ],
        correctOrder: [
          'function limpiar(texto: string | null): string {',
          '  if (texto === null) return "";',
          '  return texto.trim();',
          '}',
        ],
        hints: [
          'Primero abre la función.',
          'Luego descarta `null` antes de llamar `.trim()`.',
          'Al final cierra la llave.',
        ],
        feedbackCorrect: '¡Orden perfecto!',
        feedbackWrong:
          'Descarta `null` con `if` antes de llamar `texto.trim()`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Cómo se llama el proceso por el que TypeScript pasa de `string | null` a `string` después de un `if (x !== null)`?',
        options: [
          { id: 'a', label: 'Narrowing (estrechamiento de tipos)', explanation: 'Correcto: reduce las posibilidades hasta dejar el tipo seguro.' },
          { id: 'b', label: 'Clonación de variables', explanation: 'No clona la variable.' },
          { id: 'c', label: 'Borrado de arreglos', explanation: 'No borra arreglos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Revisa el término del glosario de esta lección.',
          'En español es estrechamiento de tipos.',
          'La opción A es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para genéricos `<T>`.',
        feedbackWrong:
          'Se llama narrowing (estrechamiento de tipos).',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Genéricos básicos (<T>): moldes reutilizables
  // =========================================================================
  {
    id: 'ts-u2-l5',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 5,
    title: 'Genéricos básicos (<T>): moldes reutilizables',
    subtitle: 'Escribe una sola función que funcione con cualquier tipo sin perder la seguridad del compilador.',
    gancho:
      'Quieres una función `primero(...)` que devuelva el primer elemento de un `string[]` o de un `number[]` sin escribirla dos veces.',
    paraQue:
      'Esto sirve para crear funciones y cajas reutilizables que conservan el tipo exacto que les entregas.',
    conceptAnalogy:
      'Un genérico `<T>` es una lonchera multiusos con etiqueta borrable. Si metes fruta (`string`), te devuelve fruta; si metes monedas (`number`), te devuelve monedas.',
    dondeDejaDeParecerse:
      'Ojo: `T` no es una palabra mágica; es solo una letra de costumbre ("Tipo"). Casi siempre TypeScript deduce `T` solo al llamar a la función.',
    analogiaAlternativa:
      'Sin genéricos tendrías que duplicar código o perder el tipo con `any`. Con `<T>` tienes reutilización Y seguridad.',
    contextoLocal: 'Crear una función que envuelva cualquier dato en una respuesta ordenada `{ dato }`',
    ejemploComentado: {
      title: 'Una sola función para textos y números',
      language: 'typescript',
      lines: [
        {
          code: 'function primero<T>(items: T[]): T | undefined {',
          explanation: '`<T>` recibe el tipo automáticamente desde el arreglo `items`.',
        },
        {
          code: '  return items[0];',
          explanation: 'Devuelve el primer elemento conservando su tipo `T`.',
        },
        {
          code: '}',
          explanation: 'Cierra la función genérica.',
        },
        {
          code: 'const fruta = primero(["mango", "uva"]);',
          explanation: 'TypeScript sabe que `fruta` es `string | undefined`.',
        },
        {
          code: 'const num = primero([10, 20]);',
          explanation: 'TypeScript sabe que `num` es `number | undefined`.',
        },
        {
          code: 'console.log(fruta, num);',
          explanation: 'Imprime `mango 10` con tipado 100% intacto.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Define el molde genérico `<T>` aplicable a cualquier arreglo.',
        output: 'Molde primero<T> listo',
      },
      {
        lineIndex: 3,
        explanation: 'Al recibir `string[]`, `T` toma automáticamente el valor `string`.',
        output: 'fruta: string | undefined',
      },
      {
        lineIndex: 4,
        explanation: 'Al recibir `number[]`, `T` toma automáticamente el valor `number`.',
        output: 'num: number | undefined',
      },
      {
        lineIndex: 5,
        explanation: 'Imprime ambos valores.',
        output: 'mango 10',
      },
    ],
    erroresComunes: [
      'Olvidar escribir `<T>` después del nombre de la función (dispara TS2304: Cannot find name T).',
      'Usar `any` en vez de `<T>`: pierdes el autocompletado y la revisión de tipos.',
    ],
    terminosGlosario: [
      {
        term: 'genérico',
        simpleDefinition:
          'Parámetro de tipo escrito entre ángulos `<T>` que permite reutilizar funciones o interfaces conservando el tipo exacto.',
        example: 'function envolver<T>(valor: T): { valor: T } { return { valor }; }',
      },
    ],
    resumen: {
      learnedPoints: [
        'Los genéricos (`<T>`) crean funciones e interfaces reutilizables sin perder tipos.',
        'TypeScript suele inferir `<T>` automáticamente desde los argumentos que pasas.',
        'Evitan duplicar funciones y evitan recurrir al inseguro `any`.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: construye un catálogo seguro de bodega en TypeScript.',
    },
    estimatedMinutes: 5,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'ts-u2-l5-e1',
        type: 'multiple_choice',
        prompt: '¿Qué problema resuelven los genéricos (`<T>`) en TypeScript?',
        options: [
          {
            id: 'a',
            label: 'Reutilizar la misma función o molde con distintos tipos sin perder seguridad de tipos',
            explanation: 'Correcto: reutilización + tipado exacto.',
          },
          { id: 'b', label: 'Hacer que todos los números se vuelvan texto', explanation: 'Conservan el tipo original.' },
          { id: 'c', label: 'Desactivar el compilador de TypeScript', explanation: 'Mantienen el compilador activo y estricto.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la lonchera multiusos con etiqueta borrable.',
          'Evita duplicar funciones y evita usar `any`.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Reutilización sin sacrificar seguridad.',
        feedbackWrong:
          'Los genéricos permiten reutilizar funciones o interfaces con distintos tipos manteniendo la verificación.',
        xp: 10,
      },
      {
        id: 'ts-u2-l5-e2',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Completa la función genérica que devuelve el mismo valor que recibe:',
        codeTemplate: 'function identidad___(valor: ___): T {\n  return valor;\n}',
        options: ['<T>', 'T', 'any'],
        answer: ['<T>', 'T'],
        hints: [
          'Después del nombre de la función va `<T>`.',
          'El parámetro `valor` tiene tipo `T`.',
          'Primero `<T>`, luego `T`.',
        ],
        feedbackCorrect: '¡Muy bien! Tu primera función genérica.',
        feedbackWrong:
          'Declara `<T>` después del nombre y usa `valor: T`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l5-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Toca la línea donde faltó declarar el parámetro genérico `<T>`:',
        lines: [
          'function envolver(valor: T): T[] {',
          '  return [valor];',
          '}',
          'console.log(envolver("hola").length);',
        ],
        bugLineIndex: 0,
        fixedLine: 'function envolver<T>(valor: T): T[] {',
        hints: [
          'TS2304 avisa que no conoce `T`.',
          'Mira la línea 1.',
          'Falta `<T>` justo después de `envolver`.',
        ],
        feedbackCorrect: '¡Atrapado! Con `envolver<T>` compila perfecto.',
        feedbackWrong:
          'En la línea 1 falta declarar `<T>` antes del paréntesis.',
        xp: 15,
      },
      {
        id: 'ts-u2-l5-e4',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Escribe `function ultimo<T>(items: T[]): T | undefined` que devuelva `items[items.length - 1]` e imprime `ultimo(["pan", "queso"])` y `ultimo([5, 9])`.',
        starterCode:
          'function ultimo<T>(items: T[]): T | undefined {\n  // Devuelve el último elemento\n}\nconsole.log(ultimo(["pan", "queso"]), ultimo([5, 9]));\n',
        solutionCode:
          'function ultimo<T>(items: T[]): T | undefined {\n  return items[items.length - 1];\n}\nconsole.log(ultimo(["pan", "queso"]), ultimo([5, 9]));',
        tests: [
          {
            id: 't1',
            description: 'Imprime "queso 9"',
            expectedStdout: 'queso 9',
          },
          {
            id: 't2',
            description: 'Usa genérico `<T>`',
            assertionCode: '<T>',
          },
        ],
        hints: [
          'El último índice de un arreglo es `items.length - 1`.',
          'Devuelve `items[items.length - 1];`.',
          'Solución: `return items[items.length - 1];`.',
        ],
        feedbackCorrect: '¡Genérico compilado y funcionando con textos y números: `queso 9`!',
        feedbackWrong:
          'Devuelve `items[items.length - 1]` para imprimir `queso 9`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l5-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: '¿Qué imprime esta interfaz genérica `Caja<T>`?',
        code: 'interface Caja<T> { contenido: T; }\nconst c1: Caja<string> = { contenido: "Té" };\nconst c2: Caja<number> = { contenido: 3 };\nconsole.log(c1.contenido, c2.contenido);',
        options: ['Té 3', '3 Té', 'Error de tipos'],
        correctOutput: 'Té 3',
        hints: [
          '`c1` guarda `"Té"` y `c2` guarda `3`.',
          'Ambos cumplen `Caja<T>` con su tipo respectivo.',
          'Imprime `Té 3`.',
        ],
        feedbackCorrect: '¡Exacto! Un solo molde `Caja<T>` sirve para ambos.',
        feedbackWrong:
          '`c1.contenido` es `"Té"` y `c2.contenido` es `3`, imprimiendo `Té 3`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l5-e6',
        type: 'match_pairs',
        prompt: 'Une cada llamada a `primero<T>(items: T[])` con el tipo que infiere `T`:',
        pairs: [
          { id: 'p1', left: 'primero(["a", "b"])', right: 'T es string' },
          { id: 'p2', left: 'primero([10, 20])', right: 'T es number' },
          { id: 'p3', left: 'primero([true, false])', right: 'T es boolean' },
        ],
        hints: [
          '`T` toma el tipo de los elementos del arreglo.',
          'Textos -> `string`, números -> `number`, booleanos -> `boolean`.',
          'Relaciona los tres.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya ves cómo `T` se adapta solo.',
        feedbackWrong:
          '`["a", "b"]` -> `string`, `[10, 20]` -> `number`, `[true, false]` -> `boolean`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l5-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Ordena las líneas de una interfaz genérica y su uso:',
        items: [
          'console.log(bolsa.item);',
          'interface Bolsa<T> { item: T; }',
          'const bolsa: Bolsa<number> = { item: 50 };',
        ],
        correctOrder: [
          'interface Bolsa<T> { item: T; }',
          'const bolsa: Bolsa<number> = { item: 50 };',
          'console.log(bolsa.item);',
        ],
        hints: [
          'Primero declaras `interface Bolsa<T>`.',
          'Luego creas `bolsa`.',
          'Al final imprimes.',
        ],
        feedbackCorrect: '¡Orden impecable!',
        feedbackWrong:
          'Define `interface Bolsa<T>`, luego crea `bolsa` y al final llama `console.log`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l5-e8',
        type: 'multiple_choice',
        prompt: 'Si declaras `interface Caja<T> { dato: T; }` y escribes `const c: Caja = { dato: 1 };` sin `<number>`, ¿qué avisa TypeScript?',
        options: [
          { id: 'a', label: 'Avisa (TS2314) que el molde genérico `Caja` necesita un tipo entre `< >`', explanation: 'Correcto: debes indicar `Caja<number>`.' },
          { id: 'b', label: 'Lo acepta sin ningún aviso', explanation: 'En una interfaz genérica debes pasar el argumento de tipo.' },
          { id: 'c', label: 'Borra la propiedad `dato`', explanation: 'Solo avisa el error al compilar.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En funciones `T` se infiere; en anotaciones como `: Caja<number>` se escribe.',
          'TS2314 pide el tipo entre ángulos `< >`.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para el mini proyecto final del curso.',
        feedbackWrong:
          'TypeScript avisa (TS2314) que `Caja` requiere indicar su tipo entre `< >`, por ejemplo `Caja<number>`.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Catálogo seguro de bodega
  // =========================================================================
  {
    id: 'ts-u2-l6',
    courseId: 'typescript',
    unitId: 'ts-u2',
    order: 6,
    title: 'Mini proyecto: catálogo seguro de bodega',
    subtitle: 'Integra interfaces, readonly, uniones literales y manejo seguro de undefined en un buscador real.',
    gancho:
      'Tu bodega tiene productos con estado `"activo" | "agotado"`. Vas a programar un buscador seguro.',
    paraQue:
      'Esto sirve para juntar todas las herramientas de TypeScript en un caso real.',
    conceptAnalogy:
      'Tu catálogo es una tienda blindada. Cada ficha cumple su `interface`, el `id` es `readonly` y la búsqueda comprueba `undefined`.',
    dondeDejaDeParecerse:
      'Ojo: en proyectos reales estas interfaces se comparten entre frontend y backend. Así ambos lados hablan el mismo idioma.',
    analogiaAlternativa:
      'Contrato + estado cerrado + búsqueda segura = código mantenible que cualquier compañero entiende en segundos.',
    contextoLocal: 'Buscar un producto en el catálogo de tu bodega y mostrar su precio o aviso de no encontrado',
    ejemploComentado: {
      title: 'Catálogo tipado + búsqueda segura',
      language: 'typescript',
      lines: [
        {
          code: 'type Estado = "activo" | "agotado";',
          explanation: 'Solo permite esos dos estados exactos.',
        },
        {
          code: 'interface Item { readonly id: number; nombre: string; precio: number; estado: Estado; }',
          explanation: 'Contrato completo con `readonly` y unión literal.',
        },
        {
          code: 'function buscar(lista: Item[], nombre: string): string {',
          explanation: 'Busca por nombre y devuelve un mensaje seguro.',
        },
        {
          code: '  const p = lista.find((x) => x.nombre === nombre);',
          explanation: '`p` es `Item | undefined`: podría no existir.',
        },
        {
          code: '  if (p === undefined) return "No encontrado";',
          explanation: 'Narrowing: protege el caso vacío.',
        },
        {
          code: '  return `${p.nombre}: S/ ${p.precio} (${p.estado})`;',
          explanation: 'Aquí `p` es `Item` seguro al 100%.',
        },
        {
          code: '}',
          explanation: 'Cierra la función.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 1,
        explanation: 'Valida que cada elemento del catálogo cumpla la interfaz `Item`.',
        output: 'Catálogo blindado ✓',
      },
      {
        lineIndex: 4,
        explanation: 'Si `.find(...)` devuelve `undefined`, retorna `"No encontrado"`.',
        output: 'Sin crashes por undefined ✓',
      },
      {
        lineIndex: 5,
        explanation: 'Si existe, formatea nombre, precio y estado exacto.',
        output: 'Café: S/ 12 (activo)',
      },
    ],
    erroresComunes: [
      'Olvidar comprobar `if (p === undefined)` después de `.find(...)` (TS18048).',
      'Escribir un estado fuera de la unión `"activo" | "agotado"` (TS2322).',
    ],
    terminosGlosario: [
      {
        term: 'tipado estricto',
        simpleDefinition:
          'Modo de compilación (`strict: true`) que activa todas las protecciones de TypeScript contra nulos, parámetros sin tipo y mezclas.',
        example: 'strict: true en TypeScript',
      },
    ],
    resumen: {
      learnedPoints: [
        'Combinaste interfaces, `readonly`, uniones literales, arreglos tipados y narrowing de `undefined`.',
        'El compilador real verificó cada ejercicio de tu proyecto en modo estricto.',
        'Ya tienes bases sólidas de TypeScript para pasar a React, Node o APIs.',
      ],
      nextLessonTeaser:
        '¡Completaste TypeScript Práctico! Ya escribes JavaScript con tipos seguros.',
    },
    estimatedMinutes: 6,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'ts-u2-l6-e1',
        type: 'match_pairs',
        prompt: 'Paso 1: une cada pieza del catálogo con su función en TypeScript:',
        pairs: [
          { id: 'p1', left: 'interface Item', right: 'Fija las propiedades obligatorias del producto' },
          { id: 'p2', left: 'readonly id', right: 'Impide cambiar el identificador' },
          { id: 'p3', left: '"activo" | "agotado"', right: 'Restringe los estados permitidos' },
          { id: 'p4', left: 'if (p === undefined)', right: 'Evita error al buscar un producto inexistente' },
        ],
        hints: [
          '`readonly` protege `id`; `|` cierra los estados.',
          '`if (p === undefined)` hace narrowing.',
          'Relaciona las cuatro piezas.',
        ],
        feedbackCorrect: '¡Arquitectura completa del catálogo!',
        feedbackWrong:
          'Interface -> contrato, readonly -> protege id, unión -> estados, if -> evita crash por undefined.',
        xp: 15,
      },
      {
        id: 'ts-u2-l6-e2',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Paso 2: toca la línea que rompe las reglas de tipos del catálogo:',
        lines: [
          'type Estado = "activo" | "agotado";',
          'interface Item { readonly id: number; nombre: string; estado: Estado; }',
          'const a: Item = { id: 1, nombre: "Pan", estado: "disponible" };',
          'console.log(a.nombre);',
        ],
        bugLineIndex: 2,
        fixedLine: 'const a: Item = { id: 1, nombre: "Pan", estado: "activo" };',
        hints: [
          'Compara `estado` en la línea 3 con la unión de la línea 1.',
          '`"disponible"` no está en `"activo" | "agotado"`.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Atrapado! TS2322 frenó `"disponible"`.',
        feedbackWrong:
          'En la línea 3, `"disponible"` no es parte de `"activo" | "agotado"`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l6-e3',
        type: 'find_bug',
        language: 'typescript',
        prompt: 'Paso 3: toca la línea donde falta comprobar `undefined` tras usar `.find(...)`:',
        lines: [
          'interface Item { nombre: string; precio: number; }',
          'const items: Item[] = [{ nombre: "Té", precio: 4 }];',
          'const encontrado = items.find((i) => i.nombre === "Café");',
          'console.log(encontrado.precio);',
        ],
        bugLineIndex: 3,
        fixedLine: 'console.log(encontrado !== undefined ? encontrado.precio : 0);',
        hints: [
          '`.find(...)` devuelve `Item | undefined`.',
          'Mira la última línea.',
          'Se lee `encontrado.precio` sin verificar si `encontrado` existe.',
        ],
        feedbackCorrect: '¡Excelente! TS18048 evitó un fallo en ejecución.',
        feedbackWrong:
          'En la línea 4 se accede a `encontrado.precio` sin comprobar antes `undefined`.',
        xp: 15,
      },
      {
        id: 'ts-u2-l6-e4',
        type: 'tap_fill',
        language: 'typescript',
        prompt: 'Paso 4: completa el tipo del catálogo y el estrechamiento de `undefined`:',
        codeTemplate: 'function contarActivos(items: ___): number {\n  return items.filter((i) => i.estado === "___").length;\n}',
        options: ['Item[]', 'activo', 'Item'],
        answer: ['Item[]', 'activo'],
        hints: [
          'Es un arreglo de `Item`.',
          'Filtra los que tienen estado `"activo"`.',
          'Primero `Item[]`, luego `activo`.',
        ],
        feedbackCorrect: '¡Muy bien! Arreglo tipado de interfaces.',
        feedbackWrong:
          'El parámetro es `Item[]` y el estado buscado es `"activo"`.',
        xp: 10,
      },
      {
        id: 'ts-u2-l6-e5',
        type: 'predict_output',
        language: 'typescript',
        prompt: 'Paso 5: ¿qué imprime este filtro sobre el catálogo tipado?',
        code: 'type Estado = "activo" | "agotado";\ninterface Item { nombre: string; estado: Estado; }\nconst cat: Item[] = [\n  { nombre: "Pan", estado: "activo" },\n  { nombre: "Miel", estado: "agotado" },\n  { nombre: "Leche", estado: "activo" }\n];\nconsole.log(cat.filter((i) => i.estado === "activo").length);',
        options: ['2', '3', '1'],
        correctOutput: '2',
        hints: [
          'Cuenta cuántos ítems tienen `estado: "activo"`.',
          'Pan y Leche están activos; Miel está agotado.',
          'El resultado es 2.',
        ],
        feedbackCorrect: '¡Exacto! 2 productos activos.',
        feedbackWrong:
          'Solo Pan y Leche tienen estado `"activo"`, así que `.length` es 2.',
        xp: 10,
      },
      {
        id: 'ts-u2-l6-e6',
        type: 'type_code',
        language: 'typescript',
        prompt:
          'Paso 6: implementa `buscarPrecio(items: Item[], nombre: string): number` para devolver el precio del producto si existe, o `0` si no existe. Imprime `buscarPrecio(cat, "Pan")` y `buscarPrecio(cat, "Oro")`.',
        starterCode:
          'interface Item { readonly id: number; nombre: string; precio: number; }\nconst cat: Item[] = [\n  { id: 1, nombre: "Pan", precio: 2 },\n  { id: 2, nombre: "Queso", precio: 9 }\n];\nfunction buscarPrecio(items: Item[], nombre: string): number {\n  const p = items.find((x) => x.nombre === nombre);\n  // Si p es undefined devuelve 0, si no devuelve p.precio\n}\nconsole.log(buscarPrecio(cat, "Pan"), buscarPrecio(cat, "Oro"));\n',
        solutionCode:
          'interface Item { readonly id: number; nombre: string; precio: number; }\nconst cat: Item[] = [\n  { id: 1, nombre: "Pan", precio: 2 },\n  { id: 2, nombre: "Queso", precio: 9 }\n];\nfunction buscarPrecio(items: Item[], nombre: string): number {\n  const p = items.find((x) => x.nombre === nombre);\n  if (p === undefined) return 0;\n  return p.precio;\n}\nconsole.log(buscarPrecio(cat, "Pan"), buscarPrecio(cat, "Oro"));',
        tests: [
          {
            id: 't1',
            description: 'Imprime "2 0"',
            expectedStdout: '2 0',
          },
          {
            id: 't2',
            description: 'Comprueba `undefined`',
            assertionCode: 'undefined',
          },
        ],
        hints: [
          'Agrega `if (p === undefined) return 0;`.',
          'Luego devuelve `p.precio;`.',
          'Solución: `if (p === undefined) return 0; return p.precio;`.',
        ],
        feedbackCorrect: '¡Búsqueda segura compilada y verificada: `2 0`!',
        feedbackWrong:
          'Comprueba `if (p === undefined) return 0;` y devuelve `p.precio`.',
        xp: 20,
      },
      {
        id: 'ts-u2-l6-e7',
        type: 'reorder',
        language: 'typescript',
        prompt: 'Paso 7: ordena las partes de un archivo TypeScript bien organizado:',
        items: [
          'console.log(buscar(cat, "Pan"));',
          'type Estado = "activo" | "agotado";',
          'interface Item { nombre: string; estado: Estado; }',
          'const cat: Item[] = [{ nombre: "Pan", estado: "activo" }];',
        ],
        correctOrder: [
          'type Estado = "activo" | "agotado";',
          'interface Item { nombre: string; estado: Estado; }',
          'const cat: Item[] = [{ nombre: "Pan", estado: "activo" }];',
          'console.log(buscar(cat, "Pan"));',
        ],
        hints: [
          'Primero define `type Estado`, luego `interface Item`.',
          'Después declara los datos `cat` y al final la llamada.',
          'Orden: tipo -> interfaz -> datos -> uso.',
        ],
        feedbackCorrect: '¡Estructura impecable!',
        feedbackWrong:
          'El orden limpio es: `type Estado` -> `interface Item` -> datos -> uso.',
        xp: 10,
      },
      {
        id: 'ts-u2-l6-e8',
        type: 'mini_project',
        language: 'typescript',
        title: 'Buscador final de bodega tipado',
        brief:
          'Completa `consultar(items: Producto[], nombre: string): string` usando `Estado = "activo" | "agotado"` y `Producto` con `readonly id`. Si no existe devuelve `"No encontrado"`; si existe devuelve `"<nombre>: S/ <precio> (<estado>)"`. Imprime `consultar(catalogo, "Café")` y `consultar(catalogo, "Té")`.',
        prompt:
          'Implementa el buscador seguro de catálogo e imprime `"Café: S/ 12 (activo)"` y `"No encontrado"`.',
        starterCode:
          'type Estado = "activo" | "agotado";\ninterface Producto {\n  readonly id: number;\n  nombre: string;\n  precio: number;\n  estado: Estado;\n}\nconst catalogo: Producto[] = [\n  { id: 1, nombre: "Café", precio: 12, estado: "activo" },\n  { id: 2, nombre: "Miel", precio: 18, estado: "agotado" }\n];\nfunction consultar(items: Producto[], nombre: string): string {\n  const p = items.find((x) => x.nombre === nombre);\n  // Maneja undefined y formatea el resultado\n}\nconsole.log(consultar(catalogo, "Café"));\nconsole.log(consultar(catalogo, "Té"));\n',
        solutionCode:
          'type Estado = "activo" | "agotado";\ninterface Producto {\n  readonly id: number;\n  nombre: string;\n  precio: number;\n  estado: Estado;\n}\nconst catalogo: Producto[] = [\n  { id: 1, nombre: "Café", precio: 12, estado: "activo" },\n  { id: 2, nombre: "Miel", precio: 18, estado: "agotado" }\n];\nfunction consultar(items: Producto[], nombre: string): string {\n  const p = items.find((x) => x.nombre === nombre);\n  if (p === undefined) return "No encontrado";\n  return `${p.nombre}: S/ ${p.precio} (${p.estado})`;\n}\nconsole.log(consultar(catalogo, "Café"));\nconsole.log(consultar(catalogo, "Té"));',
        checklist: [
          'Define la unión literal `Estado` y la interfaz `Producto` con `readonly id`',
          'Comprueba `if (p === undefined)` antes de leer las propiedades',
          'Imprime `"Café: S/ 12 (activo)"` y `"No encontrado"` sin errores de tipos',
        ],
        tests: [
          {
            id: 't1',
            description: 'Muestra el producto encontrado con precio y estado',
            expectedStdout: 'Café: S/ 12 (activo)',
          },
          {
            id: 't2',
            description: 'Maneja correctamente el producto no encontrado',
            expectedStdout: 'No encontrado',
          },
          {
            id: 't3',
            description: 'Usa `readonly` e `interface`',
            assertionCode: 'readonly id',
          },
        ],
        hints: [
          'Comprueba primero `if (p === undefined) return "No encontrado";`.',
          'Luego devuelve `` `${p.nombre}: S/ ${p.precio} (${p.estado})` ``.',
          'Solución: `if (p === undefined) return "No encontrado"; return \`${p.nombre}: S/ ${p.precio} (${p.estado})\`;`.',
        ],
        feedbackCorrect: '¡Curso completado! Tu catálogo seguro de TypeScript compiló y pasó todas las pruebas.',
        feedbackWrong:
          'Comprueba `if (p === undefined) return "No encontrado";` y devuelve `"Café: S/ 12 (activo)"`.',
        xp: 40,
      },
    ],
  },
];
