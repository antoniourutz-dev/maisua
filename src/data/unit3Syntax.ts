import type {
  ExamTrap,
  GuidedStepExample,
  QuizQuestion,
  SyntaxExerciseItem,
  TheoryBlock,
} from '../types/course';

export const UNIT3_META = {
  id: 'u3' as const,
  number: 'Unidad 3',
  title: 'La oración y los sintagmas',
  subtitle:
    'Sintagmas y núcleos, sujeto (expreso, omitido e impersonal), predicado verbal/nominal y todos los complementos de 1º de ESO.',
  estimatedMinutes: 45,
};

export const UNIT3_THEORY: TheoryBlock[] = [
  {
    id: 'u3-sintagmas',
    title: '1. ¿Qué es un sintagma? Los 5 tipos y su núcleo',
    summary:
      'Las palabras no van sueltas en una oración: se agrupan en bloques con sentido llamados SINTAGMAS. Cada sintagma tiene una palabra jefa imprescindible: el NÚCLEO (N), que le da nombre al sintagma (salvo el preposicional).',
    keyPoints: [
      'Sintagma Nominal (SN): su núcleo es un sustantivo, un pronombre o una palabra sustantivada. Estructura típica: Determinante + Núcleo + Complemento del Nombre («Estos chicos altos», «Marta», «un museo precioso»).',
      'Sintagma Verbal (SV): su núcleo es un verbo. Es SIEMPRE el Predicado de la oración («comprará manzanas», «están contentos en la plaza»).',
      'Sintagma Adjetival (SAdj): su núcleo es un adjetivo («muy contentos», «precioso», «cansados de correr»).',
      'Sintagma Adverbial (SAdv): su núcleo es un adverbio («ayer», «bastante lejos», «muy despacio»).',
      'Sintagma Preposicional (SPrep): es el único que NO tiene núcleo propio. Se compone siempre de ENLACE (E = preposición) + TÉRMINO (T = normalmente un SN): «en [E] la plaza [T - SN]», «en [E] Bilbao [T - SN]».',
    ],
    examples: [
      {
        sentence: '[Estos chicos] (SN) [están] (V) [contentos] (SAdj) [en la plaza] (SPrep).',
        highlight: 'SN + SV (V + SAdj + SPrep)',
        note: 'Cada bloque funciona como una pieza de Lego que puedes mover entera o sustituir por una sola palabra.',
      },
    ],
  },
  {
    id: 'u3-sujeto',
    title: '2. Oración = SN Sujeto + SV Predicado (y los 3 casos del Sujeto)',
    summary:
      'La oración bimembre se divide en dos grandes mitades: el Sujeto (de quién o qué hablamos, siempre un SN) y el Predicado (lo que decimos del sujeto, siempre un SV). ¡Pero el sujeto no siempre está escrito!',
    keyPoints: [
      'Sujeto Expreso (léxico): aparece escrito en la oración («Marta comprará manzanas» → Sujeto: Marta; «Estos chicos están contentos» → Sujeto: Estos chicos).',
      'Sujeto Omitido (elíptico o tácito): no aparece escrito, pero lo deducimos por la persona y número del verbo («En mi casa pintamos cuadros» → Sujeto omitido: Nosotros/as).',
      'Oración Impersonal (SIN sujeto): no tiene sujeto ni se puede recuperar. Ocurre con verbos meteorológicos («Ayer llovió en Bilbao», nieva, truena), con «haber» de existencia («Hay tres sillas») y con «hacer» de tiempo/clima («Hace frío»).',
      'Cómo encontrar el sujeto SIN fallar jamás — dos pasos: 1) Pregunta ¿quién / quiénes? al verbo; 2) Haz la PRUEBA DE LA CONCORDANCIA: cambia el verbo de singular a plural (o al revés). El sintagma que cambia obligatoriamente es el Sujeto.',
    ],
    examples: [
      {
        sentence: 'En mi casa pintamos cuadros → Sujeto omitido: Nosotros/as.',
        highlight: 'Prueba de concordancia',
        note: 'Si cambias «pintamos» a singular («pinto»), «En mi casa» y «cuadros» NO cambian: el sujeto es un pronombre omitido (yo / nosotros).',
      },
      {
        sentence: 'Ayer llovió en Bilbao → Oración impersonal.',
        highlight: 'Sin sujeto',
        note: 'Nadie realiza la acción de llover (no podemos decir *ellos llovieron*). Todo el enunciado es SV Predicado Verbal.',
      },
    ],
    tip: '¡Regla de oro anti-trampas! El sujeto NUNCA empieza por preposición (salvo «entre» o «hasta» muy raros). Así que «En mi casa» o «A Juan» jamás son sujeto.',
  },
  {
    id: 'u3-predicado',
    title: '3. Predicado Verbal (PV) frente a Predicado Nominal (PN)',
    summary:
      'Una vez separado el Sujeto, TODO lo demás es el Predicado (SV). Hay dos tipos de predicado según el verbo que lleven.',
    keyPoints: [
      'Predicado Nominal (PN): lleva un verbo COPULATIVO (ser, estar o parecer) + un ATRIBUTO que dice una cualidad o estado del sujeto. Ej.: «Estos chicos están contentos en la plaza» (verbo estar + atributo contentos → PN).',
      'Predicado Verbal (PV): lleva cualquier otro verbo (predicativo) que expresa una acción o proceso (comprar, pintar, llover, correr). Ej.: «Marta comprará manzanas» → PV.',
      '¡Atención a la excepción de examen! Cuando «estar» significa «encontrarse en un lugar» (sin cualidad) o «ser» significa «suceder/celebrarse», NO son copulativos y forman Predicado Verbal: «Los chicos están en la plaza» → PV (no hay atributo, solo CCL).',
    ],
    examples: [
      {
        sentence: 'Estos chicos están contentos en la plaza (PN) vs Estos chicos están en la plaza (PV).',
        highlight: 'con atributo = PN / sin atributo = PV',
        note: '«Contentos» se puede sustituir por LO («Estos chicos LO están»): es Atributo → Predicado Nominal.',
      },
    ],
  },
  {
    id: 'u3-atributo-cd-ci',
    title: '4. Atributo, Complemento Directo (CD) y Complemento Indirecto (CI)',
    summary:
      'Los complementos completan el significado del verbo. Usa las preguntas-truco para orientarte y las PRUEBAS DE SUSTITUCIÓN para estar 100% seguro.',
    keyPoints: [
      'ATRIBUTO (Atr): solo aparece con ser, estar o parecer. Dice una cualidad del sujeto, concuerda en género y número con él y se sustituye SIEMPRE por el pronombre neutro «lo» («Estos chicos están contentos» → «Estos chicos LO están»).',
      'COMPLEMENTO DIRECTO (CD): nombra la persona u objeto que recibe directamente la acción. Pregunta-truco: ¿qué? o ¿a quién? (si es persona). Prueba definitiva: se sustituye por LO, LA, LOS, LAS («Marta comprará manzanas» → «Marta LAS comprará») y al pasar a pasiva se convierte en Sujeto («Las manzanas serán compradas por Marta»).',
      'COMPLEMENTO INDIRECTO (CI): indica el destinatario o beneficiario de la acción (lleva preposición «a»). Pregunta-truco: ¿a quién? o ¿para quién? Prueba definitiva: se sustituye por LE o LES («Marta envió una carta a su primo» → «Marta LE envió una carta»).',
    ],
    examples: [
      {
        sentence: 'Marta comprará manzanas (CD: LAS comprará) / Entregó el premio a Pedro (CI: LE entregó el premio).',
        highlight: 'CD → lo/la/los/las · CI → le/les',
        note: 'Recuerda: cuando sustituyes CD y CI a la vez, «le/les» cambia a «se» («Se lo entregó»).',
      },
    ],
  },
  {
    id: 'u3-cc-predicativo',
    title: '5. Complementos Circunstanciales (CC) y Complemento Predicativo (CPvo)',
    summary:
      'Además de CD, CI y Atributo, el verbo puede llevar detalles de tiempo, lugar, modo, cantidad... y también un adjetivo que acompaña a un verbo NO copulativo.',
    keyPoints: [
      'CC de Lugar (CCL) — ¿dónde?: «en la plaza», «en Bilbao», «en mi casa», «allí».',
      'CC de Tiempo (CCT) — ¿cuándo?: «ayer», «por la mañana», «el lunes», «siempre».',
      'CC de Modo (CCM) — ¿cómo? (adverbio o SPrep, invariable): «bien», «con cuidado», «rápidamente».',
      'CC de Cantidad (CCCant) — ¿cuánto?: «mucho», «bastante», «dos horas».',
      'Otros CC útiles: Compañía (¿con quién? «con sus amigos»), Instrumento (¿con qué? «con un pincel»), Causa (¿por qué? «por la lluvia»), Finalidad (¿para qué? «para el examen»).',
      'COMPLEMENTO PREDICATIVO (CPvo): ¡no lo confundas con el CCM ni con el Atributo! Es un ADJETIVO (SAdj) que va con un verbo PREDICATIVO (no ser/estar/parecer), responde a ¿cómo? y CONCUERDA en género y número con el sujeto o el CD: «Los corredores llegaron cansados» (si fuera «La corredora», diríamos «llegó cansada»).',
    ],
    examples: [
      {
        sentence: 'Los niños salieron contentos (CPvo, concuerda) vs Los niños salieron rápido (CCM, invariable).',
        highlight: 'CPvo concuerda · CCM no cambia',
        note: '«contentos» cambia a «contentas» si cambiamos a «Las niñas»; «rápido» no cambia.',
      },
    ],
  },
];

