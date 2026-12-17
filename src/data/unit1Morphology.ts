import type {
  ExamTrap,
  GuidedStepExample,
  MorphSentenceExercise,
  QuizQuestion,
  TheoryBlock,
} from '../types/course';

export const UNIT1_META = {
  id: 'u1' as const,
  number: 'Unidad 1',
  title: 'Las categorías gramaticales',
  subtitle:
    'Aprende las 9 clases de palabras y domina el análisis morfológico palabra por palabra.',
  estimatedMinutes: 35,
};

export const UNIT1_THEORY: TheoryBlock[] = [
  {
    id: 'u1-determinante',
    title: '1. El determinante (el acompañante del sustantivo)',
    summary:
      'Va SIEMPRE delante (o acompañando) a un sustantivo para concretarlo y concuerda con él en género y número. Si desaparece el sustantivo y la palabra ocupa su lugar, deja de ser determinante y pasa a ser pronombre.',
    keyPoints: [
      'Artículos: determinados (el, la, los, las) e indeterminados (un, una, unos, unas). ¡Recuerda las contracciones al = a + el y del = de + el!',
      'Demostrativos (distancia): cercanía (este, esta, estos, estas), distancia media (ese, esa, esos, esas) y lejanía (aquel, aquella, aquellos, aquellas).',
      'Posesivos (pertenencia): mi, tu, su, mis, tus, sus, nuestro/a/os/as, vuestro/a/os/as.',
      'Numerales: cardinales (uno, dos, doce, cien — cantidad exacta) y ordinales (primero, segundo, décimo — orden).',
      'Indefinidos (cantidad imprecisa): algún, ningún, muchos, pocos, varios, demasiados, todos, bastantes, cualquier.',
      'Interrogativos y exclamativos (siempre con tilde): ¿Qué libro lees? / ¡Cuántos goles marcó!',
    ],
    examples: [
      {
        sentence: 'Mis hermanos compraron un coche en Madrid.',
        highlight: 'Mis / un',
        note: '«Mis» es determinante posesivo (acompaña a hermanos) y «un» es artículo indeterminado (acompaña a coche).',
      },
      {
        sentence: 'Estos chicos visitarán un museo precioso.',
        highlight: 'Estos / un',
        note: '«Estos» es determinante demostrativo de cercanía (acompaña a chicos).',
      },
    ],
    tip: 'Truco de oro: mira la palabra que va al lado. ¿Hay un sustantivo? Entonces es DETERMINANTE. ¿Va sola sustituyendo al sustantivo? Entonces es PRONOMBRE.',
  },
  {
    id: 'u1-sustantivo',
    title: '2. El sustantivo o nombre (el protagonista de la oración)',
    summary:
      'Nombra personas, animales, objetos, lugares, sentimientos o ideas. Tiene género (masculino o femenino) y número (singular o plural). Para analizarlo completo en 1º de ESO hay que clasificarlo por parejas.',
    keyPoints: [
      'Común (cualquier ser de una clase: perro, ciudad, mochila) frente a Propio (identifica a uno concreto y lleva mayúscula: Madrid, Marta, Ebro).',
      'Concreto (se percibe con los sentidos: balón, música, lluvia) frente a Abstracto (ideas o sentimientos que no se tocan: amistad, alegría, miedo, libertad).',
      'Individual (en singular nombra un solo ser: oveja, pino, músico) frente a Colectivo (en singular nombra un conjunto de seres: rebaño, pinar, orquesta, alumnado).',
      'Contable (se puede contar por unidades: libro, moneda) frente a Incontable (no se cuenta por unidades sueltas: agua, arena, sal, paciencia).',
      'Género y número: la mayoría varía (-o/-a, -s/-es), pero existen sustantivos epicenos (la jirafa macho/hembra), comunes en cuanto al género (el/la atleta) y heterónimos (caballo/yegua, padre/madre).',
    ],
    examples: [
      {
        sentence: 'El rebaño cruzó el río Duero con tranquilidad.',
        highlight: 'rebaño / río / Duero / tranquilidad',
        note: 'rebaño = común, concreto, colectivo; Duero = propio; tranquilidad = común, abstracto, incontable.',
      },
    ],
    tip: 'Cuidado con los colectivos: «árboles» NO es colectivo, es individual en plural. Colectivo es «bosque» o «arboleda» (en singular ya significa muchos).',
  },
  {
    id: 'u1-adjetivo',
    title: '3. El adjetivo calificativo (cómo es el sustantivo)',
    summary:
      'Expresa cualidades o estados del sustantivo y concuerda con él en género y número. Puede tener dos terminaciones (alto/alta) o una sola para ambos géneros (feliz, grande, azul).',
    keyPoints: [
      'Especificativo: suele ir detrás y distingue al sustantivo de otros (un museo precioso, el bolígrafo azul).',
      'Explicativo o epíteto: destaca una cualidad propia o estética, a menudo delante (la blanca nieve, el oscuro túnel).',
      'Grado positivo: expresa la cualidad tal cual (museo precioso, chico rápido).',
      'Grado comparativo: de superioridad (más rápido que), de igualdad (tan rápido como) y de inferioridad (menos rápido que).',
      'Grado superlativo: absoluto (muy rápido, rapidísimo, superrápido) y relativo (el más rápido de la clase).',
      'Comparativos y superlativos irregulares de examen: bueno → mejor / óptimo; malo → peor / pésimo; grande → mayor / máximo; pequeño → menor / mínimo.',
    ],
    examples: [
      {
        sentence: 'Estos chicos visitarán un museo precioso y antiquísimo.',
        highlight: 'precioso / antiquísimo',
        note: '«precioso» está en grado positivo; «antiquísimo» está en grado superlativo absoluto.',
      },
    ],
  },
  {
    id: 'u1-pronombre',
    title: '4. El pronombre (el sustituto del sustantivo)',
    summary:
      'Sustituye a un sustantivo (o a todo un sintagma nominal) para no repetirlo todo el rato. Puede ser sujeto, complemento directo, complemento indirecto...',
    keyPoints: [
      'Personales tónicos: yo, tú, él, ella, ello, nosotros/as, vosotros/as, ellos/as, mí, ti, sí, conmigo, contigo, consigo, usted/es.',
      'Personales átonos (van pegados o delante del verbo): me, te, se, nos, os, lo, la, los, las, le, les.',
      'Demostrativos (sin sustantivo al lado): Quiero este (no este libro). Además existen los neutros esto, eso, aquello, que SIEMPRE son pronombres.',
      'Posesivos (sustituyen al nombre): Ese cuaderno es mío; los vuestros están en la mesa.',
      'Indefinidos y numerales (cuando van solos): Nadie vino / Quiero tres / Algunos llegaron tarde.',
      'Interrogativos, exclamativos y relativos: ¿Quién llamó? / ¡Qué dices! / El libro que leí (que, cual, quien, cuyo).',
    ],
    examples: [
      {
        sentence: 'Nadie trajo el balón, así que nosotros compramos uno nuevo.',
        highlight: 'Nadie / nosotros / uno',
        note: 'Los tres sustituyen a personas u objetos sin acompañar a un sustantivo delante.',
      },
    ],
  },
  {
    id: 'u1-verbo-adverbio',
    title: '5. El verbo y el adverbio (acción y circunstancias)',
    summary:
      'El verbo es la palabra variable que expresa acción, estado o proceso y funciona como núcleo del predicado (lo veremos entero en la Unidad 2). El adverbio es una palabra INVARIABLE (no tiene género ni número) que modifica a un verbo, a un adjetivo o a otro adverbio.',
    keyPoints: [
      'Adverbios de lugar: aquí, ahí, allí, cerca, lejos, arriba, abajo, dentro, fuera, delante, detrás, encima.',
      'Adverbios de tiempo: hoy, ayer, mañana, ahora, antes, después, pronto, tarde, siempre, nunca, jamás, todavía, ya.',
      'Adverbios de modo: bien, mal, así, despacio, deprisa y los acabados en -mente (rápidamente, fácilmente).',
      'Adverbios de cantidad: muy, mucho, poco, bastante, demasiado, más, menos, casi, nada, algo.',
      'Adverbios de afirmación: sí, también, cierto, claro, efectivamente.',
      'Adverbios de negación: no, tampoco, nunca, jamás.',
      'Adverbios de duda: quizá, quizás, acaso, probablemente, posiblemente.',
    ],
    examples: [
      {
        sentence: 'Ayer corrimos bastante rápido, pero hoy estamos muy cansados.',
        highlight: 'Ayer / bastante / rápido / hoy / muy',
        note: 'Ninguno cambia de género ni número: no se dice «muyas cansadas» ni «bastantes rápido».',
      },
    ],
    tip: 'Truco para diferenciar «mucho» determinante vs adverbio: «Tengo muchos cromos» (cambia a plural → determinante) vs «Estudio mucho» (no cambia nunca → adverbio de cantidad).',
  },
  {
    id: 'u1-enlaces-interjeccion',
    title: '6. Preposiciones, conjunciones e interjecciones (palabras invariables)',
    summary:
      'Las preposiciones y las conjunciones son palabras invariables que sirven de puente para unir palabras u oraciones. Las interjecciones expresan emociones, saludos o ruidos de forma independiente.',
    keyPoints: [
      'Preposiciones (lista completa oficial RAE de 23): a, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía.',
      'Conjunciones coordinantes (unen elementos del mismo nivel): copulativas (y, e, ni), disyuntivas (o, u), adversativas (pero, sino, mas, aunque).',
      'Conjunciones subordinantes (unen una oración que depende de otra): causales (porque, pues), condicionales (si), concesivas (aunque), finales (para que), temporales (cuando, mientras), completivas (que).',
      'Interjecciones: van casi siempre entre exclamaciones y forman enunciados por sí solas. Propias (¡ay!, ¡oh!, ¡hola!, ¡uf!, ¡eh!, ¡bah!) e impropias (¡bravo!, ¡vaya!, ¡cuidado!, ¡genial!).',
    ],
    examples: [
      {
        sentence: '¡Genial! Iremos en metro hasta el parque porque llueve poco.',
        highlight: '¡Genial! / en / hasta / porque',
        note: '¡Genial! = interjección; en y hasta = preposiciones; porque = conjunción causal.',
      },
    ],
  },
  {
    id: 'u1-lexico-formacion',
    title: '7. Vocabulario de 1º ESO: formación de palabras y relaciones de significado',
    summary:
      'En el currículo de Euskadi (Bloque 4) también es esencial saber cómo se construyen las palabras nuevas y cómo se relacionan por su significado.',
    keyPoints: [
      'Palabras SIMPLES (solo una raíz o lexema: pan, sol, flor), DERIVADAS (raíz + prefijo y/o sufijo: panadero, submarino, increíble) y COMPUESTAS (dos o más raíces unidas: sacapuntas, paraguas, baloncesto).',
      'Prefijos frecuentes (van delante): in-/des- (negación: imposible, deshacer), pre- (antes: prehistoria), sub- (debajo: submarino), re- (repetición: releer). Sufijos frecuentes (van detrás): -ero/-ista (oficio: librero, pianista), -dad/-ción (sustantivos abstractos: amistad, canción).',
      'Sinonimia (significado parecido: empezar / comenzar, bonito / hermoso) y Antonimia (significado opuesto: claro / oscuro, abrir / cerrar).',
      'Polisemia (UNA palabra con varios significados: banco = asiento / entidad bancaria / grupo de peces) frente a Homonimia (palabras distintas que suenan o se escriben igual: vaca / baca, hola / ola).',
      'Familia léxica (comparten la misma raíz: mar, marino, marea, submarino) frente a Campo semántico (comparten tema y categoría: violín, piano, txistu, guitarra = instrumentos musicales).',
    ],
    examples: [
      {
        sentence: 'Familia léxica de «libro»: librería, librero, libreta · Campo semántico de «lectura»: libro, cómic, revista, periódico.',
        highlight: 'Misma raíz vs. Mismo tema',
        note: '¡No las confundas en el examen! La familia léxica siempre repite la misma raíz (libr-); el campo semántico agrupa palabras de significado relacionado aunque su raíz sea distinta.',
      },
    ],
    tip: 'Truco de oro: Familia = misma raíz (como apellidos de familia: flor, florero, floristería). Campo semántico = palabras del mismo tema (rosa, tulipán, margarita).',
  },
];

