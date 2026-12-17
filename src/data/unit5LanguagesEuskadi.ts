import type {
  ConceptChoiceExercise,
  ExamTrap,
  GuidedStepExample,
  QuizQuestion,
  TheoryBlock,
} from '../types/course';

export const UNIT5_META = {
  id: 'u5' as const,
  number: 'Unidad 5',
  blockId: 'bloque1' as const,
  blockLabel: 'Bloque 1 · Las lenguas y sus hablantes',
  title: 'Las lenguas de Euskadi, España y el mundo',
  subtitle:
    'Plurilingüismo en Euskadi (euskera y castellano), lenguas cooficiales de España, vasquismos, variedades del español y prevención de prejuicios lingüísticos.',
  estimatedMinutes: 35,
  illustration: '/src/assets/images/euskadi_languages_art_1797490318040.jpg',
};

export const UNIT5_THEORY: TheoryBlock[] = [
  {
    id: 'u5-bilinguismo-euskadi',
    title: '1. Vivir entre lenguas: Euskadi y tu biografía lingüística',
    summary:
      'En Euskadi conviven de forma oficial dos lenguas: el euskera y el castellano. Además, en nuestras aulas escuchamos inglés, francés, árabe, rumano, portugués y muchas otras lenguas del mundo.',
    keyPoints: [
      'Bilingüismo: capacidad de una persona o de una sociedad para usar dos lenguas en la vida cotidiana (como en Bilbao, Donostia-San Sebastián o Vitoria-Gasteiz).',
      'Plurilingüismo: convivencia y uso de tres o más lenguas. En el currículo vasco (Decreto 77/2023) se trabaja la biografía lingüística personal para valorar todas las lenguas que conocemos o escuchamos en casa y en el instituto.',
      'Lengua oficial y cooficial: la Constitución y el Estatuto de Gernika reconocen al castellano como lengua oficial en toda España y al euskera como lengua propia y cooficial en la Comunidad Autónoma Vasca (y en la zona vascófona de Navarra).',
      'Contacto enriquecedor: hablar más de una lengua mejora la memoria, ayuda a aprender otros idiomas y nos permite mirar el mundo desde más de una cultura.',
    ],
    examples: [
      {
        sentence: '«Kaixo! ¿Quedamos esta tarde en la plaza de Indautxu?»',
        highlight: 'Convivencia bilingüe natural',
        note: 'En Euskadi es muy habitual alternar saludos y expresiones del euskera y el castellano con total naturalidad.',
      },
    ],
    tip: 'Ninguna lengua es «más importante» ni «mejor» que otra: todas sirven para pensar, sentir, crear arte y hacer ciencia.',
  },
  {
    id: 'u5-lenguas-espana',
    title: '2. Mapa de las lenguas de España y sus orígenes',
    summary:
      'España es un país plurilingüe. Casi todas sus lenguas nacieron del latín (lenguas romances), excepto una gran joya única en Europa: el euskera.',
    keyPoints: [
      'Lenguas romances (proceden del latín que trajeron los romanos): castellano o español, catalán (llamado también valenciano en la Comunitat Valenciana), gallego y aranés (variedad del occitano oficial en el Valle de Arán, Cataluña).',
      'Lengua prerromana (NO procede del latín): el euskera o lengua vasca. Ya se hablaba antes de la llegada de los romanos y su origen exacto sigue siendo un misterio fascinante para los lingüistas.',
      'Otras modalidades y lenguas históricas no cooficiales pero protegidas: asturleonés (bable) en Asturias y León, y aragonés (fabla) en el norte de Aragón.',
      'El euskera batua (unificado) fue creado por Euskaltzaindia (Real Academia de la Lengua Vasca) a partir de 1968 para facilitar la enseñanza, la prensa y la comunicación entre hablantes de distintos euskalkiak (dialectos vascos: vizcaíno, guipuzcoano, altonavarro, etc.).',
    ],
    examples: [
      {
        sentence: 'Castellano «agua» · Catalán «aigua» · Gallego «auga» · Euskera «ura»',
        highlight: 'Latín vs. prerromano',
        note: 'Las tres primeras se parecen porque vienen del latín «aqua»; «ura» es totalmente diferente porque el euskera no proviene del latín.',
      },
    ],
    tip: 'Pregunta fija de examen en 1º ESO: ¿Cuál es la única lengua oficial de España que NO procede del latín? → El euskera.',
  },
  {
    id: 'u5-vasquismos-prestamos',
    title: '3. Préstamos y vasquismos: palabras que viajan entre lenguas',
    summary:
      'Cuando dos lenguas conviven durante siglos, se regalan palabras mutuamente. El castellano ha incorporado muchísimas palabras del euskera (vasquismos) y también del árabe, el inglés o el francés.',
    keyPoints: [
      'Vasquismos cotidianos en castellano: izquierda (de ezkerra), pizarra, chabola (de txabola), aquelarre (de akelarre), mochila, cencerro, boina, socarrar, chatarra, sirimiri / xirimiri, zulo, órdago.',
      'También existen apellidos y topónimos vascos muy conocidos (Etxebarria = casa nueva, Mendizabal = monte ancho, Bilbao, Gasteiz, Donostia).',
      'Otras lenguas que enriquecieron el castellano: arabismos (almohada, ojalá, aceite, guitarra), germanismos (guerra, ropa), galicismos del francés (jardín, chaqueta), anglicismos del inglés (fútbol, internet, podcast) y americanismos (patata, chocolate, tomate, huracán).',
      'En Euskadi, el castellano hablado en el País Vasco tiene rasgos propios muy reconocibles (como el uso cariñoso de «pues» al final de frase, «aupa», «agur», «txoko» o «ama/aita»).',
    ],
    examples: [
      {
        sentence: '«Gira a la izquierda, coge tu mochila y apunta la tarea en la pizarra.»',
        highlight: '3 vasquismos en una sola frase',
        note: '«Izquierda», «mochila» y «pizarra» son palabras del español común de origen vasco.',
      },
    ],
    tip: 'Diferencia bien: un préstamo adaptado (fútbol, chabola) se escribe según la ortografía española; un extranjerismo crudo (hobby, spoiler) se escribe en cursiva o entre comillas.',
  },
  {
    id: 'u5-variedades-prejuicios',
    title: '4. Variedades del español y lucha contra los prejuicios lingüísticos',
    summary:
      'El español lo hablan más de 500 millones de personas en más de 20 países. Aunque compartimos la misma lengua, cada zona tiene su acento, su música y su vocabulario.',
    keyPoints: [
      'Variedades geográficas (diatópicas): español septentrional (norte de España, incluido el País Vasco), español meridional (andaluz, extremeño, murciano, canario) y español de América (mexicano, rioplatense, caribeño, andino...).',
      'Rasgos frecuentes del español meridional y de América: seseo (pronunciar c/z como s: «sapato» por «zapato»), yeísmo (pronunciar ll e y igual, extendido hoy por casi toda España, también en Euskadi) y voseo («vos tenés» en Argentina y Uruguay).',
      'Registros o niveles de uso: registro formal (en un examen, una carta al director o una exposición en clase) frente a registro coloquial o informal (hablando con tus amigas en el patio).',
      'Prejuicio lingüístico: creer erróneamente que un acento (andaluz, canario, latinoamericano o el acento vasco) es «hablar mal» o «menos culto». Todas las variedades dialectales son igual de válidas y correctas.',
    ],
    examples: [
      {
        sentence: '«Autobús» (España) · «Guagua» (Canarias y Caribe) · «Colectivo» (Argentina) · «Camión» (México)',
        highlight: 'Riqueza del español global',
        note: 'Ninguna palabra es «más correcta» que otra: son distintas formas igual de válidas de nombrar la misma realidad.',
      },
    ],
    tip: 'En el País Vasco es un error frecuente de registro usar el condicional en lugar del imperfecto de subjuntivo («Si tendría tiempo iría» ❌ → «Si tuviera tiempo iría» ✅). ¡Cuídalo en tus redacciones!',
  },
];

