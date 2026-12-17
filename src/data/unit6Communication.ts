import type {
  ConceptChoiceExercise,
  ExamTrap,
  GuidedStepExample,
  QuizQuestion,
  TheoryBlock,
} from '../types/course';

export const UNIT6_META = {
  id: 'u6' as const,
  number: 'Unidad 6',
  blockId: 'bloque2' as const,
  blockLabel: 'Bloque 2 · Comunicación y textos',
  title: 'Comunicación, tipos de texto y noticias',
  subtitle:
    'Elementos de la comunicación, propiedades textuales (adecuación, coherencia y cohesión), modalidades textuales, la noticia (6W) y detección de bulos.',
  estimatedMinutes: 40,
  illustration: '/src/assets/images/communication_media_art_1797490319559.jpg',
};

export const UNIT6_THEORY: TheoryBlock[] = [
  {
    id: 'u6-elementos',
    title: '1. Los 6 elementos de la comunicación',
    summary:
      'Cada vez que mandas un audio por WhatsApp, levantas la mano en clase o ves un semáforo en rojo, se activa el circuito de la comunicación.',
    keyPoints: [
      'Emisor: quien crea y envía el mensaje (tu amiga, un escritor, un semáforo).',
      'Receptor: quien recibe e interpreta el mensaje (tú, el público, una conductora).',
      'Mensaje: la información concreta que se transmite («¿Quedamos a las cinco?»).',
      'Código: el sistema de signos compartido que permite entenderse (el castellano, el euskera, el lenguaje de signos, los colores del semáforo).',
      'Canal: el medio físico por el que viaja el mensaje (el aire, el papel, la pantalla del móvil).',
      'Contexto o situación: el lugar, momento y circunstancias que ayudan a interpretar bien el mensaje (no significa lo mismo «¡Fuego!» en un cine que en una barbacoa).',
    ],
    examples: [
      {
        sentence: 'La entrenadora pita el final del partido de baloncesto en el polideportivo.',
        highlight: 'Comunicación no verbal',
        note: 'Emisor: entrenadora · Receptor: jugadoras · Mensaje: el partido terminó · Código: pitido largo · Canal: aire · Contexto: cancha de baloncesto.',
      },
    ],
    tip: '¡No confundas CÓDIGO con CANAL! El castellano o el código Morse es el CÓDIGO; el aire, el papel o la pantalla del móvil es el CANAL.',
  },
  {
    id: 'u6-propiedades',
    title: '2. Las 3 propiedades de un texto de 10: Adecuación, Coherencia y Cohesión',
    summary:
      'Para que un texto escrito u oral funcione bien en 1º de ESO no basta con no tener faltas: debe cumplir las tres grandes propiedades textuales.',
    keyPoints: [
      'Adecuación: adaptar el texto a la situación y al destinatario (no hablas igual en un correo al profesor que en un grupo de WhatsApp con tus amigas).',
      'Coherencia: todas las ideas deben tener sentido, girar en torno a un tema claro y seguir un orden lógico sin contradicciones.',
      'Cohesión: las frases deben estar bien «cosidas» entre sí mediante conectores (sin embargo, por eso, en primer lugar, además), sinónimos y pronombres que eviten repetir siempre la misma palabra.',
      'Conectores estrella para tus redacciones: de orden (en primer lugar, finalmente), de suma (además, también), de contraste (pero, sin embargo, no obstante), de causa (porque, ya que) y de consecuencia (por lo tanto, así que).',
    ],
    examples: [
      {
        sentence: '❌ «Ayer fui al cine. El cine era grande. En el cine vimos una peli.» → ✅ «Ayer fui al cine; la sala era enorme y allí vimos una película genial.»',
        highlight: 'Cohesión con sinónimos y adverbios',
        note: 'Sustituimos las repeticiones de «cine» por «la sala» y «allí» y enlazamos con «y».',
      },
    ],
    tip: 'Truco para memorizar las 3 propiedades: ADECUACIÓN (¿pega con la situación?), COHERENCIA (¿tiene sentido?), COHESIÓN (¿están bien cosidas las frases?).',
  },
  {
    id: 'u6-tipos-texto',
    title: '3. Las 5 grandes modalidades textuales',
    summary:
      'Según la intención de quien habla o escribe, los textos se clasifican en cinco grandes familias que aparecen en todos los exámenes de 1º de ESO.',
    keyPoints: [
      'Texto NARRATIVO: cuenta hechos reales o imaginarios que le ocurren a unos personajes en un tiempo y lugar (cuentos, novelas, noticias, anécdotas). Abundan los verbos de acción en pasado.',
      'Texto DESCRIPTIVO: pinta con palabras cómo es una persona, un objeto, un paisaje o un sentimiento. Puede ser objetiva (científica) o subjetiva (literaria). Abundan los adjetivos calificativos.',
      'Texto DIALOGADO: reproduce una conversación entre dos o más personas (teatro, entrevistas, cómics, chats). Usa rayas (—) o comillas.',
      'Texto EXPOSITIVO: explica un tema con claridad y orden para que el lector aprenda (artículos de enciclopedia, libros de texto, presentaciones de clase).',
      'Texto INSTRUCTIVO (y argumentativo básico): el instructivo da pasos ordenados para hacer algo (recetas, reglas de un juego, manuales; usa imperativos o infinitivos); el argumentativo defiende una opinión con razones.',
    ],
    examples: [
      {
        sentence: '«Bate dos huevos, añade una pizca de sal y vierte la mezcla en la sartén caliente.»',
        highlight: 'Texto instructivo',
        note: 'Usa verbos en imperativo («bate», «añade», «vierte») y pasos ordenados.',
      },
    ],
    tip: 'Fíjate en los verbos y adjetivos: muchos adjetivos = descriptivo; verbos de acción en pasado = narrativo; imperativos paso a paso = instructivo.',
  },
  {
    id: 'u6-noticia-bulos',
    title: '4. La noticia (las 6W) y cómo detectar bulos (alfabetización mediática)',
    summary:
      'En el currículo de Euskadi es clave saber leer noticias con ojo crítico y no dejarse engañar por noticias falsas (bulos o fake news) en redes sociales.',
    keyPoints: [
      'Estructura de la noticia (pirámide invertida, de lo más importante al detalle): 1. Titular (llama la atención y resume el hecho) · 2. Entradilla o lead (primer párrafo con lo esencial) · 3. Cuerpo de la noticia (desarrolla datos y testimonios).',
      'Las 6W del periodismo: ¿Qué pasó? (What) · ¿Quién? (Who) · ¿Cuándo? (When) · ¿Dónde? (Where) · ¿Cómo? (How) · ¿Por qué? (Why).',
      'Diferencia clave: la NOTICIA informa de hechos objetivos (sin opinar); el artículo de opinión o la reseña expresa el punto de vista personal del autor.',
      'Protocolo antibulos (4 pasos antes de compartir): 1. Comprueba la fuente y el autor (¿es un medio fiable o un perfil anónimo?) · 2. Lee más allá del titular sensacionalista · 3. Verifica la fecha y busca si otros medios serios lo confirman · 4. Sospecha de frases en MAYÚSCULAS tipo «¡URGENTE! ¡COMPÁRTELO ANTES DE QUE LO BORREN!».',
    ],
    examples: [
      {
        sentence: '«Estudiantes de 1º ESO de Bilbao restauran 200 libros infantiles para la biblioteca del barrio este sábado.»',
        highlight: 'Titular objetivo con Qué, Quién, Dónde y Cuándo',
        note: 'Informa de un hecho comprobable sin exageraciones ni insultos.',
      },
    ],
    tip: 'Si un titular solo busca enfadarte o asustarte con exclamaciones y NO cita fuentes ni fecha, ¡frena! Casi seguro es un bulo o «clickbait».',
  },
];