export const ALL_23_PREPOSITIONS = [
  'a', 'ante', 'bajo', 'cabe', 'con', 'contra', 'de', 'desde',
  'durante', 'en', 'entre', 'hacia', 'hasta', 'mediante', 'para', 'por',
  'según', 'sin', 'so', 'sobre', 'tras', 'versus', 'vía',
];

export const UNIT1_CATEGORY_TABLE = [
  {
    category: 'Determinante',
    variable: 'Variable (género y número)',
    function: 'Acompaña y concreta al sustantivo',
    types: 'Artículo, demostrativo, posesivo, numeral, indefinido, interrogativo/exclamativo',
    examples: 'el, un, estos, mis, tres, muchos, qué',
  },
  {
    category: 'Sustantivo',
    variable: 'Variable (género y número)',
    function: 'Nombra seres, objetos, lugares e ideas (núcleo del SN)',
    types: 'Común/propio, concreto/abstracto, individual/colectivo, contable/incontable',
    examples: 'hermanos, coche, Madrid, museo, alegría, rebaño',
  },
  {
    category: 'Adjetivo',
    variable: 'Variable (género, número y grado)',
    function: 'Indica cualidades del sustantivo',
    types: 'Positivo, comparativo (sup./ig./inf.), superlativo (absoluto/relativo)',
    examples: 'precioso, más alto que, rapidísimo, mejor',
  },
  {
    category: 'Pronombre',
    variable: 'Variable (persona, género, número)',
    function: 'Sustituye al sustantivo (va SIN sustantivo detrás)',
    types: 'Personales (tónicos/átonos), demostrativos, posesivos, indefinidos, numerales, interrogativos, relativos',
    examples: 'yo, me, lo, esto, nadie, mío, quién',
  },
  {
    category: 'Verbo',
    variable: 'Variable (persona, número, tiempo, modo, voz)',
    function: 'Expresa acción, estado o proceso (núcleo del SV)',
    types: '1ª (-ar), 2ª (-er), 3ª (-ir); regulares e irregulares; formas personales y no personales',
    examples: 'compraron, visitarán, están, haber visto',
  },
  {
    category: 'Adverbio',
    variable: 'Invariable',
    function: 'Modifica a un verbo, adjetivo u otro adverbio',
    types: 'Lugar, tiempo, modo, cantidad, afirmación, negación, duda',
    examples: 'aquí, ayer, bien, muy, sí, nunca, quizá',
  },
  {
    category: 'Preposición',
    variable: 'Invariable',
    function: 'Enlace que introduce un sintagma preposicional',
    types: 'Lista cerrada de 23 palabras (a, ante, bajo... vía)',
    examples: 'en, de, con, para, por, hasta, sin',
  },
  {
    category: 'Conjunción',
    variable: 'Invariable',
    function: 'Une palabras o proposiciones',
    types: 'Coordinantes (y, o, pero) y subordinantes (porque, si, aunque, que)',
    examples: 'y, e, ni, o, pero, porque, si, cuando',
  },
  {
    category: 'Interjección',
    variable: 'Invariable',
    function: 'Expresa emociones, saludos o llamadas de atención',
    types: 'Propias (¡ay!, ¡uf!) e impropias (¡bravo!, ¡ojo!)',
    examples: '¡hola!, ¡ay!, ¡guau!, ¡caramba!, ¡bravo!',
  },
];

