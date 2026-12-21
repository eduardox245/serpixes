import type { Lesson } from '@/features/exercises/schema';

export const INTERNET_UNIT1_LESSONS: Lesson[] = [
  // =========================================================================
  // LECCIÓN 1: Qué es internet realmente
  // =========================================================================
  {
    id: 'net-u1-l1',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 1,
    title: 'Qué es internet realmente',
    subtitle: 'Descubre que internet no es una nube mágica, sino una gran red de caminos.',
    gancho:
      'Envías una foto por WhatsApp a tu hermano en otra ciudad. Llega en dos segundos. ¿Por dónde viajó?',
    paraQue:
      'Esto sirve para entender cómo se conectan tu celular, tu router y las computadoras del mundo.',
    conceptAnalogy:
      'Internet es una gran red de carreteras conectadas entre sí. Tu celular es una casa. El router es la puerta de tu casa hacia la calle.',
    dondeDejaDeParecerse:
      'Ojo: por internet no viajan autos ni papel. Viajan pulsos de luz por cables y ondas de radio por Wi-Fi o datos móviles.',
    analogiaAlternativa:
      'Piensa en el sistema postal mundial. Cada casa tiene salida a una avenida. Las oficinas reparten cartas hasta llegar al destino.',
    contextoLocal: 'Enviar una foto por WhatsApp desde casa usando el Wi-Fi de la sala',
    ejemploComentado: {
      title: 'El camino de tu mensaje desde casa',
      language: 'http',
      lines: [
        {
          code: 'Tu celular  --->  Router Wi-Fi',
          explanation: 'El mensaje sale sin cables desde tu celular hasta el router de tu casa.',
        },
        {
          code: 'Router Wi-Fi  --->  Cables de tu proveedor',
          explanation: 'El router envía el mensaje por el cable de la calle hacia tu empresa de internet.',
        },
        {
          code: 'Proveedor  --->  Celular de tu hermano',
          explanation: 'La red busca el mejor camino y entrega la foto en pocos segundos.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tocas Enviar en WhatsApp. Tu celular pasa la foto al router por Wi-Fi.',
        output: 'Saliendo de casa...',
      },
      {
        lineIndex: 1,
        explanation: 'El router convierte la señal y la manda por fibra o cable hacia la calle.',
        output: 'Viajando por la red...',
      },
      {
        lineIndex: 2,
        explanation: 'Los equipos de la red guían el mensaje hasta el celular de tu hermano.',
        output: 'Foto recibida.',
      },
    ],
    erroresComunes: [
      'Creer que "la nube" flota en el cielo: en realidad son computadoras reales en edificios con cables.',
      'Pensar que el Wi-Fi es internet: el Wi-Fi solo conecta tu celular con el router de tu casa.',
    ],
    terminosGlosario: [
      {
        term: 'internet',
        simpleDefinition:
          'Gran red mundial de computadoras conectadas por cables, fibra óptica y antenas para compartir mensajes.',
        example: 'Enviar un mensaje de WhatsApp de Lima a Cusco',
      },
      {
        term: 'router',
        simpleDefinition:
          'Aparato en tu casa que conecta tus celulares y laptops con el cable de internet de la calle.',
        example: 'La cajita con luces que te da señal Wi-Fi',
      },
      {
        term: 'red',
        simpleDefinition:
          'Conjunto de dos o más equipos conectados entre sí para intercambiar información.',
        example: 'Tu celular, tu televisor y tu router en casa',
      },
    ],
    resumen: {
      learnedPoints: [
        'Internet es una red real de cables, fibra y antenas que une computadoras.',
        'El router es la puerta que conecta tu casa con esa red mundial.',
        'Wi-Fi es solo el primer tramo sin cables dentro de tu hogar.',
      ],
      nextLessonTeaser:
        'En la siguiente lección verás cómo sabe internet a qué casa exacta entregar cada mensaje.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u1-l1-e1',
        type: 'multiple_choice',
        prompt: 'Según la analogía de las carreteras, ¿qué es internet en realidad?',
        options: [
          {
            id: 'a',
            label: 'Una red gigante de computadoras conectadas por cables y antenas',
            explanation: 'Correcto: internet une millones de equipos reales por todo el planeta.',
          },
          {
            id: 'b',
            label: 'Una nube invisible que guarda archivos en el cielo',
            explanation: 'Aunque la llaman "la nube", todo vive en computadoras físicas en tierra.',
          },
          {
            id: 'c',
            label: 'Un programa instalado dentro de tu celular',
            explanation: 'Tu celular entra a internet, pero internet está fuera, conectando equipos.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía de las carreteras que conectan ciudades.',
          'No flota en el cielo: son equipos y cables reales.',
          'La opción correcta habla de computadoras conectadas por cables y antenas.',
        ],
        feedbackCorrect: '¡Exacto! Internet es una red física mundial, no magia en el aire.',
        feedbackWrong:
          'Piensa en la red de carreteras: internet son cables, fibra y antenas uniendo computadoras reales.',
        xp: 10,
      },
      {
        id: 'net-u1-l1-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el primer paso del viaje de un mensaje desde tu sala:',
        codeTemplate: 'Tu celular ---> ___ ---> Cables de la calle',
        options: ['Router Wi-Fi', 'Impresora', 'Pantalla'],
        answer: 'Router Wi-Fi',
        hints: [
          'Es la cajita con luces que conecta tu casa con la calle.',
          'Tu celular se conecta a ella por señal inalámbrica.',
          'Toca Router Wi-Fi.',
        ],
        feedbackCorrect: '¡Muy bien! El router es la puerta de salida de tu hogar hacia la red.',
        feedbackWrong:
          'El aparato que recibe tu señal Wi-Fi y la saca a la calle es el Router Wi-Fi.',
        xp: 10,
      },
      {
        id: 'net-u1-l1-e3',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena el recorrido de una foto desde tu celular hasta el de tu hermano:',
        items: [
          '3. La red entrega la foto al celular destino',
          '1. Tu celular envía la foto al router',
          '2. El router la manda por el cable de la calle',
        ],
        correctOrder: [
          '1. Tu celular envía la foto al router',
          '2. El router la manda por el cable de la calle',
          '3. La red entrega la foto al celular destino',
        ],
        hints: [
          'Todo empieza en el equipo que tienes en la mano.',
          'Luego pasa por el router de tu casa hacia la calle.',
          'El orden es: celular -> router -> red hasta el destino.',
        ],
        feedbackCorrect: '¡Perfecto! Así viaja cada mensaje desde tu sala al otro lado del país.',
        feedbackWrong:
          'Recuerda el camino: primero sale de tu celular, pasa por tu router y luego llega al destino.',
        xp: 15,
      },
      {
        id: 'net-u1-l1-e4',
        type: 'multiple_choice',
        prompt: 'Si tu celular muestra Wi-Fi lleno, pero se cortó el cable de la calle, ¿tendrás internet?',
        options: [
          {
            id: 'a',
            label: 'No, porque el Wi-Fi solo llega hasta el router de tu casa',
            explanation: 'Correcto: sin el cable de la calle, tu router queda aislado del resto de la red.',
          },
          {
            id: 'b',
            label: 'Sí, porque el Wi-Fi trae internet directo del satélite',
            explanation: 'El Wi-Fi de casa solo cubre unos metros hasta tu router.',
          },
          {
            id: 'c',
            label: 'Sí, mientras tengas batería en el celular',
            explanation: 'La batería enciende el celular, pero no repara el camino cortado.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Usa la analogía: puedes salir de tu puerta, pero la avenida está cerrada.',
          'Wi-Fi solo une tu celular con tu router.',
          'Sin salida a la calle, no hay conexión a internet.',
        ],
        feedbackCorrect: '¡Clavado! Por eso a veces tienes señal Wi-Fi pero dice "sin internet".',
        feedbackWrong:
          'El Wi-Fi solo conecta tu celular con tu router. Si el cable de la calle se corta, no sales a internet.',
        xp: 10,
      },
      {
        id: 'net-u1-l1-e5',
        type: 'match_pairs',
        prompt: 'Une cada pieza de internet con su equivalente en la analogía de las carreteras:',
        pairs: [
          { id: 'p1', left: 'Tu celular', right: 'Tu casa' },
          { id: 'p2', left: 'Router de casa', right: 'Puerta de tu casa hacia la calle' },
          { id: 'p3', left: 'Fibra y cables', right: 'Carreteras entre ciudades' },
        ],
        hints: [
          'El celular es el punto donde empieza el viaje.',
          'Los cables largos unen lugares lejanos como carreteras.',
          'Celular = casa, Router = salida al barrio, Cables = carreteras.',
        ],
        feedbackCorrect: '¡Excelente! Esa imagen mental te servirá durante todo el curso.',
        feedbackWrong:
          'Revisa la analogía: tu celular es tu casa, el router es la salida y los cables son las carreteras.',
        xp: 15,
      },
      {
        id: 'net-u1-l1-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que contiene una idea falsa sobre cómo funciona internet:',
        lines: [
          '1. Internet conecta computadoras mediante cables y antenas.',
          '2. El router conecta los equipos de tu casa con la red.',
          '3. La nube guarda tus fotos flotando en el aire sin equipos físicos.',
          '4. Un mensaje puede cruzar un país en pocos segundos.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. La nube guarda tus fotos en computadoras físicas dentro de centros de datos.',
        hints: [
          'Busca una frase que hable de algo "mágico" en el aire.',
          'Recuerda dónde viven realmente los archivos de "la nube".',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien detectado! La nube son computadoras reales guardadas en edificios.',
        feedbackWrong:
          'La línea 3 es falsa: "la nube" no flota en el aire, son computadoras físicas conectadas por cables.',
        xp: 15,
      },
      {
        id: 'net-u1-l1-e7',
        type: 'predict_output',
        language: 'http',
        prompt: 'Desconectas el cable de corriente de tu router en casa. ¿Qué pasa al enviar un mensaje por Wi-Fi?',
        code: 'Celular ---x [Router apagado] ---> Internet',
        options: [
          'El mensaje queda en espera sin enviarse',
          'El mensaje llega el doble de rápido',
          'El mensaje se borra del celular para siempre',
        ],
        correctOutput: 'El mensaje queda en espera sin enviarse',
        hints: [
          'Si la puerta de salida está cerrada, el mensaje no puede salir.',
          'WhatsApp no borra tu mensaje; solo espera conexión.',
          'La salida correcta es que queda en espera sin enviarse.',
        ],
        feedbackCorrect: '¡Exacto! Sin router encendido, el mensaje espera hasta recuperar camino.',
        feedbackWrong:
          'Cuando el router se apaga se corta la salida, así que el mensaje queda en espera sin enviarse.',
        xp: 10,
      },
      {
        id: 'net-u1-l1-e8',
        type: 'multiple_choice',
        prompt: '¿Qué trabajo cumple el router de tu casa dentro de la red?',
        options: [
          {
            id: 'a',
            label: 'El aparato que conecta los equipos de tu casa con el cable de internet',
            explanation: 'Correcto: reparte la conexión en casa y saca tus mensajes hacia la red.',
          },
          {
            id: 'b',
            label: 'Una página web donde buscas recetas',
            explanation: 'Eso sería un sitio web, no el aparato físico de tu casa.',
          },
          {
            id: 'c',
            label: 'La contraseña de tu correo electrónico',
            explanation: 'La contraseña protege tu cuenta, no dirige tráfico de red.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la cajita física con luces que tienes en la sala.',
          'Su trabajo es conectar tu hogar con el resto de internet.',
          'La primera opción lo describe con exactitud.',
        ],
        feedbackCorrect: '¡Fantástico! Ya puedes explicar qué es internet y qué hace tu router.',
        feedbackWrong:
          'El router es el aparato físico que une los equipos de tu hogar con el cable de internet.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 2: Direcciones IP (la dirección postal de cada equipo)
  // =========================================================================
  {
    id: 'net-u1-l2',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 2,
    title: 'Direcciones IP: la dirección postal',
    subtitle: 'Aprende cómo internet identifica a cada equipo entre millones usando números.',
    gancho:
      'Pides un delivery a tu casa. Si no das tu calle y número exacto, el repartidor nunca llega.',
    paraQue:
      'Esto sirve para entender cómo cada celular y servidor tiene una dirección única para recibir datos.',
    conceptAnalogy:
      'Una dirección IP es la dirección postal de tu equipo en internet. En vez de calle y distrito, usa cuatro números separados por puntos.',
    dondeDejaDeParecerse:
      'Ojo: la dirección de tu casa casi nunca cambia. En cambio, tu empresa de internet puede cambiarte la IP cada cierto tiempo.',
    analogiaAlternativa:
      'Es como el número de teléfono de cada equipo. Sin ese número exacto, la llamada no sabe a qué aparato timbrar.',
    contextoLocal: 'Dar una dirección exacta para que llegue un pedido de delivery',
    ejemploComentado: {
      title: 'Cómo se ve una dirección IP real',
      language: 'http',
      lines: [
        {
          code: '198.51.100.24',
          explanation: 'Son cuatro números entre 0 y 255 separados por puntos.',
        },
        {
          code: 'Origen:  192.0.2.15   (tu router)',
          explanation: 'Indica quién envía el pedido, como el remitente de una carta.',
        },
        {
          code: 'Destino: 198.51.100.24 (la tienda)',
          explanation: 'Indica exactamente a qué computadora debe llegar el pedido.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Cada grupo de la IP va de 0 a 255 y se separa con un punto.',
        output: 'Formato IPv4 válido',
      },
      {
        lineIndex: 1,
        explanation: 'Tu router anota su propia IP como remitente para recibir la respuesta.',
        output: 'Remitente anotado: 192.0.2.15',
      },
      {
        lineIndex: 2,
        explanation: 'La red lee la IP de destino y guía el mensaje hasta la tienda.',
        output: 'Entregado a 198.51.100.24',
      },
    ],
    erroresComunes: [
      'Escribir un número mayor a 255 en una IP clásica (como 300.10.2.1): ese formato no existe.',
      'Usar comas en lugar de puntos (192,0,2,15): las direcciones IP siempre llevan puntos.',
    ],
    terminosGlosario: [
      {
        term: 'dirección IP',
        simpleDefinition:
          'Número único que identifica a un equipo conectado a una red para poder enviarle y recibir datos.',
        example: '198.51.100.24',
      },
    ],
    resumen: {
      learnedPoints: [
        'Cada equipo conectado necesita una dirección IP para recibir mensajes.',
        'Una IP clásica tiene cuatro números del 0 al 255 separados por puntos.',
        'Todo mensaje lleva una IP de origen y una IP de destino.',
      ],
      nextLessonTeaser:
        'Nadie memoriza tantos números. En la próxima lección verás la agenda que los traduce a nombres.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u1-l2-e1',
        type: 'multiple_choice',
        prompt: '¿Para qué sirve la dirección IP de un equipo conectado a internet?',
        options: [
          {
            id: 'a',
            label: 'Para identificarlo y saber dónde entregar los mensajes',
            explanation: 'Correcto: funciona como la dirección postal de tu equipo.',
          },
          {
            id: 'b',
            label: 'Para medir cuánta batería le queda al celular',
            explanation: 'La batería no tiene relación con la dirección de red.',
          },
          {
            id: 'c',
            label: 'Para cambiar el tamaño de la letra en pantalla',
            explanation: 'Eso es un ajuste visual, no una dirección de red.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda la analogía del repartidor de delivery.',
          'Sin dirección postal, nadie sabe dónde dejar el paquete.',
          'La respuesta correcta es identificar el equipo para entregar mensajes.',
        ],
        feedbackCorrect: '¡Exacto! La IP es la dirección postal digital de cada equipo.',
        feedbackWrong:
          'Igual que un delivery necesita tu dirección, internet necesita la IP para saber dónde entregar.',
        xp: 10,
      },
      {
        id: 'net-u1-l2-e2',
        type: 'multiple_choice',
        prompt: '¿Cuál de estas es una dirección IP válida?',
        options: [
          { id: 'a', label: '198.51.100.24', explanation: 'Correcto: cuatro números entre 0 y 255 separados por puntos.' },
          { id: 'b', label: '198,51,100,24', explanation: 'Usa comas en vez de puntos.' },
          { id: 'c', label: '500.12.8.1', explanation: 'Ningún número de una IP clásica puede pasar de 255.' },
        ],
        correctOptionId: 'a',
        hints: [
          'Las partes se separan con puntos, no con comas.',
          'Cada número debe estar entre 0 y 255.',
          'La única válida es 198.51.100.24.',
        ],
        feedbackCorrect: '¡Muy bien! Cuatro números del 0 al 255 unidos por puntos.',
        feedbackWrong:
          'Revisa las dos reglas: puntos (no comas) y números entre 0 y 255. Solo 198.51.100.24 cumple.',
        xp: 10,
      },
      {
        id: 'net-u1-l2-e3',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el separador correcto de esta dirección IP:',
        codeTemplate: '203___0___113___18',
        options: ['.', ',', '-', ':'],
        answer: ['.', '.', '.'],
        hints: [
          'Es el mismo signo que usas al final de una oración.',
          'Nunca se usan comas ni guiones en una IP clásica.',
          'Coloca el punto "." en los tres espacios.',
        ],
        feedbackCorrect: '¡Perfecto! 203.0.113.18 está bien escrita.',
        feedbackWrong:
          'Una dirección IP clásica siempre separa sus cuatro números con puntos ".".',
        xp: 15,
      },
      {
        id: 'net-u1-l2-e4',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que tiene una dirección IP imposible:',
        lines: [
          'Origen: 192.0.2.15',
          'Destino: 203.0.113.45',
          'Respaldo: 198.320.100.5',
          'Prueba: 192.0.2.99',
        ],
        bugLineIndex: 2,
        fixedLine: 'Respaldo: 198.51.100.5',
        hints: [
          'Recuerda el número máximo permitido en cada bloque: 255.',
          'Mira el segundo número de la línea de Respaldo.',
          '320 pasa de 255, así que el error está en la línea 3.',
        ],
        feedbackCorrect: '¡Buen ojo! 320 excede el límite de 255.',
        feedbackWrong:
          'En la línea 3 aparece 320, y cada bloque de una IP clásica solo llega hasta 255.',
        xp: 15,
      },
      {
        id: 'net-u1-l2-e5',
        type: 'match_pairs',
        prompt: 'Relaciona cada parte del envío con su papel:',
        pairs: [
          { id: 'p1', left: 'IP de origen', right: 'Quién manda el pedido (remitente)' },
          { id: 'p2', left: 'IP de destino', right: 'A qué equipo debe llegar' },
          { id: 'p3', left: 'Punto (.)', right: 'Separa los cuatro números de la IP' },
        ],
        hints: [
          'El origen es quien escribe y envía la carta.',
          'El destino es la dirección a donde va.',
          'Origen = remitente, Destino = llegada, Punto = separador.',
        ],
        feedbackCorrect: '¡Clarísimo! Así sabe la red de dónde viene y a dónde vuelve la respuesta.',
        feedbackWrong:
          'Piensa en un sobre: el origen es tu remitente y el destino es a quien escribes.',
        xp: 15,
      },
      {
        id: 'net-u1-l2-e6',
        type: 'predict_output',
        language: 'http',
        prompt: 'Tu equipo envía un pedido con IP de origen 192.0.2.15 a la tienda 198.51.100.24. ¿A qué IP responde la tienda?',
        code: 'Origen: 192.0.2.15\nDestino: 198.51.100.24',
        options: ['192.0.2.15', '198.51.100.24', '0.0.0.0'],
        correctOutput: '192.0.2.15',
        hints: [
          'La tienda necesita devolver la respuesta a quien le escribió.',
          'Quien escribió es la IP de origen.',
          'Debe responder a 192.0.2.15.',
        ],
        feedbackCorrect: '¡Exacto! Por eso todo mensaje lleva siempre la IP de origen.',
        feedbackWrong:
          'La tienda responde al remitente (IP de origen), que en este caso es 192.0.2.15.',
        xp: 10,
      },
      {
        id: 'net-u1-l2-e7',
        type: 'multiple_choice',
        prompt: '¿En qué se diferencia una dirección IP de la dirección de tu casa?',
        options: [
          {
            id: 'a',
            label: 'Tu proveedor de internet puede asignarte otra IP distinta con el tiempo',
            explanation: 'Correcto: tu casa no se muda, pero tu IP doméstica sí puede cambiar.',
          },
          {
            id: 'b',
            label: 'La dirección IP lleva el nombre de tu calle y distrito',
            explanation: 'La IP usa números, no nombres de calles.',
          },
          {
            id: 'c',
            label: 'Dos equipos en internet nunca necesitan dirección',
            explanation: 'Sin dirección IP los mensajes no podrían entregarse.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Dónde deja de parecerse".',
          'Tu casa es fija, pero la IP del hogar puede renovarse.',
          'La primera opción explica esa diferencia.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso no conviene memorizar direcciones IP a mano.',
        feedbackWrong:
          'A diferencia de tu casa, tu empresa de internet puede asignarte una IP nueva cada cierto tiempo.',
        xp: 10,
      },
      {
        id: 'net-u1-l2-e8',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Elige un número válido para completar el último bloque de esta IP:',
        codeTemplate: '198.51.100.___',
        options: ['42', '300', '-5'],
        answer: '42',
        hints: [
          'El número debe ser positivo y no pasar de 255.',
          'Descarta los negativos y los mayores a 255.',
          'El único número válido es 42.',
        ],
        feedbackCorrect: '¡Genial! 42 está dentro del rango permitido de 0 a 255.',
        feedbackWrong:
          'Cada bloque de una IP clásica solo acepta números del 0 al 255. El correcto es 42.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 3: DNS (la agenda telefónica de internet) — CON DEMO INTERACTIVA
  // =========================================================================
  {
    id: 'net-u1-l3',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 3,
    title: 'DNS: la agenda telefónica de internet',
    subtitle: 'Descubre cómo un nombre fácil como bodega.pe se traduce a una IP.',
    gancho:
      'Para llamar a tu hermana buscas "Rosa" en tu celular. No memorizas sus nueve dígitos.',
    paraQue:
      'Esto sirve para entrar a sitios web usando nombres fáciles en lugar de números IP.',
    conceptAnalogy:
      'El DNS es la agenda de contactos de internet. Tú escribes el nombre del sitio (dominio) y el DNS te devuelve su dirección IP.',
    dondeDejaDeParecerse:
      'Ojo: tu agenda vive solo en tu celular. El DNS es una red gigante de agendas repartidas por todo el mundo.',
    analogiaAlternativa:
      'Es como el directorio de un centro comercial. Buscas "Farmacia" y te dice "Local 204". Así traduce el DNS.',
    contextoLocal: 'Buscar un contacto por nombre en WhatsApp en vez de marcar el número',
    ejemploComentado: {
      title: 'Traducción de un nombre a una IP',
      language: 'http',
      lines: [
        {
          code: 'Escribes: bodega-don-pepe.pe',
          explanation: 'Es el dominio: el nombre fácil de recordar para las personas.',
        },
        {
          code: 'Consulta DNS ---> ¿Qué IP tiene bodega-don-pepe.pe?',
          explanation: 'Tu navegador pregunta primero a la agenda DNS.',
        },
        {
          code: 'Respuesta DNS ---> 198.51.100.24',
          explanation: 'Con esa IP en mano, tu navegador ya sabe a qué servidor ir.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tú escribes el nombre fácil del sitio en tu navegador.',
        output: 'Dominio: bodega-don-pepe.pe',
      },
      {
        lineIndex: 1,
        explanation: 'El navegador consulta al servidor DNS antes de cargar la página.',
        output: 'Buscando en agenda DNS...',
      },
      {
        lineIndex: 2,
        explanation: 'El DNS devuelve la IP numérica y el navegador se conecta.',
        output: 'Conectando a 198.51.100.24',
      },
    ],
    interactiveDemo: 'internet_dns',
    erroresComunes: [
      'Escribir una letra mal en el dominio (bodega-don-ppe.pe): el DNS no lo encuentra y falla.',
      'Creer que el DNS guarda las fotos del sitio: el DNS solo guarda la dirección IP, no la página.',
    ],
    terminosGlosario: [
      {
        term: 'DNS',
        simpleDefinition:
          'Sistema que traduce nombres fáciles de sitios web a sus direcciones IP numéricas.',
        example: 'bodega-don-pepe.pe -> 198.51.100.24',
      },
      {
        term: 'dominio',
        simpleDefinition:
          'Nombre fácil de leer y recordar que identifica a un sitio en internet.',
        example: 'bodega-don-pepe.pe',
      },
    ],
    resumen: {
      learnedPoints: [
        'El dominio es el nombre fácil que escribes en el navegador.',
        'El DNS traduce ese dominio a una dirección IP numérica.',
        'Si el dominio está mal escrito, el DNS no encuentra ninguna IP.',
      ],
      nextLessonTeaser:
        'Ya sabes a dónde va tu mensaje. Ahora verás cómo se parte en sobres para viajar rápido.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u1-l3-e1',
        type: 'multiple_choice',
        prompt: '¿Qué trabajo hace el DNS cuando escribes el nombre de una página web?',
        options: [
          {
            id: 'a',
            label: 'Traduce el nombre del sitio a su dirección IP',
            explanation: 'Correcto: igual que tu agenda busca el número a partir del nombre.',
          },
          {
            id: 'b',
            label: 'Dibuja los colores y botones de la página',
            explanation: 'El DNS solo entrega la dirección; no diseña la página.',
          },
          {
            id: 'c',
            label: 'Cobra la factura mensual de tu internet',
            explanation: 'El DNS es una agenda técnica, no un sistema de cobro.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en la agenda de contactos de tu celular.',
          'Tú das un nombre y recibes un número.',
          'La respuesta es traducir el nombre del sitio a su IP.',
        ],
        feedbackCorrect: '¡Exacto! El DNS convierte nombres humanos en números para la red.',
        feedbackWrong:
          'Recuerda la agenda telefónica: el DNS traduce el nombre del sitio a su dirección IP.',
        xp: 10,
      },
      {
        id: 'net-u1-l3-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa el nombre del sistema que traduce el dominio a IP:',
        codeTemplate: 'recetas-casa.org ---> ___ ---> 203.0.113.18',
        options: ['DNS', 'Wi-Fi', 'PDF'],
        answer: 'DNS',
        hints: [
          'Son tres letras mayúsculas.',
          'Funciona como la agenda de internet.',
          'Toca DNS.',
        ],
        feedbackCorrect: '¡Muy bien! El DNS hace ese puente en milisegundos.',
        feedbackWrong:
          'El encargado de traducir un nombre de sitio a una IP se llama DNS.',
        xp: 10,
      },
      {
        id: 'net-u1-l3-e3',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena lo que ocurre cuando entras a "buses-lima.pe":',
        items: [
          '3. El navegador conecta con la IP 192.0.2.77',
          '1. Escribes buses-lima.pe en el navegador',
          '2. El DNS busca y devuelve la IP 192.0.2.77',
        ],
        correctOrder: [
          '1. Escribes buses-lima.pe en el navegador',
          '2. El DNS busca y devuelve la IP 192.0.2.77',
          '3. El navegador conecta con la IP 192.0.2.77',
        ],
        hints: [
          'Primero tú escribes el nombre del sitio.',
          'Antes de conectar, hace falta buscar el número en la agenda.',
          'El orden es: escribir dominio -> consultar DNS -> conectar a la IP.',
        ],
        feedbackCorrect: '¡Perfecto! Ese proceso ocurre cada vez que abres cualquier web.',
        feedbackWrong:
          'Primero escribes el dominio, luego el DNS entrega la IP y recién ahí el navegador se conecta.',
        xp: 15,
      },
      {
        id: 'net-u1-l3-e4',
        type: 'predict_output',
        language: 'http',
        prompt: 'Escribes mal un dominio que no existe en la agenda DNS. ¿Qué responde el DNS?',
        code: 'Consulta DNS: bodega-inventada-999.xyz',
        options: [
          'Dominio no encontrado (sin dirección IP)',
          'Crea la página web automáticamente',
          'Te conecta a un banco al azar',
        ],
        correctOutput: 'Dominio no encontrado (sin dirección IP)',
        hints: [
          '¿Qué pasa si buscas un nombre que no guardaste en tu agenda?',
          'El DNS no inventa sitios ni te manda a otro al azar.',
          'Responde que el dominio no fue encontrado.',
        ],
        feedbackCorrect: '¡Exacto! Por eso el navegador te avisa que no encontró el sitio.',
        feedbackWrong:
          'Si el nombre no existe en la agenda DNS, simplemente responde que no encontró ninguna IP.',
        xp: 10,
      },
      {
        id: 'net-u1-l3-e5',
        type: 'match_pairs',
        prompt: 'Une cada término con su ejemplo real:',
        pairs: [
          { id: 'p1', left: 'Dominio', right: 'bodega-don-pepe.pe' },
          { id: 'p2', left: 'Dirección IP', right: '198.51.100.24' },
          { id: 'p3', left: 'DNS', right: 'Agenda que une ambos' },
        ],
        hints: [
          'El dominio es el texto fácil de leer.',
          'La IP son los cuatro números con puntos.',
          'Dominio = nombre, IP = números, DNS = agenda.',
        ],
        feedbackCorrect: '¡Excelente! Ya distingues dominio, IP y DNS sin dudar.',
        feedbackWrong:
          'Recuerda: el dominio es el nombre con letras, la IP son los números y el DNS los conecta.',
        xp: 15,
      },
      {
        id: 'net-u1-l3-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que explica mal qué hace el DNS:',
        lines: [
          '1. Tú escribes un dominio fácil de recordar.',
          '2. El navegador consulta al DNS para obtener la IP.',
          '3. El DNS guarda todas las fotos y textos de cada sitio web.',
          '4. Con la IP, tu navegador pide la página al servidor.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. El DNS solo guarda la dirección IP de cada dominio, no el contenido del sitio.',
        hints: [
          'Piensa en tu agenda de contactos: ¿guarda los chats o solo los teléfonos?',
          'El DNS no almacena fotos ni textos de las páginas.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Muy bien! El DNS solo guarda direcciones, igual que una agenda.',
        feedbackWrong:
          'La línea 3 es incorrecta: el DNS solo traduce nombres a IP, no guarda las fotos del sitio.',
        xp: 15,
      },
      {
        id: 'net-u1-l3-e7',
        type: 'multiple_choice',
        prompt: 'Si una tienda cambia de servidor y tiene nueva IP, ¿tienes que aprenderte otro nombre web?',
        options: [
          {
            id: 'a',
            label: 'No, la tienda actualiza su número en el DNS y sigues usando el mismo dominio',
            explanation: 'Correcto: igual que cuando un amigo cambia de celular y actualizas su contacto.',
          },
          {
            id: 'b',
            label: 'Sí, la tienda debe cerrar su nombre anterior para siempre',
            explanation: 'El dominio puede apuntar a la nueva IP sin cambiar de nombre.',
          },
          {
            id: 'c',
            label: 'Sí, debes cambiar tu router de casa',
            explanation: 'Tu router no tiene que cambiarse por eso.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa qué haces cuando tu hermana cambia de número de teléfono.',
          'Actualizas el número en la agenda, pero sigues buscando "Rosa".',
          'La primera opción explica exactamente esa ventaja del DNS.',
        ],
        feedbackCorrect: '¡Brillante! Esa es otra gran ventaja de usar dominios con DNS.',
        feedbackWrong:
          'La tienda solo actualiza su IP en el DNS; tú sigues entrando con el mismo nombre de siempre.',
        xp: 10,
      },
      {
        id: 'net-u1-l3-e8',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa la consulta para obtener la IP de la tienda:',
        codeTemplate: 'DNS busca el ___ "bodega-don-pepe.pe" y devuelve su ___.',
        options: ['dominio', 'IP', 'teclado'],
        answer: ['dominio', 'IP'],
        hints: [
          'El nombre con letras se llama dominio.',
          'El resultado numérico que devuelve el DNS es la IP.',
          'Primero dominio, luego IP.',
        ],
        feedbackCorrect: '¡Dominado! Ya entiendes cómo funciona la agenda mundial de internet.',
        feedbackWrong:
          'El DNS recibe un dominio (nombre) y te devuelve su IP (número).',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 4: Paquetes de datos (sobres numerados) — CON DEMO INTERACTIVA
  // =========================================================================
  {
    id: 'net-u1-l4',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 4,
    title: 'Paquetes: mensajes en sobres numerados',
    subtitle: 'Entiende por qué una foto o un pedido se divide en trozos pequeños al viajar.',
    gancho:
      'Quieres mandar un ropero grande por mototaxi. Armado no cabe, pero desarmado en cajas numeradas viaja fácil.',
    paraQue:
      'Esto sirve para entender por qué internet no se atasca cuando millones envían fotos y videos a la vez.',
    conceptAnalogy:
      'Internet divide cada mensaje en sobres pequeños llamados paquetes. Cada sobre lleva su número de orden, remitente y destino.',
    dondeDejaDeParecerse:
      'Ojo: en el correo físico, si se pierde un sobre nadie avisa solo. En internet, el destino pide automáticamente reenviar el paquete faltante.',
    analogiaAlternativa:
      'Es como mandar un libro de 30 páginas en tres sobres de 10 páginas. Al llegar, ordenas por número de página.',
    contextoLocal: 'Enviar una foto grande por WhatsApp sin trabar el internet de toda la casa',
    ejemploComentado: {
      title: 'Un pedido dividido en 3 paquetes',
      language: 'http',
      lines: [
        {
          code: 'Paquete 1/3: "3 panes"  | Destino: 198.51.100.24',
          explanation: 'Primer trozo del mensaje con su número de orden y dirección.',
        },
        {
          code: 'Paquete 2/3: "1 leche"  | Destino: 198.51.100.24',
          explanation: 'Segundo trozo. Puede tomar una ruta distinta si la primera está llena.',
        },
        {
          code: 'Paquete 3/3: "S/ 12"    | Destino: 198.51.100.24',
          explanation: 'Al llegar los tres, el destino los ordena 1, 2 y 3.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tu equipo corta el mensaje y etiqueta el primer paquete como 1/3.',
        output: 'Enviando 1/3...',
      },
      {
        lineIndex: 1,
        explanation: 'El paquete 2/3 toma un camino libre y puede llegar incluso antes que el 1/3.',
        output: 'Llegó 2/3 primero',
      },
      {
        lineIndex: 2,
        explanation: 'Cuando llegan 1/3, 2/3 y 3/3, el destino los junta en orden exacto.',
        output: 'Mensaje completo: 3 panes, 1 leche, S/ 12',
      },
    ],
    interactiveDemo: 'internet_packets',
    erroresComunes: [
      'Creer que si los paquetes llegan en desorden la foto sale cortada: el destino siempre los reordena.',
      'Pensar que toda una película viaja en un solo bloque gigante: siempre se divide en miles de paquetes.',
    ],
    terminosGlosario: [
      {
        term: 'paquete',
        simpleDefinition:
          'Pequeño trozo en el que se divide un mensaje para viajar rápido y seguro por internet.',
        example: 'Sobre 1/3 de una foto enviada por WhatsApp',
      },
    ],
    resumen: {
      learnedPoints: [
        'Todo mensaje grande se divide en paquetes pequeños y numerados.',
        'Cada paquete puede viajar por una ruta distinta y llegar en otro orden.',
        'El equipo destino reordena los paquetes y pide reenviar cualquiera que falte.',
      ],
      nextLessonTeaser:
        'En la siguiente lección conocerás a los dos protagonistas de cada viaje: cliente y servidor.',
    },
    estimatedMinutes: 5,
    xpReward: 30,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u1-l4-e1',
        type: 'multiple_choice',
        prompt: '¿Por qué internet divide una foto en muchos paquetes pequeños antes de enviarla?',
        options: [
          {
            id: 'a',
            label: 'Para que viaje rápido por rutas libres sin atascar la red',
            explanation: 'Correcto: paquetes pequeños comparten mejor las carreteras de internet.',
          },
          {
            id: 'b',
            label: 'Para borrar la mitad de la foto y ahorrar espacio',
            explanation: 'Dividir en paquetes no borra partes: todo se vuelve a unir al llegar.',
          },
          {
            id: 'c',
            label: 'Porque los cables solo permiten enviar letras, no fotos',
            explanation: 'Fotos, audio y texto viajan igual convertidos en paquetes.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa en el ropero desarmado en cajas pequeñas.',
          'Así varios mensajes pueden compartir el camino sin bloquearse.',
          'La primera opción explica el motivo exacto.',
        ],
        feedbackCorrect: '¡Exacto! Dividir en sobres pequeños mantiene fluida toda la red.',
        feedbackWrong:
          'Los paquetes pequeños permiten aprovechar rutas libres y evitar atascos en la red.',
        xp: 10,
      },
      {
        id: 'net-u1-l4-e2',
        type: 'predict_output',
        language: 'http',
        prompt: 'Los paquetes llegan en este orden: 3/3 ("S/ 12"), 1/3 ("3 panes"), 2/3 ("1 leche"). ¿Qué lee la tienda?',
        code: 'Recibido: [3/3: S/ 12] [1/3: 3 panes] [2/3: 1 leche]',
        options: [
          '3 panes, 1 leche, S/ 12',
          'S/ 12, 3 panes, 1 leche',
          'Error imposible de leer',
        ],
        correctOutput: '3 panes, 1 leche, S/ 12',
        hints: [
          'Cada sobre tiene su número: 1/3, 2/3 y 3/3.',
          'El destino siempre los acomoda siguiendo el número de orden.',
          'El resultado armado es: 3 panes, 1 leche, S/ 12.',
        ],
        feedbackCorrect: '¡Muy bien! Por eso cada paquete lleva su número de orden.',
        feedbackWrong:
          'Aunque lleguen desordenados, el destino lee 1/3, 2/3 y 3/3 para armar "3 panes, 1 leche, S/ 12".',
        xp: 15,
      },
      {
        id: 'net-u1-l4-e3',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa qué dato necesita cada paquete para volver a armarse bien:',
        codeTemplate: 'Cada paquete lleva su ___ de orden y su IP de ___.',
        options: ['número', 'destino', 'color'],
        answer: ['número', 'destino'],
        hints: [
          'Sin numeración no sabrías cuál va primero.',
          'Sin dirección de llegada no sabría a qué equipo ir.',
          'Primero número, luego destino.',
        ],
        feedbackCorrect: '¡Perfecto! Con número y destino ningún trozo se pierde.',
        feedbackWrong:
          'Cada sobre necesita su número de orden (1/3, 2/3) y la IP de destino.',
        xp: 10,
      },
      {
        id: 'net-u1-l4-e4',
        type: 'multiple_choice',
        prompt: 'Llegan los paquetes 1/3 y 3/3, pero el paquete 2/3 se perdió en el camino. ¿Qué hace internet?',
        options: [
          {
            id: 'a',
            label: 'El equipo destino nota que falta el 2/3 y pide que se reenvíe solo ese',
            explanation: 'Correcto: no hace falta reenviar toda la foto, solo el paquete faltante.',
          },
          {
            id: 'b',
            label: 'Muestra la foto con un hueco negro para siempre',
            explanation: 'La red detecta el faltante y solicita el reenvío automáticamente.',
          },
          {
            id: 'c',
            label: 'Apaga tu router para avisarte',
            explanation: 'El reenvío ocurre en segundos sin apagar nada.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Recuerda el recuadro "Dónde deja de parecerse".',
          'Al ver 1/3 y 3/3, el destino sabe exactamente cuál falta.',
          'Pide reenviar únicamente el paquete 2/3.',
        ],
        feedbackCorrect: '¡Excelente! Por eso tus mensajes llegan completos aunque haya tráfico.',
        feedbackWrong:
          'El destino nota que falta el 2/3 y pide reenviar solo ese paquete faltante.',
        xp: 15,
      },
      {
        id: 'net-u1-l4-e5',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena las etapas del viaje por paquetes:',
        items: [
          '3. El destino ordena los sobres por número',
          '1. Tu celular divide el mensaje en paquetes',
          '2. Cada paquete viaja por la ruta más libre',
        ],
        correctOrder: [
          '1. Tu celular divide el mensaje en paquetes',
          '2. Cada paquete viaja por la ruta más libre',
          '3. El destino ordena los sobres por número',
        ],
        hints: [
          'Primero se divide el mensaje antes de salir.',
          'Luego viajan por la red.',
          'Al final se reordenan en el destino.',
        ],
        feedbackCorrect: '¡Clarísimo! Dividir, viajar y reordenar.',
        feedbackWrong:
          'El orden natural es: primero dividir, luego viajar por rutas libres y al final reordenar.',
        xp: 15,
      },
      {
        id: 'net-u1-l4-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la línea que describe mal cómo viajan los paquetes:',
        lines: [
          '1. Un video se divide en miles de paquetes pequeños.',
          '2. Cada paquete lleva el remitente, destino y número de orden.',
          '3. Todos los paquetes deben ir obligatoriamente por el mismo cable en fila.',
          '4. Si un paquete se pierde, se vuelve a pedir automáticamente.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Cada paquete puede tomar la ruta más libre en ese instante.',
        hints: [
          '¿Todos los sobres están obligados a ir por el mismo camino?',
          'Justamente la ventaja es que pueden tomar caminos distintos si uno está lleno.',
          'El error está en la línea 3.',
        ],
        feedbackCorrect: '¡Muy bien! Los paquetes pueden usar rutas distintas y reencontrarse al final.',
        feedbackWrong:
          'La línea 3 es falsa: cada paquete puede tomar una ruta distinta para esquivar congestión.',
        xp: 15,
      },
      {
        id: 'net-u1-l4-e7',
        type: 'match_pairs',
        prompt: 'Une cada parte de un paquete con su utilidad:',
        pairs: [
          { id: 'p1', left: 'Etiqueta 2/3', right: 'Saber en qué lugar armarlo' },
          { id: 'p2', left: 'IP destino', right: 'Saber a qué equipo entregarlo' },
          { id: 'p3', left: 'Contenido', right: 'El trozo real de tu foto o texto' },
        ],
        hints: [
          '2/3 indica orden.',
          'La IP indica el destino.',
          'Etiqueta = orden, IP = entrega, Contenido = trozo del mensaje.',
        ],
        feedbackCorrect: '¡Genial! Cada dato en el sobre tiene una razón práctica.',
        feedbackWrong:
          'Revisa: 2/3 sirve para ordenar, la IP para entregar y el contenido es el trozo del mensaje.',
        xp: 15,
      },
      {
        id: 'net-u1-l4-e8',
        type: 'multiple_choice',
        prompt: '¿Qué pasa si dos personas en tu casa ven videos al mismo tiempo?',
        options: [
          {
            id: 'a',
            label: 'Sus paquetes se intercalan y viajan por turnos rápidos en la misma conexión',
            explanation: 'Correcto: dividir en paquetes permite compartir el cable entre todos.',
          },
          {
            id: 'b',
            label: 'Una persona debe esperar a que termine la película entera de la otra',
            explanation: 'Justamente los paquetes evitan tener que esperar un bloque gigante.',
          },
          {
            id: 'c',
            label: 'Los dos videos se mezclan en una sola imagen',
            explanation: 'Cada paquete lleva su destino, así que no se mezclan.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Imagina autos pequeños pasando por la misma avenida hacia distintas casas.',
          'Como son paquetes pequeños, pueden intercalarse sin bloquear a nadie.',
          'La primera opción lo explica perfecto.',
        ],
        feedbackCorrect: '¡Excelente! Ahora sabes por qué toda la familia puede usar internet a la vez.',
        feedbackWrong:
          'Al viajar en paquetes pequeños y etiquetados, los datos de ambos videos se intercalan sin mezclarse.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 5: Cliente y servidor (quién pide y quién atiende)
  // =========================================================================
  {
    id: 'net-u1-l5',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 5,
    title: 'Cliente y servidor: pedir y atender',
    subtitle: 'Conoce los dos roles principales en toda conversación de internet.',
    gancho:
      'Entras a una juguería y pides un jugo de papaya. Quien prepara y entrega el vaso está detrás de la barra.',
    paraQue:
      'Esto sirve para entender quién inicia un pedido y quién guarda los datos en cualquier app o web.',
    conceptAnalogy:
      'Tu celular es el cliente: siempre pide algo. El servidor es la cocina encendida todo el día: recibe el pedido y devuelve la respuesta.',
    dondeDejaDeParecerse:
      'Ojo: un mesero humano atiende una mesa a la vez. Un servidor puede atender a miles de clientes casi al mismo instante.',
    analogiaAlternativa:
      'Piensa en un cajero automático. Tú tocas "Ver saldo" (cliente) y la computadora central del banco (servidor) te devuelve el monto.',
    contextoLocal: 'Pedir un jugo en una juguería del mercado o consultar tu saldo',
    ejemploComentado: {
      title: 'Un pedido y su respuesta',
      language: 'http',
      lines: [
        {
          code: 'Cliente (tu celular): "Quiero ver los precios de hoy"',
          explanation: 'El cliente siempre da el primer paso enviando una petición.',
        },
        {
          code: 'Servidor (tienda):    Busca la lista actualizada',
          explanation: 'El servidor está encendido 24 horas guardando los datos reales.',
        },
        {
          code: 'Servidor ---> Cliente: "Pan S/ 0.40, Leche S/ 5.50"',
          explanation: 'El servidor envía la respuesta y tu pantalla la muestra.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tocas un enlace en tu celular. Tu equipo actúa como cliente.',
        output: 'Petición enviada',
      },
      {
        lineIndex: 1,
        explanation: 'El servidor recibe tu petición y busca la información en su disco.',
        output: 'Preparando respuesta...',
      },
      {
        lineIndex: 2,
        explanation: 'El servidor devuelve los precios y tu navegador los dibuja en pantalla.',
        output: 'Pan S/ 0.40, Leche S/ 5.50',
      },
    ],
    erroresComunes: [
      'Creer que "servidor" es una persona: es una computadora potente sin pantalla encendida todo el día.',
      'Pensar que el servidor adivina qué quieres: siempre espera una petición del cliente.',
    ],
    terminosGlosario: [
      {
        term: 'cliente',
        simpleDefinition:
          'Equipo o programa (como tu celular o navegador) que pide información a un servidor.',
        example: 'Tu navegador pidiendo la página de una bodega',
      },
      {
        term: 'servidor',
        simpleDefinition:
          'Computadora encendida las 24 horas que guarda datos y responde a los pedidos de los clientes.',
        example: 'La computadora que entrega los precios de una tienda online',
      },
    ],
    resumen: {
      learnedPoints: [
        'El cliente es tu dispositivo o navegador que hace el pedido.',
        'El servidor es la computadora que atiende pedidos y devuelve respuestas.',
        'Un solo servidor puede responder a miles de clientes al mismo tiempo.',
      ],
      nextLessonTeaser:
        'Llegó la hora del mini proyecto de la Unidad 1: traza un viaje completo de principio a fin.',
    },
    estimatedMinutes: 4,
    xpReward: 25,
    isMiniProject: false,
    exercises: [
      {
        id: 'net-u1-l5-e1',
        type: 'multiple_choice',
        prompt: 'Abres el navegador en tu celular para ver el pronóstico del clima. ¿Qué papel cumple tu celular?',
        options: [
          { id: 'a', label: 'Cliente', explanation: 'Correcto: tu celular es quien hace el pedido de información.' },
          { id: 'b', label: 'Servidor', explanation: 'El servidor es quien guarda y envía los datos del clima.' },
          { id: 'c', label: 'Agenda DNS', explanation: 'El DNS solo traduce el nombre del sitio a IP.' },
        ],
        correctOptionId: 'a',
        hints: [
          'En la juguería, quien pide el jugo es el cliente.',
          'Tu celular está pidiendo los datos del clima.',
          'La respuesta es Cliente.',
        ],
        feedbackCorrect: '¡Exacto! Cuando pides una página o dato, tu equipo es el cliente.',
        feedbackWrong:
          'Quien solicita la información (tu celular o navegador) siempre cumple el papel de cliente.',
        xp: 10,
      },
      {
        id: 'net-u1-l5-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Completa quién inicia la conversación y quién responde:',
        codeTemplate: 'El ___ envía una petición y el ___ devuelve la respuesta.',
        options: ['cliente', 'servidor', 'cable'],
        answer: ['cliente', 'servidor'],
        hints: [
          'Quien pide siempre es el cliente.',
          'Quien atiende detrás de la barra es el servidor.',
          'Primero cliente, luego servidor.',
        ],
        feedbackCorrect: '¡Perfecto! Ese diálogo "petición y respuesta" mueve toda la web.',
        feedbackWrong:
          'Recuerda la juguería: el cliente pide y el servidor prepara y entrega la respuesta.',
        xp: 10,
      },
      {
        id: 'net-u1-l5-e3',
        type: 'match_pairs',
        prompt: 'Une cada rol con su ejemplo cotidiano:',
        pairs: [
          { id: 'p1', left: 'Cliente', right: 'Tu celular pidiendo el menú' },
          { id: 'p2', left: 'Servidor', right: 'Computadora 24/7 que guarda el menú' },
          { id: 'p3', left: 'Respuesta', right: 'La lista de precios que aparece en pantalla' },
        ],
        hints: [
          'El cliente es el equipo que tú usas.',
          'El servidor trabaja todo el día guardando los datos.',
          'Cliente = celular, Servidor = computadora 24/7, Respuesta = precios.',
        ],
        feedbackCorrect: '¡Excelente! Tienes muy clara la diferencia entre ambos roles.',
        feedbackWrong:
          'Tu celular es el cliente, la computadora que atiende es el servidor y los precios son la respuesta.',
        xp: 15,
      },
      {
        id: 'net-u1-l5-e4',
        type: 'predict_output',
        language: 'http',
        prompt: 'El servidor de una tienda se apaga por mantenimiento. Tu cliente envía una petición. ¿Qué ves?',
        code: 'Cliente ---> [Servidor apagado]',
        options: [
          'Error: el sitio no responde',
          'Los precios se inventan solos',
          'Tu celular se convierte en servidor',
        ],
        correctOutput: 'Error: el sitio no responde',
        hints: [
          'Si la juguería cerró la puerta, nadie puede preparar tu jugo.',
          'Tu navegador avisará que no obtuvo respuesta.',
          'La salida es: Error: el sitio no responde.',
        ],
        feedbackCorrect: '¡Exacto! Cuando dicen "se cayó el servidor", significa que dejó de responder.',
        feedbackWrong:
          'Si el servidor está apagado nadie atiende tu pedido, así que ves que el sitio no responde.',
        xp: 10,
      },
      {
        id: 'net-u1-l5-e5',
        type: 'reorder',
        language: 'http',
        prompt: 'Ordena el diálogo entre tu navegador y el servidor de una farmacia:',
        items: [
          '3. El servidor devuelve los horarios de atención',
          '1. El cliente pide la página de horarios',
          '2. El servidor busca los horarios guardados',
        ],
        correctOrder: [
          '1. El cliente pide la página de horarios',
          '2. El servidor busca los horarios guardados',
          '3. El servidor devuelve los horarios de atención',
        ],
        hints: [
          'Siempre empieza el cliente pidiendo.',
          'Luego el servidor busca la información.',
          'Al final el servidor la devuelve.',
        ],
        feedbackCorrect: '¡Muy bien! Así funcionan prácticamente todas las apps que usas.',
        feedbackWrong:
          'Primero pide el cliente, después busca el servidor y por último entrega la respuesta.',
        xp: 15,
      },
      {
        id: 'net-u1-l5-e6',
        type: 'find_bug',
        language: 'http',
        prompt: 'Toca la afirmación incorrecta sobre los servidores:',
        lines: [
          '1. Un servidor es una computadora real encendida todo el día.',
          '2. Un servidor puede atender a muchos clientes a la vez.',
          '3. Un servidor solo puede atender a una persona por hora.',
          '4. El cliente siempre inicia el pedido de información.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. Un servidor puede atender a miles de personas casi al mismo instante.',
        hints: [
          'Recuerda en qué se diferencia un servidor de un mesero humano.',
          '¿Imaginas si WhatsApp solo atendiera a una persona por hora?',
          'La afirmación falsa está en la línea 3.',
        ],
        feedbackCorrect: '¡Bien visto! Los servidores están hechos para atender miles de pedidos por segundo.',
        feedbackWrong:
          'La línea 3 es falsa: un servidor atiende a miles de clientes casi al mismo tiempo.',
        xp: 15,
      },
      {
        id: 'net-u1-l5-e7',
        type: 'multiple_choice',
        prompt: '¿Por qué un servidor suele estar en un edificio especial con respaldo eléctrico?',
        options: [
          {
            id: 'a',
            label: 'Porque debe seguir encendido 24 horas para responder a cualquier cliente',
            explanation: 'Correcto: si se apaga, las personas no pueden abrir la página o app.',
          },
          {
            id: 'b',
            label: 'Porque necesita una pantalla gigante de cine',
            explanation: 'De hecho, la mayoría de servidores ni siquiera tienen monitor.',
          },
          {
            id: 'c',
            label: 'Porque solo funciona de día con luz solar',
            explanation: 'Funciona día y noche sin pausa.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Piensa a qué hora alguien puede consultar su banco o mandar un mensaje.',
          'Debe estar disponible siempre, sin cortes.',
          'La primera opción explica por qué tiene respaldo eléctrico.',
        ],
        feedbackCorrect: '¡Exacto! Esos edificios llenos de servidores se llaman centros de datos.',
        feedbackWrong:
          'Un servidor necesita energía constante las 24 horas para que la app siga respondiendo siempre.',
        xp: 10,
      },
      {
        id: 'net-u1-l5-e8',
        type: 'multiple_choice',
        prompt: 'Escuchas en la radio: "Se cayó el servidor del banco". ¿Qué ocurrió realmente?',
        options: [
          {
            id: 'a',
            label: 'La computadora del banco dejó de responder a los pedidos de los clientes',
            explanation: 'Correcto: tu celular intenta pedir datos, pero el servidor no puede contestar.',
          },
          {
            id: 'b',
            label: 'Se cayó una mesa física dentro de la sucursal',
            explanation: 'En tecnología, "caerse" significa dejar de funcionar temporalmente.',
          },
          {
            id: 'c',
            label: 'Se borró internet en todo el planeta',
            explanation: 'Solo falla el servidor de ese servicio concreto.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'No es un mueble físico, sino la computadora que atiende pedidos.',
          'Solo afecta al servicio que depende de ese servidor.',
          'La primera opción es la correcta.',
        ],
        feedbackCorrect: '¡Listo! Ya entiendes una de las frases más usadas en las noticias.',
        feedbackWrong:
          '"Se cayó el servidor" significa que la computadora que atiende ese servicio dejó de responder.',
        xp: 10,
      },
    ],
  },

  // =========================================================================
  // LECCIÓN 6 (MINI PROYECTO U1): Traza un pedido completo a tu bodega online
  // =========================================================================
  {
    id: 'net-u1-l6',
    courseId: 'como-funciona-internet',
    unitId: 'net-u1',
    order: 6,
    title: 'Mini proyecto: el viaje de un pedido',
    subtitle: 'Une router, DNS, IP, paquetes y servidor en una sola historia real.',
    gancho:
      'Haces un pedido en "bodega-don-pepe.pe" desde tu sala. En dos segundos ves el recibo en pantalla.',
    paraQue:
      'Esto sirve para conectar todas las piezas de la unidad y ver cómo trabajan juntas en segundos.',
    conceptAnalogy:
      'Todo viaje en internet es una carrera de postas. Cliente, router, DNS, paquetes y servidor se pasan el mensaje.',
    dondeDejaDeParecerse:
      'Ojo: en una carrera humana cada posta tarda segundos. En internet las cinco postas ocurren en menos de un parpadeo.',
    analogiaAlternativa:
      'Es como una cocina bien coordinada: uno anota el pedido, otro busca la dirección, otro empaca y otro entrega.',
    contextoLocal: 'Hacer una compra real en la web de la bodega del barrio',
    ejemploComentado: {
      title: 'Mapa completo de tu pedido',
      language: 'http',
      lines: [
        {
          code: '1. Cliente escribe: bodega-don-pepe.pe',
          explanation: 'Tu celular inicia el pedido saliendo por el router de casa.',
        },
        {
          code: '2. DNS traduce ---> 198.51.100.24',
          explanation: 'La agenda DNS encuentra la IP exacta de la bodega.',
        },
        {
          code: '3. Pedido en paquetes ---> Servidor responde',
          explanation: 'El pedido viaja en sobres numerados y el servidor devuelve tu recibo.',
        },
      ],
    },
    camaraLenta: [
      {
        lineIndex: 0,
        explanation: 'Tu celular (cliente) sale a internet a través del router Wi-Fi.',
        output: 'Saliendo por el router',
      },
      {
        lineIndex: 1,
        explanation: 'El DNS traduce el nombre fácil al número IP 198.51.100.24.',
        output: 'IP encontrada: 198.51.100.24',
      },
      {
        lineIndex: 2,
        explanation: 'Los paquetes llegan al servidor de la bodega y vuelve tu recibo.',
        output: 'Recibo confirmado: S/ 12',
      },
    ],
    erroresComunes: [
      'Saltarse el paso del DNS: sin IP numérica, los paquetes no saben a qué servidor ir.',
      'Confundir router con servidor: el router solo saca tu señal de casa; el servidor guarda la tienda.',
    ],
    terminosGlosario: [
      {
        term: 'petición',
        simpleDefinition:
          'Pedido formal que envía un cliente a un servidor para consultar o enviar datos.',
        example: 'Pedir la lista de panes disponibles a la bodega',
      },
    ],
    resumen: {
      learnedPoints: [
        'Tu celular (cliente) sale por el router y consulta al DNS para hallar la IP.',
        'Tu petición viaja dividida en paquetes numerados hasta el servidor.',
        'El servidor arma los paquetes y devuelve la respuesta a tu IP de origen.',
      ],
      nextLessonTeaser:
        '¡Unidad 1 lista! En la Unidad 2 aprenderás a leer URLs, códigos 404 y el candado HTTPS.',
    },
    estimatedMinutes: 5,
    xpReward: 45,
    isMiniProject: true,
    exercises: [
      {
        id: 'net-u1-l6-e1',
        type: 'reorder',
        language: 'http',
        prompt: 'Paso 1 del proyecto: ordena el recorrido completo de tu pedido a bodega-don-pepe.pe:',
        items: [
          '4. El servidor responde con tu recibo',
          '2. El DNS devuelve la IP 198.51.100.24',
          '1. Tu celular envía el nombre por el router',
          '3. El pedido viaja en paquetes numerados',
        ],
        correctOrder: [
          '1. Tu celular envía el nombre por el router',
          '2. El DNS devuelve la IP 198.51.100.24',
          '3. El pedido viaja en paquetes numerados',
          '4. El servidor responde con tu recibo',
        ],
        hints: [
          'Primero sales de tu casa por el router.',
          'Luego el DNS busca la IP antes de mandar los paquetes.',
          'El orden es: 1 (router) -> 2 (DNS) -> 3 (paquetes) -> 4 (servidor).',
        ],
        feedbackCorrect: '¡Excelente inicio! Trazaste las 4 postas en orden perfecto.',
        feedbackWrong:
          'Recuerda la carrera de postas: primero router, luego DNS halla la IP, viajan los paquetes y responde el servidor.',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e2',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Paso 2: completa las etiquetas de este registro de envío:',
        codeTemplate: 'Cliente ---> ___ traduce dominio ---> Paquetes van a la ___',
        options: ['DNS', 'IP', 'batería'],
        answer: ['DNS', 'IP'],
        hints: [
          '¿Quién traduce un dominio con letras?',
          '¿A qué número viajan los paquetes?',
          'Primero DNS, luego IP.',
        ],
        feedbackCorrect: '¡Muy bien! DNS entrega la IP y los paquetes salen disparados.',
        feedbackWrong:
          'El DNS traduce el dominio y los paquetes viajan hacia la IP numérica.',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e3',
        type: 'match_pairs',
        prompt: 'Paso 3: asigna el papel correcto a cada elemento de la compra:',
        pairs: [
          { id: 'p1', left: 'Tu celular', right: 'Cliente que hace el pedido' },
          { id: 'p2', left: 'bodega-don-pepe.pe', right: 'Dominio fácil de recordar' },
          { id: 'p3', left: '198.51.100.24', right: 'IP del servidor de la tienda' },
          { id: 'p4', left: 'Sobres 1/3, 2/3, 3/3', right: 'Paquetes del pedido' },
        ],
        hints: [
          'El texto con letras es el dominio; los cuatro números son la IP.',
          'Los sobres numerados son los paquetes.',
          'Celular = cliente, nombre = dominio, números = IP, sobres = paquetes.',
        ],
        feedbackCorrect: '¡Impecable! Cada pieza de la Unidad 1 está en su sitio.',
        feedbackWrong:
          'Revisa: celular es cliente, el nombre es dominio, los números son IP y los sobres son paquetes.',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e4',
        type: 'find_bug',
        language: 'http',
        prompt: 'Paso 4: el pedido no sale. Toca la línea donde está el problema técnico:',
        lines: [
          '1. Cliente: celular conectado al Wi-Fi de casa.',
          '2. Dominio buscado: bodega-don-pepe.pe',
          '3. IP destino escrita: 198.51.400.24',
          '4. Paquetes listos: 1/2 y 2/2.',
        ],
        bugLineIndex: 2,
        fixedLine: '3. IP destino escrita: 198.51.100.24',
        hints: [
          'Revisa los cuatro números de la IP.',
          '¿Algún número supera 255?',
          '400 no existe en una IP clásica (línea 3).',
        ],
        feedbackCorrect: '¡Atrapado! 400 supera el máximo de 255 y bloqueaba el envío.',
        feedbackWrong:
          'En la línea 3 la IP contiene 400, y cada número de una IP solo llega hasta 255.',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e5',
        type: 'predict_output',
        language: 'http',
        prompt: 'Paso 5: la tienda recibe primero el paquete 2/2 ("Total S/ 12") y luego el 1/2 ("3 panes"). ¿Qué guarda el servidor?',
        code: 'Llega: [2/2: Total S/ 12] luego [1/2: 3 panes]',
        options: [
          '3 panes - Total S/ 12',
          'Total S/ 12 - 3 panes',
          'Solo guarda 3 panes y descarta el resto',
        ],
        correctOutput: '3 panes - Total S/ 12',
        hints: [
          'El servidor ordena los sobres antes de leer el pedido.',
          '1/2 siempre va antes que 2/2.',
          'El texto final es: 3 panes - Total S/ 12.',
        ],
        feedbackCorrect: '¡Exacto! El orden numérico garantiza un pedido sin errores.',
        feedbackWrong:
          'El servidor reordena 1/2 antes que 2/2, obteniendo "3 panes - Total S/ 12".',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e6',
        type: 'multiple_choice',
        prompt: 'Paso 6: YouTube sí abre, pero bodega-don-pepe.pe no carga. ¿Qué confirma esto sobre tu conexión?',
        options: [
          {
            id: 'a',
            label: 'Tu internet funciona bien; el fallo está en el servidor de la bodega o escribiste mal el dominio',
            explanation: 'Correcto: si otro sitio abre, tu router y tu red sí tienen salida.',
          },
          {
            id: 'b',
            label: 'Se cortó el cable de internet de tu casa',
            explanation: 'Si se hubiera cortado tu cable, tampoco abriría YouTube.',
          },
          {
            id: 'c',
            label: 'Tu celular se quedó sin dirección IP',
            explanation: 'Sin IP no podrías cargar ningún sitio web.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Si YouTube sí abre, tu salida a internet está funcionando.',
          'El problema es específico de ese destino.',
          'La primera opción da el diagnóstico correcto.',
        ],
        feedbackCorrect: '¡Diagnóstico de experto! Ya sabes distinguir un fallo de tu casa de uno del servidor.',
        feedbackWrong:
          'Si otro sitio carga, tu router funciona: el problema está en el servidor de la bodega o en el dominio.',
        xp: 15,
      },
      {
        id: 'net-u1-l6-e7',
        type: 'tap_fill',
        language: 'http',
        prompt: 'Paso 7: el servidor ya preparó tu boleta. ¿A qué dirección la devuelve?',
        codeTemplate: 'Servidor responde a la IP de ___ del cliente.',
        options: ['origen', 'DNS', 'bodega'],
        answer: 'origen',
        hints: [
          'Es el remitente que venía anotado en tus paquetes.',
          'No es el DNS ni la bodega, sino quien envió el pedido.',
          'Toca origen.',
        ],
        feedbackCorrect: '¡Perfecto! El servidor siempre contesta a la IP de origen.',
        feedbackWrong:
          'Para que el recibo vuelva a tu celular, el servidor responde a tu IP de origen.',
        xp: 10,
      },
      {
        id: 'net-u1-l6-e8',
        type: 'multiple_choice',
        prompt: 'Cierre de proyecto: ¿cuál afirmación describe el recorrido correcto de un pedido en internet?',
        options: [
          {
            id: 'a',
            label: 'Tu cliente sale por el router, el DNS halla la IP y los paquetes llegan al servidor',
            explanation: 'Correcto: resume las cinco piezas clave en orden real.',
          },
          {
            id: 'b',
            label: 'El Wi-Fi guarda todas las páginas dentro de la nube del cielo',
            explanation: 'Recuerda: Wi-Fi es solo el enlace al router y la nube son servidores físicos.',
          },
          {
            id: 'c',
            label: 'El servidor siempre adivina lo que quieres sin pedirle nada',
            explanation: 'El servidor solo responde a peticiones del cliente.',
          },
        ],
        correctOptionId: 'a',
        hints: [
          'Busca la frase que mencione cliente, router, DNS, paquetes y servidor.',
          'Descarta las ideas mágicas sobre la nube o adivinar pedidos.',
          'La opción A resume la unidad completa.',
        ],
        feedbackCorrect: '¡Felicidades! Completaste el mini proyecto de la Unidad 1.',
        feedbackWrong:
          'La opción A reúne todo el recorrido: cliente, router, DNS, IP, paquetes y servidor.',
        xp: 15,
      },
    ],
  },
];
