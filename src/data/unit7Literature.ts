import type {
  ConceptChoiceExercise,
  ExamTrap,
  GuidedStepExample,
  QuizQuestion,
  TheoryBlock,
} from '../types/course';

export const UNIT7_META = {
  id: 'u7' as const,
  number: 'Unidad 7',
  blockId: 'bloque3' as const,
  blockLabel: 'Bloque 3 · Educación literaria',
  title: 'Géneros literarios, métrica y figuras retóricas',
  subtitle:
    'Lenguaje literario, los 3 grandes géneros (narrativa, lírica y teatro), cómo medir versos (sinalefa y rima) y las 7 figuras retóricas esenciales de 1º ESO.',
  estimatedMinutes: 45,
  illustration: '/src/assets/images/literature_magic_art_1797490320684.jpg',
};

export const UNIT7_THEORY: TheoryBlock[] = [
  {
    id: 'u7-generos',
    title: '1. ¿Qué es la literatura? Los 3 grandes géneros literarios',
    summary:
      'La literatura usa las palabras como un arte para emocionar, imaginar otros mundos y hacernos reflexionar. Todas las obras literarias pertenecen a tres grandes géneros.',
    keyPoints: [
      'NARRATIVA: un narrador cuenta una historia con personajes, espacio y tiempo. Estructura clásica: planteamiento, nudo y desenlace. Subgéneros clave: cuento (breve), novela (extensa), leyenda (hecho maravilloso ligado a un lugar real, como las leyendas de Mari o los lamias en Euskadi), mito y fábula (con moraleja).',
      'LÍRICA (poesía): expresa sentimientos, emociones o impresiones personales, normalmente en verso con ritmo y musicalidad (aunque también existe prosa poética).',
      'TEATRO (género dramático): nace para ser representado en un escenario ante un público. No tiene narrador; la historia avanza mediante los DIÁLOGOS de los personajes y las ACOTACIONES (indicaciones entre paréntesis o cursiva sobre gestos, luces y vestuario). Subgéneros: tragedia, comedia y drama.',
      'Tipos de narrador en 1º ESO: Narrador interno en 1ª persona (protagonista: «Abrí la puerta con miedo») y Narrador externo en 3ª persona (omnisciente si sabe lo que piensan todos, u observador si solo cuenta lo que se ve).',
    ],
    examples: [
      {
        sentence: 'NORA. (Asomándose a la ventana con una linterna). —¿Has oído ese ruido en el tejado?',
        highlight: 'Texto teatral con acotación y diálogo',
        note: 'El nombre del personaje delante + la indicación entre paréntesis (acotación) demuestran al instante que es teatro.',
      },
    ],
    tip: 'Truco de examen en 3 segundos: ¿Tiene narrador? → Narrativa. ¿Versos y emociones? → Lírica. ¿Nombres en mayúsculas + acotaciones entre paréntesis? → Teatro.',
  },
  {
    id: 'u7-metrica',
    title: '2. Métrica fácil: cómo medir versos y reconocer la rima',
    summary:
      'Medir un verso es contar sus sílabas métricas. Solo tienes que recordar DOS reglas de oro que siempre caen en 1º de ESO.',
    keyPoints: [
      'REGLA 1 — LA SINALEFA: cuando una palabra termina en vocal y la siguiente empieza por vocal (o por h + vocal), esas dos vocales se unen y cuentan como UNA sola sílaba métrica. Ejemplo: «ca-mi-nan-te_es tu_he-ri-da» → «te_es» se unen.',
      'REGLA 2 — LA ÚLTIMA PALABRA DEL VERSO: si la última palabra es AGUDA (o monosílaba), se SUMA +1 sílaba. Si es LLANA, se queda igual (+0). Si es ESDRÚJULA, se RESTA -1 sílaba.',
      'Versos de arte menor (hasta 8 sílabas, rima con letra minúscula: a, b) vs. Versos de arte mayor (9 o más sílabas, rima con letra MAYÚSCULA: A, B).',
      'Tipos de rima (se mira siempre desde la ÚLTIMA VOCAL ACENTUADA del verso): Rima CONSONANTE (coinciden vocales Y consonantes: ca-mi-n**ar** / so-ñ**ar**) vs. Rima ASONANTE (solo coinciden las vocales: c**a**-s**a** / pl**a**-y**a**). Si un verso no rima con ninguno, es verso suelto (—).',
    ],
    examples: [
      {
        sentence: '«Ca-mi-nan-te, no_hay ca-mi-no» → 8 sílabas (llana: +0) · «se_ha-ce ca-mi-no_al an-dar» → 7 + 1 = 8 sílabas (aguda: +1)',
        highlight: 'Sinalefa + regla de la aguda (Antonio Machado)',
        note: 'Gracias a la sinalefa («no_hay», «se_ha», «no_al») y a sumar +1 por la aguda «andar», ambos versos miden exactamente 8 sílabas (octosílabos).',
      },
    ],
    tip: '¡Nunca olvides mirar la última palabra del verso! Es el truco más fácil para clavar la medida en el examen: Aguda +1, Llana =, Esdrújula -1.',
  },
  {
    id: 'u7-figuras',
    title: '3. Las 7 figuras retóricas imprescindibles de 1º de ESO',
    summary:
      'Los recursos literarios o figuras retóricas son trucos creativos con las palabras para dar belleza, ritmo o fuerza a un poema, una canción o un cuento.',
    keyPoints: [
      'COMPARACIÓN o SÍMIL: relaciona dos cosas parecidas usando un nexo comparativo («como», «parece», «cual»). Ej.: «Sus ojos brillan COMO dos estrellas.»',
      'METÁFORA: identifica directamente una cosa con otra SIN usar «como». Ej.: «Las perlas de tu boca» (dientes) o «Tus ojos son dos luceros».',
      'PERSONIFICACIÓN (prosopopeya): atribuye cualidades o acciones humanas a animales, objetos o elementos de la naturaleza. Ej.: «El viento susurraba secretos a los árboles.»',
      'HIPÉRBOLE: exageración enorme e imposible para dar énfasis o humor. Ej.: «Te he llamado un millón de veces» o «Lloró ríos de lágrimas».',
      'ANÁFORA: repetición de una o varias palabras al PRINCIPIO de varios versos seguidos. Ej.: «Verde que te quiero verde. / Verde viento. Verdes ramas.»',
      'ALITERACIÓN: repetición intencionada de un mismo sonido para imitar un ruido o dar musicalidad. Ej.: «En el silencio solo se escuchaba un susurro de abejas que sonaba» (sonido s).',
      'EPÍTETO: adjetivo que expresa una cualidad propia e obvia del sustantivo para embellecerlo. Ej.: «la blanca nieve», «el frío hielo», «la verde hierba».',
    ],
    examples: [
      {
        sentence: '«Tus cabellos son COMO oro» (Comparación) ↔ «Tus cabellos son oro puro» (Metáfora)',
        highlight: 'La diferencia en 1 palabra',
        note: 'Con «como» es comparación/símil; al quitar «como» y unirlos directamente pasa a ser metáfora.',
      },
    ],
    tip: '¿Dudas entre metáfora y comparación? Busca la palabra «como» o «parece». Si está, es COMPARACIÓN; si no está, es METÁFORA.',
  },
];