export const UNIT1_GUIDED_EXAMPLES: GuidedStepExample[] = [
  {
    id: 'u1-g1',
    title: 'Oración de clase 1: análisis palabra por palabra',
    subtitle: 'Punto de partida de clase',
    prompt: 'Mis hermanos compraron un coche en Madrid',
    steps: [
      {
        label: '1. Mis',
        detail: 'Acompaña al sustantivo «hermanos» e indica pertenencia (1ª persona, varios poseídos).',
        result: 'Determinante posesivo (1ª persona, plural).',
      },
      {
        label: '2. hermanos',
        detail: 'Nombra a personas de una clase común, se pueden ver/contar y en singular nombra a uno solo.',
        result: 'Sustantivo común, concreto, individual, contable, masculino, plural.',
      },
      {
        label: '3. compraron',
        detail: 'Expresa la acción realizada en pasado por ellos (3ª persona del plural).',
        result: 'Verbo (comprar, 1ª conjugación, 3ª pers. plural, pret. perfecto simple de indicativo).',
      },
      {
        label: '4. un',
        detail: 'Presenta al sustantivo «coche» de forma no conocida previamente.',
        result: 'Determinante artículo indeterminado, masculino, singular.',
      },
      {
        label: '5. coche',
        detail: 'Objeto físico, contable, común e individual.',
        result: 'Sustantivo común, concreto, individual, contable, masculino, singular.',
      },
      {
        label: '6. en',
        detail: 'Palabra invariable que introduce el lugar donde ocurrió la compra.',
        result: 'Preposición (enlace).',
      },
      {
        label: '7. Madrid',
        detail: 'Identifica a una ciudad concreta con nombre propio (siempre con mayúscula).',
        result: 'Sustantivo propio (topónimo).',
      },
    ],
    finalTakeaway:
      'Orden mental ganador: primero localiza el verbo («compraron»), luego los sustantivos («hermanos, coche, Madrid») y comprueba qué palabras acompañan a cada sustantivo («Mis, un») o los enlazan («en»).',
  },
  {
    id: 'u1-g2',
    title: 'Oración de clase 2: demostrativos y adjetivos',
    subtitle: 'Punto de partida de clase',
    prompt: 'Estos chicos visitarán un museo precioso',
    steps: [
      {
        label: '1. Estos',
        detail: 'Va delante de «chicos» señalando cercanía. Como acompaña al sustantivo, NO es pronombre.',
        result: 'Determinante demostrativo de cercanía, masculino, plural.',
      },
      {
        label: '2. chicos',
        detail: 'Nombra personas en plural, común, concreto, individual y contable.',
        result: 'Sustantivo común, concreto, individual, contable, masculino, plural.',
      },
      {
        label: '3. visitarán',
        detail: 'Acción futura (3ª persona del plural del verbo visitar).',
        result: 'Verbo (visitar, 1ª conjugación, 3ª pers. plural, futuro simple de indicativo).',
      },
      {
        label: '4. un',
        detail: 'Acompaña a «museo» presentándolo por primera vez.',
        result: 'Determinante artículo indeterminado, masculino, singular.',
      },
      {
        label: '5. museo',
        detail: 'Lugar físico común, concreto, individual y contable.',
        result: 'Sustantivo común, concreto, individual, contable, masculino, singular.',
      },
      {
        label: '6. precioso',
        detail: 'Expresa una cualidad del sustantivo «museo» y concuerda con él en masculino singular.',
        result: 'Adjetivo calificativo, grado positivo, masculino, singular.',
      },
    ],
    finalTakeaway:
      'Si cambiáramos la oración a «Estos visitarán un museo», entonces «Estos» iría solo y pasaría a ser PRONOMBRE demostrativo.',
  },
];