export const UNIT5_TABLES = {
  spainLanguages: [
    {
      language: 'Castellano (Español)',
      origin: 'Latín (lengua romance)',
      territory: 'Oficial en toda España y en 20 países de América y Guinea Ecuatorial',
      example: 'casa · libro · amigo · agua',
    },
    {
      language: 'Euskera (Lengua vasca)',
      origin: 'Prerromana (NO procede del latín)',
      territory: 'Cooficial en Euskadi (Álava, Bizkaia, Gipuzkoa) y zona vascófona de Navarra; también en Iparralde',
      example: 'etxe · liburu · lagun · ura',
    },
    {
      language: 'Catalán / Valenciano',
      origin: 'Latín (lengua romance)',
      territory: 'Cooficial en Cataluña, Comunitat Valenciana e Illes Balears',
      example: 'casa · llibre · amic · aigua',
    },
    {
      language: 'Gallego',
      origin: 'Latín (lengua romance)',
      territory: 'Cooficial en Galicia (muy cercano históricamente al portugués)',
      example: 'casa · libro · amigo · auga',
    },
    {
      language: 'Aranés (Occitano)',
      origin: 'Latín (lengua romance)',
      territory: 'Cooficial en el Valle de Arán (Cataluña)',
      example: 'casa · libre · amic · aigua',
    },
  ],
  vasquismos: [
    { word: 'Izquierda', origin: 'ezkerra', meaning: 'Lado opuesto a la derecha' },
    { word: 'Pizarra', origin: 'lapitz-harri / pizarra', meaning: 'Piedra oscura y tablero del aula' },
    { word: 'Chabola', origin: 'txabola', meaning: 'Cabaña pequeña o vivienda humilde' },
    { word: 'Aquelarre', origin: 'akelarre (prado del macho cabrío)', meaning: 'Reunión legendaria de brujas' },
    { word: 'Mochila', origin: 'motxila / mutil', meaning: 'Bolsa que se lleva a la espalda' },
    { word: 'Sirimiri', origin: 'xirimiri', meaning: 'Lluvia muy fina y persistente típica del norte' },
    { word: 'Órdago', origin: 'hor dago (ahí está)', meaning: 'Apuesta total en el mus; reto decisivo' },
    { word: 'Zulo', origin: 'zulo (agujero)', meaning: 'Hueco, escondite o habitación muy pequeña' },
  ],
};