export const UNIT3_SINTAGMAS_TABLE = [
  {
    type: 'Sintagma Nominal (SN)',
    nucleus: 'Sustantivo o Pronombre',
    structure: '(Det) + Núcleo + (CN / Ady)',
    examples: 'Marta · Estos chicos · un coche rojo · manzanas',
    roles: 'Sujeto, CD, Atributo, CCT',
  },
  {
    type: 'Sintagma Verbal (SV)',
    nucleus: 'Verbo (simple, compuesto o perífrasis)',
    structure: 'Núcleo verbal + Complementos',
    examples: 'comprará manzanas · están contentos en la plaza',
    roles: 'Siempre Predicado (PV o PN)',
  },
  {
    type: 'Sintagma Adjetival (SAdj)',
    nucleus: 'Adjetivo calificativo',
    structure: '(Cuantificador) + Núcleo + (CAdj)',
    examples: 'contentos · muy precioso · cansados',
    roles: 'Atributo, CPvo, Adyacente (CN)',
  },
  {
    type: 'Sintagma Adverbial (SAdv)',
    nucleus: 'Adverbio',
    structure: '(Cuantificador) + Núcleo',
    examples: 'ayer · muy bien · bastante lejos',
    roles: 'CC (lugar, tiempo, modo, cantidad)',
  },
  {
    type: 'Sintagma Preposicional (SPrep)',
    nucleus: 'No tiene núcleo (Enlace + Término)',
    structure: 'Preposición (E) + SN / SAdv (T)',
    examples: 'en la plaza · en Bilbao · a su primo · en mi casa',
    roles: 'CI, CD de persona, CC, CN',
  },
];