export const UNIT1_PRACTICE: MorphSentenceExercise[] = [
  {
    id: 'u1-p1',
    title: 'Oración 1 (de clase)',
    sentence: 'Mis hermanos compraron un coche en Madrid',
    level: 'Básico',
    words: [
      {
        word: 'Mis',
        category: 'Determinante',
        subcategory: 'Posesivo (plural)',
        explanation: 'Acompaña al sustantivo «hermanos» indicando pertenencia, así que es determinante posesivo.',
      },
      {
        word: 'hermanos',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual, masc. plural',
        explanation: 'Nombra a personas de una clase general. Es sustantivo común, concreto, individual y contable.',
      },
      {
        word: 'compraron',
        category: 'Verbo',
        subcategory: '1ª conj., 3ª pl., pret. perfecto simple',
        explanation: 'Es la acción de la oración (del verbo comprar).',
      },
      {
        word: 'un',
        category: 'Determinante',
        subcategory: 'Artículo indeterminado (masc. sing.)',
        explanation: 'Presenta al sustantivo «coche» de forma indefinida.',
      },
      {
        word: 'coche',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual, masc. sing.',
        explanation: 'Nombra un objeto físico contable.',
      },
      {
        word: 'en',
        category: 'Preposición',
        subcategory: 'Palabra invariable de enlace',
        explanation: '«En» forma parte de la lista de las 23 preposiciones e introduce el lugar.',
      },
      {
        word: 'Madrid',
        category: 'Sustantivo',
        subcategory: 'Propio (topónimo)',
        explanation: 'Nombra una ciudad concreta y se escribe con mayúscula inicial.',
      },
    ],
  },
  {
    id: 'u1-p2',
    title: 'Oración 2 (de clase)',
    sentence: 'Estos chicos visitarán un museo precioso',
    level: 'Básico',
    words: [
      {
        word: 'Estos',
        category: 'Determinante',
        subcategory: 'Demostrativo de cercanía (masc. pl.)',
        explanation: 'Va delante de «chicos» marcando cercanía: determinante demostrativo.',
      },
      {
        word: 'chicos',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual, masc. pl.',
        explanation: 'Nombra personas; es el núcleo del sujeto.',
      },
      {
        word: 'visitarán',
        category: 'Verbo',
        subcategory: '1ª conj., 3ª pl., futuro simple',
        explanation: 'Expresa una acción futura del verbo visitar.',
      },
      {
        word: 'un',
        category: 'Determinante',
        subcategory: 'Artículo indeterminado (masc. sing.)',
        explanation: 'Acompaña al sustantivo «museo».',
      },
      {
        word: 'museo',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual, masc. sing.',
        explanation: 'Nombra un edificio o institución cultural.',
      },
      {
        word: 'precioso',
        category: 'Adjetivo',
        subcategory: 'Calificativo, grado positivo (masc. sing.)',
        explanation: 'Dice cómo es el museo y concuerda con él en género y número.',
      },
    ],
  },
  {
    id: 'u1-p3',
    title: 'Oración 3 (pronombres, adverbios y conjunciones)',
    sentence: 'Ella corrió muy rápido pero nosotros llegamos tarde',
    level: 'Intermedio',
    words: [
      {
        word: 'Ella',
        category: 'Pronombre',
        subcategory: 'Personal tónico (3ª pers. fem. sing.)',
        explanation: 'Sustituye al nombre de una persona femenina.',
      },
      {
        word: 'corrió',
        category: 'Verbo',
        subcategory: '2ª conj. (correr), 3ª sing., pret. perf. simple',
        explanation: 'Expresa la acción realizada.',
      },
      {
        word: 'muy',
        category: 'Adverbio',
        subcategory: 'De cantidad (invariable)',
        explanation: 'Modifica al adverbio «rápido» indicando intensidad.',
      },
      {
        word: 'rápido',
        category: 'Adverbio',
        subcategory: 'De modo (invariable aquí)',
        explanation: 'Aquí dice CÓMO corrió (modifica al verbo correr y no varía a «rápida»); funciona como adverbio de modo.',
      },
      {
        word: 'pero',
        category: 'Conjunción',
        subcategory: 'Coordinante adversativa',
        explanation: 'Une dos oraciones expresando contraste u oposición.',
      },
      {
        word: 'nosotros',
        category: 'Pronombre',
        subcategory: 'Personal tónico (1ª pers. masc. pl.)',
        explanation: 'Sustituye al grupo de personas que hablan.',
      },
      {
        word: 'llegamos',
        category: 'Verbo',
        subcategory: '1ª conj. (llegar), 1ª pl.',
        explanation: 'Acción realizada por nosotros.',
      },
      {
        word: 'tarde',
        category: 'Adverbio',
        subcategory: 'De tiempo (invariable)',
        explanation: 'Indica cuándo llegamos y no admite plural.',
      },
    ],
  },
  {
    id: 'u1-p4',
    title: 'Oración 4 (interjección, colectivos y superlativo)',
    sentence: '¡Bravo! Aquel alumnado ganó un torneo dificilísimo sin miedo',
    level: 'Examen',
    words: [
      {
        word: '¡Bravo!',
        category: 'Interjección',
        subcategory: 'Impropia (expresa admiración)',
        explanation: 'Expresión exclamativa independiente que manifiesta entusiasmo.',
      },
      {
        word: 'Aquel',
        category: 'Determinante',
        subcategory: 'Demostrativo de lejanía (masc. sing.)',
        explanation: 'Acompaña al sustantivo «alumnado» indicando lejanía.',
      },
      {
        word: 'alumnado',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, colectivo (masc. sing.)',
        explanation: 'En singular designa a todo el conjunto de alumnos: es un sustantivo colectivo.',
      },
      {
        word: 'ganó',
        category: 'Verbo',
        subcategory: '1ª conj. (ganar), 3ª sing., pret. perf. simple',
        explanation: 'Acción principal en pasado.',
      },
      {
        word: 'un',
        category: 'Determinante',
        subcategory: 'Artículo indeterminado (masc. sing.)',
        explanation: 'Presenta al sustantivo «torneo».',
      },
      {
        word: 'torneo',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual (masc. sing.)',
        explanation: 'Nombra una competición concreta.',
      },
      {
        word: 'dificilísimo',
        category: 'Adjetivo',
        subcategory: 'Calificativo en grado superlativo absoluto',
        explanation: 'Describe cómo era el torneo y el sufijo -ísimo marca el grado máximo de la cualidad.',
      },
      {
        word: 'sin',
        category: 'Preposición',
        subcategory: 'Palabra invariable de enlace',
        explanation: 'Preposición que indica carencia.',
      },
      {
        word: 'miedo',
        category: 'Sustantivo',
        subcategory: 'Común, abstracto, incontable (masc. sing.)',
        explanation: 'Nombra un sentimiento que no se percibe con los cinco sentidos: sustantivo abstracto.',
      },
    ],
  },
  {
    id: 'u1-p5',
    title: 'Oración 5 (indefinido, conjunción y adverbio)',
    sentence: 'Nuestras amigas trajeron varios cómics porque llovía mucho',
    level: 'Examen',
    words: [
      {
        word: 'Nuestras',
        category: 'Determinante',
        subcategory: 'Posesivo (1ª pers. fem. plural)',
        explanation: 'Acompaña a «amigas» indicando pertenencia.',
      },
      {
        word: 'amigas',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual (fem. plural)',
        explanation: 'Nombra a personas concretas.',
      },
      {
        word: 'trajeron',
        category: 'Verbo',
        subcategory: '2ª conj. (traer), irregular, 3ª pl., pret. perf. simple',
        explanation: 'Expresa la acción realizada en pasado.',
      },
      {
        word: 'varios',
        category: 'Determinante',
        subcategory: 'Indefinido (cantidad imprecisa)',
        explanation: 'Acompaña a «cómics» indicando una cantidad aproximada.',
      },
      {
        word: 'cómics',
        category: 'Sustantivo',
        subcategory: 'Común, concreto, individual (masc. plural)',
        explanation: 'Nombra objetos contables.',
      },
      {
        word: 'porque',
        category: 'Conjunción',
        subcategory: 'Subordinante causal (invariable)',
        explanation: 'Une las dos oraciones explicando el motivo.',
      },
      {
        word: 'llovía',
        category: 'Verbo',
        subcategory: '2ª conj. (llover), 3ª sing., pret. imperfecto',
        explanation: 'Expresa un fenómeno atmosférico en curso.',
      },
      {
        word: 'mucho',
        category: 'Adverbio',
        subcategory: 'De cantidad (invariable)',
        explanation: 'Modifica al verbo «llovía» y nunca cambia de género ni número: es adverbio.',
      },
    ],
  },
];