export const UNIT5_GUIDED: GuidedStepExample[] = [
  {
    id: 'u5-g1',
    title: 'Analizar la diversidad lingüística de una noticia',
    subtitle: 'Paso a paso para distinguir lengua, dialecto, préstamo y registro',
    prompt: '«En Donostia ha caído sirimiri toda la mañana, pero el alumnado de 1º ESO ha disfrutado igual de la excursión al Aquarium.»',
    steps: [
      {
        label: 'Paso 1 · Identificar topónimos y lenguas en contacto',
        detail: '«Donostia» es el nombre en euskera de San Sebastián. Su uso normalizado en castellano refleja el bilingüismo de Euskadi.',
        result: 'Convivencia bilingüe euskera-castellano',
      },
      {
        label: 'Paso 2 · Detectar préstamos y su origen',
        detail: '«Sirimiri» procede del euskera «xirimiri» (lluvia muy fina). Ya está recogido en el diccionario de la RAE como vasquismo.',
        result: 'Vasquismo adaptado al castellano',
      },
      {
        label: 'Paso 3 · Evaluar el registro',
        detail: 'Usa vocabulario cuidado («alumnado», «disfrutado») y puntuación correcta: corresponde al registro formal/estándar.',
        result: 'Registro formal informativo',
      },
    ],
    finalTakeaway: 'El español de Euskadi se enriquece cada día gracias al contacto cercano con el euskera.',
  },
  {
    id: 'u5-g2',
    title: 'Desmontar un prejuicio lingüístico con argumentos',
    subtitle: 'Cómo responder en un examen competencial del Decreto 77/2023',
    prompt: 'Afirmación errónea: «En Andalucía y en Latinoamérica hablan mal español porque no pronuncian la z como en Bilbao.»',
    steps: [
      {
        label: 'Paso 1 · Identificar el fenómeno lingüístico real',
        detail: 'Pronunciar c/z igual que s se llama SESEO. Lo practican millones de hablantes cultos en América, Canarias y partes de Andalucía.',
        result: 'Es un rasgo dialectal legítimo (seseo)',
      },
      {
        label: 'Paso 2 · Diferenciar dialecto de incorrección',
        detail: 'Hablar con acento o seseo NO es un error gramatical. Todas las variedades geográficas del español son igual de válidas.',
        result: 'No existe un acento «superior» a otro',
      },
      {
        label: 'Paso 3 · Redactar la respuesta respetuosa',
        detail: 'Explicar que el idioma es un patrimonio compartido y que la diversidad de acentos enriquece nuestra cultura.',
        result: 'Prejuicio lingüístico desmontado',
      },
    ],
    finalTakeaway: 'En lengua, variedad NO significa error: un escritor de Sevilla, Bogotá o Bilbao escribe con igual corrección.',
  },
];