export const UNIT7_TABLES = {
  genres: [
    {
      genre: 'Narrativa',
      purpose: 'Contar una historia real o imaginaria',
      keyElements: 'Narrador (1ª o 3ª pers.), personajes, espacio, tiempo, trama',
      subgenres: 'Cuento, novela, leyenda, mito, fábula',
    },
    {
      genre: 'Lírica',
      purpose: 'Expresar sentimientos, emociones y belleza sonora',
      keyElements: 'Verso, estrofa, ritmo, métrica (sílabas), rima asonante/consonante',
      subgenres: 'Poema, canción, romance, haiku, oda',
    },
    {
      genre: 'Teatro (Dramática)',
      purpose: 'Representar conflictos en escena ante un público',
      keyElements: 'Diálogos, monólogos, acotaciones, actos y escenas (SIN narrador)',
      subgenres: 'Comedia, tragedia, drama',
    },
  ],
  rhetoricalFigures: [
    { figure: 'Comparación / Símil', trick: 'Lleva «como» o «parece»', example: 'Rápida como un rayo.' },
    { figure: 'Metáfora', trick: 'Identificación directa SIN «como»', example: 'El algodón del cielo (nubes).' },
    { figure: 'Personificación', trick: 'Objetos o naturaleza hacen cosas humanas', example: 'La luna sonreía cansada.' },
    { figure: 'Hipérbole', trick: 'Exageración gigantesca', example: 'Me muero de hambre; pesa una tonelada.' },
    { figure: 'Anáfora', trick: 'Repite palabras al INICIO de versos', example: 'Temprano levantó... / Temprano madrugó...' },
    { figure: 'Aliteración', trick: 'Repite un sonido para dar efecto', example: 'Tres tristes tigres... / susurro sonaba.' },
    { figure: 'Epíteto', trick: 'Adjetivo evidente del sustantivo', example: 'La blanca nieve, el cálido fuego.' },
  ],
};