export const UNIT3_COMPLEMENTS_TABLE = [
  {
    complement: 'Atributo (Atr)',
    verbs: 'Solo ser, estar, parecer',
    question: '¿Qué es / cómo está?',
    proof: 'Sustituye por LO + concuerda con el sujeto',
    example: 'Estos chicos están contentos → Lo están',
  },
  {
    complement: 'Complemento Directo (CD)',
    verbs: 'Verbos transitivos (PV)',
    question: '¿Qué? / ¿A quién?',
    proof: 'Sustituye por LO, LA, LOS, LAS / pasa a sujeto en pasiva',
    example: 'Marta comprará manzanas → Las comprará',
  },
  {
    complement: 'Complemento Indirecto (CI)',
    verbs: 'Verbos de dar, decir, enviar... (PV)',
    question: '¿A quién? / ¿Para quién?',
    proof: 'Sustituye por LE, LES (o SE ante lo/la)',
    example: 'Envió una carta a su primo → Le envió una carta',
  },
  {
    complement: 'CC de Lugar (CCL)',
    verbs: 'Cualquier verbo',
    question: '¿Dónde? / ¿Hacia dónde?',
    proof: 'Sustituye por allí / ahí / aquí',
    example: 'Están contentos en la plaza → Están contentos allí',
  },
  {
    complement: 'CC de Tiempo (CCT)',
    verbs: 'Cualquier verbo',
    question: '¿Cuándo?',
    proof: 'Sustituye por entonces / hoy / ayer',
    example: 'Ayer llovió en Bilbao',
  },
  {
    complement: 'CC de Modo (CCM)',
    verbs: 'Cualquier verbo',
    question: '¿Cómo? (invariable)',
    proof: 'Sustituye por así (NO concuerda con el sujeto)',
    example: 'Pintamos cuadros con cuidado → Pintamos cuadros así',
  },
  {
    complement: 'Complemento Predicativo (CPvo)',
    verbs: 'Verbo predicativo (NO copulativo)',
    question: '¿Cómo? (es un ADJETIVO)',
    proof: 'Concuerda en género y número con el sujeto o CD',
    example: 'Los corredores llegaron cansados (La corredora llegó cansada)',
  },
];

