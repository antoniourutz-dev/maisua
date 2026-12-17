import type { QuizQuestion } from '../types/course';

/**
 * 28-question comprehensive Final Exam covering the complete 1º ESO Euskadi Curriculum (Decreto 77/2023):
 * 4 questions per unit across all 7 units, graded out of 10.
 */
export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  // UNIT 1 (4 questions)
  {
    id: 'exam-u1-1',
    unitId: 'u1',
    prompt: 'En «Mis hermanos compraron un coche en Madrid», ¿qué categorías son «Mis» y «en»?',
    options: [
      'Pronombre posesivo y conjunción',
      'Determinante posesivo y preposición',
      'Adjetivo calificativo y adverbio de lugar',
      'Determinante demostrativo y preposición',
    ],
    correctIndex: 1,
    explanation: '«Mis» acompaña al sustantivo «hermanos» (determinante posesivo) y «en» pertenece a la lista de las 23 preposiciones.',
  },
  {
    id: 'exam-u1-2',
    unitId: 'u1',
    prompt: '¿Qué clasificación corresponde al sustantivo «alumnado»?',
    options: [
      'Propio, concreto, individual',
      'Común, abstracto, colectivo',
      'Común, concreto, colectivo, masculino singular',
      'Común, concreto, individual en plural',
    ],
    correctIndex: 2,
    explanation: '«Alumnado» está en singular pero nombra al conjunto de alumnos (colectivo) y se refiere a personas reales (concreto).',
  },
  {
    id: 'exam-u1-3',
    unitId: 'u1',
    prompt: '¿En qué oración la palabra «mucho» funciona como ADVERBIO de cantidad?',
    options: [
      'Hace mucho calor hoy.',
      'Tengo mucho trabajo pendiente.',
      'Entrenamos mucho antes del partido.',
      'Había mucho público en el estadio.',
    ],
    correctIndex: 2,
    explanation: 'En «Entrenamos mucho», modifica al verbo «entrenamos» y es invariable: adverbio de cantidad.',
  },
  {
    id: 'exam-u1-4',
    unitId: 'u1',
    prompt: '¿Cómo se clasifica por su formación la palabra «sacapuntas»?',
    options: ['Simple', 'Derivada por prefijación', 'Compuesta', 'Sigla'],
    correctIndex: 2,
    explanation: '«Sacapuntas» une dos lexemas distintos (saca + puntas), por lo que es una palabra compuesta.',
  },

  // UNIT 2 (4 questions)
  {
    id: 'exam-u2-1',
    unitId: 'u2',
    prompt: 'En «Ayer recuperamos los cuadernos perdidos», ¿cuál es el análisis completo correcto de «recuperamos»?',
    options: [
      'Recuperar · 1ª conj. · 1ª pers. plural · Presente · Indicativo · Personal · Activa',
      'Recuperar · 1ª conj. · 1ª pers. plural · Pretérito perfecto simple · Indicativo · Personal · Activa',
      'Recuperar · 1ª conj. · 1ª pers. plural · Pretérito imperfecto · Subjuntivo · Personal · Activa',
      'Recuperar · 1ª conj. · 3ª pers. plural · Pretérito perfecto simple · Indicativo · Personal · Pasiva',
    ],
    correctIndex: 1,
    explanation: 'Aunque «recuperamos» coincide en Presente y Pretérito perfecto simple, el adverbio «Ayer» obliga a analizarlo como Pretérito perfecto simple.',
  },
  {
    id: 'exam-u2-2',
    unitId: 'u2',
    prompt: '¿Cuál es el análisis correcto de la forma verbal «había estudiado»?',
    options: [
      'Estudiar · 1ª conj. · 1ª/3ª sing. · Pretérito perfecto compuesto · Indicativo · Personal · Activa',
      'Estudiar · 1ª conj. · 1ª/3ª sing. · Pretérito pluscuamperfecto · Indicativo · Personal · Activa',
      'Estudiar · 1ª conj. · 1ª/3ª sing. · Pretérito pluscuamperfecto · Indicativo · Personal · Pasiva',
      'Estudiar · 1ª conj. · No tiene · Infinitivo compuesto · No personal · Activa',
    ],
    correctIndex: 1,
    explanation: '«había» (imperfecto de haber) + participio = Pretérito pluscuamperfecto de Indicativo en voz activa.',
  },
  {
    id: 'exam-u2-3',
    unitId: 'u2',
    prompt: 'Si pasamos a VOZ PASIVA «Marta comprará manzanas», ¿cómo queda el verbo?',
    options: ['habrá comprado', 'serán compradas', 'fueron compradas', 'son compradas'],
    correctIndex: 1,
    explanation: 'Para pasar a pasiva conjugamos SER en el mismo tiempo (futuro simple: serán) + participio concordado (compradas).',
  },
  {
    id: 'exam-u2-4',
    unitId: 'u2',
    prompt: '¿Qué tiempo y modo es «estuviera» en «Ojalá estuviera aquí mi abuelo»?',
    options: [
      'Pretérito imperfecto de Indicativo',
      'Pretérito imperfecto de Subjuntivo',
      'Condicional simple de Indicativo',
      'Pretérito perfecto simple de Indicativo',
    ],
    correctIndex: 1,
    explanation: 'Las terminaciones -ra / -se («estuviera / estuviese») corresponden siempre al Pretérito imperfecto de Subjuntivo.',
  },

  // UNIT 3 (4 questions)
  {
    id: 'exam-u3-1',
    unitId: 'u3',
    prompt: 'En «Estos chicos están contentos en la plaza», ¿cuál es el análisis de su predicado?',
    options: [
      'SV Predicado Verbal: están (N) + contentos (CCM) + en la plaza (CCL)',
      'SV Predicado Nominal: están (V. cop.) + contentos (SAdj Atributo) + en la plaza (SPrep CCL)',
      'SV Predicado Nominal: están (V. cop.) + contentos (CD) + en la plaza (CI)',
      'SV Predicado Verbal: están (N) + contentos (CPvo) + en la plaza (CCL)',
    ],
    correctIndex: 1,
    explanation: 'Verbo copulativo «están» + Atributo «contentos» (Lo están) = Predicado Nominal; «en la plaza» es SPrep CCL.',
  },
  {
    id: 'exam-u3-2',
    unitId: 'u3',
    prompt: '¿Cuál de estas oraciones es IMPERSONAL (no tiene sujeto)?',
    options: [
      'En mi casa pintamos cuadros.',
      'Ayer llovió en Bilbao.',
      'Recibiste una carta sorpresa.',
      'Estos chicos visitarán el museo.',
    ],
    correctIndex: 1,
    explanation: '«Llover» es un verbo de fenómeno atmosférico sin sujeto posible.',
  },
  {
    id: 'exam-u3-3',
    unitId: 'u3',
    prompt: 'En «Mi hermana envió un mensaje a su amiga», ¿qué funciones tienen «un mensaje» y «a su amiga»?',
    options: [
      'Sujeto y Complemento Directo',
      'Complemento Directo (CD) y Complemento Indirecto (CI)',
      'Complemento Indirecto (CI) y Complemento Directo (CD)',
      'Atributo y CC de Lugar',
    ],
    correctIndex: 1,
    explanation: '«Un mensaje» se sustituye por LO (CD) y «a su amiga» por LE (CI).',
  },
  {
    id: 'exam-u3-4',
    unitId: 'u3',
    prompt: 'En «A mis primas les encantan los cómics», ¿cuál es el SUJETO?',
    options: ['A mis primas', 'les', 'los cómics', 'Sujeto omitido (ellas)'],
    correctIndex: 2,
    explanation: 'Si cambiamos a singular («les encanta»), cambia «los cómics» → «el cómic»: ese es el Sujeto.',
  },

  // UNIT 4 (4 questions)
  {
    id: 'exam-u4-1',
    unitId: 'u4',
    prompt: '¿Qué serie clasifica correctamente «decía», «leed» y «agua»?',
    options: [
      'decía: diptongo · leed: diptongo · agua: hiato',
      'decía: hiato · leed: hiato · agua: diptongo',
      'decía: hiato · leed: diptongo · agua: diptongo',
      'decía: triptongo · leed: hiato · agua: diptongo',
    ],
    correctIndex: 1,
    explanation: 'de-cí-a (cerrada tónica + abierta = hiato), le-ed (dos abiertas = hiato), a-gua (cerrada átona + abierta = diptongo).',
  },
  {
    id: 'exam-u4-2',
    unitId: 'u4',
    prompt: '¿Por qué lleva tilde la palabra «baúl» si es aguda acabada en -l?',
    options: [
      'Porque todas las agudas acabadas en -l llevan tilde',
      'Porque es un hiato formado por vocal abierta + vocal cerrada tónica (ú), que siempre lleva tilde',
      'Porque es una palabra esdrújula',
      'Porque lleva tilde diacrítica',
    ],
    correctIndex: 1,
    explanation: 'El hiato con vocal cerrada tónica (í, ú) rompe las reglas generales y siempre lleva tilde sobre la vocal cerrada.',
  },
  {
    id: 'exam-u4-3',
    unitId: 'u4',
    prompt: 'Completa con las tildes correctas: «No ___ si ___ hermano sabe ___ está ___ mochila».',
    options: [
      'se — tú — donde — mí',
      'sé — tu — dónde — mi',
      'sé — tú — dónde — mi',
      'se — tu — donde — mi',
    ],
    correctIndex: 1,
    explanation: '«sé» (verbo saber), «tu» y «mi» (posesivos sin tilde) y «dónde» (interrogativa indirecta con tilde).',
  },
  {
    id: 'exam-u4-4',
    unitId: 'u4',
    prompt: '¿Cuál de estas frases tiene la puntuación y ortografía CORRECTAS?',
    options: [
      'Mi hermana, compró ayer un cómic ahí.',
      '¡Ay! Ahí hay tres cómics nuevos; a ver cuál elegimos.',
      'Ayer estube leyendo un libro muy vrebe.',
      'No se si a venido mi profesora de Lengua.',
    ],
    correctIndex: 1,
    explanation: 'Distingue perfectamente «¡Ay!» (interjección), «Ahí» (lugar), «hay» (verbo haber) y «a ver» (preposición + ver).',
  },

  // UNIT 5 (4 questions — Euskadi Bloque 1)
  {
    id: 'exam-u5-1',
    unitId: 'u5',
    prompt: '¿Cuál es la ÚNICA lengua oficial de España que NO procede del latín?',
    options: ['Gallego', 'Catalán', 'Euskera', 'Aranés'],
    correctIndex: 2,
    explanation: 'El euskera es una lengua prerromana única en Europa occidental; el resto de lenguas cooficiales son romances (nacidas del latín).',
  },
  {
    id: 'exam-u5-2',
    unitId: 'u5',
    prompt: '¿Cuál de estas parejas está formada por dos VASQUISMOS usados en el español común?',
    options: [
      'izquierda y chabola',
      'almohada y aceite',
      'tomate y chocolate',
      'fútbol y podcast',
    ],
    correctIndex: 0,
    explanation: '«Izquierda» (ezkerra) y «chabola» (txabola) son préstamos del euskera incorporados al castellano.',
  },
  {
    id: 'exam-u5-3',
    unitId: 'u5',
    prompt: '¿Qué oración evita correctamente el error del condicional tras «si» frecuente en Euskadi?',
    options: [
      'Si tendría más tiempo, pintaría el mural.',
      'Si vendrías a Donostia, iríamos a La Concha.',
      'Si tuviera más tiempo, pintaría el mural.',
      'Si sabría la respuesta, levantaría la mano.',
    ],
    correctIndex: 2,
    explanation: 'Tras el «si» condicional la norma exige pretérito imperfecto de subjuntivo («tuviera / tuviese»).',
  },
  {
    id: 'exam-u5-4',
    unitId: 'u5',
    prompt: 'Creer que el acento andaluz, canario o latinoamericano es «hablar mal español» es un...',
    options: ['Arcaísmo', 'Prejuicio lingüístico', 'Tecnicismo', 'Sinónimo'],
    correctIndex: 1,
    explanation: 'Todas las variedades geográficas del español son igual de válidas; despreciar un acento es un prejuicio lingüístico.',
  },

  // UNIT 6 (4 questions — Euskadi Bloque 2)
  {
    id: 'exam-u6-1',
    unitId: 'u6',
    prompt: 'En un mensaje de voz en euskera enviado por WhatsApp, ¿qué es el CÓDIGO y qué es el CANAL?',
    options: [
      'Código: el móvil · Canal: el euskera',
      'Código: el euskera · Canal: el móvil / ondas sonoras',
      'Código: la emisora · Canal: la receptora',
      'Código: el tema · Canal: el contexto',
    ],
    correctIndex: 1,
    explanation: 'El idioma compartido es el CÓDIGO; el medio técnico o físico por el que viaja la señal es el CANAL.',
  },
  {
    id: 'exam-u6-2',
    unitId: 'u6',
    prompt: '¿Qué propiedad textual falla si usamos un lenguaje muy coloquial lleno de jerga en una carta formal a la directora?',
    options: ['La adecuación', 'La métrica', 'La polisemia', 'La sinalefa'],
    correctIndex: 0,
    explanation: 'La adecuación consiste en elegir el registro apropiado para el destinatario y la situación comunicativa.',
  },
  {
    id: 'exam-u6-3',
    unitId: 'u6',
    prompt: '¿Qué tipo de texto es una receta de cocina con pasos ordenados y verbos en imperativo?',
    options: ['Texto descriptivo', 'Texto instructivo', 'Texto lírico', 'Texto teatral'],
    correctIndex: 1,
    explanation: 'Los textos instructivos indican paso a paso cómo realizar una tarea.',
  },
  {
    id: 'exam-u6-4',
    unitId: 'u6',
    prompt: '¿Qué parte de la noticia concentra en el primer párrafo el Qué, Quién, Cuándo y Dónde?',
    options: ['La entradilla o lead', 'La acotación', 'La moraleja', 'El epíteto'],
    correctIndex: 0,
    explanation: 'La entradilla (o lead) resume los datos clave (las 6W) justo debajo del titular.',
  },

  // UNIT 7 (4 questions — Euskadi Bloque 3)
  {
    id: 'exam-u7-1',
    unitId: 'u7',
    prompt: '¿A qué género literario pertenece una obra sin narrador compuesta por diálogos y acotaciones?',
    options: ['Narrativa', 'Lírica', 'Teatro (género dramático)', 'Exposición'],
    correctIndex: 2,
    explanation: 'El género dramático o teatral se caracteriza por los diálogos directos y las acotaciones escénicas.',
  },
  {
    id: 'exam-u7-2',
    unitId: 'u7',
    prompt: '¿Qué figura retórica aparece en «Las olas aplaudían felices junto al faro»?',
    options: ['Personificación', 'Hipérbole', 'Epíteto', 'Anáfora'],
    correctIndex: 0,
    explanation: 'Atribuir una acción y emoción humanas («aplaudían felices») a las olas es una personificación.',
  },
  {
    id: 'exam-u7-3',
    unitId: 'u7',
    prompt: '¿Cuántas sílabas métricas tiene el verso «Mi voz que canta al mar» (con sinalefa y final monosílabo)?',
    options: ['6 sílabas', '7 sílabas', '8 sílabas', '9 sílabas'],
    correctIndex: 1,
    explanation: 'Mi-voz-que-can-ta_al-mar = 6 sílabas (sinalefa ta_al) + 1 por acabar en monosílaba aguda («mar») = 7 sílabas.',
  },
  {
    id: 'exam-u7-4',
    unitId: 'u7',
    prompt: '¿Qué tipo de rima tienen «cielo» y «viento»?',
    options: ['Rima consonante', 'Rima asonante', 'Verso suelto', 'Rima esdrújula'],
    correctIndex: 1,
    explanation: 'Desde la última vocal acentuada solo coinciden las vocales (e - o), no las consonantes: rima asonante.',
  },
];