export const UNIT7_GUIDED: GuidedStepExample[] = [
  {
    id: 'u7-g1',
    title: 'Medir y analizar la rima de dos versos paso a paso',
    subtitle: 'Aplica la sinalefa, la última palabra y la rima sin fallar',
    prompt: 'Verso 1: «Con diez cañones por banda,» / Verso 2: «viento en popa, a toda vela,» (José de Espronceda)',
    steps: [
      {
        label: 'Paso 1 · Separar en sílabas y buscar sinalefas',
        detail: 'V1: Con-diez-ca-ño-nes-por-ban-da (8). V2: vien-to_en-po-pa,_a-to-da-ve-la → «to_en» y «pa,_a» son dos sinalefas (8).',
        result: '8 sílabas en ambos versos',
      },
      {
        label: 'Paso 2 · Comprobar la última palabra de cada verso',
        detail: '«banda» es llana (+0 → 8). «vela» es llana (+0 → 8). Son versos octosílabos (arte menor).',
        result: '8a / 8b (arte menor)',
      },
      {
        label: 'Paso 3 · Comprobar si riman entre sí',
        detail: '«b**anda**» (-anda) y «v**ela**» (-ela) no coinciden ni en vocales ni en consonantes entre ellos (rimarán con los versos 3 y 4 de la estrofa).',
        result: 'Esquema métrico iniciado: 8 — / 8a',
      },
    ],
    finalTakeaway: 'La coma (,) NO impide la sinalefa en poesía: «po-pa,_a» se une en una sola sílaba métrica.',
  },
  {
    id: 'u7-g2',
    title: 'Cazar figuras retóricas en versos y canciones',
    subtitle: 'Cómo justificar cada recurso literario en un comentario de texto',
    prompt: '«El mar enfadado rugía contra las rocas como un león gigante.»',
    steps: [
      {
        label: 'Paso 1 · Buscar acciones humanas en la naturaleza',
        detail: 'El mar no puede «enfadarse» ni sentir emociones humanas: se le da un sentimiento humano.',
        result: 'Personificación («El mar enfadado»)',
      },
      {
        label: 'Paso 2 · Buscar nexos comparativos («como», «parece»)',
        detail: 'Aparece claramente «como un león gigante» relacionando el ruido del mar con un león.',
        result: 'Comparación o Símil',
      },
      {
        label: 'Paso 3 · Redactar la justificación completa',
        detail: 'En una sola frase pueden convivir dos figuras retóricas distintas: señalar las dos asegura la máxima nota.',
        result: 'Análisis literario completo',
      },
    ],
    finalTakeaway: 'En un mismo verso puede haber más de una figura retórica: revisa siempre primero si hay «como», emoción humana o exageración.',
  },
];