export const UNIT3_GUIDED_EXAMPLES: GuidedStepExample[] = [
  {
    id: 'u3-g1',
    title: 'Análisis guiado 1: Oración simple con Predicado Verbal',
    subtitle: 'Ejemplo de partida de clase',
    prompt: 'Marta comprará manzanas',
    steps: [
      {
        label: 'Paso 1 · Busca el verbo',
        detail: 'El verbo conjugado es «comprará» (3ª persona singular, futuro simple). Es un verbo predicativo (no es ser, estar ni parecer).',
        result: 'Núcleo del Predicado (N): comprará → Predicado Verbal (PV).',
      },
      {
        label: 'Paso 2 · Encuentra el Sujeto (prueba de concordancia)',
        detail: 'Preguntamos ¿quién comprará? → Marta. Comprobación: si cambiamos a plural «comprarán», necesitamos «Marta y Luis».',
        result: 'SN Sujeto expreso: Marta (Núcleo: Marta).',
      },
      {
        label: 'Paso 3 · Analiza el resto dentro del SV Predicado',
        detail: 'Queda el bloque «manzanas» (SN). Preguntamos ¿qué comprará? y probamos la sustitución: «Marta LAS comprará».',
        result: 'SV Predicado Verbal: comprará (N) + manzanas (SN - Complemento Directo).',
      },
    ],
    finalTakeaway:
      'Esquema final: [Marta] SN Sujeto + [comprará (N) + manzanas (SN CD)] SV Predicado Verbal.',
  },
  {
    id: 'u3-g2',
    title: 'Análisis guiado 2: Predicado Nominal con Atributo y CCL',
    subtitle: 'Ejemplo de partida de clase',
    prompt: 'Estos chicos están contentos en la plaza',
    steps: [
      {
        label: 'Paso 1 · Busca el verbo y comprueba si es copulativo',
        detail: 'El verbo es «están» (3ª persona plural). «Estar» es copulativo SI lleva una cualidad/estado (Atributo).',
        result: 'Núcleo copulativo: están → vamos a buscar si hay Atributo.',
      },
      {
        label: 'Paso 2 · Encuentra el Sujeto',
        detail: 'Si ponemos el verbo en singular «está», cambia «Estos chicos» → «Este chico».',
        result: 'SN Sujeto expreso: Estos (Det) + chicos (N).',
      },
      {
        label: 'Paso 3 · Identifica el Atributo',
        detail: '«contentos» es un SAdj que concuerda con «Estos chicos» y se sustituye por LO: «Estos chicos LO están en la plaza».',
        result: 'SAdj Atributo: contentos → confirma que es SV Predicado Nominal (PN).',
      },
      {
        label: 'Paso 4 · Analiza «en la plaza»',
        detail: 'Empieza por la preposición «en» y responde a ¿dónde están contentos? (sustituible por «allí»).',
        result: 'SPrep CC de Lugar (CCL): en (Enlace) + la plaza (Término SN: la Det + plaza N).',
      },
    ],
    finalTakeaway:
      'Esquema final: [Estos chicos] SN Sujeto + [están (V. cop.) + contentos (SAdj Atributo) + en la plaza (SPrep CCL)] SV Predicado Nominal.',
  },
  {
    id: 'u3-g3',
    title: 'Análisis guiado 3: Sujeto omitido e Impersonal',
    subtitle: 'Ejemplos clave de clase',
    prompt: 'En mi casa pintamos cuadros  /  Ayer llovió en Bilbao',
    steps: [
      {
        label: 'Caso A · En mi casa pintamos cuadros',
        detail: 'Verbo: «pintamos» (1ª persona plural). «En mi casa» lleva preposición, así que jamás es sujeto; «cuadros» no concuerda con 1ª plural.',
        result: 'Sujeto omitido: Nosotros/as. SV PV: En mi casa (SPrep CCL) + pintamos (N) + cuadros (SN CD: los pintamos).',
      },
      {
        label: 'Caso B · Ayer llovió en Bilbao',
        detail: 'Verbo: «llovió» (fenómeno meteorológico). No existe ninguna persona o cosa que realice la acción de llover.',
        result: 'Oración Impersonal (SIN sujeto). Todo es SV PV: Ayer (SAdv CCT) + llovió (N) + en Bilbao (SPrep CCL).',
      },
    ],
    finalTakeaway:
      'Nunca inventes un sujeto al azar: si el verbo marca persona (pintamos → nosotros) es Sujeto Omitido; si es clima/hay/hace calor es Oración Impersonal.',
  },
];