export const UNIT6_TABLES = {
  communicationElements: [
    { element: 'Emisor', question: '¿Quién envía el mensaje?', example: 'La profesora / un cartel de tráfico' },
    { element: 'Receptor', question: '¿Quién lo recibe y entiende?', example: 'La clase / las peatonas' },
    { element: 'Mensaje', question: '¿Qué información se transmite?', example: '«Mañana traed el libro de lectura»' },
    { element: 'Código', question: '¿Con qué sistema de signos?', example: 'Lengua castellana, euskera, señales, emojis' },
    { element: 'Canal', question: '¿Por qué medio físico viaja?', example: 'Ondas sonoras (aire), papel, pantalla' },
    { element: 'Contexto', question: '¿En qué situación y lugar ocurre?', example: 'En el aula al terminar la hora de Lengua' },
  ],
  connectors: [
    { type: 'Ordenar ideas', list: 'En primer lugar, a continuación, por último, finalmente' },
    { type: 'Añadir información', list: 'Además, también, asimismo, incluso' },
    { type: 'Contraste / oposición', list: 'Pero, sin embargo, no obstante, en cambio, aunque' },
    { type: 'Causa', list: 'Porque, ya que, puesto que, debido a que' },
    { type: 'Consecuencia', list: 'Por lo tanto, así que, por consiguiente, en consecuencia' },
    { type: 'Explicar o ejemplificar', list: 'Es decir, o sea, por ejemplo, en otras palabras' },
  ],
};