export const COURSE_SUMMARY_CARDS = [
  {
    unitId: 'u1' as const,
    number: 'Unidad 1 · Bloque 4',
    title: 'Categorías gramaticales y formación de palabras',
    highlights: [
      'Variables (5): Determinante (acompaña), Sustantivo (nombra), Adjetivo (cualidad + grados), Pronombre (sustituye), Verbo (acción/estado).',
      'Invariables (4): Adverbio, Preposición (las 23: a, ante, bajo... vía), Conjunción (y, o, pero, porque), Interjección (¡ay!, ¡bravo!).',
      'Léxico 1º ESO: palabras simples, derivadas (prefijos/sufijos) y compuestas; familia léxica (misma raíz) vs. campo semántico (mismo tema).',
    ],
  },
  {
    unitId: 'u2' as const,
    number: 'Unidad 2 · Bloque 4',
    title: 'El verbo y su plantilla de 8 datos',
    highlights: [
      'Plantilla fija: Infinitivo > Conjugación (1ª/2ª/3ª) > Persona > Número > Tiempo > Modo > Forma > Voz.',
      'Indicativo (10 tiempos: 5 simples + 5 compuestos con HABER) · Subjuntivo (truco «Ojalá») · Imperativo (vosotros en -d).',
      'Voz pasiva = SER conjugado + participio («serán compradas»). Trampas: «recuperamos» (Pres. o Perf. simple) y «fuimos» (ser/ir).',
    ],
  },
  {
    unitId: 'u3' as const,
    number: 'Unidad 3 · Bloque 4',
    title: 'Sintagmas, Sujeto, Predicado y Complementos',
    highlights: [
      '5 sintagmas: SN, SV, SAdj, SAdv y SPrep (Enlace + Término). Sujeto: expreso, omitido o impersonal («llovió», «hay»).',
      'Predicado Nominal (ser/estar/parecer + Atributo sustituible por LO) vs. Predicado Verbal (todos los demás verbos).',
      'Complementos: CD (lo/la/los/las), CI (le/les), CC (lugar/tiempo/modo/cantidad...), CPvo (adjetivo que concuerda con verbo de acción).',
    ],
  },
  {
    unitId: 'u4' as const,
    number: 'Unidad 4 · Bloque 4',
    title: 'Acentuación, Diptongo, Hiato y Ortografía',
    highlights: [
      'Vocales abiertas (a, e, o) vs. cerradas (i, u). Diptongo = juntas (a-gua). Hiato = separadas (le-ed, de-cí-a). Triptongo = 3 juntas (es-tu-diáis).',
      'Agudas (vocal/n/s), Llanas (NO vocal/n/s), Esdrújulas (siempre). Hiato con í/ú tónica: SIEMPRE lleva tilde (de-cí-a, pa-ís, ba-úl).',
      'Tilde diacrítica (tú/tu, él/el, mí/mi, sí/si, té/te, dé/de, sé/se, más/mas) + ortografía clave (hay/ahí/¡ay!, a ver/haber, no coma entre Sujeto y Verbo).',
    ],
  },
  {
    unitId: 'u5' as const,
    number: 'Unidad 5 · Bloque 1 (Euskadi)',
    title: 'Las lenguas de Euskadi, España y el mundo',
    highlights: [
      'Euskadi bilingüe: euskera y castellano son lenguas oficiales. El euskera es la única lengua oficial prerromana (NO viene del latín).',
      'Lenguas romances de España: castellano, catalán/valenciano, gallego y aranés. Vasquismos cotidianos: izquierda, pizarra, chabola, mochila, sirimiri.',
      'Norma en Euskadi: tras «si» condicional usa subjuntivo («Si tuviera...», nunca «Si tendría...»). Cero prejuicios hacia ningún acento.',
    ],
  },
  {
    unitId: 'u6' as const,
    number: 'Unidad 6 · Bloque 2',
    title: 'Comunicación, textos, noticias y bulos',
    highlights: [
      '6 elementos: Emisor, Receptor, Mensaje, Código (idioma/signos), Canal (medio físico) y Contexto.',
      '3 propiedades del texto: Adecuación (registro), Coherencia (sentido y orden) y Cohesión (conectores, sinónimos, pronombres).',
      '5 tipos de texto (narrativo, descriptivo, dialogado, expositivo, instructivo) + Noticia objetiva (6W: titular, entradilla y cuerpo) + protocolo antibulos.',
    ],
  },
  {
    unitId: 'u7' as const,
    number: 'Unidad 7 · Bloque 3',
    title: 'Géneros literarios, métrica y figuras retóricas',
    highlights: [
      '3 géneros: Narrativa (narrador, cuento, novela, leyenda), Lírica (verso, ritmo, emoción) y Teatro (diálogos y acotaciones, sin narrador).',
      'Métrica: Sinalefa (une vocales entre palabras) + última palabra (Aguda +1, Llana +0, Esdrújula -1). Rima consonante (todo) vs. asonante (solo vocales).',
      '7 figuras clave: Comparación (con «como»), Metáfora (sin «como»), Personificación, Hipérbole, Anáfora, Aliteración y Epíteto.',
    ],
  },
];