export const UNIT5_PRACTICE: ConceptChoiceExercise[] = [
  {
    id: 'u5-p1',
    tag: 'Lenguas de España',
    level: 'Básico',
    prompt: '¿Cuál de estas lenguas cooficiales de España NO procede del latín?',
    options: ['Gallego', 'Catalán', 'Euskera', 'Aranés'],
    correctIndex: 2,
    hint: 'Piensa en la lengua prerromana que ya se hablaba en Euskadi antes de que llegaran los romanos.',
    explanation: '¡Exacto! El euskera es la única lengua oficial de España de origen prerromano; castellano, catalán, gallego y aranés son lenguas romances (del latín).',
  },
  {
    id: 'u5-p2',
    tag: 'Vasquismos',
    level: 'Básico',
    prompt: '¿Qué pareja de palabras está formada por dos VASQUISMOS (palabras que pasaron del euskera al castellano)?',
    options: [
      'almohada y ojalá',
      'izquierda y aquelarre',
      'chocolate y patata',
      'fútbol y sándwich',
    ],
    correctIndex: 1,
    hint: 'Recuerda «ezkerra» y «akelarre». Las otras parejas vienen del árabe, lenguas americanas e inglés.',
    explanation: '«Izquierda» (ezkerra) y «aquelarre» (akelarre) son vasquismos. «Almohada/ojalá» son arabismos, «chocolate/patata» americanismos y «fútbol/sándwich» anglicismos.',
  },
  {
    id: 'u5-p3',
    tag: 'Norma en Euskadi',
    level: 'Intermedio',
    prompt: 'En el País Vasco es muy frecuente cometer un fallo verbal en oraciones condicionales. ¿Cuál de estas frases es GRAMATICALMENTE CORRECTA?',
    options: [
      'Si tendría más tiempo, leería esa novela.',
      'Si vendrías mañana a Getxo, iríamos a la playa.',
      'Si tuviera más tiempo, leería esa novela.',
      'Si sabría la respuesta, te la diría ahora.',
    ],
    correctIndex: 2,
    hint: 'Después del «si» condicional nunca va el condicional (-ría), sino el pretérito imperfecto de subjuntivo (-ra / -se).',
    explanation: '¡Muy bien! Tras el «si» condicional debemos usar imperfecto de subjuntivo («Si tuviera / tuviese...»), nunca el condicional vasco («Si tendría...»).',
  },
  {
    id: 'u5-p4',
    tag: 'Prejuicios lingüísticos',
    level: 'Intermedio',
    prompt: 'Una compañera llegada de Colombia dice «voy en el bus» y pronuncia «zapato» con seseo. ¿Qué valoración es correcta?',
    options: [
      'Habla mal porque en España no se usa el seseo.',
      'Emplea una variedad geográfica del español totalmente válida y correcta.',
      'Está hablando un idioma distinto del español.',
      'Solo puede hablar así en un examen oral.',
    ],
    correctIndex: 1,
    hint: 'Recuerda que el seseo lo usan más de 450 millones de hispanohablantes cultos en el mundo.',
    explanation: '¡Brillante! El seseo y el léxico hispanoamericano forman parte de la enorme riqueza del español global; pensar lo contrario sería un prejuicio lingüístico.',
  },
  {
    id: 'u5-p5',
    tag: 'Registro y adecuación',
    level: 'Examen',
    prompt: 'Debes escribir un correo a la directora de tu instituto en Vitoria-Gasteiz para proponer una feria del libro. ¿Qué saludo es adecuado?',
    options: [
      '¡Ey, dire! ¿Qué tal todo? Te cuento una movida...',
      'Estimada directora: me pongo en contacto con usted para proponer...',
      'Aupa ama, mira lo que se nos ha ocurrido...',
      'Buenas tardes tía, a ver si nos dejáis montar esto...',
    ],
    correctIndex: 1,
    hint: 'Con una persona con cargo institucional debemos elegir siempre el registro formal.',
    explanation: 'En el ámbito académico formal empleamos fórmulas de cortesía («Estimada directora», tratamiento de usted) y vocabulario preciso.',
  },
];