export const UNIT3_PRACTICE: SyntaxExerciseItem[] = [
  {
    id: 'u3-p1',
    sentence: 'Marta comprará manzanas',
    level: 'Básico',
    subjectType: 'Sujeto expreso',
    subjectLabel: 'Marta',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'Marta',
        phraseType: 'SN',
        functionRole: 'Sujeto',
        nucleus: 'Marta',
        explanation: 'Concuerda en 3ª persona singular con «comprará» y responde a ¿quién comprará?',
      },
      {
        text: 'comprará',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'comprará',
        explanation: 'Verbo predicativo que expresa la acción principal.',
      },
      {
        text: 'manzanas',
        phraseType: 'SN',
        functionRole: 'Complemento Directo (CD)',
        nucleus: 'manzanas',
        explanation: 'Se sustituye por LAS («Marta las comprará») y pasa a sujeto en pasiva.',
      },
    ],
    summaryExplanation:
      'Oración simple con Sujeto expreso (Marta) y Predicado Verbal (comprará manzanas) con CD.',
  },
  {
    id: 'u3-p2',
    sentence: 'Estos chicos están contentos en la plaza',
    level: 'Básico',
    subjectType: 'Sujeto expreso',
    subjectLabel: 'Estos chicos',
    predicateType: 'Predicado Nominal (PN)',
    chunks: [
      {
        text: 'Estos chicos',
        phraseType: 'SN',
        functionRole: 'Sujeto',
        nucleus: 'chicos',
        explanation: 'Concuerda en 3ª plural con «están» (en singular: «Este chico está contento»).',
      },
      {
        text: 'están',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'están',
        explanation: 'Verbo copulativo (ser/estar/parecer) unido a un Atributo → Predicado Nominal.',
      },
      {
        text: 'contentos',
        phraseType: 'SAdj',
        functionRole: 'Atributo',
        nucleus: 'contentos',
        explanation: 'Adjetivo con verbo copulativo sustituible por LO («Estos chicos LO están»).',
      },
      {
        text: 'en la plaza',
        phraseType: 'SPrep',
        functionRole: 'CC de Lugar (CCL)',
        nucleus: 'en (E) + la plaza (T)',
        explanation: 'Indica el lugar (¿dónde?) y se puede sustituir por «allí».',
      },
    ],
    summaryExplanation:
      'Predicado Nominal porque «están» lleva Atributo («contentos»). «En la plaza» añade el lugar (CCL).',
  },
  {
    id: 'u3-p3',
    sentence: 'En mi casa pintamos cuadros',
    level: 'Intermedio',
    subjectType: 'Sujeto omitido',
    subjectLabel: 'Nosotros / Nosotras (omitido)',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'En mi casa',
        phraseType: 'SPrep',
        functionRole: 'CC de Lugar (CCL)',
        nucleus: 'en (E) + mi casa (T)',
        explanation: 'Lleva preposición (nunca puede ser sujeto) y responde a ¿dónde pintamos?',
      },
      {
        text: 'pintamos',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'pintamos',
        explanation: 'La desinencia -amos nos revela que el Sujeto omitido es Nosotros/as.',
      },
      {
        text: 'cuadros',
        phraseType: 'SN',
        functionRole: 'Complemento Directo (CD)',
        nucleus: 'cuadros',
        explanation: 'Se sustituye por LOS («En mi casa LOS pintamos»).',
      },
    ],
    summaryExplanation:
      'Aunque «En mi casa» esté al principio, es un CCL. El sujeto está omitido (Nosotros/as).',
  },
  {
    id: 'u3-p4',
    sentence: 'Ayer llovió en Bilbao',
    level: 'Intermedio',
    subjectType: 'Oración impersonal',
    subjectLabel: 'No tiene (verbo meteorológico)',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'Ayer',
        phraseType: 'SAdv',
        functionRole: 'CC de Tiempo (CCT)',
        nucleus: 'Ayer',
        explanation: 'Adverbio de tiempo que responde a ¿cuándo llovió?',
      },
      {
        text: 'llovió',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'llovió',
        explanation: 'Verbo de fenómeno atmosférico: forma una oración impersonal (sin sujeto).',
      },
      {
        text: 'en Bilbao',
        phraseType: 'SPrep',
        functionRole: 'CC de Lugar (CCL)',
        nucleus: 'en (E) + Bilbao (T)',
        explanation: 'Sintagma preposicional que responde a ¿dónde llovió?',
      },
    ],
    summaryExplanation:
      'Oración impersonal de fenómeno meteorológico: no hay sujeto y toda la oración es SV Predicado Verbal.',
  },
  {
    id: 'u3-p5',
    sentence: 'Mi amiga envió una carta a su primo ayer',
    level: 'Examen',
    subjectType: 'Sujeto expreso',
    subjectLabel: 'Mi amiga',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'Mi amiga',
        phraseType: 'SN',
        functionRole: 'Sujeto',
        nucleus: 'amiga',
        explanation: 'Concuerda con «envió» (en plural: «Mis amigas enviaron»).',
      },
      {
        text: 'envió',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'envió',
        explanation: 'Verbo predicativo de acción.',
      },
      {
        text: 'una carta',
        phraseType: 'SN',
        functionRole: 'Complemento Directo (CD)',
        nucleus: 'carta',
        explanation: 'Se sustituye por LA («Mi amiga LA envió a su primo ayer»).',
      },
      {
        text: 'a su primo',
        phraseType: 'SPrep',
        functionRole: 'Complemento Indirecto (CI)',
        nucleus: 'a (E) + su primo (T)',
        explanation: 'Destinatario de la carta; se sustituye por LE («Mi amiga LE envió una carta ayer»).',
      },
      {
        text: 'ayer',
        phraseType: 'SAdv',
        functionRole: 'CC de Tiempo (CCT)',
        nucleus: 'ayer',
        explanation: 'Indica cuándo ocurrió la acción.',
      },
    ],
    summaryExplanation:
      'Oración completa de examen que combina Sujeto, CD, CI y CCT en un mismo Predicado Verbal.',
  },
  {
    id: 'u3-p6',
    sentence: 'Los corredores llegaron cansados a la meta',
    level: 'Examen',
    subjectType: 'Sujeto expreso',
    subjectLabel: 'Los corredores',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'Los corredores',
        phraseType: 'SN',
        functionRole: 'Sujeto',
        nucleus: 'corredores',
        explanation: 'Concuerda en 3ª plural con «llegaron».',
      },
      {
        text: 'llegaron',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'llegaron',
        explanation: 'Verbo predicativo (NO es ser, estar ni parecer) → Predicado Verbal.',
      },
      {
        text: 'cansados',
        phraseType: 'SAdj',
        functionRole: 'Complemento Predicativo (CPvo)',
        nucleus: 'cansados',
        explanation: 'Es un adjetivo con verbo NO copulativo que concuerda con el sujeto («La corredora llegó cansada»). ¡No es Atributo ni CCM!',
      },
      {
        text: 'a la meta',
        phraseType: 'SPrep',
        functionRole: 'CC de Lugar (CCL)',
        nucleus: 'a (E) + la meta (T)',
        explanation: 'Indica el destino o lugar al que llegaron.',
      },
    ],
    summaryExplanation:
      '¡Ejemplo estrella del Complemento Predicativo! «Cansados» va con «llegaron» (no copulativo) y concuerda con el sujeto.',
  },
  {
    id: 'u3-p7',
    sentence: 'A mis primas les encantan los cómics',
    level: 'Examen',
    subjectType: 'Sujeto expreso',
    subjectLabel: 'los cómics (va al final)',
    predicateType: 'Predicado Verbal (PV)',
    chunks: [
      {
        text: 'A mis primas',
        phraseType: 'SPrep',
        functionRole: 'Complemento Indirecto (CI)',
        nucleus: 'a (E) + mis primas (T)',
        explanation: 'Empieza por preposición «a» (¡nunca sujeto!) y está duplicado por el pronombre «les» → CI.',
      },
      {
        text: 'les',
        phraseType: 'SN',
        functionRole: 'Complemento Indirecto (CI)',
        nucleus: 'les',
        explanation: 'Pronombre átono de 3ª plural que duplica el Complemento Indirecto («a mis primas»).',
      },
      {
        text: 'encantan',
        phraseType: 'Núcleo verbal',
        functionRole: 'Núcleo del Predicado',
        nucleus: 'encantan',
        explanation: 'Verbo predicativo en 3ª persona del plural.',
      },
      {
        text: 'los cómics',
        phraseType: 'SN',
        functionRole: 'Sujeto',
        nucleus: 'cómics',
        explanation: '¡Prueba de concordancia! Si cambias a «encanta», cambia a «el cómic»: ¡es el Sujeto aunque vaya al final!',
      },
    ],
    summaryExplanation:
      '¡Clásico truco de examen! Con verbos como gustar, encantar o doler, el Sujeto suele ir detrás del verbo.',
  },
];