export const UNIT6_GUIDED: GuidedStepExample[] = [
  {
    id: 'u6-g1',
    title: 'Radiografía completa de una noticia real de clase',
    subtitle: 'Cómo sacar las 6W y comprobar su estructura paso a paso',
    prompt: 'Titular: «Un grupo de escolares de Getxo recoge 120 kilos de plásticos en la playa de Ereaga». Entradilla: «Ayer por la mañana, cuarenta alumnas y alumnos de 1º de ESO limpiaron la arena con guantes y bolsas reciclables para proteger la fauna marina.»',
    steps: [
      {
        label: 'Paso 1 · Localizar Qué y Quién',
        detail: 'Qué: recogieron 120 kilos de plásticos. Quién: cuarenta escolares de 1º de ESO de Getxo.',
        result: 'Hecho central y protagonistas claros',
      },
      {
        label: 'Paso 2 · Localizar Cuándo y Dónde',
        detail: 'Cuándo: ayer por la mañana. Dónde: en la playa de Ereaga (Getxo).',
        result: 'Tiempo y espacio comprobables',
      },
      {
        label: 'Paso 3 · Localizar Cómo y Por qué',
        detail: 'Cómo: con guantes y bolsas reciclables. Por qué: para proteger la fauna marina.',
        result: '6W completas · Noticia objetiva',
      },
    ],
    finalTakeaway: 'Una buena entradilla responde en 3 líneas a casi todas las 6W con lenguaje claro y sin opiniones personales.',
  },
  {
    id: 'u6-g2',
    title: 'Mejorar un texto sin cohesión ni conectores',
    subtitle: 'Transforma un borrador flojo en una redacción de sobresaliente',
    prompt: 'Borrador: «Me encanta leer cómics. Los cómics son rápidos. No tuve tiempo. Tenía examen de Mates. Leeré hoy.»',
    steps: [
      {
        label: 'Paso 1 · Detectar repeticiones innecesarias',
        detail: 'Se repite «cómics» dos veces seguidas y todas las frases son cortas y sueltas.',
        result: 'Falta cohesión léxica y conectores',
      },
      {
        label: 'Paso 2 · Elegir conectores adecuados',
        detail: 'Usamos «porque» (causa), «sin embargo» (contraste) y «por eso» (consecuencia).',
        result: 'Relaciones lógicas claras entre ideas',
      },
      {
        label: 'Paso 3 · Reescribir con fluidez',
        detail: '«Me encanta leer cómics porque son ágiles y divertidos. Sin embargo, ayer no tuve tiempo ya que tenía examen de Matemáticas; por eso, hoy disfrutaré de uno nuevo.»',
        result: 'Texto cohesionado y de nivel de examen',
      },
    ],
    finalTakeaway: 'Solo con 3 conectores bien puestos («porque», «sin embargo», «por eso») una redacción sube dos puntos de golpe.',
  },
];