export const UNIT5_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u5-t1',
    title: 'El «condicional vasco» tras el «si» (trampa estrella en Euskadi)',
    wrongExample: '«Si tendría entradas, iría al concierto en el BEC.» ❌',
    rightExample: '«Si tuviera (o tuviese) entradas, iría al concierto en el BEC.» ✅',
    explanation:
      'En el habla coloquial del País Vasco y Navarra se oye mucho el condicional después de «si», pero en la lengua estándar y en los exámenes de Lengua Castellana se considera incorrecto.',
    trick: 'Regla de oro: detrás de «SI» condicional SIEMPRE manda «-RA / -SE» (tuviera, pudiera, viniera). El «-RÍA» solo va en la segunda parte.',
  },
  {
    id: 'u5-t2',
    title: 'Confundir «dialecto» con «lengua»',
    wrongExample: '«El euskera y el gallego son dialectos del castellano.» ❌',
    rightExample: '«El euskera, el gallego, el catalán y el castellano son LENGUAS distintas.» ✅',
    explanation:
      'El gallego y el catalán son lenguas hermanas del castellano (todas nacieron del latín), y el euskera ni siquiera viene del latín. En cambio, el andaluz o el canario sí son variedades dialectales del español.',
    trick: 'Pregúntate: ¿nació del latín o antes que el latín? Entonces es una LENGUA propia, no un dialecto del castellano.',
  },
  {
    id: 'u5-t3',
    title: 'Pensar que «seseo» o «yeísmo» son faltas de ortografía',
    wrongExample: '«Quien sesea habla mal español.» ❌',
    rightExample: '«El seseo y el yeísmo son rasgos de pronunciación aceptados en la norma culta (siempre que escribamos bien z/c/s y ll/y).» ✅',
    explanation:
      'Pronunciar igual «pollo» y «poyo» (yeísmo) o «casa» y «caza» (seseo) es completamente correcto al hablar. Lo único obligatorio para todos es respetar la ortografía al escribir.',
    trick: 'Al hablar, cada territorio tiene su música; al escribir, todos compartimos la misma ortografía.',
  },
];