export const UNIT1_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u1-t1',
    title: 'Confundir Determinante con Pronombre',
    wrongExample: 'En «Estos chicos estudian mucho», decir que «Estos» es pronombre.',
    rightExample: '«Estos» es DETERMINANTE demostrativo porque acompaña a «chicos». En «Estos estudian mucho», ahí sí es PRONOMBRE.',
    explanation: 'Casi todos los demostrativos, posesivos, indefinidos y numerales tienen la misma forma. La clave nunca es la palabra sola, sino si lleva un sustantivo al lado.',
    trick: 'Haz la prueba del sustantivo: si puedes señalar el nombre al que acompaña → Determinante. Si lo sustituye → Pronombre.',
  },
  {
    id: 'u1-t2',
    title: 'Confundir sustantivo plural con sustantivo colectivo',
    wrongExample: 'Decir que «perros» o «jugadores» son sustantivos colectivos porque hay muchos.',
    rightExample: '«Perros» es individual en plural. Colectivo es «jauría» o «equipo» (en SINGULAR ya significan un grupo).',
    explanation: 'Un sustantivo colectivo nombra un conjunto estando en singular.',
    trick: 'Pon la palabra en singular: si sigue nombrando un grupo (bosque, enjambre, vajilla, bandada) → Colectivo.',
  },
  {
    id: 'u1-t3',
    title: 'Confundir «mucho/poco/bastante» adverbio con determinante indefinido',
    wrongExample: 'Decir que en «Corrió mucho» la palabra «mucho» es determinante.',
    rightExample: 'En «Corrió mucho» modifica a un verbo y es invariable → Adverbio de cantidad. En «Tiene muchos amigos» concuerda con un sustantivo → Determinante indefinido.',
    explanation: 'El adverbio jamás cambia a femenino ni plural. El determinante sí concuerda con el sustantivo.',
    trick: 'Prueba a cambiar el número: si puedes decir «mucha/muchos» acompañando a un nombre → Determinante. Si acompaña a un verbo/adjetivo y no cambia → Adverbio.',
  },
  {
    id: 'u1-t4',
    title: 'Olvidar que «al» y «del» son artículos contractos',
    wrongExample: 'Analizar «al» o «del» como si fueran una sola preposición.',
    rightExample: 'al = preposición «a» + artículo determinado «el»; del = preposición «de» + artículo determinado «el».',
    explanation: 'En los exámenes de 1º ESO suelen poner «al parque» o «del colegio» precisamente para comprobar si conoces las contracciones.',
    trick: 'En cuanto veas «al» o «del», sepáralo mentalmente en «a + el» y «de + el».',
  },
  {
    id: 'u1-t5',
    title: 'Confundir Preposición con Conjunción',
    wrongExample: 'Llamar preposición a «pero», «y» o «porque».',
    rightExample: 'Las preposiciones son una lista cerrada de 23 palabras (a, ante, bajo...). «Y, o, pero, porque, si, aunque» son conjunciones.',
    explanation: 'Aprenderse la lista de preposiciones de memoria te evita fallar esta pregunta todo el curso.',
    trick: 'Recita mentalmente el ritmo: «a, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía».',
  },
];