export const UNIT6_PRACTICE: ConceptChoiceExercise[] = [
  {
    id: 'u6-p1',
    tag: 'Elementos de comunicación',
    level: 'Básico',
    prompt: 'Ane envía un correo electrónico en castellano a su abuelo desde el ordenador. ¿Cuál es el CÓDIGO y cuál es el CANAL?',
    options: [
      'Código: el ordenador · Canal: el castellano',
      'Código: la lengua castellana · Canal: el correo electrónico / pantalla',
      'Código: el abuelo · Canal: Ane',
      'Código: el saludo · Canal: el contexto',
    ],
    correctIndex: 1,
    hint: 'El idioma que ambos comparten es el CÓDIGO; el medio físico/digital por el que llega es el CANAL.',
    explanation: '¡Perfecto! El código siempre es el sistema de signos compartido (castellano) y el canal es el soporte por el que viaja el mensaje.',
  },
  {
    id: 'u6-p2',
    tag: 'Modalidades textuales',
    level: 'Básico',
    prompt: '¿Qué tipo de texto es este fragmento?',
    excerpt: '«La biblioteca tenía techos altísimos de madera clara, estanterías rebosantes de lomos coloridos y un suave olor a papel antiguo.»',
    options: ['Texto instructivo', 'Texto descriptivo', 'Texto dialogado', 'Texto argumentativo'],
    correctIndex: 1,
    hint: 'Fíjate en la cantidad de adjetivos («altísimos», «clara», «coloridos», «suave», «antiguo») que pintan el lugar.',
    explanation: '¡Exacto! Describe cómo es un espacio empleando abundantes adjetivos y detalles sensoriales.',
  },
  {
    id: 'u6-p3',
    tag: 'Cohesión y conectores',
    level: 'Intermedio',
    prompt: '¿Qué conector de CONTRASTE encaja mejor en el hueco? «Entrenamos bajo la lluvia toda la semana; _______, ganamos el torneo escolar.»',
    options: ['porque', 'en primer lugar', 'sin embargo', 'por ejemplo'],
    correctIndex: 2,
    hint: 'La segunda idea sorprende respecto a la primera (a pesar de la lluvia, ganaron).',
    explanation: '«Sin embargo» (o «no obstante») expresa oposición/contraste entre dos ideas y va siempre entre pausas.',
  },
  {
    id: 'u6-p4',
    tag: 'Propiedades textuales',
    level: 'Intermedio',
    prompt: 'Un alumno escribe un texto donde primero dice que su perro es blanco y pequeño, dos líneas después dice que es un caballo gigante y al final habla de la receta de la tortilla. ¿Qué propiedad falla principalmente?',
    options: ['La coherencia', 'La caligrafía', 'El canal', 'La rima'],
    correctIndex: 0,
    hint: 'Cuando las ideas se contradicen y no tienen un tema unitario ni lógica, falla el sentido global.',
    explanation: '¡Muy bien! Falla la COHERENCIA porque el texto carece de unidad temática y se contradice a sí mismo.',
  },
  {
    id: 'u6-p5',
    tag: 'Detectar bulos',
    level: 'Examen',
    prompt: 'Recibes en un chat esta cadena: «¡¡¡URGENTE!!! Mañana cierran TODOS los colegios de Euskadi por un meteorito rosa. ¡Reenvíalo a 10 personas ya! (Sin firma ni fuente)». ¿Qué debes hacer?',
    options: [
      'Reenviarla corriendo para avisar a toda la clase.',
      'Creerla porque lleva muchas exclamaciones.',
      'No reenviarla y contrastarla en medios oficiales o la web del Departamento de Educación.',
      'Cambiar el color del meteorito y enviarla.',
    ],
    correctIndex: 2,
    hint: 'Las mayúsculas alarmistas, la prisa por reenviar y la ausencia de fuentes son señales clásicas de un bulo.',
    explanation: '¡Detector antibulos activado! Nunca compartas mensajes sin comprobar si fuentes oficiales o medios fiables lo confirman.',
  },
];

export const UNIT6_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u6-t1',
    title: 'Confundir CÓDIGO con CANAL',
    wrongExample: '«En una llamada de teléfono, el código es el teléfono.» ❌',
    rightExample: '«El teléfono/aire es el CANAL; el idioma (castellano o euskera) es el CÓDIGO.» ✅',
    explanation:
      'Es el fallo número 1 en el tema de comunicación. El canal siempre es algo físico o técnico por donde viaja la señal; el código es el lenguaje o conjunto de reglas.',
    trick: 'Si lo puedes tocar o es el aire/cable/pantalla → CANAL. Si es un idioma o sistema de signos que tienes que saber para entender → CÓDIGO.',
  },
  {
    id: 'u6-t2',
    title: 'Confundir COHERENCIA con COHESIÓN',
    wrongExample: '«Repetir cinco veces "entonces" es un fallo de coherencia.» ❌',
    rightExample: '«Repetir siempre la misma palabra es un fallo de COHESIÓN; contradecirse o salirse del tema es un fallo de COHERENCIA.» ✅',
    explanation:
      'La coherencia mira el «cerebro» del texto (si tiene sentido y orden lógico); la cohesión mira las «costuras» (conectores, pronombres, sinónimos y puntuación).',
    trick: 'COHERENCIA = sentido y lógica · COHESIÓN = costuras (conectores y evitar repeticiones).',
  },
  {
    id: 'u6-t3',
    title: 'Mezclar hechos con opiniones en una noticia',
    wrongExample: '«Ayer el equipo local jugó fatal y el árbitro fue horrible.» (en una noticia) ❌',
    rightExample: '«El equipo local perdió 2-0 ante el líder en un partido con tres tarjetas amarillas.» ✅',
    explanation:
      'Una noticia debe ser objetiva y centrarse en datos comprobables. Las valoraciones subjetivas («fatal», «horrible») pertenecen a los textos de opinión.',
    trick: 'Si la frase dice «fatal», «genial» o «yo creo», NO es una noticia objetiva: es opinión.',
  },
];

