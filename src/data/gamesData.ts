export interface CazapalabrasRound {
  id: string;
  sentenceBefore: string;
  targetWord: string;
  sentenceAfter: string;
  correctCategory: string;
  options: string[];
  explanation: string;
}

export const CAZAPALABRAS_ROUNDS: CazapalabrasRound[] = [
  {
    id: 'cp-1',
    sentenceBefore: '',
    targetWord: 'Estos',
    sentenceAfter: ' chicos visitarán un museo precioso.',
    correctCategory: 'Determinante',
    options: ['Determinante', 'Pronombre', 'Adjetivo', 'Adverbio'],
    explanation: 'Va delante del sustantivo «chicos» señalando cercanía: es determinante demostrativo.',
  },
  {
    id: 'cp-2',
    sentenceBefore: 'Mis hermanos compraron un coche ',
    targetWord: 'en',
    sentenceAfter: ' Madrid.',
    correctCategory: 'Preposición',
    options: ['Preposición', 'Conjunción', 'Adverbio', 'Determinante'],
    explanation: '«en» pertenece a la lista oficial de las 23 preposiciones y sirve de enlace.',
  },
  {
    id: 'cp-3',
    sentenceBefore: 'El ',
    targetWord: 'rebaño',
    sentenceAfter: ' cruzó la montaña al amanecer.',
    correctCategory: 'Sustantivo colectivo',
    options: ['Sustantivo colectivo', 'Sustantivo abstracto', 'Adjetivo', 'Pronombre'],
    explanation: '«rebaño» está en singular pero nombra a un conjunto de ovejas: sustantivo colectivo.',
  },
  {
    id: 'cp-4',
    sentenceBefore: 'No tengo ese cómic, pero quiero ',
    targetWord: 'aquello',
    sentenceAfter: ' de la estantería.',
    correctCategory: 'Pronombre',
    options: ['Pronombre', 'Determinante', 'Adverbio', 'Preposición'],
    explanation: 'Los neutros «esto, eso, aquello» SIEMPRE son pronombres (nunca acompañan a un sustantivo).',
  },
  {
    id: 'cp-5',
    sentenceBefore: 'Ayer entrenamos ',
    targetWord: 'bastante',
    sentenceAfter: ' para el partido de voleibol.',
    correctCategory: 'Adverbio',
    options: ['Adverbio', 'Determinante', 'Adjetivo', 'Sustantivo'],
    explanation: 'Modifica al verbo «entrenamos» y es invariable (no cambia a *bastantes*): adverbio de cantidad.',
  },
  {
    id: 'cp-6',
    sentenceBefore: 'Queríamos salir al patio, ',
    targetWord: 'pero',
    sentenceAfter: ' empezó a llover fuerte.',
    correctCategory: 'Conjunción',
    options: ['Conjunción', 'Preposición', 'Adverbio', 'Interjección'],
    explanation: '«pero» es una conjunción coordinante adversativa que une dos ideas opuestas.',
  },
  {
    id: 'cp-7',
    sentenceBefore: '',
    targetWord: '¡Bravo!',
    sentenceAfter: ' Has resuelto el acertijo a la primera.',
    correctCategory: 'Interjección',
    options: ['Interjección', 'Adverbio', 'Adjetivo', 'Conjunción'],
    explanation: 'Expresa admiración de forma independiente entre exclamaciones: interjección.',
  },
  {
    id: 'cp-8',
    sentenceBefore: 'Esta serie es ',
    targetWord: 'divertidísima',
    sentenceAfter: ' para verla en familia.',
    correctCategory: 'Adjetivo (superlativo)',
    options: ['Adjetivo (superlativo)', 'Adverbio', 'Sustantivo abstracto', 'Verbo'],
    explanation: 'El sufijo «-ísima» indica que es un adjetivo calificativo en grado superlativo absoluto.',
  },
  {
    id: 'cp-9',
    sentenceBefore: 'La ',
    targetWord: 'amistad',
    sentenceAfter: ' verdadera supera cualquier reto.',
    correctCategory: 'Sustantivo abstracto',
    options: ['Sustantivo abstracto', 'Sustantivo colectivo', 'Adjetivo', 'Adverbio'],
    explanation: 'Nombra una idea o sentimiento que no se percibe con los cinco sentidos: sustantivo abstracto.',
  },
  {
    id: 'cp-10',
    sentenceBefore: 'Visitaremos el parque ',
    targetWord: 'del',
    sentenceAfter: ' Retiro este domingo.',
    correctCategory: 'Artículo contracto',
    options: ['Artículo contracto', 'Pronombre', 'Conjunción', 'Adverbio'],
    explanation: '«del» es la contracción obligatoria de la preposición «de» + artículo determinado «el».',
  },
  {
    id: 'cp-11',
    sentenceBefore: 'Mi gata salta ',
    targetWord: 'mejor',
    sentenceAfter: ' que cualquier acróbata.',
    correctCategory: 'Adverbio',
    options: ['Adverbio', 'Determinante', 'Preposición', 'Pronombre'],
    explanation: 'Modifica al verbo «salta» (¿cómo salta? mejor) y no cambia de número: adverbio en grado comparativo.',
  },
  {
    id: 'cp-12',
    sentenceBefore: 'No traje mi paraguas, así que dame el ',
    targetWord: 'tuyo',
    sentenceAfter: '.',
    correctCategory: 'Pronombre',
    options: ['Pronombre', 'Determinante', 'Adverbio', 'Conjunción'],
    explanation: '«tuyo» sustituye a «paraguas» sin llevar ningún sustantivo detrás: pronombre posesivo.',
  },
];

