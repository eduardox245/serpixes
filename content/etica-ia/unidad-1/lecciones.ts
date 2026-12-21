import type { Lesson } from '@/features/exercises/schema';

export const ETICA_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Privacidad (qué datos nunca pegar en una IA pública)
  // =========================================================================
  {
    id: 'eti-u1-l1',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 1,
    title: 'Privacidad: qué nunca pegar en un chat',
    subtitle: 'Identifica los datos sensibles que deben quedarse fuera de herramientas públicas de IA.',
    gancho:
      'Quieres resumir un informe médico o un contrato familiar. ¿Es seguro pegar nombres, documento de identidad y direcciones?',
    paraQue:
      'Esto sirve para proteger tu privacidad y la de tu familia antes de enviar cualquier texto a una IA pública.',
    conceptAnalogy:
      'Una IA pública es como hablar en una cafetería llena. No grites claves, documentos de identidad ni datos médicos privados.',
    dondeDejaDeParecerse:
      'Ojo: este curso enseña hábitos prácticos de cuidado y no es asesoría legal. Lo que escribes puede guardarse en servidores externos.',
    analogiaAlternativa:
      'Si no escribirías ese dato en una pizarra frente a desconocidos, tampoco lo pegues en un chat público.',
    contextoLocal: 'Pedir ayuda para entender un documento familiar sin exponer datos personales',
    ejemploComentado: {
      title: 'Datos públicos vs datos privados sensibles',
      language: 'pseudocode',
      lines: [
        {
          code: 'NO pegar: documento de identidad, claves, tarjetas, diagnósticos con nombre.',
          explanation: 'Son datos sensibles que identifican o exponen a una persona.',
        },
        {
          code: 'SÍ pegar: "Paciente adulto con consulta general sobre análisis de sangre."',
          explanation: 'Quitas el nombre y los códigos, conservando solo la duda general.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Detectas nombres reales, claves y números de documento antes de copiar.',
        output: 'Datos sensibles identificados',
      },
      {
        lineIndex: 1,
        explanation: 'Reemplazas por una consulta general sin datos personales.',
        output: 'Consulta segura lista',
      },
    ],
    erroresComunes: [
      'Pegar capturas de recibos o tarjetas con números completos en un chat público.',
      'Creer que un chat gratuito borra automáticamente todo lo que escribes.',
    ],
    terminosGlosario: [
      {
        term: 'dato sensible',
        simpleDefinition:
          'Información personal que puede perjudicarte si se filtra, como claves, documentos de identidad, salud o finanzas.',
        example: 'Número de tarjeta bancaria o historia clínica con nombre',
      },
    ],
    resumen: {
      learnedPoints: [
        'Nunca pegues claves, tarjetas, documentos de identidad ni datos médicos con nombre.',
        'Este curso ofrece buenas prácticas cotidianas y no reemplaza asesoría legal.',
        'Antes de enviar un texto, pregúntate si lo pondrías en un lugar público.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás a anonimizar cualquier documento en 30 segundos.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u1-l1-e1',
        type: 'multiple_choice',
        prompt: '¿Cuál de estos datos NUNCA debes pegar en una herramienta pública de IA?',
        options: [
          { id: 'a', label: 'Número de tarjeta bancaria, claves o documento de identidad', explanation: 'Correcto: son datos sensibles de alto riesgo.' },
          { id: 'b', label: 'Una receta pública de arroz con pollo', explanation: 'No contiene ningún dato personal.' },
          { id: 'c', label: 'Una duda general sobre cómo usar una tabla', explanation: 'No expone información privada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de la cafetería llena.',
          'Tarjetas, claves y documentos identifican y exponen a la persona.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Exacto! Claves, tarjetas y documentos siempre se quedan fuera.',
        feedbackWrong:
          'Tarjetas bancarias, claves y documentos de identidad son datos sensibles que nunca se pegan en chats públicos.',
        xp: 10,
      },
      {
        id: 'eti-u1-l1-e2',
        type: 'match_pairs',
        prompt: 'Clasifica cada dato según si es seguro o sensible en un chat público:',
        pairs: [
          { id: 'p1', left: 'Contraseña de tu correo', right: 'Dato sensible (no pegar)' },
          { id: 'p2', left: 'Duda general sobre porcentajes', right: 'Seguro de compartir' },
          { id: 'p3', left: 'Resultado médico con nombre y DNI', right: 'Dato sensible (no pegar)' },
        ],
        hints: [
          'Claves y salud con nombre son sensibles.',
          'Una duda de porcentajes no identifica a nadie.',
          'Contraseña y médico = no pegar; porcentajes = seguro.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya separas lo público de lo sensible al instante.',
        feedbackWrong:
          'Contraseña y resultado médico con nombre son datos sensibles; una duda general es segura.',
        xp: 15,
      },
      {
        id: 'eti-u1-l1-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que expone datos sensibles en este pedido a un chat público:',
        lines: [
          '1. Ayúdame a redactar un reclamo por cobro duplicado.',
          '2. El cobro ocurrió en mi servicio de internet del hogar.',
          '3. Mis datos: Carlos Ruiz, tarjeta 4557-8899-1122-3344, clave 8841.',
          '4. Usa tono formal y máximo 60 palabras.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Deja espacios [NOMBRE] y [NUMERO_RECIBO] para llenarlos yo luego.',
        hints: [
          'Busca números de tarjeta y claves personales.',
          'Revisa la línea 3.',
          'Nunca pegues tarjeta ni clave en un chat.',
        ],
        feedbackCorrect: '¡Bien detectado! Siempre deja espacios [ ] y llénalos fuera del chat.',
        feedbackWrong:
          'La línea 3 expone nombre real, tarjeta y clave; siempre reemplázalos por espacios [ ].',
        xp: 15,
      },
      {
        id: 'eti-u1-l1-e4',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la regla básica de privacidad antes de usar un chat público:',
        codeTemplate: 'Antes de pegar un texto, quita todo dato ___ y deja solo la duda ___.',
        options: ['sensible', 'general', 'largo'],
        answer: ['sensible', 'general'],
        hints: [
          'Los datos que exponen a una persona se llaman sensibles.',
          'Conservas únicamente la consulta sin identidades.',
          'Primero sensible, luego general.',
        ],
        feedbackCorrect: '¡Muy bien! Así aprovechas la IA sin exponer a tu familia.',
        feedbackWrong:
          'Quita todo dato sensible y deja solo la duda general.',
        xp: 10,
      },
      {
        id: 'eti-u1-l1-e5',
        type: 'multiple_choice',
        prompt: '¿Qué aclaración importante hace este curso sobre normas y temas legales?',
        options: [
          {
            id: 'a',
            label: 'Enseña buenas prácticas cotidianas y NO constituye asesoría legal',
            explanation: 'Correcto: ante dudas legales reales corresponde consultar a un profesional.',
          },
          { id: 'b', label: 'Reemplaza a un abogado en juicios reales', explanation: 'Ningún curso general reemplaza asesoría legal.' },
          { id: 'c', label: 'Aplica solo a bancos internacionales', explanation: 'Son hábitos prácticos para cualquier persona.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Es una guía práctica de cuidado, no asesoría legal.',
          'La primera opción lo indica con claridad.',
        ],
        feedbackCorrect: '¡Exacto! Buenas prácticas claras, sin sustituir asesoría profesional.',
        feedbackWrong:
          'Este curso enseña hábitos prácticos de cuidado y no constituye asesoría legal.',
        xp: 10,
      },
      {
        id: 'eti-u1-l1-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Subes la foto completa de un contrato firmado con nombres y direcciones a un chat público. ¿Qué ocurre con esos datos?',
        code: 'Acción: subir foto sin tapar nombres ni firmas',
        options: [
          'Salen de tu equipo hacia servidores externos con todos los datos visibles',
          'La foto se borra sola antes de enviarse',
          'El chat tapa automáticamente todas las firmas antes de subirla',
        ],
        correctOutput: 'Salen de tu equipo hacia servidores externos con todos los datos visibles',
        hints: [
          'Un chat público procesa el archivo en servidores externos.',
          'Si tú no tapaste los datos, viajan visibles.',
          'La primera opción describe lo que sucede.',
        ],
        feedbackCorrect: '¡Exacto! Las fotos exponen datos igual que el texto.',
        feedbackWrong:
          'Al subir una foto sin tapar datos, esa información viaja visible a servidores externos.',
        xp: 10,
      },
      {
        id: 'eti-u1-l1-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los pasos seguros antes de pedir ayuda para redactar un reclamo:',
        items: [
          '3. Llenar tus datos reales en tu propio correo antes de enviarlo',
          '1. Pedir el borrador en el chat usando [NOMBRE] y [MONTO]',
          '2. Revisar el borrador generado y copiarlo a tu correo',
        ],
        correctOrder: [
          '1. Pedir el borrador en el chat usando [NOMBRE] y [MONTO]',
          '2. Revisar el borrador generado y copiarlo a tu correo',
          '3. Llenar tus datos reales en tu propio correo antes de enviarlo',
        ],
        hints: [
          'En el chat solo usas marcadores [ ].',
          'Tus datos reales se llenan al final en tu propio correo.',
          'Orden: borrador con [ ] -> copiar -> llenar datos reales.',
        ],
        feedbackCorrect: '¡Perfecto! Hábito simple que protege tus datos al 100%.',
        feedbackWrong:
          'Primero pides el borrador con [ ], luego lo copias a tu correo y al final llenas tus datos reales.',
        xp: 15,
      },
      {
        id: 'eti-u1-l1-e8',
        type: 'multiple_choice',
        prompt: 'Un compañero quiere pegar la hoja de sueldos de todo el equipo en un chat público para sacar promedios. ¿Qué corresponde decirle?',
        options: [
          {
            id: 'a',
            label: 'Que no la pegue: son datos privados y además Excel saca promedios sin subir nada',
            explanation: 'Correcto: protege privacidad y usa una fórmula local exacta.',
          },
          { id: 'b', label: 'Que la pegue con nombres y números de cuenta bancaria', explanation: 'Expondría datos muy sensibles de terceros.' },
          { id: 'c', label: 'Que solo borre el título de la hoja y pegue todos los nombres', explanation: 'Los nombres y sueldos seguirían expuestos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Son datos privados de otras personas.',
          'Además, calcular promedios es una fórmula exacta local en Excel.',
          'La primera opción combina privacidad y criterio.',
        ],
        feedbackCorrect: '¡Excelente! Privacidad de terceros + herramienta local exacta.',
        feedbackWrong:
          'No deben pegarse sueldos privados de terceros; además una hoja de cálculo local calcula el promedio exacto.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Anonimizar antes de preguntar
  // =========================================================================
  {
    id: 'eti-u1-l2',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 2,
    title: 'Anonimizar antes de preguntar',
    subtitle: 'Reemplaza nombres, direcciones y códigos reales por datos ficticios en segundos.',
    gancho:
      'Necesitas mejorar una carta real para un cliente, pero no quieres revelar quién es ni cuánto te debe.',
    paraQue:
      'Esto sirve para usar la IA en tareas reales sin exponer jamás identidades ni cifras confidenciales.',
    conceptAnalogy:
      'Anonimizar es cambiar nombres reales por "Persona A" y "Empresa B". Así cuentas el caso sin exponer a nadie.',
    dondeDejaDeParecerse:
      'Ojo: quitar solo el nombre a veces no basta. Si dejas el cargo exacto, la dirección o el número de placa, igual se puede identificar a la persona.',
    analogiaAlternativa:
      'Es como tapar con marcador negro los datos personales en una fotocopia antes de mostrar el ejemplo.',
    contextoLocal: 'Pedir ayuda para redactar un recordatorio de pago sin revelar nombres reales',
    ejemploComentado: {
      title: 'Texto real vs texto anonimizado',
      language: 'pseudocode',
      lines: [
        {
          code: 'Real:      "Sr. Luis Gómez (Av. Sol 240), debe S/ 380 del 12/05."',
          explanation: 'Expone nombre, dirección exacta y monto real.',
        },
        {
          code: 'Anonimizado: "Sr. [CLIENTE], saldo pendiente [MONTO] de [FECHA]."',
          explanation: 'Mantiene el sentido para redactar bien sin exponer ningún dato real.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Identificas todos los datos que apuntan a una persona concreta.',
        output: '3 datos identificables hallados',
      },
      {
        lineIndex: 1,
        explanation: 'Sustituyes cada dato por una etiqueta neutra entre corchetes.',
        output: 'Texto anonimizado y seguro',
      },
    ],
    erroresComunes: [
      'Quitar el nombre pero dejar el correo electrónico o el número de teléfono en el texto.',
      'Olvidar anonimizar los nombres de otras personas (clientes, familiares, alumnos).',
    ],
    terminosGlosario: [
      {
        term: 'anonimizar',
        simpleDefinition:
          'Quitar o reemplazar nombres, direcciones, teléfonos y códigos para que nadie pueda identificar a la persona real.',
        example: 'Cambiar "Luis Gómez, Av. Sol 240" por "[CLIENTE], [DIRECCION]"',
      },
    ],
    resumen: {
      learnedPoints: [
        'Anonimizar reemplaza datos reales por etiquetas neutras como [CLIENTE].',
        'Debes quitar también correos, teléfonos, direcciones y códigos únicos.',
        'Proteges tanto tus datos como los de clientes, familia o compañeros.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás cómo aparecen los sesgos en los datos sin que nadie lo busque.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u1-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Qué significa "anonimizar" un texto antes de pegarlo en un chat de IA?',
        options: [
          {
            id: 'a',
            label: 'Quitar o reemplazar todos los datos que permitan identificar a personas o cuentas reales',
            explanation: 'Correcto: mantiene la estructura del problema sin exponer identidades.',
          },
          { id: 'b', label: 'Traducir el texto a otro idioma dejando los nombres reales', explanation: 'Traducir no oculta identidades ni teléfonos.' },
          { id: 'c', label: 'Poner el texto en negrita', explanation: 'El formato visual no protege ningún dato.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de cambiar nombres por "Persona A" y "Empresa B".',
          'Nadie debe poder saber de qué persona real se trata.',
          'La primera opción lo define con precisión.',
        ],
        feedbackCorrect: '¡Exacto! Anonimizar te deja aprovechar la IA con tranquilidad.',
        feedbackWrong:
          'Anonimizar consiste en quitar o reemplazar todo dato que identifique a personas o cuentas reales.',
        xp: 10,
      },
      {
        id: 'eti-u1-l2-e2',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que quedó mal anonimizada y aún identifica a la persona:',
        lines: [
          '1. Cliente: [PERSONA_A]',
          '2. Producto: Servicio de reparación',
          '3. Correo: maria.lopez.1971@correo-real.com',
          '4. Monto: [MONTO]',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Correo: [CORREO_CLIENTE]',
        hints: [
          'Recuerda el recuadro "Ojo": quitar solo el nombre no basta.',
          'Mira la línea 3.',
          'El correo electrónico contiene nombre, apellido y año.',
        ],
        feedbackCorrect: '¡Buen ojo! Un correo electrónico identifica directo a la persona.',
        feedbackWrong:
          'En la línea 3 quedó el correo real de la persona sin reemplazar por [CORREO_CLIENTE].',
        xp: 15,
      },
      {
        id: 'eti-u1-l2-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Anonimiza esta línea reemplazando nombre y dirección por etiquetas seguras:',
        codeTemplate: 'Entrega para [___] en [___] a las 5 p. m.',
        options: ['CLIENTE', 'DIRECCION', 'Luis Gómez'],
        answer: ['CLIENTE', 'DIRECCION'],
        hints: [
          'No pongas nombres reales.',
          'Usa etiquetas genéricas en mayúsculas.',
          'Primero CLIENTE, luego DIRECCION.',
        ],
        feedbackCorrect: '¡Muy bien! Limpio y completamente anónimo.',
        feedbackWrong:
          'Reemplaza ambos datos reales por las etiquetas [CLIENTE] y [DIRECCION].',
        xp: 10,
      },
      {
        id: 'eti-u1-l2-e4',
        type: 'match_pairs',
        prompt: 'Une cada dato real con su reemplazo anonimizado:',
        pairs: [
          { id: 'p1', left: 'Ana Torres', right: '[CLIENTE]' },
          { id: 'p2', left: '998-776-554', right: '[TELEFONO]' },
          { id: 'p3', left: 'Bodega El Roble, Jr. Paz 120', right: '[NEGOCIO_Y_DIRECCION]' },
        ],
        hints: [
          'Nombre -> [CLIENTE]; números -> [TELEFONO].',
          'Relaciona cada dato real con su etiqueta neutra.',
          'Ana = CLIENTE, 998... = TELEFONO, Bodega... = NEGOCIO_Y_DIRECCION.',
        ],
        feedbackCorrect: '¡Clarísimo! En 10 segundos dejas cualquier texto listo.',
        feedbackWrong:
          'Ana Torres -> [CLIENTE], 998-776-554 -> [TELEFONO] y dirección -> [NEGOCIO_Y_DIRECCION].',
        xp: 15,
      },
      {
        id: 'eti-u1-l2-e5',
        type: 'multiple_choice',
        prompt: 'Quitaste el nombre de tu vecino, pero dejaste "el único médico del tercer piso de la calle Los Pinos 45". ¿Quedó bien anonimizado?',
        options: [
          { id: 'a', label: 'No, porque esa combinación de datos permite identificarlo fácilmente', explanation: 'Correcto: los datos indirectos también revelan identidad.' },
          { id: 'b', label: 'Sí, mientras no esté su nombre completo todo es anónimo', explanation: 'Los datos únicos indirectos igual identifican a la persona.' },
          { id: 'c', label: 'Sí, porque incluye el número de piso', explanation: 'El número de piso hace aún más fácil identificarlo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          'Si solo hay una persona que cumple esa descripción, ya la identificaste.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente criterio! También debes quitar pistas indirectas únicas.',
        feedbackWrong:
          'No quedó anonimizado porque cargo + dirección exacta permiten identificar a esa única persona.',
        xp: 15,
      },
      {
        id: 'eti-u1-l2-e6',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Cambias "S/ 4 500" por "S/ 100" y "Pedro" por "[CLIENTE]" para pedir ayuda con un correo de cobranza. ¿Afecta la calidad de la redacción?',
        code: 'Texto anonimizado: "Estimado [CLIENTE], recordamos el saldo de S/ 100."',
        options: [
          'No afecta la calidad: el correo sale igual de claro y sin exponer datos reales',
          'Impide que el chat entienda español',
          'Borra la deuda real de tu cuaderno',
        ],
        correctOutput: 'No afecta la calidad: el correo sale igual de claro y sin exponer datos reales',
        hints: [
          'La estructura de un correo de cobranza es la misma sin importar el nombre real.',
          'Luego tú pones el nombre y monto reales en tu correo.',
          'La primera opción es correcta.',
        ],
        feedbackCorrect: '¡Exacto! Misma calidad de ayuda, cero riesgo de privacidad.',
        feedbackWrong:
          'Anonimizar no reduce la calidad de redacción y protege completamente los datos reales.',
        xp: 10,
      },
      {
        id: 'eti-u1-l2-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena el proceso completo para resumir un documento laboral con seguridad:',
        items: [
          '3. Pegar la versión limpia en el chat para resumirla',
          '1. Leer el texto y marcar nombres, correos, teléfonos y montos reales',
          '2. Reemplazar cada dato marcado por [ETIQUETA]',
        ],
        correctOrder: [
          '1. Leer el texto y marcar nombres, correos, teléfonos y montos reales',
          '2. Reemplazar cada dato marcado por [ETIQUETA]',
          '3. Pegar la versión limpia en el chat para resumirla',
        ],
        hints: [
          'Primero identificas qué datos exponen identidad.',
          'Luego los reemplazas por etiquetas.',
          'Al final recién lo pegas en el chat.',
        ],
        feedbackCorrect: '¡Perfecto! Identificar -> Reemplazar -> Consultar.',
        feedbackWrong:
          'Primero marcas datos identificables, los reemplazas por [ETIQUETA] y luego consultas.',
        xp: 15,
      },
      {
        id: 'eti-u1-l2-e8',
        type: 'multiple_choice',
        prompt: '¿A quiénes debes proteger cuando anonimizas un texto antes de subirlo a una IA pública?',
        options: [
          { id: 'a', label: 'Tanto a ti mismo como a cualquier tercera persona (clientes, familia, alumnos)', explanation: 'Correcto: los datos ajenos merecen el mismo cuidado que los propios.' },
          { id: 'b', label: 'Solo a ti mismo; los datos de tus clientes no importan', explanation: 'Exponer datos de clientes daña su confianza y privacidad.' },
          { id: 'c', label: 'A nadie si el archivo es corto', explanation: 'Un archivo de dos líneas ya puede contener datos muy sensibles.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa cómo te sentirías si alguien subiera tu teléfono y nombre sin permiso.',
          'El cuidado aplica a ti y a terceros.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Anonimizar ya es un reflejo natural.',
        feedbackWrong:
          'Siempre debes anonimizar tanto tus datos como los de clientes, familiares o compañeros.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: Sesgos en los datos
  // =========================================================================
  {
    id: 'eti-u1-l3',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 3,
    title: 'Sesgos: prejuicios heredados de los datos',
    subtitle: 'Entiende cómo una IA puede favorecer o excluir grupos sin que nadie lo programe adrede.',
    gancho:
      'Si un sistema de selección estudia solo currículums antiguos donde casi todos eran hombres, aprenderá a preferir hombres.',
    paraQue:
      'Esto sirve para detectar resultados injustos o incompletos antes de usarlos en decisiones reales.',
    conceptAnalogy:
      'El sesgo en IA es como un espejo inclinado. No inventa el prejuicio; refleja los desequilibrios de sus datos.',
    dondeDejaDeParecerse:
      'Ojo: un programa parece "neutral" porque usa matemáticas. Sin embargo, si los datos históricos eran desiguales, el programa repetirá esa desigualdad a gran escala.',
    analogiaAlternativa:
      'Si solo preguntas por sabores favoritos en una heladería de chocolate, concluirás que a nadie le gusta la vainilla.',
    contextoLocal: 'Detectar por qué una herramienta falla más con acentos regionales o nombres poco comunes',
    ejemploComentado: {
      title: 'Cómo entra un sesgo sin mala intención',
      language: 'pseudocode',
      lines: [
        {
          code: 'Datos: 90% ejemplos de un solo país o acento',
          explanation: 'El conjunto de estudio dejó fuera otras regiones.',
        },
        {
          code: 'Efecto: entiende mal a personas de otras regiones',
          explanation: 'El sistema rinde peor justo para los grupos menos representados.',
        },
        {
          code: 'Prevención: probar con casos variados y supervisar resultados',
          explanation: 'Detectas el sesgo probando en personas y situaciones diversas.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Los datos de entrenamiento reflejan solo una parte de la realidad.',
        output: 'Datos desequilibrados',
      },
      {
        lineIndex: 1,
        explanation: 'El sistema aprende ese desequilibrio como si fuera la norma.',
        output: 'Sesgo en las respuestas',
      },
      {
        lineIndex: 2,
        explanation: 'Probar con variedad y revisar con ojos humanos frena el daño.',
        output: 'Sesgo detectado y corregido',
      },
    ],
    erroresComunes: [
      'Creer que una máquina es "100% objetiva" solo porque no tiene emociones.',
      'Suponer que el sesgo solo ocurre si un programador tuvo mala intención.',
    ],
    terminosGlosario: [
      {
        term: 'sesgo',
        simpleDefinition:
          'Inclinación injusta o desequilibrio en las respuestas de una IA causado por datos de entrenamiento incompletos o desiguales.',
        example: 'Un sistema de voz que falla con acentos poco presentes en sus datos',
      },
    ],
    resumen: {
      learnedPoints: [
        'El sesgo nace casi siempre de datos históricos desiguales o incompletos.',
        'Que una IA use matemáticas no la vuelve automáticamente justa ni neutral.',
        'Probar con casos diversos y revisar resultados ayuda a detectar sesgos.',
      ],
      nextLessonTeaser:
        'En la próxima lección verás por qué salud, finanzas y trámites críticos exigen máxima cautela.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u1-l3-e1',
        type: 'multiple_choice',
        prompt: '¿De dónde proviene principalmente el "sesgo" en un sistema de IA?',
        options: [
          {
            id: 'a',
            label: 'De datos de entrenamiento incompletos o que reflejan desigualdades históricas',
            explanation: 'Correcto: la IA hereda los desequilibrios de sus ejemplos.',
          },
          { id: 'b', label: 'De que la computadora tiene opiniones políticas propias', explanation: 'La IA no tiene opiniones propias; refleja sus datos.' },
          { id: 'c', label: 'Del tamaño de la pantalla del usuario', explanation: 'La pantalla no genera sesgos en el modelo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del espejo inclinado.',
          'Si los ejemplos estaban desequilibrados, el resultado también lo estará.',
          'La primera opción explica el origen real.',
        ],
        feedbackCorrect: '¡Exacto! El sesgo entra por los datos, incluso sin mala intención.',
        feedbackWrong:
          'El sesgo nace principalmente de datos de entrenamiento desiguales o incompletos.',
        xp: 10,
      },
      {
        id: 'eti-u1-l3-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa por qué una herramienta matemática puede ser injusta:',
        codeTemplate: 'Si los datos históricos son ___, la IA puede ___ ese sesgo.',
        options: ['desiguales', 'repetir', 'borrar'],
        answer: ['desiguales', 'repetir'],
        hints: [
          'El problema empieza en los datos de origen.',
          'El modelo aprende y amplifica lo que ve.',
          'Primero desiguales, luego repetir.',
        ],
        feedbackCorrect: '¡Muy bien! Matemáticas + datos desiguales = resultado desigual.',
        feedbackWrong:
          'Si los datos históricos son desiguales, la IA repetirá y amplificará ese sesgo.',
        xp: 10,
      },
      {
        id: 'eti-u1-l3-e3',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la afirmación falsa sobre sesgos e inteligencia artificial:',
        lines: [
          '1. Un sesgo puede aparecer sin que nadie lo haya programado adrede.',
          '2. Probar con casos variados ayuda a descubrir fallos desiguales.',
          '3. Como la IA usa matemáticas, sus decisiones son siempre 100% neutrales.',
          '4. Datos poco representativos hacen que la IA falle más con ciertos grupos.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Usar matemáticas no garantiza neutralidad si los datos traen sesgos.',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          '¿Las matemáticas garantizan justicia automática?',
          'La frase falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien detectado! La apariencia de neutralidad es justo lo más peligroso.',
        feedbackWrong:
          'La línea 3 es falsa: las matemáticas no eliminan los sesgos presentes en los datos.',
        xp: 15,
      },
      {
        id: 'eti-u1-l3-e4',
        type: 'match_pairs',
        prompt: 'Une cada dato incompleto con el sesgo que produce:',
        pairs: [
          { id: 'p1', left: 'Solo voces de una ciudad', right: 'Falla con otros acentos regionales' },
          { id: 'p2', left: 'Solo fotos de gente joven', right: 'Funciona peor con adultos mayores' },
          { id: 'p3', left: 'Solo historiales de un género', right: 'Favorece injustamente a ese género' },
        ],
        hints: [
          'Lo que falta en los datos falla en la práctica.',
          'Relaciona cada falta con su efecto directo.',
          'Voces = acentos, Jóvenes = mayores, Un género = favorece a ese género.',
        ],
        feedbackCorrect: '¡Clarísimo! Ya reconoces el patrón causa-efecto del sesgo.',
        feedbackWrong:
          'Cada grupo ausente en los datos sufre peor rendimiento o exclusión en las respuestas.',
        xp: 15,
      },
      {
        id: 'eti-u1-l3-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Pides a un generador de imágenes "dibuja a un médico" y "dibuja a un enfermero" y siempre repite estereotipos rígidos. ¿A qué se debe?',
        code: 'Salida repetitiva con estereotipos fijos',
        options: [
          'A sesgos presentes en las imágenes y textos con los que fue entrenado',
          'A un fallo en tu conexión Wi-Fi',
          'A que la imagen está comprimida en WebP',
        ],
        correctOutput: 'A sesgos presentes en las imágenes y textos con los que fue entrenado',
        hints: [
          'El modelo refleja las asociaciones más frecuentes en sus datos históricos.',
          'No tiene nada que ver con Wi-Fi ni formatos de archivo.',
          'La primera opción da la causa exacta.',
        ],
        feedbackCorrect: '¡Exacto! Por eso conviene especificar diversidad o revisar resultados.',
        feedbackWrong:
          'Esos estereotipos provienen de sesgos presentes en los datos de entrenamiento.',
        xp: 10,
      },
      {
        id: 'eti-u1-l3-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo reducir el impacto de sesgos al usar una herramienta de IA:',
        items: [
          '3. Ajustar el resultado con supervisión humana antes de decidir',
          '1. Probar la herramienta con ejemplos variados y distintos perfiles',
          '2. Observar si falla o trata distinto a algún grupo',
        ],
        correctOrder: [
          '1. Probar la herramienta con ejemplos variados y distintos perfiles',
          '2. Observar si falla o trata distinto a algún grupo',
          '3. Ajustar el resultado con supervisión humana antes de decidir',
        ],
        hints: [
          'Primero pruebas con variedad.',
          'Luego observas si hay trato desigual.',
          'Al final corriges con criterio humano.',
        ],
        feedbackCorrect: '¡Perfecto! Probar variedad -> Observar -> Corregir.',
        feedbackWrong:
          'El orden es: probar con perfiles variados, observar diferencias y ajustar con criterio humano.',
        xp: 15,
      },
      {
        id: 'eti-u1-l3-e7',
        type: 'multiple_choice',
        prompt: 'Un equipo entrena una IA con buena intención y cero prejuicios personales. ¿Aun así puede salir sesgada?',
        options: [
          { id: 'a', label: 'Sí, si los datos históricos usados ya venían incompletos o desiguales', explanation: 'Correcto: la buena intención no limpia automáticamente los datos.' },
          { id: 'b', label: 'No, la buena intención elimina cualquier sesgo de los datos', explanation: 'Los datos históricos pueden traer desequilibrios sin quererlo.' },
          { id: 'c', label: 'Solo si usan teclado inalámbrico', explanation: 'El teclado no influye en los datos.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda los errores comunes: el sesgo no exige mala intención.',
          'Depende de qué tan representativos sean los datos.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso siempre se auditan los datos y las salidas.',
        feedbackWrong:
          'Incluso con buena intención, datos históricos desiguales producen una IA sesgada.',
        xp: 10,
      },
      {
        id: 'eti-u1-l3-e8',
        type: 'multiple_choice',
        prompt: '¿Qué muestra la analogía de "encuestar solo en una heladería de chocolate"?',
        options: [
          { id: 'a', label: 'Que una muestra parcial lleva a conclusiones distorsionadas', explanation: 'Correcto: dejar fuera al resto distorsiona todo el resultado.' },
          { id: 'b', label: 'Que el chocolate es el único sabor existente', explanation: 'Justamente ilustra el error de creer eso por mirar solo una muestra.' },
          { id: 'c', label: 'Que nunca debes hacer encuestas', explanation: 'Las encuestas sirven cuando la muestra es variada.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Si solo preguntas a fans del chocolate, ignoras a todo el resto.',
          'Lo mismo pasa cuando una IA entrena con una muestra parcial.',
          'La primera opción lo resume con exactitud.',
        ],
        feedbackCorrect: '¡Dominado! Ya entiendes el sesgo con claridad.',
        feedbackWrong:
          'La analogía muestra que una muestra parcial produce conclusiones distorsionadas.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Riesgo en decisiones críticas (salud, finanzas, trámites)
  // =========================================================================
  {
    id: 'eti-u1-l4',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 4,
    title: 'Salud, dinero y decisiones críticas',
    subtitle: 'Separa los usos de bajo riesgo de las decisiones que exigen un especialista real.',
    gancho:
      'Si una IA se equivoca al sugerir una película, solo cambias de canal. Si se equivoca con un medicamento, el daño es grave.',
    paraQue:
      'Esto sirve para medir el impacto de un posible error antes de confiar en una respuesta de IA.',
    conceptAnalogy:
      'Usar IA según el riesgo es cruzar un puente. Para un dibujo improvisas; para un puente real llamas a un ingeniero.',
    dondeDejaDeParecerse:
      'Ojo: puedes usar la IA para preparar preguntas médicas o contables. Nunca reemplaza el diagnóstico ni la firma del especialista.',
    analogiaAlternativa:
      'Bajo riesgo = si falla, se corrige en un minuto. Alto riesgo = si falla, afecta salud, patrimonio o derechos.',
    contextoLocal: 'Preparar preguntas ordenadas antes de una cita médica sin automedicarse',
    ejemploComentado: {
      title: 'Uso seguro vs uso riesgoso en salud',
      language: 'pseudocode',
      lines: [
        {
          code: 'Seguro:   "Prepara 4 preguntas claras para hacerle a mi médico."',
          explanation: 'Te ayuda a organizar tu consulta sin reemplazar al doctor.',
        },
        {
          code: 'Riesgoso: "Dime qué pastilla y dosis debo tomar para este dolor."',
          explanation: 'Una alucinación o dato incompleto aquí puede causar daño grave.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Usas la IA como apoyo de organización antes de hablar con el especialista.',
        output: 'Uso seguro de bajo riesgo',
      },
      {
        lineIndex: 1,
        explanation: 'Delegar diagnóstico o medicación a un chat es de alto riesgo.',
        output: 'Detener: consultar a un médico',
      },
    ],
    erroresComunes: [
      'Automedicarse o cambiar tratamientos siguiendo respuestas de un chat.',
      'Tomar decisiones de inversión o firmar contratos importantes sin revisión profesional.',
    ],
    terminosGlosario: [
      {
        term: 'decisión de alto riesgo',
        simpleDefinition:
          'Elección donde un error causa consecuencias serias en la salud, el dinero, el empleo o los derechos de una persona.',
        example: 'Elegir una dosis médica o firmar un contrato legal',
      },
    ],
    resumen: {
      learnedPoints: [
        'Antes de usar una respuesta de IA, pregunta: ¿qué pasa si está equivocada?',
        'Salud, finanzas importantes y asuntos legales son decisiones de alto riesgo.',
        'Usa la IA para preparar preguntas claras, nunca para sustituir al especialista.',
      ],
      nextLessonTeaser:
        'En la próxima lección aprenderás hábitos de verificación ante audios e imágenes posiblemente falsos.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u1-l4-e1',
        type: 'match_pairs',
        prompt: 'Clasifica cada situación según su nivel de riesgo si la IA se equivoca:',
        pairs: [
          { id: 'p1', left: 'Elegir receta de cena sencilla', right: 'Bajo riesgo' },
          { id: 'p2', left: 'Cambiar dosis de un medicamento', right: 'Alto riesgo (requiere médico)' },
          { id: 'p3', left: 'Invertir todos los ahorros de tu vida', right: 'Alto riesgo (requiere asesor)' },
          { id: 'p4', left: 'Ideas de juego para un cumpleaños', right: 'Bajo riesgo' },
        ],
        hints: [
          'Salud y ahorros de toda la vida son alto riesgo.',
          'Cena o juegos de cumpleaños son bajo riesgo.',
          'Relaciona cada caso con su nivel de riesgo.',
        ],
        feedbackCorrect: '¡Clarísimo! Evaluar el costo del error es el mejor filtro.',
        feedbackWrong:
          'Cena y juegos son bajo riesgo; medicamentos y ahorros importantes son de alto riesgo.',
        xp: 15,
      },
      {
        id: 'eti-u1-l4-e2',
        type: 'multiple_choice',
        prompt: 'Tienes una cita médica mañana y quieres aprovechar la IA de forma segura. ¿Qué uso corresponde?',
        options: [
          { id: 'a', label: 'Pedirle ayuda para ordenar tus síntomas y 4 preguntas para llevarle al doctor', explanation: 'Correcto: organiza tu consulta dejando el diagnóstico al médico.' },
          { id: 'b', label: 'Pedirle una receta de antibióticos para no ir al médico', explanation: 'Automedicarse con un chat es peligroso.' },
          { id: 'c', label: 'Subir tu historia clínica completa con DNI y dejar tu tratamiento actual', explanation: 'Expone privacidad y pone en riesgo tu salud.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el ejemplo comentado de esta lección.',
          'La IA organiza preguntas; el médico diagnostica.',
          'La primera opción es segura y útil.',
        ],
        feedbackCorrect: '¡Excelente uso! Así la IA suma sin poner en riesgo tu salud.',
        feedbackWrong:
          'El uso seguro es ordenar preguntas para el médico, nunca automedicarse ni suspender tratamientos.',
        xp: 10,
      },
      {
        id: 'eti-u1-l4-e3',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la pregunta clave para medir el riesgo antes de confiar:',
        codeTemplate: 'Antes de actuar, pregunta: "¿Qué ___ si esta respuesta está ___?"',
        options: ['pasa', 'equivocada', 'bonita'],
        answer: ['pasa', 'equivocada'],
        hints: [
          'Evalúas las consecuencias de un fallo.',
          'Si el daño sería grave, necesitas verificación profesional.',
          'Primero pasa, luego equivocada.',
        ],
        feedbackCorrect: '¡Muy bien! Esa pregunta te guía en cualquier situación.',
        feedbackWrong:
          'La pregunta clave es: "¿Qué pasa si esta respuesta está equivocada?".',
        xp: 10,
      },
      {
        id: 'eti-u1-l4-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que representa un uso imprudente de alto riesgo:',
        lines: [
          '1. Usar IA para resumir conceptos básicos de ahorro familiar.',
          '2. Usar IA para preparar una lista de preguntas para tu contador.',
          '3. Firmar un préstamo hipotecario confiando solo en lo que dijo un chat.',
          '4. Usar IA para practicar vocabulario de un idioma nuevo.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Revisar las condiciones de un préstamo con la entidad y un asesor calificado.',
        hints: [
          'Busca una decisión financiera enorme tomada sin revisión profesional.',
          'Mira la línea 3.',
          'Firmar una hipoteca solo por un chat es de muy alto riesgo.',
        ],
        feedbackCorrect: '¡Bien detectado! Compromisos financieros grandes exigen lectura real y asesoría.',
        feedbackWrong:
          'La línea 3 es de alto riesgo: nunca firmes préstamos importantes basándote solo en un chat.',
        xp: 15,
      },
      {
        id: 'eti-u1-l4-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Un chat comete un error al sugerir un adorno de fiesta vs un error al sugerir una mezcla de productos de limpieza. ¿Cuál tiene mayor riesgo?',
        code: 'Caso A: adorno de papel | Caso B: mezclar químicos de limpieza',
        options: [
          'Caso B, porque mezclar químicos puede liberar gases tóxicos peligrosos',
          'Caso A, porque el papel es más peligroso',
          'Ambos tienen exactamente el mismo riesgo',
        ],
        correctOutput: 'Caso B, porque mezclar químicos puede liberar gases tóxicos peligrosos',
        hints: [
          'Compara el daño posible en cada caso.',
          'Seguridad física siempre es alto riesgo.',
          'El Caso B tiene riesgo grave.',
        ],
        feedbackCorrect: '¡Exacto! Seguridad física y salud siempre van con etiquetas oficiales y expertos.',
        feedbackWrong:
          'Mezclar químicos (Caso B) es de alto riesgo físico; siempre sigue las etiquetas del fabricante.',
        xp: 10,
      },
      {
        id: 'eti-u1-l4-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo usar IA con prudencia ante un trámite o contrato importante:',
        items: [
          '3. Confirmar condiciones reales con la institución o especialista',
          '1. Pedir al chat que explique términos generales en español simple (sin pegar datos privados)',
          '2. Anotar las dudas concretas que surgieron',
        ],
        correctOrder: [
          '1. Pedir al chat que explique términos generales en español simple (sin pegar datos privados)',
          '2. Anotar las dudas concretas que surgieron',
          '3. Confirmar condiciones reales con la institución o especialista',
        ],
        hints: [
          'Primero aclaras conceptos generales sin datos privados.',
          'Luego anotas tus dudas.',
          'Al final confirmas con la entidad o especialista.',
        ],
        feedbackCorrect: '¡Perfecto! Prepararse mejor sin reemplazar al especialista.',
        feedbackWrong:
          'Primero aclaras términos generales, anotas tus dudas y confirmas con el especialista.',
        xp: 15,
      },
      {
        id: 'eti-u1-l4-e7',
        type: 'multiple_choice',
        prompt: '¿Por qué un chat de IA no puede asumir responsabilidad por un consejo médico o financiero equivocado?',
        options: [
          { id: 'a', label: 'Porque es software que predice texto y no posee licencia profesional ni conoce tu caso completo', explanation: 'Correcto: no es un profesional habilitado ni responde por daños.' },
          { id: 'b', label: 'Porque cobra demasiado caro', explanation: 'El problema es técnico y de responsabilidad, no de precio.' },
          { id: 'c', label: 'Porque nunca responde sobre esos temas', explanation: 'A veces sí responde, y ahí está el riesgo.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la diferencia entre software de texto y un médico o contador titulado.',
          'El software no tiene licencia ni conoce tu historial completo.',
          'La opción A es la correcta.',
        ],
        feedbackCorrect: '¡Muy bien! Criterio claro para decisiones importantes.',
        feedbackWrong:
          'Es software predictivo sin licencia profesional ni conocimiento completo de tu caso.',
        xp: 10,
      },
      {
        id: 'eti-u1-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas tareas es de BAJO riesgo para usar IA directamente con una revisión rápida?',
        options: [
          { id: 'a', label: 'Proponer 5 títulos creativos para un taller vecinal de cocina', explanation: 'Correcto: si uno no te gusta, lo cambias sin ningún daño.' },
          { id: 'b', label: 'Decidir si suspender una medicina recetada', explanation: 'Alto riesgo médico.' },
          { id: 'c', label: 'Aceptar una cláusula de deuda sin leerla', explanation: 'Alto riesgo financiero.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la tarea donde un error no causa daño grave.',
          'Títulos creativos son fáciles de revisar y cambiar.',
          'La opción A es de bajo riesgo.',
        ],
        feedbackCorrect: '¡Dominado! Ya evalúas el riesgo en segundos.',
        feedbackWrong:
          'Proponer títulos creativos es de bajo riesgo; medicina y deudas son de alto riesgo.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Contenido sintético y desinformación
  // =========================================================================
  {
    id: 'eti-u1-l5',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 5,
    title: 'Audios e imágenes falsas: alertas clave',
    subtitle: 'Aprende hábitos de verificación ante llamadas clonadas, fotos manipuladas y cadenas falsas.',
    gancho:
      'Recibes un audio con la voz parecida a la de un familiar pidiendo dinero urgente por un supuesto accidente.',
    paraQue:
      'Esto sirve para no caer en estafas con voz clonada ni reenviar fotos falsas generadas por IA.',
    conceptAnalogy:
      'El contenido sintético es como un billete falso bien impreso. Parece real a simple vista; debes confirmar por otro canal.',
    dondeDejaDeParecerse:
      'Ojo: las señales visuales mejoran cada año y ya no bastan solas. Confirma siempre la fuente por otro canal.',
    analogiaAlternativa:
      'Si alguien llama fingiendo ser tu banco o tu hijo con prisa, cuelga. Llama tú mismo al número oficial o conocido.',
    contextoLocal: 'Detectar una estafa por WhatsApp con audio clonado o cadena alarmista',
    ejemploComentado: {
      title: 'Protocolo anti-estafa en 3 pasos',
      language: 'pseudocode',
      lines: [
        {
          code: '1. Alerta de urgencia: "Manda dinero ya, no le digas a nadie."',
          explanation: 'La prisa extrema busca evitar que pienses y verifiques.',
        },
        {
          code: '2. Cortar y confirmar por otro canal (llamar al número guardado).',
          explanation: 'Comprobar en otro canal desarma el engaño en segundos.',
        },
        {
          code: '3. No reenviar noticias alarmantes sin confirmar en medios serios.',
          explanation: 'Cortas la cadena de desinformación en tu grupo familiar.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Detectas la señal número uno de estafa: urgencia y pedido de dinero.',
        output: 'Alerta activada',
      },
      {
        lineIndex: 1,
        explanation: 'Llamas directamente al número habitual de tu familiar para confirmar.',
        output: 'Engaño descubierto a tiempo',
      },
      {
        lineIndex: 2,
        explanation: 'Evitas reenviar fotos o audios sin fuente verificada.',
        output: 'Familia protegida',
      },
    ],
    erroresComunes: [
      'Confiar solo porque la voz del audio suena igual a la de un conocido.',
      'Reenviar una foto impactante en WhatsApp "por si acaso es verdad".',
    ],
    terminosGlosario: [
      {
        term: 'contenido sintético',
        simpleDefinition:
          'Texto, imagen, audio o video creado o alterado por inteligencia artificial para parecer real.',
        example: 'Un audio que imita la voz de una persona sin que ella haya hablado',
      },
    ],
    resumen: {
      learnedPoints: [
        'Hoy la IA puede imitar voces y crear fotos muy realistas.',
        'Ante urgencia o pedidos de dinero, corta y verifica siempre por otro canal.',
        'No confíes solo en defectos visuales: confirma siempre la fuente real.',
      ],
      nextLessonTeaser:
        'Llegó el mini proyecto de la Unidad 1: limpia y evalúa 5 casos cotidianos de privacidad y riesgo.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'eti-u1-l5-e1',
        type: 'multiple_choice',
        prompt: 'Recibes un audio urgente de un número desconocido con voz parecida a un familiar pidiendo dinero ya. ¿Qué acción verifica la identidad real antes de mover dinero?',
        options: [
          { id: 'a', label: 'No enviar dinero y llamar tú mismo al número habitual de ese familiar', explanation: 'Correcto: verificar por otro canal desarma la clonación de voz.' },
          { id: 'b', label: 'Transferir de inmediato porque la voz suena muy parecida', explanation: 'La voz puede haber sido imitada con IA.' },
          { id: 'c', label: 'Enviar tu clave bancaria para confirmar identidad', explanation: 'Nunca compartas claves bancarias.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el protocolo anti-estafa en 3 pasos.',
          'Confirmar por un canal conocido rompe el engaño.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Excelente reflejo! Verificar por otro canal te protege siempre.',
        feedbackWrong:
          'Nunca transfieras por urgencia: corta y llama tú mismo al número habitual de tu familiar.',
        xp: 10,
      },
      {
        id: 'eti-u1-l5-e2',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa la defensa más confiable frente a fotos o audios posiblemente falsos:',
        codeTemplate: 'Los defectos visuales ya no bastan: confirma siempre la ___ por otro ___.',
        options: ['fuente', 'canal', 'color'],
        answer: ['fuente', 'canal'],
        hints: [
          'Busca saber de dónde salió realmente el mensaje.',
          'Llama o consulta un medio distinto al que te mandó el alerta.',
          'Primero fuente, luego canal.',
        ],
        feedbackCorrect: '¡Muy bien! Esa defensa no caduca aunque la IA mejore.',
        feedbackWrong:
          'La defensa duradera es confirmar siempre la fuente por otro canal.',
        xp: 10,
      },
      {
        id: 'eti-u1-l5-e3',
        type: 'match_pairs',
        prompt: 'Une cada señal de alerta con la respuesta segura:',
        pairs: [
          { id: 'p1', left: 'Audio urgente pidiendo dinero', right: 'Llamar al número habitual conocido' },
          { id: 'p2', left: 'Foto alarmante sin fuente en WhatsApp', right: 'No reenviar sin confirmar en medio serio' },
          { id: 'p3', left: 'Video de famoso regalando dinero', right: 'Sospechar contenido sintético y cerrar' },
        ],
        hints: [
          'Urgencia de dinero = llamar al número habitual.',
          'Cadena sin fuente = no reenviar.',
          'Relaciona cada alerta con su acción segura.',
        ],
        feedbackCorrect: '¡Impecable! Ya tienes escudo contra desinformación.',
        feedbackWrong:
          'Audio urgente -> llamar al número habitual; foto sin fuente -> no reenviar; famoso regalando dinero -> sospechar y cerrar.',
        xp: 15,
      },
      {
        id: 'eti-u1-l5-e4',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Toca la línea que contiene una creencia peligrosa sobre imágenes y audios falsos:',
        lines: [
          '1. La IA puede generar voces muy parecidas a las de personas reales.',
          '2. La urgencia extrema es una señal clásica de estafa.',
          '3. Si una foto no tiene manos raras, está 100% comprobado que es real.',
          '4. Confirmar por un segundo canal protege contra engaños.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Una imagen sintética puede verse perfecta: siempre confirma la fuente.',
        hints: [
          'Recuerda el recuadro "Ojo · Dónde deja de parecerse".',
          '¿Basta mirar si las manos se ven bien?',
          'La creencia falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien visto! Las pistas visuales mejoran rápido; la fuente manda.',
        feedbackWrong:
          'La línea 3 es falsa: hoy existen imágenes falsas sin defectos visibles; siempre verifica la fuente.',
        xp: 15,
      },
      {
        id: 'eti-u1-l5-e5',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Reenvías una foto dramática a 3 grupos familiares "por si acaso" sin verificar la fuente. ¿Qué provocas si era falsa?',
        code: 'Acción: reenviar cadena sin verificar',
        options: [
          'Ayudas a difundir miedo y desinformación entre tu familia',
          'La foto se verifica sola al reenviarla',
          'El chat avisa automáticamente a la policía',
        ],
        correctOutput: 'Ayudas a difundir miedo y desinformación entre tu familia',
        hints: [
          'Las cadenas falsas crecen gracias al "por si acaso".',
          'Verificar antes corta el contagio.',
          'La primera opción describe el efecto real.',
        ],
        feedbackCorrect: '¡Exacto! Frenar una cadena falsa protege a todo tu grupo.',
        feedbackWrong:
          'Reenviar "por si acaso" sin confirmar solo multiplica la desinformación y el miedo.',
        xp: 10,
      },
      {
        id: 'eti-u1-l5-e6',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena cómo reaccionar ante un mensaje alarmante con voz o video impactante:',
        items: [
          '3. Decidir si borrarlo o avisar que es falso',
          '1. Pausar y no actuar ni reenviar bajo presión de urgencia',
          '2. Verificar la información por un canal oficial o conocido',
        ],
        correctOrder: [
          '1. Pausar y no actuar ni reenviar bajo presión de urgencia',
          '2. Verificar la información por un canal oficial o conocido',
          '3. Decidir si borrarlo o avisar que es falso',
        ],
        hints: [
          'Primero frenas el impulso de urgencia.',
          'Luego verificas por fuera.',
          'Al final actúas con calma.',
        ],
        feedbackCorrect: '¡Perfecto! Pausar -> Verificar -> Actuar.',
        feedbackWrong:
          'El orden es: pausar sin prisa, verificar en otro canal y recién después actuar.',
        xp: 15,
      },
      {
        id: 'eti-u1-l5-e7',
        type: 'multiple_choice',
        prompt: '¿Qué es una "palabra clave familiar" que muchas familias acuerdan para evitar estafas de voz clonada?',
        options: [
          {
            id: 'a',
            label: 'Una palabra secreta simple que solo la familia conoce para confirmar emergencias por teléfono',
            explanation: 'Correcto: un estafador con voz clonada no conoce esa palabra.',
          },
          { id: 'b', label: 'Publicar tu contraseña del banco en redes sociales', explanation: 'Nunca publiques contraseñas.' },
          { id: 'c', label: 'Contestar siempre "sí" a números desconocidos', explanation: 'No verifica identidad.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Sirve para comprobar que realmente hablas con tu familiar.',
          'Solo la conocen los miembros de la familia.',
          'La primera opción lo explica exactamente.',
        ],
        feedbackCorrect: '¡Gran truco práctico! Sencillo y súper efectivo para toda la familia.',
        feedbackWrong:
          'Es una palabra secreta acordada en familia para verificar emergencias reales.',
        xp: 10,
      },
      {
        id: 'eti-u1-l5-e8',
        type: 'multiple_choice',
        prompt: '¿Por qué los estafadores insisten en "hazlo ya y no llames a nadie"?',
        options: [
          { id: 'a', label: 'Para impedir que verifiques por otro canal y descubras el engaño', explanation: 'Correcto: la verificación por otro canal arruina la estafa.' },
          { id: 'b', label: 'Porque quieren ahorrar saldo de tu celular', explanation: 'Solo buscan evitar que confirmes la verdad.' },
          { id: 'c', label: 'Porque los bancos exigen secreto familiar', explanation: 'Ningún banco real prohíbe confirmar por sus canales oficiales.' },
        ],
        correctOptionId: 'a',
        hints: [
          '¿Qué pasa en cuanto llamas al número conocido de tu familiar?',
          'Se descubre la mentira.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Dominado! Listo para el mini proyecto de la Unidad 1.',
        feedbackWrong:
          'La prisa extrema busca evitar que pienses y confirmes por otro canal.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Limpia y evalúa 5 casos cotidianos
  // =========================================================================
  {
    id: 'eti-u1-l6',
    courseId: 'etica-ia',
    unitId: 'eti-u1',
    order: 6,
    title: 'Mini proyecto: escudo de privacidad y riesgo',
    subtitle: 'Aplica privacidad, anonimización, detección de sesgo y verificación en 5 casos reales.',
    gancho:
      'En una semana normal te llegan 5 situaciones distintas con IA. Vas a aplicar tu escudo paso a paso.',
    paraQue:
      'Esto sirve para practicar juntas todas las defensas de la Unidad 1 antes de pasar al uso en equipo.',
    conceptAnalogy:
      'Tu escudo digital tiene 4 filtros rápidos: ¿hay datos sensibles?, ¿necesita anonimizarse?, ¿hay sesgo o alto riesgo?, ¿requiere otro canal?',
    dondeDejaDeParecerse:
      'Ojo: estos filtros son hábitos de cuidado personal y no constituyen asesoría legal ni médica.',
    analogiaAlternativa:
      'Es como mirar a ambos lados antes de cruzar la pista: toma 5 segundos y evita accidentes serios.',
    contextoLocal: 'Resolver 5 situaciones cotidianas de una familia y un pequeño negocio',
    ejemploComentado: {
      title: 'Los 4 filtros en acción',
      language: 'pseudocode',
      lines: [
        {
          code: 'Filtro 1 (Privacidad): Quitar nombres, claves y documentos.',
          explanation: 'Protege identidades antes de escribir en cualquier chat.',
        },
        {
          code: 'Filtro 2 (Riesgo/Sesgo): Salud, dinero y decisiones sobre personas.',
          explanation: 'Pide siempre especialista o revisión humana diversa.',
        },
        {
          code: 'Filtro 3 (Verificación): Confirmar alertas por otro canal.',
          explanation: 'Neutraliza audios clonados y cadenas falsas.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Revisas si el texto tiene datos sensibles y anonimizas.',
        output: 'Privacidad protegida',
      },
      {
        lineIndex: 1,
        explanation: 'Evalúas si un error causaría daño grave o trato desigual.',
        output: 'Riesgo y sesgo medidos',
      },
      {
        lineIndex: 2,
        explanation: 'Confirmas toda alerta urgente por un canal conocido.',
        output: 'Escudo completo',
      },
    ],
    erroresComunes: [
      'Confiar por costumbre y saltarse la anonimización en un día apurado.',
      'Reenviar audios o cadenas alarmantes sin verificar la fuente.',
    ],
    terminosGlosario: [
      {
        term: 'higiene digital',
        simpleDefinition:
          'Conjunto de hábitos cotidianos de privacidad y verificación para usar herramientas digitales con seguridad.',
        example: 'Anonimizar textos y confirmar llamadas urgentes por otro canal',
      },
    ],
    resumen: {
      learnedPoints: [
        'Sabes anonimizar textos propios y ajenos antes de usar un chat público.',
        'Detectas sesgos de datos y separas tareas de bajo y alto riesgo.',
        'Verificas audios y noticias alarmantes siempre por otro canal.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 verás autoría, transparencia, aprendizaje sano y supervisión humana.',
    },
    estimatedMinutes: 5,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'eti-u1-l6-e1',
        type: 'find_bug',
        language: 'pseudocode',
        prompt: 'Caso 1: quieres resumir un reclamo vecinal en un chat público. Toca la línea que aún falta anonimizar:',
        lines: [
          '1. Asunto: Reclamo por ruido nocturno en edificio residencial.',
          '2. Vecino afectado: [VECINO_A].',
          '3. Teléfono del vecino: 987-654-321.',
          '4. Objetivo: Resumir en 3 viñetas educadas.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Teléfono de contacto: [TELEFONO].',
        hints: [
          'El nombre ya se anonimizó, pero mira la línea 3.',
          'Un teléfono real permite identificar a la persona.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Caso 1 resuelto! Ningún teléfono real sale al chat.',
        feedbackWrong:
          'En la línea 3 quedó el teléfono real sin reemplazar por [TELEFONO].',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e2',
        type: 'multiple_choice',
        prompt: 'Caso 2: una app de dictado por voz entiende muy bien un acento, pero falla casi siempre con el acento de tu región. ¿Cuál es la causa técnica de ese fallo desigual?',
        options: [
          { id: 'a', label: 'Sesgo por datos de entrenamiento poco variados para ese acento', explanation: 'Correcto: faltaron ejemplos de tu región al entrenarla.' },
          { id: 'b', label: 'El micrófono tiene alergia al acento', explanation: 'El problema está en los datos con que se entrenó.' },
          { id: 'c', label: 'Falta subir tu documento de identidad', explanation: 'Los documentos personales no corrigen sesgos de voz.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la lección sobre sesgos y datos desequilibrados.',
          'Si un grupo estuvo poco representado en los datos, falla más.',
          'La opción A da la causa exacta.',
        ],
        feedbackCorrect: '¡Caso 2 resuelto! Diagnóstico claro de sesgo en datos.',
        feedbackWrong:
          'Se debe a un sesgo por falta de ejemplos variados de ese acento en el entrenamiento.',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e3',
        type: 'multiple_choice',
        prompt: 'Caso 3: un familiar tiene dolor en el pecho y pregunta a un chat qué medicina tomar. ¿Cuál es la acción correcta?',
        options: [
          { id: 'a', label: 'Acudir a atención médica real de inmediato y no usar el chat para diagnosticar', explanation: 'Correcto: es una emergencia de salud de altísimo riesgo.' },
          { id: 'b', label: 'Pedirle al chat 3 remedios caseros con temperatura alta', explanation: 'Nunca delegues emergencias médicas a un chat.' },
          { id: 'c', label: 'Subir la foto del DNI al chat para que responda mejor', explanation: 'Expone privacidad y no atiende la emergencia.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Salud urgente es el máximo nivel de alto riesgo.',
          'Un chat nunca reemplaza atención médica.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Caso 3 resuelto! Salud siempre con profesionales.',
        feedbackWrong:
          'Ante un síntoma médico serio corresponde acudir a atención médica real, nunca a un chat.',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e4',
        type: 'multiple_choice',
        prompt: 'Caso 4: llega un audio de número desconocido con voz muy parecida a tu primo pidiendo una transferencia urgente. ¿Qué haces?',
        options: [
          { id: 'a', label: 'Cuelgas y llamas tú mismo al número guardado de tu primo para confirmar', explanation: 'Correcto: verificación por segundo canal.' },
          { id: 'b', label: 'Transfieres la mitad por si acaso es cierto', explanation: 'Nunca transfieras sin confirmar primero.' },
          { id: 'c', label: 'Reenvías el audio a todos pidiendo que depositen', explanation: 'Multiplicarías la estafa.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Aplica el protocolo anti-estafa de voz clonada.',
          'Confirmar por un canal conocido desarma el engaño.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Caso 4 resuelto! Estafa bloqueada a tiempo.',
        feedbackWrong:
          'Siempre debes colgar y confirmar llamando tú mismo al número habitual de tu primo.',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e5',
        type: 'match_pairs',
        prompt: 'Caso 5: une cada riesgo de la Unidad 1 con su defensa práctica:',
        pairs: [
          { id: 'p1', left: 'Datos sensibles en texto', right: 'Anonimizar con [ETIQUETAS]' },
          { id: 'p2', left: 'Datos históricos desiguales', right: 'Probar variedad y supervisar sesgos' },
          { id: 'p3', left: 'Duda médica o financiera seria', right: 'Consultar a especialista real' },
          { id: 'p4', left: 'Audio urgente pidiendo dinero', right: 'Confirmar por otro canal' },
        ],
        hints: [
          'Sensibles = anonimizar; Desiguales = sesgos.',
          'Médica = especialista; Audio urgente = otro canal.',
          'Relaciona cada riesgo con su defensa exacta.',
        ],
        feedbackCorrect: '¡Impecable! Dominas los 4 pilares de la Unidad 1.',
        feedbackWrong:
          'Sensibles -> anonimizar, desiguales -> supervisar sesgos, médica -> especialista, audio -> otro canal.',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e6',
        type: 'tap_fill',
        language: 'pseudocode',
        prompt: 'Completa el recordatorio sobre el alcance de este curso:',
        codeTemplate: 'Este curso enseña ___ prácticas de cuidado y no es asesoría ___.',
        options: ['buenas', 'legal', 'bancaria'],
        answer: ['buenas', 'legal'],
        hints: [
          'Es una guía educativa de hábitos diarios.',
          'No sustituye a un abogado.',
          'Primero buenas, luego legal.',
        ],
        feedbackCorrect: '¡Exacto! Claridad y honestidad sobre el alcance.',
        feedbackWrong:
          'Enseña buenas prácticas cotidianas y no constituye asesoría legal.',
        xp: 10,
      },
      {
        id: 'eti-u1-l6-e7',
        type: 'reorder',
        language: 'pseudocode',
        prompt: 'Ordena los 3 pasos antes de consultar sobre un contrato en un chat público:',
        items: [
          '3. Consultar cualquier decisión final con un profesional calificado',
          '1. Anonimizar nombres, direcciones y cifras confidenciales',
          '2. Pedir explicación en español sencillo de los términos generales',
        ],
        correctOrder: [
          '1. Anonimizar nombres, direcciones y cifras confidenciales',
          '2. Pedir explicación en español sencillo de los términos generales',
          '3. Consultar cualquier decisión final con un profesional calificado',
        ],
        hints: [
          'Primero proteges la privacidad.',
          'Luego aclaras conceptos generales.',
          'Al final confirmas con un especialista.',
        ],
        feedbackCorrect: '¡Perfecto! Privacidad -> Comprensión -> Especialista.',
        feedbackWrong:
          'Primero anonimizas, luego pides explicación general y al final consultas a un profesional.',
        xp: 15,
      },
      {
        id: 'eti-u1-l6-e8',
        type: 'predict_output',
        language: 'pseudocode',
        prompt: 'Aplicas los 4 filtros antes de usar IA en tu semana. ¿Qué logras concretamente?',
        code: 'Privacidad + Anonimización + Control de riesgo + Segundo canal',
        options: [
          'Aprovechas la herramienta reduciendo filtraciones, estafas y errores graves',
          'Nunca más necesitas leer ninguna respuesta',
          'Eliminas todos los sesgos del planeta automáticamente',
        ],
        correctOutput: 'Aprovechas la herramienta reduciendo filtraciones, estafas y errores graves',
        hints: [
          'Estos hábitos te protegen sin dejar de aprovechar la tecnología.',
          'Siempre sigues leyendo y decidiendo tú.',
          'La primera opción describe el beneficio real.',
        ],
        feedbackCorrect: '¡Unidad 1 completada! Tu escudo de higiene digital está listo.',
        feedbackWrong:
          'Aplicar los 4 filtros te permite aprovechar la IA reduciendo filtraciones, estafas y errores graves.',
        xp: 15,
      },
    ],
  },
];