export const UNIT3_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u3-t1',
    title: 'Creer que el Sujeto siempre es lo primero de la oración',
    wrongExample: 'En «En mi casa pintamos cuadros» o «Me gustan los cómics», marcar la primera palabra como Sujeto.',
    rightExample: 'En «En mi casa pintamos cuadros» el sujeto está omitido (Nosotros). En «Me gustan los cómics» el sujeto es «los cómics» (va detrás!).',
    explanation: 'En castellano el sujeto puede ir al principio, en medio, al final o estar omitido. Además, el sujeto nunca lleva preposición delante.',
    trick: 'Haz siempre la prueba de concordancia: cambia «gustan» a «gusta» → cambia «los cómics» a «el cómic». ¡Ese es el sujeto!',
  },
  {
    id: 'u3-t2',
    title: 'Confundir Sujeto Omitido con Oración Impersonal',
    wrongExample: 'Decir que «Ayer llovió en Bilbao» tiene sujeto omitido «él», o que «Hay muchos niños» tiene sujeto «muchos niños».',
    rightExample: '«Llovió» (clima) y «Hay muchos niños» (verbo haber) son IMPERSONALES: no tienen sujeto. «Muchos niños» en «Hay muchos niños» es CD («Los hay»).',
    explanation: 'En las impersonales no hay ninguna persona que realice la acción; en el sujeto omitido sí la hay (yo, tú, nosotros...).',
    trick: 'Con «haber» de existencia, cambia a singular: «Hay un niño / Hay muchos niños» — el verbo NO cambia a *habían* ni *han*, luego «muchos niños» NO es sujeto, es CD.',
  },
  {
    id: 'u3-t3',
    title: 'Llamar Atributo a cualquier complemento de «estar»',
    wrongExample: 'Decir que «en la plaza» es Atributo en «Los chicos están en la plaza».',
    rightExample: '«En la plaza» responde a ¿dónde? y no se sustituye por LO (*Los chicos lo están*). Es CCL y el predicado es VERBAL (PV).',
    explanation: 'Solo hay Predicado Nominal cuando ser/estar/parecer llevan un verdadero Atributo (cualidad o estado sustituible por LO).',
    trick: 'Prueba de LO: «Están contentos» → «Lo están» (Atributo, PN). «Están en la plaza» → «Están allí» (CCL, PV).',
  },
  {
    id: 'u3-t4',
    title: 'Confundir Complemento Predicativo (CPvo) con Atributo o CCM',
    wrongExample: 'Llamar Atributo o CCM a «contentos» en «Los alumnos salieron contentos».',
    rightExample: 'Es Complemento Predicativo: no es Atributo porque «salir» no es copulativo, y no es CCM porque es un ADJETIVO que concuerda («La alumna salió contenta»).',
    explanation: 'El Predicativo es como un «primo» del Atributo, pero con verbos de acción (llegar, salir, vivir, dormir...).',
    trick: '¿Es un adjetivo que cambia de género/número con un verbo que NO es ser/estar/parecer? → Complemento Predicativo (CPvo).',
  },
  {
    id: 'u3-t5',
    title: 'Confundir CD de persona con CI (por el leísmo)',
    wrongExample: 'En «Vi a Marta en el parque», sustituir por «le» y creer que es CI.',
    rightExample: 'Es CD: en femenino se dice «LA vi en el parque» (no *le vi*) y en pasiva «Marta fue vista».',
    explanation: 'El CD de persona lleva preposición «a», igual que el CI, pero se sustituye por lo/la/los/las.',
    trick: 'Pasa el complemento a femenino: si suena natural con LA/LAS es CD; si necesita LE/LES es CI («Di un libro a Marta» → «LE di un libro»).',
  },
];

