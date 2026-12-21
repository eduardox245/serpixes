import type { Lesson } from '@/features/exercises/schema';

export const ETICA_UNIT2_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1 (U2): Autoría y respeto al trabajo ajeno
  // =========================================================================
  {
    id: 'eti-u2-l1',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 1,
    title: 'Autoría y respeto al trabajo ajeno',
    subtitle: 'Usa herramientas de IA de forma honesta sin imitar ni apropiarte de obras de otras personas.',
    gancho:
      'Una ilustradora de tu ciudad dedica años a crear su estilo propio. Alguien pide a una IA copiar ese estilo exacto para vender afiches.',
    paraQue:
      'Esto sirve para crear materiales originales con respeto por el trabajo de artistas, escritores y marcas.',
    conceptAnalogy:
      'Respetar la autoría es citar la receta de tu abuela. Te inspiras en técnicas generales, sin copiar un libro entero.',
    dondeDejaDeParecerse:
      'Ojo: las reglas sobre IA varían según cada lugar. Esta lección enseña ética general y no es asesoría legal.',
    analogiaAlternativa:
      'Inspirarte en "cerámica cálida" es general. Copiar el logo o personaje de otro creador es apropiarte de su trabajo.',
    contextoLocal: 'Crear el cartel propio de tu negocio sin copiar logos ni dibujos de otras marcas',
    ejemploComentado: {
      title: 'Inspiración general vs copia directa',
      language: 'pseudocode',
      lines: [
        {
          code: 'Evitar: "Copia el estilo exacto del artista X y su personaje famoso."',
          explanation: 'Imita directamente la obra reconocible de un autor o marca.',
        },
        {
          code: 'Preferir: "Crea un dibujo simple de pan fresco con colores cálidos."',
          explanation: 'Describe tu propia idea general sin copiar a nadie.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Pedir copiar a un autor o personaje concreto invade su trabajo.',
        output: 'Práctica poco ética',
      },
      {
        lineIndex: 1,
        explanation: 'Describir tu propia idea con elementos generales crea algo propio.',
        output: 'Uso respetuoso y original',
      },
    ],
    erroresComunes: [
      'Usar logos o personajes famosos generados por IA para promocionar un negocio.',
      'Pegar un artículo completo de otra persona y publicarlo como propio tras cambiarle dos palabras.',
    ],
    terminosGlosario: [
      {
        term: 'autoría honesta',
        simpleDefinition:
          'Práctica ética de crear ideas propias, dar crédito a fuentes ajenas y evitar copiar obras o estilos reconocibles.',
        example: 'Diseñar un emblema propio para tu tienda en vez de copiar una marca',
      },
    ],
    resumen: {
      learnedPoints: [
        'Describe ideas y estilos generales en lugar de copiar autores o marcas.',
        'Da crédito cuando uses textos o citas creadas por otras personas.',
        'Esta guía cubre ética general y no constituye asesoría legal.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cuándo y cómo ser transparente sobre el uso de IA.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u2-l1-e1',
        type: 'multiple_choice',
        prompt: 'Quieres una ilustración para el cartel de tu panadería usando IA. ¿Qué pedido respeta el trabajo ajeno?',
        options: [
          {
            id: 'a',
            label: '"Ilustración cálida de una canasta de pan recién horneado con fondo crema."',
            explanation: 'Correcto: describe tu propia idea general sin copiar marcas ni autores.',
          },
          { id: 'b', label: '"Copia el logo oficial de una cadena famosa y cámbiale una letra."', explanation: 'Copiar marcas existentes es deshonesto y riesgoso.' },
          { id: 'c', label: '"Imita exactamente el personaje registrado de una película famosa."', explanation: 'Se apropia del trabajo de otros creadores.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda: describe elementos generales propios, nunca marcas ni personajes ajenos.',
          'La primera opción describe una escena propia.',
          'Marca la opción A.',
        ],
        feedbackCorrect: '¡Exacto! Originalidad propia y respeto por los demás creadores.',
        feedbackWrong:
          'La opción A describe una idea general propia sin copiar marcas ni personajes ajenos.',
        xp: 10,
      },
      {
        id: 'eti-u2-l1-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el principio ético sobre creación asistida:',
        codeTemplate: 'Inspírate en estilos ___ y evita copiar ___ o marcas ajenas.',
        options: ['generales', 'obras', 'colores'],
        answer: ['generales', 'obras'],
        hints: [
          'Habla de colores, formas o ambiente, no de autores concretos.',
          'Evitas apropiarte de creaciones ajenas.',
          'Primero generales, luego obras.',
        ],
        feedbackCorrect: '¡Muy bien! Principio simple que sirve en cualquier proyecto.',
        feedbackWrong:
          'El principio es inspirarse en estilos generales y evitar copiar obras o marcas ajenas.',
        xp: 10,
      },
      {
        id: 'eti-u2-l1-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que muestra una práctica poco ética respecto a la autoría:',
        lines: [
          '1. Usar IA para corregir la ortografía de un texto que tú escribiste.',
          '2. Citar al autor original cuando incluyes una idea de su libro.',
          '3. Copiar un artículo ajeno, cambiarle tres palabras con IA y firmarlo como tuyo.',
          '4. Pedir ideas generales de diseño para un folleto propio.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Escribir tus propias ideas y citar las fuentes consultadas.',
        hints: [
          'Cambiar tres palabras a un texto ajeno sigue siendo apropiarte del trabajo de otro.',
          'Mira la línea 3.',
          'Firmar como tuyo un artículo ajeno es deshonesto.',
        ],
        feedbackCorrect: '¡Bien visto! Disfrazar un texto ajeno no lo vuelve tuyo.',
        feedbackWrong:
          'La línea 3 es deshonesta: cambiar pocas palabras a un artículo ajeno y firmarlo como propio es plagio.',
        xp: 15,
      },
      {
        id: 'eti-u2-l1-e4',
        type: 'match_pairs',
        prompt: 'Clasifica cada acción según si respeta la autoría o no:',
        pairs: [
          { id: 'p1', left: 'Crear un ícono original con formas simples', right: 'Respeta autoría' },
          { id: 'p2', left: 'Copiar el personaje de una película para tu tienda', right: 'Copia trabajo ajeno' },
          { id: 'p3', left: 'Citar la fuente de un dato consultado', right: 'Respeta autoría' },
        ],
        hints: [
          'Formas propias y citar fuentes respetan autoría.',
          'Personajes de películas pertenecen a sus creadores.',
          'Relaciona cada acción con su categoría.',
        ],
        feedbackCorrect: '¡Clarísimo! Tienes muy buen criterio creativo.',
        feedbackWrong:
          'Ícono propio y citar fuentes respetan autoría; copiar personajes ajenos no.',
        xp: 15,
      },
      {
        id: 'eti-u2-l1-e5',
        type: 'multiple_choice',
        prompt: 'Si tienes una duda legal formal sobre derechos de autor para un proyecto comercial grande, ¿qué corresponde hacer?',
        options: [
          { id: 'a', label: 'Consultar con un profesional legal en tu país, ya que este curso no es asesoría legal', explanation: 'Correcto: las normas cambian según el país y requieren asesoría profesional.' },
          { id: 'b', label: 'Asumir que todo lo que genera una IA no tiene reglas en ningún lugar', explanation: 'Existen normas y condiciones de uso que varían por lugar.' },
          { id: 'c', label: 'Confiar únicamente en lo que opine un chat público', explanation: 'Un chat no ofrece asesoría legal válida.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Las reglas varían según el país y evolucionan.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Ética general aquí; dudas legales comerciales con un especialista.',
        feedbackWrong:
          'Ante dudas legales comerciales debes consultar a un especialista en tu país.',
        xp: 10,
      },
      {
        id: 'eti-u2-l1-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides a un generador de imágenes "usa colores cálidos y formas geométricas limpias" en vez de nombrar marcas. ¿Qué logras?',
        code: 'Prompt: "Emblema geométrico cálido para una cafetería"',
        options: [
          'Un diseño propio que no invade marcas ni obras de terceros',
          'Una copia exacta de un logo famoso',
          'Error: imposible dibujar sin nombrar una marca',
        ],
        correctOutput: 'Un diseño propio que no invade marcas ni obras de terceros',
        hints: [
          'Describir tus propios colores y formas evita copiar a otros.',
          'No necesitas nombrar marcas ajenas para diseñar bien.',
          'La primera opción describe el resultado.',
        ],
        feedbackCorrect: '¡Muy bien! Así creas identidad propia desde cero.',
        feedbackWrong:
          'Describir colores y formas propias genera un diseño original sin copiar marcas ajenas.',
        xp: 10,
      },
      {
        id: 'eti-u2-l1-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo crear material honesto para un folleto informativo:',
        items: [
          '3. Revisar que las citas tengan crédito y las imágenes sean propias',
          '1. Escribir tus ideas principales y elegir fuentes confiables',
          '2. Usar la IA solo para pulir redacción o proponer diseños generales',
        ],
        correctOrder: [
          '1. Escribir tus ideas principales y elegir fuentes confiables',
          '2. Usar la IA solo para pulir redacción o proponer diseños generales',
          '3. Revisar que las citas tengan crédito y las imágenes sean propias',
        ],
        hints: [
          'Primero pones tus propias ideas y fuentes.',
          'Luego pules con IA.',
          'Al final verificas créditos y originalidad.',
        ],
        feedbackCorrect: '¡Perfecto! Tus ideas primero, créditos claros al final.',
        feedbackWrong:
          'Primero escribes tus ideas, luego pules con IA y al final revisas créditos y originalidad.',
        xp: 15,
      },
      {
        id: 'eti-u2-l1-e8',
        type: 'multiple_choice',
        prompt: 'Cuando compartes el resumen de un artículo escrito por otra persona, ¿qué acción respeta su autoría?',
        options: [
          { id: 'a', label: 'Mencionar al autor original del artículo si compartes el resumen', explanation: 'Correcto: da crédito honesto a quien investigó y escribió la obra.' },
          { id: 'b', label: 'Borrar el nombre del autor y poner solo el tuyo', explanation: 'Eso oculta el trabajo del autor original.' },
          { id: 'c', label: 'Cambiar la fecha del artículo por hoy', explanation: 'Altera datos reales sin necesidad.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Dar crédito nunca resta valor a tu trabajo; suma confianza.',
          'El autor original hizo el esfuerzo de crear el artículo.',
          'La primera opción es la práctica honesta.',
        ],
        feedbackCorrect: '¡Dominado! Dar crédito siempre construye reputación.',
        feedbackWrong:
          'Al compartir un resumen de una obra ajena, siempre corresponde mencionar al autor original.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2 (U2): Transparencia (avisar cuándo hubo apoyo de IA)
  // =========================================================================
  {
    id: 'eti-u2-l2',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 2,
    title: 'Transparencia: generar confianza real',
    subtitle: 'Aprende cuándo conviene avisar que un material fue creado o asistido con IA.',
    gancho:
      'Ves una foto perfecta de un platillo en una tienda. Al llegar el pedido real no se parece porque era imagen generada.',
    paraQue:
      'Esto sirve para cuidar la confianza avisando con honestidad cuándo usaste IA.',
    conceptAnalogy:
      'La transparencia es poner "imagen referencial" en una caja. Nadie se siente engañado cuando la expectativa es clara.',
    dondeDejaDeParecerse:
      'Ojo: no hace falta avisar por corregir una tilde. Avisa cuando alguien podría creer que algo es real o humano.',
    analogiaAlternativa:
      'Si ocultar el uso de IA haría sentir engañado a quien te lee o compra, entonces corresponde avisar con naturalidad.',
    contextoLocal: 'Usar fotos reales de tus productos en vez de imágenes generadas engañosas',
    ejemploComentado: {
      title: 'Cuándo avisar y cuándo no hace falta',
      language: 'pseudocode',
      lines: [
        {
          code: 'Avisar: foto ilustrativa generada, trabajo académico o chat automático.',
          explanation: 'El público necesita saber si habla con un bot o ve una imagen ilustrativa.',
        },
        {
          code: 'No requiere aviso: corregir ortografía de un mensaje tuyo.',
          explanation: 'Las ideas y datos siguen siendo completamente tuyos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Cuando el formato puede confundir (foto ilustrativa o bot), avisas claro.',
        output: 'Confianza protegida',
      },
      {
        lineIndex: 1,
        explanation: 'Para revisar ortografía o tildes propias no hace falta etiqueta.',
        output: 'Sentido común aplicado',
      },
    ],
    erroresComunes: [
      'Usar imágenes generadas por IA fingiendo que son fotos reales del producto que vendes.',
      'Entregar un trabajo de estudio hecho con IA ocultándolo cuando la regla pide trabajo propio.',
    ],
    terminosGlosario: [
      {
        term: 'transparencia',
        simpleDefinition:
          'Hábito de avisar con claridad cuándo una imagen, texto o atención al cliente fue generada o asistida con IA.',
        example: 'Indicar "Imagen ilustrativa" o "Asistente automático" en un chat',
      },
    ],
    resumen: {
      learnedPoints: [
        'Avisa cuando el público podría creer que una imagen o chat es real o humano.',
        'La transparencia construye confianza y evita reclamos de clientes.',
        'En estudio o trabajo, respeta siempre las reglas acordadas sobre el uso de IA.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás la línea entre usar la IA para crecer y delegar tanto que pierdes criterio.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u2-l2-e1',
        type: 'multiple_choice',
        prompt: 'Vendes tortas caseras por WhatsApp. ¿Qué riesgo concreto evitas al usar fotos reales de tus tortas en vez de imágenes generadas sin aviso?',
        options: [
          { id: 'a', label: 'Porque una imagen generada puede engañar al cliente y provocar reclamos al recibir el producto real', explanation: 'Correcto: la transparencia cuida tu reputación.' },
          { id: 'b', label: 'Porque las fotos reales no se pueden enviar por WhatsApp', explanation: 'WhatsApp envía fotos reales sin problema.' },
          { id: 'c', label: 'Porque las tortas no tienen forma visual', explanation: 'Justamente el cliente compra esperando lo que vio.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la decepción de recibir algo distinto a la foto.',
          'La confianza de tus clientes vale más que una foto falsa.',
          'La primera opción explica el motivo real.',
        ],
        feedbackCorrect: '¡Exacto! Una foto real honesta fideliza más que una imagen artificial.',
        feedbackWrong:
          'Usar imágenes generadas sin avisar engaña al cliente y daña tu reputación al entregar el producto real.',
        xp: 10,
      },
      {
        id: 'eti-u2-l2-e2',
        type: 'match_pairs',
        prompt: 'Une cada situación con si corresponde avisar que se usó IA:',
        pairs: [
          { id: 'p1', left: 'Chat automático atendiendo clientes', right: 'Sí: avisar que es asistente automático' },
          { id: 'p2', left: 'Imagen ilustrativa generada en folleto', right: 'Sí: marcar como imagen referencial' },
          { id: 'p3', left: 'Corregir 2 tildes en tu correo propio', right: 'No requiere aviso especial' },
        ],
        hints: [
          'Si alguien puede creer que es humano o foto real, avisas.',
          'Corregir tildes propias no engaña a nadie.',
          'Bot y folleto = sí avisar; tildes = no requiere.',
        ],
        feedbackCorrect: '¡Clarísimo! Sentido común y honestidad.',
        feedbackWrong:
          'Bot de atención e imagen ilustrativa sí requieren aviso; corregir tildes propias no.',
        xp: 15,
      },
      {
        id: 'eti-u2-l2-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la prueba práctica de transparencia:',
        codeTemplate: 'Si ocultar el uso de IA haría sentir ___ al lector, corresponde ___.',
        options: ['engañado', 'avisar', 'borrar'],
        answer: ['engañado', 'avisar'],
        hints: [
          'Ponte en los zapatos de quien recibe el mensaje o compra.',
          'La honestidad directa evita malos entendidos.',
          'Primero engañado, luego avisar.',
        ],
        feedbackCorrect: '¡Muy bien! Esa prueba rápida funciona siempre.',
        feedbackWrong:
          'Si ocultar el uso de IA haría sentir engañado al lector, corresponde avisar.',
        xp: 10,
      },
      {
        id: 'eti-u2-l2-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que falta a la transparencia con el público:',
        lines: [
          '1. Poner "Imagen referencial" debajo de un dibujo generado para un afiche.',
          '2. Avisar al inicio del chat: "Hola, soy un asistente automático".',
          '3. Publicar reseñas falsas de clientes inventadas por IA como si fueran reales.',
          '4. Respetar las reglas de un curso sobre cuándo usar herramientas de apoyo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Publicar únicamente opiniones reales de clientes verdaderos.',
        hints: [
          'Inventar reseñas de clientes falsos engaña directamente a futuros compradores.',
          'Revisa la línea 3.',
          'Reseñas inventadas rompen por completo la confianza.',
        ],
        feedbackCorrect: '¡Bien detectado! Las reseñas falsas son engaño directo.',
        feedbackWrong:
          'La línea 3 engaña al público al presentar reseñas inventadas por IA como opiniones reales.',
        xp: 15,
      },
      {
        id: 'eti-u2-l2-e5',
        type: 'multiple_choice',
        prompt: 'Un curso o institución pide declarar si usaste IA para redactar un informe. ¿Qué haces?',
        options: [
          { id: 'a', label: 'Cumples la regla e indicas honestamente en qué parte te apoyaste (ej. corrección de estilo)', explanation: 'Correcto: transparencia y cumplimiento de las reglas acordadas.' },
          { id: 'b', label: 'Lo ocultas porque crees que nadie lo notará', explanation: 'Ocultar el uso incumple las reglas y daña tu credibilidad.' },
          { id: 'c', label: 'Entregas el informe vacío', explanation: 'Solo hace falta ser honesto y cumplir la norma.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Respetar las reglas del espacio donde estudias o trabajas es clave.',
          'La honestidad evita sanciones y malos ratos.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Transparencia = tranquilidad y reputación.',
        feedbackWrong:
          'Siempre corresponde respetar las reglas declarando con honestidad cómo usaste la herramienta.',
        xp: 10,
      },
      {
        id: 'eti-u2-l2-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un negocio pone un asistente automático de WhatsApp y avisa desde el primer mensaje: "Soy un asistente automático; si prefieres hablar con una persona, escribe HUMANO". ¿Qué efecto genera?',
        code: 'Saludo transparente + salida fácil a atención humana',
        options: [
          'Los clientes saben qué esperar y confían más en el negocio',
          'Nadie puede volver a usar WhatsApp',
          'El negocio pierde sus datos bancarios',
        ],
        correctOutput: 'Los clientes saben qué esperar y confían más en el negocio',
        hints: [
          'A nadie le gusta sentir que lo engañan fingiendo ser humano.',
          'Dar una salida clara a una persona real mejora la experiencia.',
          'La primera opción describe el efecto.',
        ],
        feedbackCorrect: '¡Muy bien! Transparencia + opción humana es el estándar de calidad.',
        feedbackWrong:
          'Avisar que es un asistente automático y ofrecer atención humana aumenta la confianza.',
        xp: 10,
      },
      {
        id: 'eti-u2-l2-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo publicar un anuncio ilustrado con ayuda de IA manteniendo la confianza:',
        items: [
          '3. Publicar el anuncio con la etiqueta clara "Imagen ilustrativa"',
          '1. Revisar que la imagen no copie marcas ni prometa algo falso',
          '2. Verificar que el texto refleje tus precios y condiciones reales',
        ],
        correctOrder: [
          '1. Revisar que la imagen no copie marcas ni prometa algo falso',
          '2. Verificar que el texto refleje tus precios y condiciones reales',
          '3. Publicar el anuncio con la etiqueta clara "Imagen ilustrativa"',
        ],
        hints: [
          'Primero revisas imagen y originalidad.',
          'Luego verificas precios reales.',
          'Al final publicas con etiqueta transparente.',
        ],
        feedbackCorrect: '¡Perfecto! Revisión + datos reales + etiqueta clara.',
        feedbackWrong:
          'Primero revisas la imagen, luego verificas precios reales y publicas indicando "Imagen ilustrativa".',
        xp: 15,
      },
      {
        id: 'eti-u2-l2-e8',
        type: 'multiple_choice',
        prompt: '¿Qué demuestra una empresa cuando etiqueta claramente un contenido generado por IA?',
        options: [
          { id: 'a', label: 'Respeto por la inteligencia de sus clientes y compromiso con la honestidad', explanation: 'Correcto: fortalece la confianza a largo plazo.' },
          { id: 'b', label: 'Que su producto es de mala calidad', explanation: 'Etiquetar con honestidad no significa mala calidad.' },
          { id: 'c', label: 'Que no tiene conexión a internet', explanation: 'No tiene relación con la conexión.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la confianza que da un vendedor honesto.',
          'La opción A refleja el valor real de la transparencia.',
          'Marca la primera opción.',
        ],
        feedbackCorrect: '¡Dominado! Transparencia clara y práctica.',
        feedbackWrong:
          'Etiquetar con honestidad demuestra respeto por el cliente y fortalece la confianza.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3 (U2): Aprender vs delegar (cuidar tu propio criterio)
  // =========================================================================
  {
    id: 'eti-u2-l3',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 3,
    title: 'Aprender vs delegar: cuida tu criterio',
    subtitle: 'Encuentra el equilibrio sano para que la IA te haga más capaz y no más dependiente.',
    gancho:
      'Si usas calculadora hasta para sumar 2 + 2, pierdes práctica. No notarías si presionaste mal una tecla.',
    paraQue:
      'Esto sirve para mantener vivo tu pensamiento crítico y detectar errores cuando la IA falla.',
    conceptAnalogy:
      'La IA es una bicicleta eléctrica. Si pedaleas llegas más lejos; si dejas de mover las piernas, pierdes fuerza.',
    dondeDejaDeParecerse:
      'Ojo: delegar tareas mecánicas repetitivas (ordenar una lista larga) ahorra energía valiosa. Lo peligroso es delegar el aprendizaje de habilidades base que necesitas dominar.',
    analogiaAlternativa:
      'Delega lo tedioso que ya sabes revisar; practica tú mismo lo que todavía estás aprendiendo.',
    contextoLocal: 'Usar IA para ahorrar tiempo en tareas repetitivas sin dejar de pensar',
    ejemploComentado: {
      title: 'Delegación sana vs dependencia riesgosa',
      language: 'pseudocode',
      lines: [
        {
          code: 'Sano:     "Ya sé escribir este correo; dame un borrador rápido para pulir."',
          explanation: 'Como dominas el tema, notarás enseguida cualquier error.',
        },
        {
          code: 'Riesgoso: "No entiendo el tema, pero copio lo que diga sin aprenderlo."',
          explanation: 'Quedas ciego ante errores y pierdes autonomía.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Ahorras tiempo en algo que sabes juzgar y corregir con criterio.',
        output: 'Productividad sana',
      },
      {
        lineIndex: 1,
        explanation: 'Delegar sin entender te impide detectar fallos.',
        output: 'Dependencia riesgosa',
      },
    ],
    erroresComunes: [
      'Creer que ya no hace falta aprender fundamentos porque "la IA lo hace todo".',
      'No poder explicar ni defender un texto o código que entregaste con tu nombre.',
    ],
    terminosGlosario: [
      {
        term: 'criterio propio',
        simpleDefinition:
          'Capacidad personal de evaluar si una respuesta tiene sentido, es correcta y sirve para tu caso.',
        example: 'Notar que un total calculado por un chat no cuadra con tus precios',
      },
    ],
    resumen: {
      learnedPoints: [
        'Para detectar errores de la IA necesitas conocer las bases del tema.',
        'Delega lo repetitivo que ya sabes revisar; practica lo que estás aprendiendo.',
        'Nunca entregues algo que no eres capaz de explicar con tus propias palabras.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás la supervisión humana en decisiones que afectan a otras personas.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u2-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Por qué sigue siendo necesario aprender los fundamentos de un tema aunque existan asistentes de IA?',
        options: [
          {
            id: 'a',
            label: 'Porque sin conocer las bases no puedes detectar cuándo la IA se equivoca',
            explanation: 'Correcto: tu criterio propio es el que valida y corrige.',
          },
          { id: 'b', label: 'Porque los asistentes de IA no saben leer español', explanation: 'Sí leen español, pero igualmente cometen errores.' },
          { id: 'c', label: 'No hace falta aprender nada nuevo nunca más', explanation: 'Sin bases quedas vulnerable a cualquier fallo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el ejemplo de presionar mal una tecla en la calculadora.',
          'Si no sabes estimar el resultado, no notas el error.',
          'La primera opción da la razón exacta.',
        ],
        feedbackCorrect: '¡Exacto! Quien sabe las bases dirige a la IA; quien no, queda a ciegas.',
        feedbackWrong:
          'Sin dominar las bases no tienes forma de notar cuándo la IA comete un error.',
        xp: 10,
      },
      {
        id: 'eti-u2-l3-e2',
        type: 'match_pairs',
        prompt: 'Separa los ejemplos de delegación sana de los de dependencia riesgosa:',
        pairs: [
          { id: 'p1', left: 'Ordenar 20 ítems repetitivos que sabes revisar', right: 'Delegación sana' },
          { id: 'p2', left: 'Entregar un código sin entender qué hace ni una línea', right: 'Dependencia riesgosa' },
          { id: 'p3', left: 'Pedir pistas para aprender un concepto nuevo', right: 'Delegación sana' },
        ],
        hints: [
          'Si puedes revisar y entender, es sano.',
          'Entregar sin entender nada es riesgoso.',
          'Ordenar y pistas = sano; entregar sin entender = riesgoso.',
        ],
        feedbackCorrect: '¡Clarísimo! Sabes usar la bicicleta eléctrica sin dejar de pedalear.',
        feedbackWrong:
          'Ordenar ítems revisables y pedir pistas son usos sanos; entregar sin entender nada es riesgoso.',
        xp: 15,
      },
      {
        id: 'eti-u2-l3-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla práctica para saber si dominas lo que entregas:',
        codeTemplate: 'Si no puedes ___ el resultado con tus propias ___, aún no lo dominas.',
        options: ['explicar', 'palabras', 'claves'],
        answer: ['explicar', 'palabras'],
        hints: [
          'Es la prueba más honesta de comprensión real.',
          'No basta con haberlo copiado.',
          'Primero explicar, luego palabras.',
        ],
        feedbackCorrect: '¡Muy bien! Gran regla personal para estudio y trabajo.',
        feedbackWrong:
          'La regla es: si no puedes explicar el resultado con tus propias palabras, aún no lo dominas.',
        xp: 10,
      },
      {
        id: 'eti-u2-l3-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que muestra una señal clara de dependencia riesgosa:',
        lines: [
          '1. Usar la IA para comparar dos formas de resolver un ejercicio.',
          '2. Intentar resolver primero por tu cuenta durante 5 minutos.',
          '3. Copiar toda respuesta sin leerla y no poder explicar qué significa.',
          '4. Usar la IA para ordenar una lista larga de notas que ya revisaste.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Leer, entender y verificar cada respuesta antes de usarla.',
        hints: [
          'Busca el hábito que apaga por completo tu criterio.',
          'Mira la línea 3.',
          'Copiar sin leer ni poder explicar es dependencia riesgosa.',
        ],
        feedbackCorrect: '¡Atrapado! Entender siempre antes de usar.',
        feedbackWrong:
          'La línea 3 describe dependencia riesgosa: copiar sin leer ni entender.',
        xp: 15,
      },
      {
        id: 'eti-u2-l3-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un estudiante copia 10 ejercicios de programación sin leerlos. Luego en una entrevista le piden explicar la línea 3. ¿Qué sucede?',
        code: 'Práctica: 100% copiar y pegar sin comprender',
        options: [
          'No puede explicarla porque nunca construyó criterio propio',
          'La entrevista se aprueba automáticamente',
          'Recuerda cada detalle a la perfección',
        ],
        correctOutput: 'No puede explicarla porque nunca construyó criterio propio',
        hints: [
          'Si el entrenador levantó todas las pesas, tú no ganaste fuerza.',
          'Al llegar la prueba real, falta comprensión.',
          'La primera opción es la realidad.',
        ],
        feedbackCorrect: '¡Exacto! Por eso vale tanto practicar paso a paso.',
        feedbackWrong:
          'Al solo copiar sin comprender, queda sin capacidad para explicar ni defender el trabajo.',
        xp: 10,
      },
      {
        id: 'eti-u2-l3-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena un flujo equilibrado para aprender un tema nuevo con apoyo de IA:',
        items: [
          '3. Comprobar que puedes explicar la solución sin mirar el chat',
          '1. Intentar plantear el problema primero con tus propias ideas',
          '2. Pedir retroalimentación o pistas puntuales al asistente',
        ],
        correctOrder: [
          '1. Intentar plantear el problema primero con tus propias ideas',
          '2. Pedir retroalimentación o pistas puntuales al asistente',
          '3. Comprobar que puedes explicar la solución sin mirar el chat',
        ],
        hints: [
          'Empiezas pensando tú primero.',
          'Luego pides pistas.',
          'Al final compruebas que lo explicas solo.',
        ],
        feedbackCorrect: '¡Perfecto! Así la IA multiplica tu aprendizaje.',
        feedbackWrong:
          'Primero intentas tú, luego pides pistas puntuales y al final explicas sin mirar el chat.',
        xp: 15,
      },
      {
        id: 'eti-u2-l3-e7',
        type: 'multiple_choice',
        prompt: '¿Qué representa la analogía de la bicicleta eléctrica en esta lección?',
        options: [
          { id: 'a', label: 'La IA impulsa tu esfuerzo cuando tú sigues pensando y revisando', explanation: 'Correcto: suma potencia a tu propio pedaleo.' },
          { id: 'b', label: 'Debes dejar de aprender y dejar que la máquina haga todo', explanation: 'Si dejas de pedalear pierdes fuerza y autonomía.' },
          { id: 'c', label: 'Nunca debes usar ninguna herramienta digital', explanation: 'Usarla con criterio es muy valioso.' },
        ],
        correctOptionId: 'a',
        hints: [
          'La bicicleta eléctrica ayuda mientras tú pedaleas y diriges el manubrio.',
          'La opción A resume exactamente la analogía.',
          'Marca la opción A.',
        ],
        feedbackCorrect: '¡Muy bien! Tecnología al servicio de tu propio crecimiento.',
        feedbackWrong:
          'La analogía muestra que la IA impulsa tu esfuerzo siempre que sigas pensando y revisando.',
        xp: 10,
      },
      {
        id: 'eti-u2-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas tareas puedes delegar a la IA manteniendo control porque sabes verificarla en segundos?',
        options: [
          { id: 'a', label: 'Tareas repetitivas de formato o borradores rápidos que sabes verificar en segundos', explanation: 'Correcto: ahorra tiempo manteniendo control total.' },
          { id: 'b', label: 'Todas las decisiones difíciles sin revisarlas jamás', explanation: 'Nunca delegues decisiones críticas sin revisión.' },
          { id: 'c', label: 'El trato humano empático con un cliente molesto sin leer el mensaje', explanation: 'Un cliente molesto merece atención humana cuidada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Delega lo tedioso que ya sabes juzgar rápido.',
          'Conserva tú las decisiones críticas y el trato delicado.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Equilibrio sano entre apoyo y criterio propio.',
        feedbackWrong:
          'Conviene delegar borradores y formatos repetitivos que sabes revisar rápido.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4 (U2): Supervisión humana en decisiones sobre personas
  // =========================================================================
  {
    id: 'eti-u2-l4',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 4,
    title: 'Supervisión humana en decisiones reales',
    subtitle: 'Comprende por qué las decisiones que afectan a personas siempre necesitan un humano al mando.',
    gancho:
      'Un sistema automático rechaza una solicitud de crédito o un currículum en un segundo sin explicar por qué.',
    paraQue:
      'Esto sirve para exigir y aplicar supervisión humana cuando una decisión impacta la vida de alguien.',
    conceptAnalogy:
      'La supervisión humana es como el piloto automático. Ayuda en vuelo tranquilo, pero un piloto real siempre puede tomar el control.',
    dondeDejaDeParecerse:
      'Ojo: aprobar todo sin leer ("sello automático") no es supervisar. Supervisar exige entender, cuestionar y corregir.',
    analogiaAlternativa:
      'Nadie merece un rechazo automático sin explicación. Siempre debe existir un ser humano capaz de revisar el caso.',
    contextoLocal: 'Revisar manualmente postulaciones o reclamos de clientes antes de rechazar',
    ejemploComentado: {
      title: 'Supervisión real vs sello automático',
      language: 'pseudocode',
      lines: [
        {
          code: 'Sello automático: la IA rechaza -> el humano da "Aceptar" sin leer.',
          explanation: 'No corrige sesgos ni errores; solo finge supervisión.',
        },
        {
          code: 'Supervisión real: la IA ordena -> el humano lee, evalúa y decide.',
          explanation: 'El humano puede corregir fallos y explicar la decisión.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Aprobar sin leer deja pasar errores injustos.',
        output: 'Falsa supervisión',
      },
      {
        lineIndex: 1,
        explanation: 'Evaluar con ojos humanos protege a las personas afectadas.',
        output: 'Supervisión real y justa',
      },
    ],
    erroresComunes: [
      'Usar una IA para filtrar personas (empleo, becas, préstamos) sin revisión humana real.',
      'Confiar por cansancio y aprobar todas las sugerencias automáticas sin mirarlas.',
    ],
    terminosGlosario: [
      {
        term: 'supervisión humana',
        simpleDefinition:
          'Principio de mantener a una persona real con capacidad de revisar, cuestionar y cambiar cualquier decisión asistida por IA.',
        example: 'Leer y evaluar personalmente un reclamo antes de rechazarlo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Las decisiones que afectan empleo, crédito, estudio o salud requieren supervisión humana.',
        'Aprobar todo sin leer ("sello automático") no cuenta como supervisión.',
        'Quien supervisa debe poder entender, corregir y explicar la decisión final.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás el uso proporcional: cuándo una herramienta simple gana a la IA.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u2-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Qué caracteriza a una verdadera "supervisión humana" sobre un sistema de IA?',
        options: [
          {
            id: 'a',
            label: 'Una persona real revisa el caso y tiene autoridad para cuestionar o cambiar la sugerencia',
            explanation: 'Correcto: supervisión real implica criterio y poder de corrección.',
          },
          { id: 'b', label: 'Aprobar con un clic todas las respuestas sin leerlas', explanation: 'Eso es un sello automático, no supervisión real.' },
          { id: 'c', label: 'Apagar la computadora para siempre', explanation: 'Supervisar es usar la herramienta con control humano.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del piloto automático de un avión.',
          'El humano debe poder revisar y tomar el control.',
          'La primera opción define supervisión real.',
        ],
        feedbackCorrect: '¡Exacto! Revisar, cuestionar y poder corregir es supervisar de verdad.',
        feedbackWrong:
          'Supervisión real significa que una persona lee el caso y puede corregir la sugerencia de la IA.',
        xp: 10,
      },
      {
        id: 'eti-u2-l4-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa por qué el "sello automático" falla:',
        codeTemplate: 'Aprobar todo sin ___ no es supervisión porque deja pasar ___ y sesgos.',
        options: ['leer', 'errores', 'colores'],
        answer: ['leer', 'errores'],
        hints: [
          'Si solo haces clic sin mirar, no detectas nada.',
          'Los fallos y sesgos pasan de largo.',
          'Primero leer, luego errores.',
        ],
        feedbackCorrect: '¡Muy bien! Nunca te conviertas en un sello automático.',
        feedbackWrong:
          'Aprobar sin leer deja pasar errores y sesgos sin corregirlos.',
        xp: 10,
      },
      {
        id: 'eti-u2-l4-e3',
        type: 'match_pairs',
        prompt: 'Une cada decisión sobre personas con la práctica responsable:',
        pairs: [
          { id: 'p1', left: 'Evaluar postulantes a un empleo', right: 'Revisión humana de cada candidato' },
          { id: 'p2', left: 'Responder un reclamo serio de cliente', right: 'Persona real revisa y decide' },
          { id: 'p3', left: 'Calificar un examen importante', right: 'Docente verifica la nota final' },
        ],
        hints: [
          'En empleo, reclamos serios y notas siempre manda la persona responsable.',
          'Relaciona cada ámbito con su supervisor humano.',
          'Empleo = revisión humana, Reclamo = persona real, Examen = docente.',
        ],
        feedbackCorrect: '¡Clarísimo! Las personas siempre son atendidas con criterio humano.',
        feedbackWrong:
          'Empleo, reclamos serios y calificaciones importantes requieren siempre revisión humana.',
        xp: 15,
      },
      {
        id: 'eti-u2-l4-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que describe una mala práctica en decisiones sobre personas:',
        lines: [
          '1. Usar la IA para ordenar documentos por fecha antes de leerlos.',
          '2. Permitir que una persona pueda apelar una decisión automática.',
          '3. Dejar que una IA rechace reclamos de clientes automáticamente sin revisión humana.',
          '4. Explicar con claridad los criterios usados al evaluar un caso.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Revisar cada reclamo con criterio humano antes de dar una respuesta final.',
        hints: [
          'Busca una decisión automática sin revisión ni posibilidad de corrección.',
          'Mira la línea 3.',
          'Rechazar reclamos sin revisión humana genera injusticias.',
        ],
        feedbackCorrect: '¡Bien detectado! Nunca automatices rechazos sin ojos humanos.',
        feedbackWrong:
          'La línea 3 es incorrecta: los reclamos de personas no deben rechazarse sin supervisión humana.',
        xp: 15,
      },
      {
        id: 'eti-u2-l4-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un revisor está cansado y aprueba 100 sugerencias automáticas seguidas sin abrir ninguna. ¿Qué riesgo aparece?',
        code: '100 aprobaciones en 30 segundos sin lectura',
        options: [
          'Se aprueban errores y sesgos como si hubieran sido revisados',
          'La supervisión mejora al 100%',
          'El sistema se corrige solo por arte de magia',
        ],
        correctOutput: 'Se aprueban errores y sesgos como si hubieran sido revisados',
        hints: [
          'Es el fenómeno del "sello automático".',
          'Nadie leyó realmente los casos.',
          'La primera opción describe el riesgo exacto.',
        ],
        feedbackCorrect: '¡Exacto! Supervisión sin atención real es una ilusión peligrosa.',
        feedbackWrong:
          'Aprobar sin leer deja pasar errores y sesgos bajo una falsa apariencia de supervisión.',
        xp: 10,
      },
      {
        id: 'eti-u2-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena un flujo justo para evaluar 20 solicitudes con ayuda de IA:',
        items: [
          '3. Comunicar una decisión clara que pueda ser revisada si hay dudas',
          '1. Usar la IA solo para organizar datos en tabla (sin decidir)',
          '2. Evaluar los casos con criterios claros y decisión humana',
        ],
        correctOrder: [
          '1. Usar la IA solo para organizar datos en tabla (sin decidir)',
          '2. Evaluar los casos con criterios claros y decisión humana',
          '3. Comunicar una decisión clara que pueda ser revisada si hay dudas',
        ],
        hints: [
          'La IA organiza, no decide.',
          'Luego decide el humano con criterios claros.',
          'Al final comunicas con transparencia.',
        ],
        feedbackCorrect: '¡Perfecto! Organizar -> Evaluar humano -> Comunicar claro.',
        feedbackWrong:
          'Primero la IA organiza, luego el humano evalúa y decide, y al final se comunica con claridad.',
        xp: 15,
      },
      {
        id: 'eti-u2-l4-e7',
        type: 'multiple_choice',
        prompt: '¿Qué derecho práctico ayuda a corregir errores cuando una organización usa herramientas automáticas?',
        options: [
          { id: 'a', label: 'Poder pedir que un ser humano revise el caso si el resultado parece injusto o erróneo', explanation: 'Correcto: ofrece una salida real ante fallos automáticos.' },
          { id: 'b', label: 'Aceptar el rechazo automático sin hacer preguntas', explanation: 'Deja a las personas indefensas ante errores de software.' },
          { id: 'c', label: 'Cambiar de nombre legal', explanation: 'No tiene relación con corregir un error del sistema.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Si una máquina se equivoca contigo, ¿qué necesitas?',
          'Que una persona real revise el caso.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! La revisión humana es el cinturón de seguridad.',
        feedbackWrong:
          'Poder pedir revisión humana permite corregir errores o sesgos de sistemas automáticos.',
        xp: 10,
      },
      {
        id: 'eti-u2-l4-e8',
        type: 'multiple_choice',
        prompt: '¿En cuál de estas tareas NO es necesario que una persona revise cada paso con lupa?',
        options: [
          { id: 'a', label: 'Agrupar automáticamente tus fotos de paisajes de vacaciones', explanation: 'Correcto: no afecta derechos, empleo ni salud de nadie.' },
          { id: 'b', label: 'Rechazar una beca estudiantil', explanation: 'Afecta el futuro de una persona; requiere supervisión humana.' },
          { id: 'c', label: 'Descartar un candidato a empleo', explanation: 'Afecta directamente a una persona; requiere revisión humana.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la tarea personal de bajo impacto que no perjudica a nadie.',
          'Becas y empleos afectan vidas reales.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Dominado! Ya aplicas supervisión humana donde realmente importa.',
        feedbackWrong:
          'Agrupar fotos de vacaciones no afecta derechos de nadie; becas y empleos sí exigen supervisión humana.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5 (U2): Uso proporcional y responsable
  // =========================================================================
  {
    id: 'eti-u2-l5',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 5,
    title: 'Uso proporcional: elige la herramienta justa',
    subtitle: 'Ahorra energía, tiempo y errores usando herramientas simples cuando ya resuelven el problema.',
    gancho:
      'No prendes el horno grande de la cocina solo para tostar una rebanada de pan. Con la IA pasa lo mismo.',
    paraQue:
      'Esto sirve para usar la IA donde realmente aporta valor y elegir herramientas simples para tareas simples.',
    conceptAnalogy:
      'El uso proporcional es elegir el transporte justo. Caminas dos cuadras a la bodega (Excel) y tomas bus para cruzar la ciudad (IA).',
    dondeDejaDeParecerse:
      'Ojo: cada consulta a una IA grande consume electricidad y agua en centros de datos lejanos. Usarla con sentido ahorra recursos y te da mejores resultados.',
    analogiaAlternativa:
      'No uses un martillo neumático para colgar un cuadro pequeño. La herramienta más simple y exacta siempre gana.',
    contextoLocal: 'Elegir entre calculadora, buscador local o IA según la tarea diaria',
    ejemploComentado: {
      title: 'Elegir la herramienta proporcional',
      language: 'pseudocode',
      lines: [
        {
          code: 'Sumar 12 precios       -> Calculadora o Excel (exacto y local)',
          explanation: 'Cero consumo extra en servidores y 100% de exactitud.',
        },
        {
          code: 'Resumir 4 páginas      -> Asistente de IA (aporta valor real)',
          explanation: 'Aquí sí ahorra tiempo real y aprovecha su capacidad.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Para cuentas o búsquedas exactas, tu equipo local es más rápido y preciso.',
        output: 'Herramienta simple elegida',
      },
      {
        lineIndex: 1,
        explanation: 'Para resumir o redactar borradores complejos, la IA sí brilla.',
        output: 'Uso proporcional y eficiente',
      },
    ],
    erroresComunes: [
      'Abrir un chat de IA para multiplicar 45 x 3 en vez de usar la calculadora del celular.',
      'Generar 20 imágenes de relleno sin propósito solo por costumbre.',
    ],
    terminosGlosario: [
      {
        term: 'uso proporcional',
        simpleDefinition:
          'Elegir la herramienta más simple y exacta para cada tarea, reservando la IA para donde realmente aporta valor.',
        example: 'Usar calculadora para sumar y IA para resumir un texto largo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Cada consulta a una IA consume energía real en servidores lejanos.',
        'Para cuentas, horarios o búsquedas exactas, las herramientas locales son más rápidas y precisas.',
        'Reserva la IA para tareas donde realmente ahorra tiempo o mejora tu claridad.',
      ],
      nextLessonTeaser:
        'Llegaste al mini proyecto final: crea una guía ética breve para un equipo pequeño.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u2-l5-e1',
        type: 'multiple_choice',
        prompt: 'Necesitas saber cuánto es `18 * 4`. ¿Qué herramienta aplica el principio de uso proporcional?',
        options: [
          { id: 'a', label: 'La calculadora local de tu celular o computadora', explanation: 'Correcto: es instantánea, offline, exacta y consume mínima energía.' },
          { id: 'b', label: 'Un chat de IA generando 3 párrafos explicativos', explanation: 'Usa servidores remotos innecesariamente para una cuenta básica.' },
          { id: 'c', label: 'Un generador de imágenes creando una foto del número 72', explanation: 'Consumo desproporcionado para una multiplicación.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de caminar dos cuadras vs tomar bus.',
          'Una multiplicación simple se resuelve localmente al instante.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Más rápido, más exacto y más responsable.',
        feedbackWrong:
          'Para una multiplicación simple corresponde usar la calculadora local: es exacta e instantánea.',
        xp: 10,
      },
      {
        id: 'eti-u2-l5-e2',
        type: 'match_pairs',
        prompt: 'Une cada tarea con la herramienta proporcional adecuada:',
        pairs: [
          { id: 'p1', left: 'Sumar los gastos del mes', right: 'Hoja de cálculo (Excel)' },
          { id: 'p2', left: 'Buscar una palabra en tu documento', right: 'Buscador local (Ctrl+F)' },
          { id: 'p3', left: 'Resumir un informe de 5 páginas en 5 puntos', right: 'Asistente de IA' },
        ],
        hints: [
          'Sumar y buscar una palabra ya existen localmente sin IA.',
          'Resumir 5 páginas sí aprovecha la IA.',
          'Gastos = Excel, Palabra = Ctrl+F, Resumir 5 páginas = IA.',
        ],
        feedbackCorrect: '¡Clarísimo! Cada tarea con su herramienta justa.',
        feedbackWrong:
          'Sumar -> Excel, buscar palabra -> Ctrl+F y resumir 5 páginas -> asistente de IA.',
        xp: 15,
      },
      {
        id: 'eti-u2-l5-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa por qué importa no desperdiciar consultas innecesarias a la IA:',
        codeTemplate: 'Cada consulta usa ___ real en servidores; reserva la IA donde aporte ___ real.',
        options: ['energía', 'valor', 'papel'],
        answer: ['energía', 'valor'],
        hints: [
          'Los centros de datos consumen electricidad.',
          'Usarla donde sí ayuda aprovecha mejor esos recursos.',
          'Primero energía, luego valor.',
        ],
        feedbackCorrect: '¡Muy bien! Consumo consciente y práctico.',
        feedbackWrong:
          'Cada consulta consume energía real en servidores; resérvala donde aporte valor real.',
        xp: 10,
      },
      {
        id: 'eti-u2-l5-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que muestra un uso desproporcionado de IA:',
        lines: [
          '1. Usar Excel para sumar la caja diaria de la bodega.',
          '2. Usar IA para traducir y simplificar un manual largo en inglés.',
          '3. Usar un chat de IA cada mañana para calcular cuánto es 50 menos 18.',
          '4. Usar el reloj del celular para poner una alarma.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Usar la calculadora local o cálculo mental para 50 menos 18.',
        hints: [
          'Busca una tarea demasiado simple para un servidor de IA.',
          'Revisa la línea 3.',
          '50 menos 18 se resuelve localmente al instante.',
        ],
        feedbackCorrect: '¡Bien visto! Cero sentido enviar una resta simple a la nube.',
        feedbackWrong:
          'La línea 3 usa un chat de IA para una resta básica que la calculadora resuelve al instante.',
        xp: 15,
      },
      {
        id: 'eti-u2-l5-e5',
        type: 'multiple_choice',
        prompt: '¿Qué doble beneficio obtienes al usar un buen prompt claro desde el inicio (en vez de 10 intentos vagos)?',
        options: [
          {
            id: 'a',
            label: 'Ahorras tu propio tiempo y evitas repetir consultas innecesarias en servidores',
            explanation: 'Correcto: buenos prompts = menos vueltas y menor consumo.',
          },
          { id: 'b', label: 'Haces la tarea 10 veces más lenta', explanation: 'Al contrario, terminas mucho más rápido.' },
          { id: 'c', label: 'Duplicas el consumo eléctrico', explanation: 'Menos rondas reducen el consumo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Conecta lo aprendido en Prompts efectivos con uso proporcional.',
          'Menos intentos = menos tiempo y menos consumo.',
          'La primera opción reúne ambos beneficios.',
        ],
        feedbackCorrect: '¡Exacto! Escribir prompts claros también es más eficiente y sostenible.',
        feedbackWrong:
          'Un prompt claro desde el inicio ahorra tu tiempo y reduce consultas repetidas innecesarias.',
        xp: 10,
      },
      {
        id: 'eti-u2-l5-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Usas `Ctrl+F` (buscar en el documento) para hallar la palabra "garantía" en un PDF de 20 páginas. ¿Qué ventaja tiene frente a subir el PDF a un chat?',
        code: 'Herramienta: Ctrl+F local en tu equipo',
        options: [
          'Es instantáneo, 100% exacto, offline y tus datos nunca salen de tu equipo',
          'Puede inventar una garantía falsa',
          'Tarda diez minutos y exige internet',
        ],
        correctOutput: 'Es instantáneo, 100% exacto, offline y tus datos nunca salen de tu equipo',
        hints: [
          'Ctrl+F corre en tu propia computadora en milisegundos.',
          'No sube nada a internet ni alucina.',
          'La primera opción resume las 4 ventajas.',
        ],
        feedbackCorrect: '¡Brillante! Ganas en velocidad, exactitud y privacidad a la vez.',
        feedbackWrong:
          'Ctrl+F es instantáneo, exacto, offline y mantiene tu documento privado en tu equipo.',
        xp: 10,
      },
      {
        id: 'eti-u2-l5-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo decidir qué herramienta usar ante una tarea nueva:',
        items: [
          '3. Si sí requiere IA, escribir un prompt claro para resolverlo en pocas rondas',
          '1. Preguntar si una herramienta local simple (calculadora, Excel, Ctrl+F) ya lo resuelve',
          '2. Usar la herramienta simple si es más exacta y rápida',
        ],
        correctOrder: [
          '1. Preguntar si una herramienta local simple (calculadora, Excel, Ctrl+F) ya lo resuelve',
          '2. Usar la herramienta simple si es más exacta y rápida',
          '3. Si sí requiere IA, escribir un prompt claro para resolverlo en pocas rondas',
        ],
        hints: [
          'Primero evalúas si basta una herramienta local.',
          'Si basta, la usas directo.',
          'Si necesitas IA, vas con prompt claro.',
        ],
        feedbackCorrect: '¡Perfecto! Filtro rápido que ahorra tiempo y energía.',
        feedbackWrong:
          'Primero evalúas herramientas locales, las usas si bastan y solo si hace falta pasas a IA con prompt claro.',
        xp: 15,
      },
      {
        id: 'eti-u2-l5-e8',
        type: 'multiple_choice',
        prompt: '¿En cuál de estas tareas SÍ aporta valor proporcional usar un asistente de IA?',
        options: [
          { id: 'a', label: 'Organizar tus notas desordenadas de una reunión en un acta clara de 5 puntos', explanation: 'Correcto: ahorra mucho trabajo de redacción y aprovecha bien la IA.' },
          { id: 'b', label: 'Saber qué día de la semana cae mañana', explanation: 'El calendario del celular lo dice en un segundo.' },
          { id: 'c', label: 'Sumar 10 + 25', explanation: 'Una suma simple no requiere IA.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la tarea de lenguaje donde ordenar y redactar sí toma esfuerzo.',
          'Calendario y sumas simples son locales.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para el mini proyecto final del curso.',
        feedbackWrong:
          'Transformar notas desordenadas en un acta clara sí aprovecha el valor real de la IA.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U2): Guía ética para un equipo pequeño
  // =========================================================================
  {
    id: 'eti-u2-l6',
    courseId: 'etica-ia',
    unitId: 'eti-u2',
    order: 6,
    title: 'Mini proyecto: guía ética para tu equipo',
    subtitle: 'Reúne las 6 reglas prácticas de privacidad, respeto, transparencia y supervisión.',
    gancho:
      'Tu pequeño negocio o equipo familiar empezará a usar IA cada semana. Vas a redactar las 6 reglas simples que todos seguirán.',
    paraQue:
      'Esto sirve para cerrar el curso con una lista de acuerdos claros y aplicables desde hoy.',
    conceptAnalogy:
      'Una guía ética es como las normas de un taller. Son cortas, visibles en la pared y cuidan a todos.',
    dondeDejaDeParecerse:
      'Ojo: estos acuerdos internos ordenan el trabajo diario. No reemplazan asesoría legal formal en contratos complejos.',
    analogiaAlternativa:
      'Seis reglas cortas que caben en una sola hoja y evitan filtraciones, engaños y decisiones injustas.',
    contextoLocal: 'Acuerdo interno de uso responsable de IA para un negocio familiar o equipo de 5 personas',
    ejemploComentado: {
      title: 'Reglas claras en una sola hoja',
      language: 'pseudocode',
      lines: [
        {
          code: '1. Privacidad: anonimizar siempre antes de escribir en chats públicos.',
          explanation: 'Cero datos personales o financieros reales.',
        },
        {
          code: '2. Honestidad: no copiar marcas ajenas y avisar cuando algo sea ilustrativo.',
          explanation: 'Protege reputación y confianza del cliente.',
        },
        {
          code: '3. Control: supervisión humana real y herramientas simples para cuentas.',
          explanation: 'Decisiones sobre personas y cuentas exactas nunca van a ciegas.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Primera regla en la pared: privacidad y anonimización obligatorias.',
        output: 'Datos protegidos',
      },
      {
        lineIndex: 1,
        explanation: 'Segunda regla: originalidad y transparencia con clientes.',
        output: 'Confianza cuidada',
      },
      {
        lineIndex: 2,
        explanation: 'Tercera regla: supervisión humana real y uso proporcional.',
        output: 'Guía ética completa',
      },
    ],
    erroresComunes: [
      'Escribir un manual de 40 páginas que nadie en el equipo lee.',
      'Olvidar revisar la guía con el equipo cuando entra una persona nueva.',
    ],
    terminosGlosario: [
      {
        term: 'guía ética de equipo',
        simpleDefinition:
          'Lista breve de acuerdos prácticos sobre privacidad, transparencia y revisión humana al usar IA en grupo.',
        example: 'Una hoja con 6 reglas claras pegada en la oficina o grupo',
      },
    ],
    resumen: {
      learnedPoints: [
        'Reuniste privacidad, anonimización, sesgos, autoría, transparencia y supervisión en una guía práctica.',
        'Sabes elegir herramientas simples para cuentas exactas y IA donde aporta valor.',
        'Recuerdas siempre que esta formación es educativa y no constituye asesoría legal.',
      ],
      nextLessonTeaser:
        '¡Completaste Ética y límites de la IA! Ya tienes criterio sólido para usar y construir con IA.',
    },
    estimatedMinutes: 5,
    xpReward: 50,
    isMiniProject: true,
    exercises: [
      {
        id: 'eti-u2-l6-e1',
        type: 'match_pairs',
        prompt: 'Paso 1: une cada regla de la guía del equipo con el principio que protege:',
        pairs: [
          { id: 'p1', left: 'Usar [CLIENTE] en vez del nombre real', right: 'Privacidad y anonimización' },
          { id: 'p2', left: 'Etiquetar "Imagen referencial"', right: 'Transparencia' },
          { id: 'p3', left: 'Revisar reclamos con criterio humano', right: 'Supervisión humana' },
          { id: 'p4', left: 'Sumar ventas en Excel, no en chat', right: 'Uso proporcional' },
        ],
        hints: [
          '[CLIENTE] = privacidad; Imagen referencial = transparencia.',
          'Excel para sumar = uso proporcional.',
          'Relaciona cada regla con su principio.',
        ],
        feedbackCorrect: '¡Excelente estructura! Los 4 pilares claros en tu guía.',
        feedbackWrong:
          '[CLIENTE] -> privacidad, Imagen referencial -> transparencia, reclamos -> supervisión y Excel -> proporcional.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e2',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Paso 2: revisa el borrador de la guía del equipo y toca la regla que debe eliminarse:',
        lines: [
          '1. Anonimizar datos de clientes antes de consultar en un chat público.',
          '2. Usar fotos reales de nuestros productos o avisar si una imagen es ilustrativa.',
          '3. Aprobar automáticamente todos los textos generados sin leerlos para ahorrar tiempo.',
          '4. Usar Excel o calculadora para sumas, presupuestos y boletas.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Leer, verificar cifras y aprobar con criterio humano todo texto antes de enviarlo.',
        hints: [
          'Busca la regla que promueve el "sello automático".',
          'Mira la línea 3.',
          'Aprobar sin leer contradice la supervisión humana.',
        ],
        feedbackCorrect: '¡Atrapado! Ningún texto sale del equipo sin lectura humana.',
        feedbackWrong:
          'La línea 3 promueve aprobar sin leer; todo material debe revisarse antes de enviarlo.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Paso 3: completa la regla de autoría de la guía del equipo:',
        codeTemplate: 'Creamos diseños ___ y nunca copiamos ___ ni obras ajenas.',
        options: ['propios', 'marcas', 'números'],
        answer: ['propios', 'marcas'],
        hints: [
          'Fomentas la originalidad del equipo.',
          'Evitas imitar logos o personajes de otros.',
          'Primero propios, luego marcas.',
        ],
        feedbackCorrect: '¡Muy bien! Regla de autoría clara y directa.',
        feedbackWrong:
          'La regla es crear diseños propios y nunca copiar marcas ni obras ajenas.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e4',
        type: 'multiple_choice',
        prompt: 'Paso 4: alguien del equipo recibe un audio urgente del "jefe" desde un número desconocido pidiendo transferir fondos hoy. ¿Qué indica tu guía?',
        options: [
          { id: 'a', label: 'No transferir y confirmar llamando al número habitual del jefe o en persona', explanation: 'Correcto: segundo canal obligatorio ante urgencia financiera.' },
          { id: 'b', label: 'Transferir rápido porque la voz se parece', explanation: 'Podría ser voz clonada sintética.' },
          { id: 'c', label: 'Pedir la clave del banco por el mismo chat', explanation: 'Nunca se comparten claves por chat.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Aplica la defensa contra contenido sintético.',
          'Segundo canal conocido siempre.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Equipo protegido contra estafas de voz clonada!',
        feedbackWrong:
          'Ante pedidos urgentes de dinero, siempre se confirma por un canal habitual o en persona.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e5',
        type: 'multiple_choice',
        prompt: 'Paso 5: tu negocio crece y quiere firmar contratos complejos con proveedores usando plantillas. ¿Qué recuerda tu guía?',
        options: [
          { id: 'a', label: 'Que las reglas internas no son asesoría legal y corresponde revisar contratos con un especialista', explanation: 'Correcto: decisiones legales importantes van con un profesional.' },
          { id: 'b', label: 'Que el chat reemplaza completamente a cualquier abogado', explanation: 'Un chat nunca sustituye asesoría legal.' },
          { id: 'c', label: 'Que los contratos no necesitan leerse', explanation: 'Todo contrato exige lectura y asesoría adecuada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el límite de alto riesgo y el alcance no legal de esta guía.',
          'Contratos importantes requieren revisión profesional.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente! Claridad sobre cuándo llamar a un especialista.',
        feedbackWrong:
          'Las guías internas ordenan el trabajo diario, pero contratos complejos exigen revisión legal profesional.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Paso 6: ordena el checklist rápido de 3 pasos antes de publicar cualquier material hecho con IA:',
        items: [
          '3. Confirmar si requiere etiqueta transparente ("Imagen ilustrativa") y publicar',
          '1. Comprobar que no incluyó datos privados ni copió marcas ajenas',
          '2. Verificar precios, fechas y hechos reales con ojos humanos',
        ],
        correctOrder: [
          '1. Comprobar que no incluyó datos privados ni copió marcas ajenas',
          '2. Verificar precios, fechas y hechos reales con ojos humanos',
          '3. Confirmar si requiere etiqueta transparente ("Imagen ilustrativa") y publicar',
        ],
        hints: [
          'Primero privacidad y autoría.',
          'Luego exactitud de datos reales.',
          'Al final transparencia y publicación.',
        ],
        feedbackCorrect: '¡Perfecto! Checklist de 30 segundos para todo el equipo.',
        feedbackWrong:
          'El orden es: privacidad/autoría -> verificar datos reales -> transparencia y publicar.',
        xp: 15,
      },
      {
        id: 'eti-u2-l6-e7',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Paso 7: un nuevo integrante entra al equipo y recibe esta guía de 1 sola hoja clara. ¿Qué beneficio práctico genera?',
        code: 'Guía ética de 6 reglas claras en 1 página',
        options: [
          'Todos saben desde el primer día cómo cuidar datos, verificar salidas y respetar clientes',
          'El equipo deja de usar computadoras',
          'Garantiza cero errores humanos para siempre',
        ],
        correctOutput: 'Todos saben desde el primer día cómo cuidar datos, verificar salidas y respetar clientes',
        hints: [
          'Una hoja breve sí se lee y se aplica a diario.',
          'Crea un estándar compartido desde el día 1.',
          'La primera opción describe el beneficio real.',
        ],
        feedbackCorrect: '¡Exacto! Reglas cortas y claras sí se cumplen.',
        feedbackWrong:
          'Una guía breve en 1 hoja alinea a todo el equipo desde el primer día en privacidad, verificación y respeto.',
        xp: 10,
      },
      {
        id: 'eti-u2-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre del curso: ¿qué principio une todas las lecciones de Ética y límites de la IA?',
        options: [
          {
            id: 'a',
            label: 'La IA es una herramienta útil cuando la guían la privacidad, la honestidad y la supervisión humana',
            explanation: 'Correcto: reúne el corazón de las dos unidades.',
          },
          { id: 'b', label: 'La IA siempre decide mejor que las personas en cualquier tema', explanation: 'La IA tiene sesgos y límites; el criterio humano manda.' },
          { id: 'c', label: 'Es imposible usar IA de forma responsable', explanation: 'Con hábitos claros se puede usar de forma muy positiva y segura.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca el equilibrio: herramienta útil + privacidad + honestidad + supervisión humana.',
          'Descarta los extremos de confianza ciega o rechazo total.',
          'La opción A resume todo el curso.',
        ],
        feedbackCorrect: '¡Curso completado! Ya dominas Ética y límites de la IA.',
        feedbackWrong:
          'La opción A reúne todo el curso: IA útil guiada por privacidad, honestidad y supervisión humana.',
        xp: 15,
      },
    ],
  },
];