export interface DetectiveVerbRound {
  id: string;
  eraTag: string;
  verb: string;
  clue: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const DETECTIVE_VERB_ROUNDS: DetectiveVerbRound[] = [
  {
    id: 'dv-1',
    eraTag: 'Trampa temporal',
    verb: 'recuperamos',
    clue: 'Contexto: «Ayer recuperamos el balón del tejado»',
    question: '¡Trampa de examen! ¿Qué tiempo verbal es aquí?',
    options: [
      'Presente de Indicativo',
      'Pretérito perfecto simple de Indicativo',
      'Pretérito imperfecto de Indicativo',
      'Futuro simple de Indicativo',
    ],
    correctIndex: 1,
    explanation: 'La palabra «Ayer» revela pasado terminado: Pretérito perfecto simple de Indicativo.',
  },
  {
    id: 'dv-2',
    eraTag: 'Pasado del pasado',
    verb: 'había estudiado',
    clue: 'Auxiliar «había» + participio «estudiado»',
    question: '¿Qué tiempo compuesto de Indicativo es?',
    options: [
      'Pretérito perfecto compuesto',
      'Pretérito pluscuamperfecto',
      'Pretérito anterior',
      'Condicional compuesto',
    ],
    correctIndex: 1,
    explanation: 'Imperfecto de HABER (había) + participio = Pretérito pluscuamperfecto de Indicativo.',
  },
  {
    id: 'dv-3',
    eraTag: 'Forma no personal',
    verb: 'haber visto',
    clue: '«haber» + participio irregular de «ver»',
    question: '¿Qué forma verbal es?',
    options: [
      'Infinitivo compuesto (forma no personal)',
      'Gerundio compuesto (forma no personal)',
      'Pretérito perfecto compuesto (Indicativo)',
      'Voz pasiva',
    ],
    correctIndex: 0,
    explanation: 'Infinitivo «haber» + participio «visto» = Infinitivo compuesto (sin persona ni número).',
  },
  {
    id: 'dv-4',
    eraTag: 'Radar de Voz',
    verb: 'fueron construidos',
    clue: 'Verbo SER en pasado + participio concordado',
    question: '¿Está en voz activa o en voz pasiva?',
    options: ['Voz pasiva', 'Voz activa (tiempo compuesto)', 'Modo Imperativo', 'Forma no personal'],
    correctIndex: 0,
    explanation: 'Lleva el verbo SER conjugado («fueron») + participio («construidos»): ¡Voz PASIVA!',
  },
  {
    id: 'dv-5',
    eraTag: 'Radar de Voz',
    verb: 'han recogido',
    clue: 'Auxiliar HABER en presente + participio',
    question: '¿Qué tiempo y voz tiene?',
    options: [
      'Pretérito perfecto compuesto · Voz pasiva',
      'Pretérito perfecto compuesto · Voz activa',
      'Pretérito pluscuamperfecto · Voz activa',
      'Futuro compuesto · Voz activa',
    ],
    correctIndex: 1,
    explanation: 'Con HABER SIEMPRE es tiempo compuesto en voz ACTIVA (3ª plural, Pret. perfecto compuesto).',
  },
  {
    id: 'dv-6',
    eraTag: 'Detector Ojalá',
    verb: 'Ojalá ganemos',
    clue: 'Expresa un deseo para el torneo de hoy',
    question: '¿En qué modo verbal está «ganemos»?',
    options: ['Modo Indicativo', 'Modo Subjuntivo', 'Modo Imperativo', 'Forma no personal'],
    correctIndex: 1,
    explanation: '«Ojalá» siempre dispara el Modo Subjuntivo (Presente de Subjuntivo, 1ª plural).',
  },
  {
    id: 'dv-7',
    eraTag: 'Forma no personal',
    verb: 'habiendo cocinado',
    clue: '«habiendo» + participio de cocinar (1ª conj.)',
    question: '¿Qué forma no personal es?',
    options: ['Gerundio simple', 'Gerundio compuesto', 'Infinitivo compuesto', 'Participio'],
    correctIndex: 1,
    explanation: '«habiendo» (gerundio de haber) + participio forma el Gerundio compuesto.',
  },
  {
    id: 'dv-8',
    eraTag: 'Órdenes y consejos',
    verb: '¡Escuchad!',
    clue: 'Orden directa dirigida a vosotros',
    question: '¿Qué modo verbal es?',
    options: ['Modo Indicativo', 'Modo Subjuntivo', 'Modo Imperativo', 'Infinitivo'],
    correctIndex: 2,
    explanation: 'Es una orden afirmativa a vosotros (acaba siempre en -d): Modo Imperativo.',
  },
  {
    id: 'dv-9',
    eraTag: 'Pasado cerrado',
    verb: 'recibiste',
    clue: 'Verbo recibir (3ª conj., -ir), tú',
    question: '¿Qué tiempo y persona es?',
    options: [
      '2ª singular · Pretérito perfecto simple',
      '2ª singular · Pretérito imperfecto',
      '3ª singular · Presente',
      '2ª plural · Pretérito perfecto simple',
    ],
    correctIndex: 0,
    explanation: 'Terminación «-iste» = 2ª persona singular del Pretérito perfecto simple (¡sin -s final!).',
  },
  {
    id: 'dv-10',
    eraTag: 'Doble identidad',
    verb: 'fuimos',
    clue: 'Contexto: «El verano pasado fuimos a Bilbao»',
    question: '¿De qué infinitivo y conjugación viene aquí?',
    options: [
      'ser (2ª conjugación)',
      'ir (3ª conjugación)',
      'estar (1ª conjugación)',
      'haber (2ª conjugación)',
    ],
    correctIndex: 1,
    explanation: 'Indica desplazamiento («vamos a Bilbao» en presente), así que viene del verbo IR (3ª conj.).',
  },
  {
    id: 'dv-11',
    eraTag: 'Viaje al futuro',
    verb: 'recogeré',
    clue: 'Verbo recoger (2ª conj., -er), yo',
    question: '¿Qué tiempo y modo es «recogeré»?',
    options: [
      'Futuro simple de Indicativo',
      'Condicional simple de Indicativo',
      'Presente de Subjuntivo',
      'Futuro compuesto de Indicativo',
    ],
    correctIndex: 0,
    explanation: 'Acción venidera simple en 1ª persona singular: Futuro simple (o imperfecto) de Indicativo.',
  },
  {
    id: 'dv-12',
    eraTag: 'Forma no personal',
    verb: 'caminando',
    clue: 'Verbo caminar (1ª conj.), acaba en -ando',
    question: '¿Qué persona y número tiene «caminando»?',
    options: [
      '3ª persona del singular',
      '1ª persona del singular',
      'No tiene persona ni número (Gerundio simple)',
      '2ª persona del plural',
    ],
    correctIndex: 2,
    explanation: 'El gerundio simple es una forma NO personal: jamás tiene persona, número ni modo.',
  },
];

export interface SyntaxMissionRound {
  id: string;
  mission: string;
  hint: string;
  chunks: string[];
  correctTarget: number | 'OMITIDO' | 'IMPERSONAL';
  showSpecialCards?: boolean;
  explanation: string;
}

export const SYNTAX_MISSION_ROUNDS: SyntaxMissionRound[] = [
  {
    id: 'sm-1',
    mission: '¡Caza el COMPLEMENTO DIRECTO (CD)!',
    hint: 'Prueba a sustituirlo por LO, LA, LOS o LAS.',
    chunks: ['Marta', 'comprará', 'manzanas'],
    correctTarget: 2,
    explanation: '«manzanas» es el CD porque podemos sustituirlo por LAS («Marta LAS comprará»).',
  },
  {
    id: 'sm-2',
    mission: '¡Caza el ATRIBUTO!',
    hint: 'Va con el verbo copulativo «están» y se sustituye por LO.',
    chunks: ['Estos chicos', 'están', 'contentos', 'en la plaza'],
    correctTarget: 2,
    explanation: '«contentos» dice cómo están y se sustituye por LO («Estos chicos LO están en la plaza»).',
  },
  {
    id: 'sm-3',
    mission: '¡Caza el SUJETO de esta oración!',
    hint: 'Ojo: mira si está escrito, si está omitido o si no existe.',
    chunks: ['En mi casa', 'pintamos', 'cuadros'],
    correctTarget: 'OMITIDO',
    showSpecialCards: true,
    explanation: '«En mi casa» es CCL (lleva preposición). El sujeto está OMITIDO: Nosotros/as («pintamos»).',
  },
  {
    id: 'sm-4',
    mission: '¡Caza el SUJETO de esta oración!',
    hint: '¿Quién realiza la acción de llover?',
    chunks: ['Ayer', 'llovió', 'en Bilbao'],
    correctTarget: 'IMPERSONAL',
    showSpecialCards: true,
    explanation: '¡Oración IMPERSONAL! Con fenómenos meteorológicos («llovió») no existe sujeto.',
  },
  {
    id: 'sm-5',
    mission: '¡Caza el COMPLEMENTO INDIRECTO (CI)!',
    hint: '¿A quién va dirigida la carta? Sustitúyelo por LE.',
    chunks: ['Mi amiga', 'envió', 'una carta', 'a su primo', 'ayer'],
    correctTarget: 3,
    explanation: '«a su primo» es el destinatario y se sustituye por LE («Mi amiga LE envió una carta ayer»).',
  },
  {
    id: 'sm-6',
    mission: '¡Caza el COMPLEMENTO PREDICATIVO (CPvo)!',
    hint: 'Es un adjetivo con verbo NO copulativo que concuerda con el sujeto.',
    chunks: ['Las atletas', 'llegaron', 'cansadas', 'a la meta'],
    correctTarget: 2,
    explanation: '«cansadas» concuerda con el sujeto («El atleta llegó cansado») y va con «llegaron» (no copulativo).',
  },
  {
    id: 'sm-7',
    mission: '¡Caza el SUJETO (haz la prueba de concordancia)!',
    hint: 'Cambia «encantan» a «encanta»: ¿qué bloque cambia obligatoriamente?',
    chunks: ['A mis primas', 'les', 'encantan', 'los cómics'],
    correctTarget: 3,
    explanation: 'Si decimos «encanta», cambia a «el cómic». ¡El sujeto va al final y es «los cómics»!',
  },
  {
    id: 'sm-8',
    mission: '¡Caza el CC DE LUGAR (CCL)!',
    hint: 'Responde a ¿dónde? y se sustituye por «allí».',
    chunks: ['Estos chicos', 'están', 'contentos', 'en la plaza'],
    correctTarget: 3,
    explanation: '«en la plaza» (SPrep) indica el lugar donde están contentos: CC de Lugar.',
  },
  {
    id: 'sm-9',
    mission: '¡Caza el CC DE TIEMPO (CCT)!',
    hint: 'Responde a ¿cuándo ocurrió la acción?',
    chunks: ['El sábado', 'nuestro equipo', 'ganó', 'la final'],
    correctTarget: 0,
    explanation: '«El sábado» indica cuándo ganaron: Complemento Circunstancial de Tiempo (CCT).',
  },
  {
    id: 'sm-10',
    mission: '¡Caza el SUJETO EXPRESO!',
    hint: '¿Quién realiza la acción y concuerda en 3ª persona singular?',
    chunks: ['Marta', 'comprará', 'manzanas', 'en el mercado'],
    correctTarget: 0,
    explanation: '«Marta» (SN) concuerda con «comprará» (si fuera «Marta y Ana» diríamos «comprarán»).',
  },
];

export interface AccentDuelRound {
  id: string;
  word: string;
  syllables: string;
  mode: 'fenomeno' | 'tilde';
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export const ACCENT_DUEL_ROUNDS: AccentDuelRound[] = [
  {
    id: 'ad-1',
    word: 'decía',
    syllables: 'de-cí-a',
    mode: 'fenomeno',
    correctAnswer: 'Hiato',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Cerrada tónica (í) + abierta (a) se separan: de-cí-a (Hiato con tilde obligatoria).',
  },
  {
    id: 'ad-2',
    word: 'leed',
    syllables: 'le-ed',
    mode: 'fenomeno',
    correctAnswer: 'Hiato',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Dos vocales abiertas iguales (e + e) siempre se separan: le-ed (Hiato sin tilde).',
  },
  {
    id: 'ad-3',
    word: 'agua',
    syllables: 'a-gua',
    mode: 'fenomeno',
    correctAnswer: 'Diptongo',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Cerrada átona (u) + abierta (a) van juntas en la misma sílaba: a-gua (Diptongo).',
  },
  {
    id: 'ad-4',
    word: 'estudiáis',
    syllables: 'es-tu-diáis',
    mode: 'fenomeno',
    correctAnswer: 'Triptongo',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Tres vocales en un solo golpe de voz (i + á + i): es-tu-diáis (Triptongo).',
  },
  {
    id: 'ad-5',
    word: 'ciudad',
    syllables: 'ciu-dad',
    mode: 'fenomeno',
    correctAnswer: 'Diptongo',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Dos vocales cerradas distintas (i + u) forman siempre Diptongo: ciu-dad.',
  },
  {
    id: 'ad-6',
    word: 'baul',
    syllables: 'ba-úl',
    mode: 'tilde',
    correctAnswer: 'Sí lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: '¡Sí! «ba-úl» tiene hiato de abierta + cerrada tónica (ú), que SIEMPRE lleva tilde.',
  },
  {
    id: 'ad-7',
    word: 'fui',
    syllables: 'fui',
    mode: 'tilde',
    correctAnswer: 'No lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: '¡Nunca! «fui, fue, dio, vio, ti» son monosílabos sin tilde diacrítica.',
  },
  {
    id: 'ad-8',
    word: 'examen',
    syllables: 'e-xa-men',
    mode: 'tilde',
    correctAnswer: 'No lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: 'Es llana acabada en -n, así que NO lleva tilde (su plural «exámenes» sí por ser esdrújula).',
  },
  {
    id: 'ad-9',
    word: 'poeta',
    syllables: 'po-e-ta',
    mode: 'fenomeno',
    correctAnswer: 'Hiato',
    options: ['Diptongo', 'Hiato', 'Triptongo'],
    explanation: 'Dos vocales abiertas (o + e) siempre se separan en golpes distintos: po-e-ta (Hiato).',
  },
  {
    id: 'ad-10',
    word: 'murcielago',
    syllables: 'mur-cié-la-go',
    mode: 'tilde',
    correctAnswer: 'Sí lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: '¡Sí! Es esdrújula (todas llevan tilde) y cae sobre la vocal abierta del diptongo: murciélago.',
  },
  {
    id: 'ad-11',
    word: 'pais',
    syllables: 'pa-ís',
    mode: 'tilde',
    correctAnswer: 'Sí lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: '¡Sí! «pa-ís» es un hiato de abierta + cerrada tónica (í): lleva tilde obligatoria.',
  },
  {
    id: 'ad-12',
    word: 'ti',
    syllables: 'ti',
    mode: 'tilde',
    correctAnswer: 'No lleva tilde',
    options: ['Sí lleva tilde', 'No lleva tilde'],
    explanation: '¡Jamás! «ti» es monosílabo y no tiene ninguna otra palabra gemela con la que confundirse.',
  },
];

/* ==================== NEW GAME 5: PAREJAS RELÁMPAGO (MEMORY DECKS) ==================== */
export interface MemoryPair {
  pairId: string;
  left: string;
  right: string;
  tip: string;
}

export interface MemoryDeck {
  id: 'diacritica' | 'participios' | 'sintaxis' | 'euskadi' | 'literatura';
  title: string;
  subtitle: string;
  pairs: MemoryPair[];
}

export const MEMORY_DECKS: MemoryDeck[] = [
  {
    id: 'diacritica',
    title: 'Tilde Diacrítica',
    subtitle: 'Une cada palabra con tilde con su significado real',
    pairs: [
      { pairId: 'd1', left: 'tú', right: 'Pronombre («Tú ganas»)', tip: '«Tú» con tilde señala a la persona; «tu» sin tilde es posesivo.' },
      { pairId: 'd2', left: 'té', right: 'Infusión caliente', tip: '«Té» es la bebida; «te» sin tilde es pronombre («Te llamo»).' },
      { pairId: 'd3', left: 'sé', right: 'Verbo saber o ser', tip: '«Ya lo sé» / «¡Sé valiente!» llevan tilde diacrítica.' },
      { pairId: 'd4', left: 'dé', right: 'Verbo dar', tip: '«Ojalá me dé tiempo» lleva tilde para distinguirse de la preposición «de».' },
      { pairId: 'd5', left: 'él', right: 'Pronombre («Él vino»)', tip: '«Él» con tilde sustituye a una persona; «el» sin tilde es artículo.' },
      { pairId: 'd6', left: 'más', right: 'Adverbio de cantidad', tip: '«Quiero más puntos» siempre lleva tilde («mas» sin tilde significa «pero»).' },
    ],
  },
  {
    id: 'participios',
    title: 'Participios Irregulares',
    subtitle: 'Empareja cada verbo con su participio irregular de examen',
    pairs: [
      { pairId: 'p1', left: 'ver', right: 'visto', tip: 'Ver → visto (por eso decimos «haber visto», nunca *vido*).' },
      { pairId: 'p2', left: 'hacer', right: 'hecho', tip: 'Hacer → hecho (ej.: «He hecho los deberes»).' },
      { pairId: 'p3', left: 'decir', right: 'dicho', tip: 'Decir → dicho (ej.: «Había dicho la verdad»).' },
      { pairId: 'p4', left: 'romper', right: 'roto', tip: 'Romper → roto (nunca *rompido*).' },
      { pairId: 'p5', left: 'escribir', right: 'escrito', tip: 'Escribir → escrito (ej.: «El libro fue escrito en Bilbao»).' },
      { pairId: 'p6', left: 'abrir', right: 'abierto', tip: 'Abrir → abierto (ej.: «La puerta está abierta»).' },
    ],
  },
  {
    id: 'sintaxis',
    title: 'Trucos de Sintaxis',
    subtitle: 'Conecta cada función sintáctica con su prueba mágica',
    pairs: [
      { pairId: 's1', left: 'Atributo', right: 'Ser/estar + se cambia por LO', tip: '«Están contentos» → «LO están» (Predicado Nominal).' },
      { pairId: 's2', left: 'Comp. Directo', right: 'Se cambia por LO/LA/LOS/LAS', tip: '«Comprará manzanas» → «LAS comprará».' },
      { pairId: 's3', left: 'Comp. Indirecto', right: 'Se cambia por LE o LES', tip: '«Envió una carta a su primo» → «LE envió una carta».' },
      { pairId: 's4', left: 'Impersonal', right: 'Sin sujeto (llovió / hay)', tip: 'Con verbos del clima o «haber» de existencia no hay sujeto.' },
      { pairId: 's5', left: 'Predicativo', right: 'Adjetivo con verbo de acción', tip: '«Llegaron cansadas» / «Llegó cansada»: concuerda con el sujeto.' },
      { pairId: 's6', left: 'SPrep', right: 'Enlace (prep.) + Término', tip: 'El Sintagma Preposicional es el único sin núcleo propio.' },
    ],
  },
  {
    id: 'euskadi',
    title: 'Euskadi y Lenguas',
    subtitle: 'Empareja conceptos clave del Bloque 1 del currículo de Euskadi',
    pairs: [
      { pairId: 'e1', left: 'Euskera', right: 'Única lengua prerromana', tip: 'El euskera es la única lengua oficial de España que NO proviene del latín.' },
      { pairId: 'e2', left: 'Sirimiri', right: 'Vasquismo (lluvia fina)', tip: 'Viene del euskera «xirimiri» y ya forma parte del diccionario castellano.' },
      { pairId: 'e3', left: 'Izquierda', right: 'Vasquismo (ezkerra)', tip: 'Una de las palabras más usadas en español que procede del euskera.' },
      { pairId: 'e4', left: 'Euskaltzaindia', right: 'Academia de la Lengua Vasca', tip: 'Impulsó el euskera batua para unir a hablantes de distintos dialectos.' },
      { pairId: 'e5', left: 'Yeísmo', right: 'Pronunciar igual ll e y', tip: 'Es un rasgo dialectal aceptado en la norma culta al hablar.' },
      { pairId: 'e6', left: 'Lenguas romances', right: 'Castellano, catalán, gallego', tip: 'Todas evolucionaron a partir del latín que trajeron los romanos.' },
    ],
  },
  {
    id: 'literatura',
    title: 'Figuras y Métrica',
    subtitle: 'Une cada figura retórica o concepto literario con su pista',
    pairs: [
      { pairId: 'l1', left: 'Metáfora', right: 'Identifica SIN usar «como»', tip: '«Tus ojos son dos luceros» es metáfora (sin «como»).' },
      { pairId: 'l2', left: 'Comparación', right: 'Usa «como» o «parece»', tip: '«Rápida como un rayo» es comparación o símil.' },
      { pairId: 'l3', left: 'Personificación', right: 'Acción humana a un objeto', tip: '«El viento cantaba en los árboles» atribuye algo humano al viento.' },
      { pairId: 'l4', left: 'Hipérbole', right: 'Exageración gigantesca', tip: '«Te he llamado un millón de veces» exagera para dar fuerza.' },
      { pairId: 'l5', left: 'Sinalefa', right: 'Une dos vocales entre palabras', tip: '«can-ta_al mar» cuenta como una sola sílaba métrica.' },
      { pairId: 'l6', left: 'Acotación', right: 'Indicación teatral (gesto/luz)', tip: 'Va entre paréntesis o cursiva y orienta a actores y dirección.' },
    ],
  },
];

/* ==================== NEW GAME 6: ¡ALERTA PROFE! VERDADERO O TRAMPA ==================== */
export interface TrueFalseRound {
  id: string;
  unitTag: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export const TRUE_FALSE_ROUNDS: TrueFalseRound[] = [
  {
    id: 'tf-1',
    unitTag: 'Unidad 4 · Tildes',
    statement: 'La palabra «fue» lleva tilde en la «e» porque es pasado.',
    isTrue: false,
    explanation: '¡ES TRAMPA! «fue, fui, dio, vio, ti» son monosílabos y JAMÁS llevan tilde.',
  },
  {
    id: 'tf-2',
    unitTag: 'Unidad 2 · Verbos',
    statement: '«Recuperamos» puede ser Presente o Pretérito perfecto simple según la frase.',
    isTrue: true,
    explanation: '¡VERDADERO! En 1ª conj. (-ar) y 3ª (-ir), nosotros coincide en hoy («recuperamos») y ayer («recuperamos»).',
  },
  {
    id: 'tf-3',
    unitTag: 'Unidad 5 · Euskadi',
    statement: 'La frase «Si tendría tiempo, iría al museo Guggenheim» es correcta en un examen.',
    isTrue: false,
    explanation: '¡ES TRAMPA! Tras el «si» condicional se usa imperfecto de subjuntivo: «Si tuviera (o tuviese) tiempo...».',
  },
  {
    id: 'tf-4',
    unitTag: 'Unidad 3 · Sintaxis',
    statement: 'En «Ayer llovió en Bilbao», el sujeto omitido es «él».',
    isTrue: false,
    explanation: '¡ES TRAMPA! Es una oración IMPERSONAL (sin sujeto): nadie realiza la acción de llover.',
  },
  {
    id: 'tf-5',
    unitTag: 'Unidad 7 · Literatura',
    statement: 'En «Tus ojos brillan como estrellas» hay una comparación (símil), NO una metáfora.',
    isTrue: true,
    explanation: '¡VERDADERO! Como aparece el nexo comparativo «como», se trata de una comparación o símil.',
  },
  {
    id: 'tf-6',
    unitTag: 'Unidad 6 · Comunicación',
    statement: 'En una llamada por móvil, el castellano es el CANAL y el teléfono es el CÓDIGO.',
    isTrue: false,
    explanation: '¡ES TRAMPA! Es justo al revés: el castellano es el CÓDIGO (sistema de signos) y el teléfono/aire es el CANAL.',
  },
  {
    id: 'tf-7',
    unitTag: 'Unidad 5 · Lenguas',
    statement: 'El euskera es la única lengua oficial de España que NO procede del latín.',
    isTrue: true,
    explanation: '¡VERDADERO! Castellano, catalán/valenciano, gallego y aranés nacieron del latín; el euskera es prerromano.',
  },
  {
    id: 'tf-8',
    unitTag: 'Unidad 1 · Categorías',
    statement: '«Árboles» es un sustantivo colectivo porque nombra muchos árboles.',
    isTrue: false,
    explanation: '¡ES TRAMPA! «Árboles» es individual en plural. Colectivo es «bosque» (en singular ya significa un grupo).',
  },
  {
    id: 'tf-9',
    unitTag: 'Unidad 4 · Hiato',
    statement: 'La palabra «leed» tiene un hiato, pero NO lleva tilde.',
    isTrue: true,
    explanation: '¡VERDADERO! «le-ed» separa dos vocales abiertas y sigue la regla general: es aguda acabada en -d, sin tilde.',
  },
  {
    id: 'tf-10',
    unitTag: 'Unidad 7 · Métrica',
    statement: 'Si un verso termina en palabra aguda o monosílaba, se SUMA +1 sílaba métrica.',
    isTrue: true,
    explanation: '¡VERDADERO! Regla fija de métrica: aguda o monosílaba (+1), llana (+0), esdrújula (-1).',
  },
  {
    id: 'tf-11',
    unitTag: 'Unidad 2 · Voz',
    statement: '«Han recogido» está en Voz Pasiva porque tiene dos palabras.',
    isTrue: false,
    explanation: '¡ES TRAMPA! Lleva HABER, así que es tiempo compuesto en VOZ ACTIVA. La pasiva lleva SER («fueron recogidos»).',
  },
  {
    id: 'tf-12',
    unitTag: 'Unidad 6 · Noticias',
    statement: 'Una noticia periodística objetiva debe evitar insultos u opiniones personales.',
    isTrue: true,
    explanation: '¡VERDADERO! La noticia informa de hechos comprobables (las 6W); la opinión va en artículos o reseñas.',
  },
];