export const UNIT3_MINITEST: QuizQuestion[] = [
  {
    id: 'u3-q1',
    unitId: 'u3',
    prompt: '¿Cuál es el núcleo y tipo del sintagma «en la plaza»?',
    options: [
      'Sintagma Nominal (núcleo: en)',
      'Sintagma Preposicional (Enlace: en + Término SN: la plaza)',
      'Sintagma Adverbial (núcleo: plaza)',
      'Sintagma Adjetival (núcleo: la)',
    ],
    correctIndex: 1,
    explanation: 'El Sintagma Preposicional es el único que no tiene núcleo propio: siempre se divide en Enlace (preposición «en») + Término (SN «la plaza»).',
  },
  {
    id: 'u3-q2',
    unitId: 'u3',
    prompt: 'En «En mi casa pintamos cuadros», ¿cuál es el sujeto?',
    options: [
      'En mi casa (sujeto expreso)',
      'cuadros (sujeto expreso)',
      'Nosotros / Nosotras (sujeto omitido)',
      'Es una oración impersonal (no tiene sujeto)',
    ],
    correctIndex: 2,
    explanation: '«En mi casa» empieza por preposición (es CCL) y «cuadros» es CD («los pintamos»). La forma verbal «pintamos» indica Sujeto omitido: Nosotros/as.',
    trapTag: 'Sujeto omitido',
  },
  {
    id: 'u3-q3',
    unitId: 'u3',
    prompt: '¿Qué tipo de oración es «Ayer llovió en Bilbao»?',
    options: [
      'Oración con sujeto expreso («Bilbao»)',
      'Oración con sujeto omitido («él»)',
      'Oración impersonal (sin sujeto)',
      'Oración de Predicado Nominal',
    ],
    correctIndex: 2,
    explanation: '«Llover» es un verbo de fenómeno meteorológico que no admite sujeto: toda la oración es SV Predicado Verbal.',
  },
  {
    id: 'u3-q4',
    unitId: 'u3',
    prompt: 'En «Estos chicos están contentos en la plaza», ¿qué función cumple «contentos» y qué tipo de predicado hay?',
    options: [
      'CC de Modo — Predicado Verbal (PV)',
      'Atributo — Predicado Nominal (PN)',
      'Complemento Directo — Predicado Verbal (PV)',
      'Complemento Predicativo — Predicado Verbal (PV)',
    ],
    correctIndex: 1,
    explanation: '«Están» es verbo copulativo y «contentos» se sustituye por LO («Estos chicos LO están») y concuerda con el sujeto → Atributo y Predicado Nominal.',
  },
  {
    id: 'u3-q5',
    unitId: 'u3',
    prompt: 'En «Marta comprará manzanas», ¿qué complemento es «manzanas»?',
    options: [
      'Complemento Indirecto (CI)',
      'Atributo',
      'Complemento Directo (CD)',
      'Sujeto',
    ],
    correctIndex: 2,
    explanation: '«Manzanas» se sustituye por LAS («Marta LAS comprará») y en pasiva sería sujeto («Las manzanas serán compradas por Marta»): es CD.',
  },
  {
    id: 'u3-q6',
    unitId: 'u3',
    prompt: 'En «Me encantan las películas de aventuras», ¿cuál es el Sujeto?',
    options: [
      'Me (yo)',
      'las películas de aventuras',
      'de aventuras',
      'Sujeto omitido (ellos)',
    ],
    correctIndex: 1,
    explanation: 'Prueba de concordancia: si cambias el verbo a singular «encanta», cambia obligatoriamente «las películas de aventuras» → «la película de aventuras».',
    trapTag: 'Prueba de concordancia',
  },
  {
    id: 'u3-q7',
    unitId: 'u3',
    prompt: 'En «Los corredores llegaron cansados a la meta», ¿qué función sintáctica desempeña «cansados»?',
    options: [
      'Atributo',
      'Complemento Directo',
      'Complemento Predicativo (CPvo)',
      'Complemento Indirecto',
    ],
    correctIndex: 2,
    explanation: '«Cansados» es un adjetivo que concuerda con el sujeto («La corredora llegó cansada») acompañando a un verbo NO copulativo («llegaron»): Complemento Predicativo.',
    trapTag: 'Predicativo vs Atributo',
  },
  {
    id: 'u3-q8',
    unitId: 'u3',
    prompt: '¿Qué función tiene «a su profesora» en «Luis entregó el cuaderno a su profesora»?',
    options: [
      'Complemento Directo (CD)',
      'Complemento Indirecto (CI)',
      'CC de Lugar (CCL)',
      'Sujeto',
    ],
    correctIndex: 1,
    explanation: 'Es la destinataria de la entrega y se sustituye por LE («Luis LE entregó el cuaderno»): Complemento Indirecto.',
  },
];