export const UNIT6_MINITEST: QuizQuestion[] = [
  {
    id: 'u6-q1',
    unitId: 'u6',
    prompt: 'En un semáforo en rojo que detiene a una ciclista, ¿qué elemento es el CÓDIGO?',
    options: ['La ciclista', 'El sistema de colores de las señales de tráfico', 'La calle', 'El poste metálico'],
    correctIndex: 1,
    explanation: 'El sistema de significados rojo/ámbar/verde es el código compartido que la ciclista sabe interpretar.',
  },
  {
    id: 'u6-q2',
    unitId: 'u6',
    prompt: '¿Qué propiedad textual garantiza que usemos un tono formal con el director y coloquial con nuestras amigas?',
    options: ['Adecuación', 'Métrica', 'Rima', 'Polisemia'],
    correctIndex: 0,
    explanation: 'La adecuación consiste en adaptar el registro y el vocabulario a la situación y al destinatario.',
  },
  {
    id: 'u6-q3',
    unitId: 'u6',
    prompt: '¿Qué tipo de conector es «por lo tanto»?',
    options: ['De contraste', 'De consecuencia', 'De orden temporal', 'De causa'],
    correctIndex: 1,
    explanation: '«Por lo tanto» o «así que» introducen la consecuencia de lo que se acaba de explicar.',
  },
  {
    id: 'u6-q4',
    unitId: 'u6',
    prompt: 'Una receta de cocina paso a paso con verbos en imperativo es un texto...',
    options: ['Lírico', 'Instructivo', 'Teatral', 'Argumentativo'],
    correctIndex: 1,
    explanation: 'Los textos instructivos dan indicaciones ordenadas para realizar una tarea (recetas, normas de juegos, manuales).',
  },
  {
    id: 'u6-q5',
    unitId: 'u6',
    prompt: '¿Qué parte de la noticia resume lo más importante (las 6W) justo debajo del titular?',
    options: ['La moraleja', 'La entradilla o lead', 'La acotación', 'La estrofa'],
    correctIndex: 1,
    explanation: 'La entradilla (o lead) es el primer párrafo de la noticia donde se concentran los datos esenciales.',
  },
  {
    id: 'u6-q6',
    unitId: 'u6',
    prompt: '¿Cuál de estas características es típica de un TEXTO EXPOSITIVO?',
    options: [
      'Explicar un tema con claridad, objetividad y orden para informar o enseñar',
      'Contar las aventuras inventadas de un dragón',
      'Escribir versos con rima consonante',
      'Usar acotaciones entre paréntesis para los actores',
    ],
    correctIndex: 0,
    explanation: 'Los textos expositivos (enciclopedias, apuntes, reportajes divulgativos) transmiten conocimiento de forma clara y ordenada.',
  },
  {
    id: 'u6-q7',
    unitId: 'u6',
    prompt: '¿Cuál de estas pistas delata con mayor probabilidad un BULO (noticia falsa)?',
    options: [
      'Cita la fecha, el lugar y una fuente oficial comprobable.',
      'Tiene titular en mayúsculas alarmistas, falta de firma y pide reenviar con urgencia.',
      'Incluye datos contrastados en dos periódicos distintos.',
      'Presenta un titular claro sin exageraciones.',
    ],
    correctIndex: 1,
    explanation: 'El alarmismo, las mayúsculas exageradas, el anonimato y la presión para compartir son rasgos clásicos de los bulos.',
  },
  {
    id: 'u6-q8',
    unitId: 'u6',
    prompt: 'Sustituir un sustantivo repetido por un sinónimo o pronombre mejora la...',
    options: ['Cohesión del texto', 'Voz pasiva', 'Tilde diacrítica', 'Acentuación llana'],
    correctIndex: 0,
    explanation: 'Los sinónimos, pronombres y conectores son los mecanismos principales de la cohesión textual.',
  },
];