export const UNIT7_PRACTICE: ConceptChoiceExercise[] = [
  {
    id: 'u7-p1',
    tag: 'Figuras retóricas',
    level: 'Básico',
    prompt: '¿Qué figura retórica aparece en «Las estrellas nos guiñaban un ojo desde el cielo de Donostia»?',
    options: ['Hipérbole', 'Personificación', 'Aliteración', 'Epíteto'],
    correctIndex: 1,
    hint: 'Las estrellas no tienen ojos ni pueden guiñar: están haciendo una acción propia de personas.',
    explanation: '¡Exacto! Atribuir acciones o sentimientos humanos a elementos de la naturaleza es una PERSONIFICACIÓN.',
  },
  {
    id: 'u7-p2',
    tag: 'Metáfora vs. Comparación',
    level: 'Básico',
    prompt: '¿En cuál de estas frases hay una METÁFORA (y NO una comparación)?',
    options: [
      'Sus lágrimas caían como gotas de lluvia.',
      'La luna parece una moneda de plata.',
      'La luna es una linterna de plata en la noche.',
      'Corría tan rápido como una gacela.',
    ],
    correctIndex: 2,
    hint: 'La metáfora identifica directamente dos elementos SIN usar «como», «parece» ni «tan... como».',
    explanation: '¡Clavado! «La luna es una linterna de plata» identifica directamente luna = linterna sin nexo comparativo.',
  },
  {
    id: 'u7-p3',
    tag: 'Métrica y sinalefa',
    level: 'Intermedio',
    prompt: '¿Cuántas sílabas métricas tiene el verso «Mi voz que canta al mar» (aplicando sinalefa y regla de la última palabra)?',
    options: ['6 sílabas', '7 sílabas', '8 sílabas', '5 sílabas'],
    correctIndex: 1,
    hint: 'Cuenta: Mi (1) voz (2) que (3) can (4) ta_al (5, sinalefa!) mar (6) + 1 por ser monosílaba/aguda = ...',
    explanation: '¡De 10! «Mi-voz-que-can-ta_al-mar» tiene 6 sílabas con la sinalefa «ta_al», y como «mar» es monosílaba (aguda), sumamos +1 → 7 sílabas (heptasílabo).',
  },
  {
    id: 'u7-p4',
    tag: 'Tipos de rima',
    level: 'Intermedio',
    prompt: '¿Qué tipo de rima tienen las palabras «cielo» y «viento» al final de dos versos?',
    options: [
      'Rima consonante',
      'Rima asonante',
      'No riman en absoluto',
      'Rima esdrújula',
    ],
    correctIndex: 1,
    hint: 'Mira desde la última vocal acentuada: ci-E-l-O / vi-E-nt-O. ¿Coinciden solo las vocales o también las consonantes?',
    explanation: '¡Muy bien! Solo coinciden las vocales desde la sílaba tónica (e - o), mientras que las consonantes (l vs nt) son distintas: RIMA ASONANTE.',
  },
  {
    id: 'u7-p5',
    tag: 'Géneros literarios',
    level: 'Examen',
    prompt: '¿A qué género literario pertenece este fragmento?',
    excerpt: '«AMAIA. (Deja la mochila sobre la mesa y mira el reloj nerviosa). —¡Otra vez llegamos tarde al ensayo!»',
    options: ['Narrativa (leyenda)', 'Lírica (romance)', 'Teatro (género dramático)', 'Texto expositivo'],
    correctIndex: 2,
    hint: 'No hay narrador: solo el nombre del personaje, una acotación entre paréntesis y su diálogo directo.',
    explanation: '¡Exacto! El teatro se reconoce al momento por los nombres de personajes, los diálogos directos y las acotaciones escénicas.',
  },
];

export const UNIT7_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u7-t1',
    title: 'Olvidar sumar +1 si el verso acaba en palabra aguda o monosílaba',
    wrongExample: '«Por la mar corre la sal» → 7 sílabas ❌',
    rightExample: '«Por-la-mar-co-rre-la-sal» → 7 + 1 (por «sal», monosílaba) = 8 sílabas ✅',
    explanation:
      'En métrica española las palabras monosílabas al final de verso cuentan como agudas y SIEMPRE suman una sílaba métrica extra.',
    trick: 'Mira siempre la última palabra del verso antes de escribir el número: Aguda/Monosílaba = +1 · Llana = igual · Esdrújula = -1.',
  },
  {
    id: 'u7-t2',
    title: 'Confundir rima asonante y consonante',
    wrongExample: '«"casa" y "playa" tienen rima consonante porque suenan parecido.» ❌',
    rightExample: '«"cAsA" y "plAyA" tienen rima ASONANTE (solo coinciden las vocales a-a; las consonantes s y y son distintas).» ✅',
    explanation:
      'Para que sea consonante deben coincidir TODAS las letras (vocales Y consonantes) a partir de la última vocal acentuada (casa / pasa).',
    trick: 'CONsonante = CON vocales y CONsonantes. Asonante = solo vocales.',
  },
  {
    id: 'u7-t3',
    title: 'Confundir el narrador con el autor real del libro',
    wrongExample: '«Si la novela está en 1ª persona, le pasó de verdad al escritor.» ❌',
    rightExample: '«El autor es la persona real; el narrador es la voz inventada que cuenta la historia dentro del libro.» ✅',
    explanation:
      'Una autora puede inventar un narrador en 1ª persona que sea un pirata, un gato o una astronauta del año 3000.',
    trick: 'Autor = firma en la portada · Narrador = la voz que te habla dentro de las páginas.',
  },
];