export const UNIT1_MINITEST: QuizQuestion[] = [
  {
    id: 'u1-q1',
    unitId: 'u1',
    prompt: 'En la oración «Estos chicos visitarán un museo precioso», ¿qué categoría gramatical es «Estos»?',
    options: [
      'Pronombre demostrativo',
      'Determinante demostrativo de cercanía',
      'Adjetivo calificativo',
      'Adverbio de lugar',
    ],
    correctIndex: 1,
    explanation: '«Estos» acompaña al sustantivo «chicos» y señala cercanía, por eso es determinante demostrativo (si fuera solo sería pronombre).',
    trapTag: 'Determinante vs Pronombre',
  },
  {
    id: 'u1-q2',
    unitId: 'u1',
    prompt: '¿Cuál de estos sustantivos es COMÚN, CONCRETO y COLECTIVO?',
    options: ['árboles', 'amistad', 'orquesta', 'Madrid'],
    correctIndex: 2,
    explanation: '«Orquesta» está en singular pero nombra a un conjunto de músicos. «Árboles» es individual en plural, «amistad» es abstracto y «Madrid» es propio.',
    trapTag: 'Individual vs Colectivo',
  },
  {
    id: 'u1-q3',
    unitId: 'u1',
    prompt: '¿En qué grado está el adjetivo en «Este videojuego es divertidísimo»?',
    options: [
      'Grado positivo',
      'Grado comparativo de superioridad',
      'Grado superlativo absoluto',
      'Grado superlativo relativo',
    ],
    correctIndex: 2,
    explanation: 'El sufijo «-ísimo» expresa la cualidad en su grado máximo sin comparar con un grupo: superlativo absoluto.',
  },
  {
    id: 'u1-q4',
    unitId: 'u1',
    prompt: 'En «Mi hermana me prestó sus apuntes, pero los míos se quedaron en casa», ¿qué es «míos»?',
    options: [
      'Determinante posesivo',
      'Pronombre posesivo',
      'Adverbio de cantidad',
      'Sustantivo abstracto',
    ],
    correctIndex: 1,
    explanation: '«Míos» sustituye al sustantivo «apuntes» (no lleva ningún nombre detrás), por tanto es un pronombre posesivo.',
  },
  {
    id: 'u1-q5',
    unitId: 'u1',
    prompt: 'En «Hoy llovió bastante en Bilbao», ¿qué clase de palabra es «bastante»?',
    options: [
      'Determinante indefinido',
      'Adjetivo calificativo',
      'Adverbio de cantidad',
      'Pronombre indefinido',
    ],
    correctIndex: 2,
    explanation: '«Bastante» modifica al verbo «llovió» y es invariable (no cambia de género ni número): es un adverbio de cantidad.',
    trapTag: 'Adverbio vs Determinante',
  },
  {
    id: 'u1-q6',
    unitId: 'u1',
    prompt: '¿Cuál de estas series contiene ÚNICAMENTE preposiciones?',
    options: [
      'con, desde, mediante, según, tras',
      'para, por, pero, sin, sobre',
      'ante, bajo, porque, hacia, hasta',
      'entre, durante, y, contra, vía',
    ],
    correctIndex: 0,
    explanation: 'Las cinco palabras de la primera opción pertenecen a las 23 preposiciones oficiales. «Pero», «porque» e «y» son conjunciones.',
  },
  {
    id: 'u1-q7',
    unitId: 'u1',
    prompt: '¿Qué categoría es «porque» en «No fuimos al cine porque se agotaron las entradas»?',
    options: [
      'Preposición',
      'Adverbio de duda',
      'Conjunción subordinante causal',
      'Pronombre relativo',
    ],
    correctIndex: 2,
    explanation: '«Porque» es una conjunción subordinante causal: une dos oraciones explicando el motivo.',
  },
  {
    id: 'u1-q8',
    unitId: 'u1',
    prompt: '¿Cuál de estas palabras es SIEMPRE pronombre y nunca determinante?',
    options: ['este', 'aquello', 'varios', 'dos'],
    correctIndex: 1,
    explanation: 'Los demostrativos neutros (esto, eso, aquello) nunca pueden acompañar a un sustantivo: siempre son pronombres.',
  },
];