export const UNIT5_MINITEST: QuizQuestion[] = [
  {
    id: 'u5-q1',
    unitId: 'u5',
    prompt: '¿Qué dos lenguas son oficiales en la Comunidad Autónoma de Euskadi?',
    options: [
      'Castellano y francés',
      'Euskera y castellano',
      'Euskera y catalán',
      'Solo el castellano',
    ],
    correctIndex: 1,
    explanation: 'Euskadi es una comunidad bilingüe donde tanto el euskera como el castellano son lenguas oficiales.',
  },
  {
    id: 'u5-q2',
    unitId: 'u5',
    prompt: '¿Por qué es tan especial el origen del euskera dentro del mapa lingüístico de Europa?',
    options: [
      'Porque procede del latín tardío del siglo V',
      'Porque es una lengua prerromana que NO procede del latín',
      'Porque es un dialecto del gallego antiguo',
      'Porque se inventó en el siglo XX',
    ],
    correctIndex: 1,
    explanation: 'El euskera es la única lengua oficial de España (y una de las pocas de Europa occidental) que no deriva del latín ni de la familia indoeuropea.',
  },
  {
    id: 'u5-q3',
    unitId: 'u5',
    prompt: '¿Qué institución creó y vela por la normativa del euskera batua?',
    options: ['La RAE', 'Euskaltzaindia (Real Academia de la Lengua Vasca)', 'El Instituto Cervantes', 'La Real Academia Galega'],
    correctIndex: 1,
    explanation: 'Euskaltzaindia es la academia oficial de la lengua vasca, fundada en 1919 y responsable de la unificación del euskera batua.',
  },
  {
    id: 'u5-q4',
    unitId: 'u5',
    prompt: '¿Cuál de estas palabras del español cotidiano es un VASQUISMO?',
    options: ['guitarra', 'chabola', 'fútbol', 'tomate'],
    correctIndex: 1,
    explanation: '«Chabola» viene del euskera «txabola». «Guitarra» es arabismo, «fútbol» anglicismo y «tomate» americanismo (del náhuatl).',
  },
  {
    id: 'u5-q5',
    unitId: 'u5',
    prompt: '¿Qué grupo incluye únicamente LENGUAS ROMANCES de España?',
    options: [
      'Castellano, euskera y gallego',
      'Castellano, catalán/valenciano, gallego y aranés',
      'Euskera, andaluz y canario',
      'Inglés, castellano y catalán',
    ],
    correctIndex: 1,
    explanation: 'Castellano, catalán/valenciano, gallego y aranés evolucionaron todas del latín.',
  },
  {
    id: 'u5-q6',
    unitId: 'u5',
    prompt: '¿Cuál de estas oraciones evita correctamente el error del condicional tras «si»?',
    options: [
      'Si me tocaría la lotería, viajaría a Japón.',
      'Si estudiaría más, sacaría un 10.',
      'Si lloviera mañana en Bilbao, llevaríamos paraguas.',
      'Si sabría euskera batua, leería esa novela.',
    ],
    correctIndex: 2,
    explanation: 'Después de «si» condicional se usa el pretérito imperfecto de subjuntivo («lloviera / lloviese»), nunca el condicional.',
  },
  {
    id: 'u5-q7',
    unitId: 'u5',
    prompt: '¿Cómo se llama el rasgo de pronunciar las letras «ll» e «y» del mismo modo (ej. «pollo» y «poyo»)?',
    options: ['Seseo', 'Ceceo', 'Yeísmo', 'Voseo'],
    correctIndex: 2,
    explanation: 'El yeísmo consiste en pronunciar la «ll» igual que la «y», y hoy es habitual en casi todo el mundo hispanohablante.',
  },
  {
    id: 'u5-q8',
    unitId: 'u5',
    prompt: '¿Qué es un prejuicio lingüístico?',
    options: [
      'Estudiar dos idiomas a la vez en el instituto',
      'Juzgar o despreciar a una persona por su lengua o su acento',
      'Usar sinónimos para no repetir palabras',
      'Adaptar el lenguaje al destinatario',
    ],
    correctIndex: 1,
    explanation: 'Un prejuicio lingüístico es una idea injusta y sin base científica que considera unos acentos o lenguas inferiores a otros.',
  },
];