export const UNIT7_MINITEST: QuizQuestion[] = [
  {
    id: 'u7-q1',
    unitId: 'u7',
    prompt: '¿Cuál de estos géneros literarios carece de narrador y se construye con diálogos y acotaciones?',
    options: ['La narrativa', 'La lírica', 'El teatro (género dramático)', 'La fábula'],
    correctIndex: 2,
    explanation: 'El teatro está concebido para representarse en escena mediante los diálogos de los personajes y las acotaciones.',
  },
  {
    id: 'u7-q2',
    unitId: 'u7',
    prompt: '¿Qué figura retórica hay en «Te he esperado mil años en la parada del metro»?',
    options: ['Epíteto', 'Hipérbole', 'Anáfora', 'Aliteración'],
    correctIndex: 1,
    explanation: 'Es una exageración descomunal imposible en la realidad: una hipérbole.',
  },
  {
    id: 'u7-q3',
    unitId: 'u7',
    prompt: '¿Qué es la SINALEFA en métrica?',
    options: [
      'Unir en una sola sílaba métrica la vocal final de una palabra y la vocal inicial de la siguiente',
      'Separar dos vocales fuertes en sílabas distintas',
      'Repetir una palabra al principio de varios versos',
      'Restar una sílaba cuando la palabra es aguda',
    ],
    correctIndex: 0,
    explanation: 'La sinalefa une en una única sílaba métrica el final vocálico de una palabra y el inicio vocálico (o con h) de la siguiente.',
  },
  {
    id: 'u7-q4',
    unitId: 'u7',
    prompt: 'Si un verso termina en palabra ESDRÚJULA («pájaro»), ¿qué hacemos al contar sus sílabas métricas?',
    options: ['Sumamos +1 sílaba', 'Restamos -1 sílaba', 'Lo dejamos igual', 'Sumamos +2 sílabas'],
    correctIndex: 1,
    explanation: 'Regla métrica de la última palabra: aguda (+1), llana (+0), esdrújula (-1).',
  },
  {
    id: 'u7-q5',
    unitId: 'u7',
    prompt: '¿Qué tipo de rima tienen «corazón» y «canción»?',
    options: ['Rima consonante', 'Rima asonante', 'Verso libre', 'Sin rima'],
    correctIndex: 0,
    explanation: 'Desde la última vocal acentuada coinciden vocal y consonante (-ón / -ón): rima consonante.',
  },
  {
    id: 'u7-q6',
    unitId: 'u7',
    prompt: '¿Qué figura retórica es «la blanca nieve»?',
    options: ['Metáfora', 'Epíteto', 'Hipérbole', 'Anáfora'],
    correctIndex: 1,
    explanation: 'El epíteto destaca una cualidad inherente y obvia del sustantivo («blanca» nieve, «frío» hielo).',
  },
  {
    id: 'u7-q7',
    unitId: 'u7',
    prompt: '«Mientras el sol dormía, / mientras la lluvia caía...» ¿Qué recurso literario destaca al principio de ambos versos?',
    options: ['Anáfora', 'Símil', 'Hipérbole', 'Epíteto'],
    correctIndex: 0,
    explanation: 'La repetición de la palabra «Mientras» al inicio de dos o más versos seguidos se llama anáfora.',
  },
  {
    id: 'u7-q8',
    unitId: 'u7',
    prompt: 'Una historia popular antigua sobre seres fantásticos vinculada a un monte real de Euskadi (como Mari en el Anboto) es una...',
    options: ['Noticia', 'Leyenda', 'Acotación', 'Receta'],
    correctIndex: 1,
    explanation: 'La leyenda es un relato narrativo tradicional que mezcla elementos fantásticos con lugares o personajes reales.',
  },
];
