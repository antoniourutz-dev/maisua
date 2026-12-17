import type {
  ExamTrap,
  GuidedStepExample,
  QuizQuestion,
  SyllableExerciseItem,
  TheoryBlock,
  TildeExerciseItem,
} from '../types/course';

export const UNIT4_META = {
  id: 'u4' as const,
  number: 'Unidad 4',
  title: 'Acentuación, diptongo, hiato y triptongo',
  subtitle:
    'Sílabas, vocales abiertas y cerradas, todas las combinaciones vocálicas, reglas generales y tilde diacrítica.',
  estimatedMinutes: 40,
};

export const UNIT4_THEORY: TheoryBlock[] = [
  {
    id: 'u4-silaba-vocales',
    title: '1. La sílaba, el golpe de voz y los dos equipos de vocales',
    summary:
      'Una sílaba es cada golpe de voz con el que pronunciamos una palabra. En toda palabra hay UNA sílaba que suena más fuerte (sílaba tónica) y el resto suenan más suaves (sílabas átonas). Para dominar los diptongos e hiatos solo necesitas recordar dos equipos de vocales:',
    keyPoints: [
      'Vocales FUERTES o ABIERTAS (3): A, E, O (al decirlas abres mucho la boca).',
      'Vocales DÉBILES o CERRADAS (2): I, U (al decirlas cierras casi toda la boca).',
      'Truco visual fácil: dos vocales fuertes tienen mucho carácter y NUNCA caben en la misma habitación (se separan → hiato). Una fuerte y una débil sí caben juntas (diptongo)... ¡a menos que la débil se enfade y lleve el golpe de voz fuerte (hiato con tilde)!',
      'La letra «h» intercalada es muda: NO impide ni diptongo ni hiato (prohi-bi-do = diptongo; a-ho-ra = hiato; bú-ho = hiato).',
      'La «y» al final de palabra suena como «i» y forma diptongo o triptongo (ley, es-toy, U-ru-guay).',
    ],
    examples: [
      {
        sentence: 'a-gua (diptongo) · le-ed (hiato) · de-cí-a (hiato)',
        highlight: 'u+a juntas · e+e separadas · í+a separadas',
        note: 'Los tres ejemplos de clase muestran justo las tres situaciones fundamentales.',
      },
    ],
  },
  {
    id: 'u4-diptongo-hiato-triptongo',
    title: '2. Diptongo, Hiato y Triptongo: todas las combinaciones',
    summary:
      'Cuando aparecen dos o tres vocales seguidas en una palabra, pueden pronunciarse en el mismo golpe de voz (juntas) o en golpes de voz distintos (separadas).',
    keyPoints: [
      'DIPTONGO (2 vocales en la MISMA sílaba — juntas): 1) Abierta + Cerrada átona (ai, ei, oi, au, eu, ou → aire, peine, causa); 2) Cerrada átona + Abierta (ia, ie, io, ua, ue, uo → agua, cielo, canción); 3) Cerrada + Cerrada distinta (iu, ui → ciudad, ruido, cuidar).',
      'HIATO (2 vocales seguidas en SÍLABAS DISTINTAS — separadas): 1) Abierta + Abierta (aa, ae, ao, ea, ee, eo, oa, oe, oo → le-ed, po-e-ta, a-é-re-o, le-ón); 2) Dos vocales iguales (ii, uu → chi-i-ta); 3) Cerrada TÓNICA + Abierta o Abierta + Cerrada TÓNICA (ía, íe, ío, úa, úe, úo, aí, eí, oí, aú, eú, oú → de-cí-a, pa-ís, ba-úl, frí-o).',
      'TRIPTONGO (3 vocales en la MISMA sílaba — juntas): siempre Cerrada átona + Abierta tónica + Cerrada átona (iai, iei, uai, uei, ioi... → es-tu-diáis, lim-piéis, a-ve-ri-güéis, U-ru-guay). ¡Si una cerrada es tónica se rompe el triptongo y hay hiato (ej. de-cí-ais)!',
    ],
    examples: [
      {
        sentence: 'agua → a-gua (diptongo) | leed → le-ed (hiato) | decía → de-cí-a (hiato) | estudiáis → es-tu-diáis (triptongo)',
        highlight: 'Juntas vs Separadas',
        note: 'Nota importante: en «guerra», «queso» o «guitarra» la «u» es muda (no suena), así que NO hay diptongo. Sí hay diptongo cuando lleva diéresis: pin-güi-no.',
      },
    ],
  },
  {
    id: 'u4-reglas-generales',
    title: '3. Reglas generales de acentuación (Agudas, Llanas, Esdrújulas y Sobreesdrújulas)',
    summary:
      'Todas las palabras tienen sílaba tónica, pero solo algunas llevan acento gráfico (tilde). Clasifica la palabra contando las sílabas DESDE EL FINAL hacia atrás.',
    keyPoints: [
      'AGUDAS (tónica en la ÚLTIMA sílaba): llevan tilde si terminan en vocal (a, e, i, o, u), en -N o en -S. Ej.: ca-mión, so-fá, re-co-ge-ré (con tilde) · re-loj, le-ed, a-mor (sin tilde).',
      'LLANAS o GRAVES (tónica en la PENÚLTIMA sílaba): llevan tilde si NO terminan en vocal, -N ni -S. Ej.: ár-bol, lá-piz, di-fí-cil, crá-ter (con tilde) · a-gua, ca-sa, e-xa-men (sin tilde).',
      'ESDRÚJULAS (tónica en la ANTEPENÚLTIMA sílaba): llevan tilde SIEMPRE. Ej.: mú-si-ca, brú-ju-la, sí-la-ba, e-xá-me-nes.',
      'SOBREESDRÚJULAS (tónica anterior a la antepenúltima): llevan tilde SIEMPRE. Ej.: dí-ga-me-lo, cóm-pra-se-lo, ex-plí-ca-me-lo.',
      '¡Atención a los monosílabos! Las palabras de una sola sílaba (sol, pan, fue, fui, dio, vio, ti, fe) NO llevan tilde, salvo las de tilde diacrítica.',
    ],
    examples: [
      {
        sentence: 'examen (llana acaba en -n → sin tilde) vs exámenes (esdrújula → con tilde).',
        highlight: 'Cuenta siempre desde la última sílaba',
        note: 'Si una palabra acaba en -s precedida de otra consonante (có-mics, bí-ceps, ró-bots), la llana SÍ lleva tilde.',
      },
    ],
  },
  {
    id: 'u4-tilde-diptongos-hiatos',
    title: '4. La tilde en diptongos, triptongos e hiatos',
    summary:
      'Una vez sabes si hay diptongo, triptongo o hiato, colocar la tilde es facilísimo si aplicas estas tres reglas.',
    keyPoints: [
      'En DIPTONGOS: siguen las reglas generales (aguda/llana/esdrújula). Si les toca llevar tilde, va sobre la vocal ABIERTA (can-ción, tam-bién, náu-fra-go). Si son dos cerradas (iu, ui), va en la SEGUNDA vocal (cuí-da-te, a-cuí-fe-ro; «ruido» y «jesuita» son llanas acabadas en vocal → sin tilde).',
      'En TRIPTONGOS: siguen las reglas generales y la tilde va siempre en la vocal ABIERTA del centro (es-tu-diáis, a-ca-ri-ciéis).',
      'En HIATOS de abierta + abierta: siguen las reglas generales normales (le-ón es aguda acabada en -n → tilde; le-ed es aguda acabada en -d → sin tilde; po-e-ta es llana acabada en vocal → sin tilde; a-é-re-o es esdrújula → tilde).',
      'En HIATOS de cerrada tónica + abierta (o abierta + cerrada tónica): ¡ROMPEN LAS REGLAS GENERALES! Llevan tilde SIEMPRE sobre la vocal cerrada (í / ú), acaben en lo que acaben: de-cí-a, frí-o, pa-ís, ra-íz, ba-úl, ha-bí-a.',
    ],
    examples: [
      {
        sentence: 'de-cí-a (hiato con í tónica → SIEMPRE tilde) vs le-ed (hiato de dos abiertas, aguda en -d → SIN tilde).',
        highlight: 'La tilde de í / ú manda sobre todo',
        note: '¡Por eso «decía», «había» o «María» llevan tilde aunque sean llanas acabadas en vocal!',
      },
    ],
  },
  {
    id: 'u4-diacritica',
    title: '5. La tilde diacrítica (monosílabos e interrogativos/exclamativos)',
    summary:
      'Aunque los monosílabos no llevan tilde por regla general, existen 8 parejas que se escriben igual pero significan cosas distintas: la tilde diacrítica sirve para diferenciarlas.',
    keyPoints: [
      'tú (pronombre personal: «Tú ganas») / tu (determinante posesivo: «tu mochila»).',
      'él (pronombre personal: «Él vino») / el (artículo: «el libro»).',
      'mí (pronombre personal: «Para mí») / mi (det. posesivo o nota musical: «mi perro»).',
      'sí (afirmación o pronombre: «Sí quiero», «habló para sí») / si (conjunción condicional o nota: «Si estudias...»).',
      'té (infusión: «Un té caliente») / te (pronombre: «Te llamo luego»).',
      'dé (verbo dar: «Ojalá me dé tiempo») / de (preposición: «libro de lengua»).',
      'sé (verbo saber o ser: «Ya lo sé», «Sé valiente») / se (pronombre: «Se cayó»).',
      'más (adverbio de cantidad: «Quiero más») / mas (conjunción = pero: «Quiso ir, mas no pudo»).',
      'Interrogativos y exclamativos: qué, quién, cuál, cómo, cuándo, dónde, cuánto llevan tilde SIEMPRE en preguntas y exclamaciones (tanto directas «¿Dónde vives?» como indirectas «No sé dónde vives»).',
    ],
    examples: [
      {
        sentence: 'Tú sabes que él trajo el cuaderno para mí, pero no sé dónde dejó mi lápiz.',
        highlight: 'Tú / él / mí / sé / dónde',
        note: 'Recuerda: «ti» NUNCA lleva tilde porque no existe otro «ti» con el que confundirlo. Tampoco llevan tilde «solo» ni los demostrativos «este/ese/aquel» según la RAE actual.',
      },
    ],
  },
  {
    id: 'u4-ortografia-puntuacion',
    title: '6. Ortografía imprescindible de 1º ESO y signos de puntuación',
    summary:
      'Además de las tildes, en las redacciones y exámenes de Euskadi se evalúa el dominio de las grafías con mayor riesgo de error (b/v, g/j, h) y el uso correcto de la coma y el punto.',
    keyPoints: [
      'Uso de B: pretérito imperfecto de la 1ª conjugación y de ir (cantaba, jugábamos, iba), verbos acabados en -bir (escribir, recibir; excepto hervir, servir, vivir) y palabras con bu-, bur-, bus- (bufanda, buscar).',
      'Uso de V: adjetivos acabados en -ave, -eve, -ivo/a (suave, breve, creativo), pretérito perfecto simple de estar, andar y tener (estuve, anduvo, tuvimos).',
      'Uso de H: formas de los verbos haber, hacer, hablar, hallar y habitar (ha venido, hecho, hicimos), y palabras que empiezan por hie- o hue- (hielo, huevo, huella). ¡No confundas «a ver» (preposición + ver) con «haber» (verbo) ni «hay / ahí / ¡ay!»!',
      'Uso de G y J: verbos acabados en -ger, -gir llevan G (coger, elegir; excepto tejer, crujir); palabras acabadas en -aje, -eje llevan J (viaje, paisaje, garaje).',
      'Signos de puntuación clave: NUNCA separes con una coma el Sujeto del Verbo («Mi amiga, compró pan» ❌). SÍ usa coma en enumeraciones, antes de «pero / sino / aunque», para encerrar incisos y para llamar a alguien (vocativo: «Ane, pásame el libro»).',
    ],
    examples: [
      {
        sentence: '«¡Ay! Ahí hay tres libros nuevos; a ver si puede haber sitio en mi estantería.»',
        highlight: '¡Ay! / Ahí / Hay · A ver / Haber',
        note: '¡Ay! = exclamación · Ahí = adverbio de lugar · Hay = verbo haber · A ver = mirar o comprobar · Haber = verbo.',
      },
    ],
    tip: 'Error clásico en redacciones: poner coma entre sujeto y verbo. Léela en voz alta: entre quien hace la acción y el verbo NO va coma.',
  },
];

export const UNIT4_VOCAL_COMBINATIONS = [
  {
    phenomenon: 'Diptongo (juntas)',
    formula: 'Abierta (a,e,o) + Cerrada átona (i,u)',
    combos: 'ai, ei, oi, au, eu, ou',
    examples: 'ai-re, pei-ne, boi-na, cau-sa, Eu-ro-pa',
    accentRule: 'Regla general → tilde en la abierta (náu-fra-go)',
  },
  {
    phenomenon: 'Diptongo (juntas)',
    formula: 'Cerrada átona (i,u) + Abierta (a,e,o)',
    combos: 'ia, ie, io, ua, ue, uo',
    examples: 'a-gua, cie-lo, can-ción, cua-der-no, an-ti-guo',
    accentRule: 'Regla general → tilde en la abierta (can-ción, tam-bién)',
  },
  {
    phenomenon: 'Diptongo (juntas)',
    formula: 'Cerrada + Cerrada distinta',
    combos: 'iu, ui',
    examples: 'ciu-dad, rui-do, cui-dar, cuí-da-te',
    accentRule: 'Regla general → tilde en la 2ª vocal (cuí-da-te)',
  },
  {
    phenomenon: 'Hiato (separadas)',
    formula: 'Abierta + Abierta (o vocales iguales)',
    combos: 'aa, ae, ao, ea, ee, eo, oa, oe, oo, ii, uu',
    examples: 'le-ed, ca-er, po-e-ta, le-ón, a-é-re-o, chi-i-ta',
    accentRule: 'Regla general normal (le-ón sí; le-ed y po-e-ta no)',
  },
  {
    phenomenon: 'Hiato (separadas)',
    formula: 'Cerrada TÓNICA (í, ú) + Abierta (o al revés)',
    combos: 'ía, íe, ío, úa, úe, úo, aí, eí, oí, aú, eú, oú',
    examples: 'de-cí-a, frí-o, pa-ís, ra-íz, ba-úl, ha-bí-a',
    accentRule: '¡SIEMPRE tilde en la í / ú! (rompe regla general)',
  },
  {
    phenomenon: 'Triptongo (3 juntas)',
    formula: 'Cerrada átona + Abierta tónica + Cerrada átona',
    combos: 'iai, iei, uai, uei, ioi, uau',
    examples: 'es-tu-diáis, lim-piéis, U-ru-guay, a-ve-ri-güéis',
    accentRule: 'Regla general → tilde en la abierta del centro',
  },
];

export const UNIT4_DIACRITICA_TABLE = [
  { withTilde: 'tú', withMeaning: 'Pronombre personal («Tú estudias»)', withoutTilde: 'tu', withoutMeaning: 'Determinante posesivo («tu libro»)' },
  { withTilde: 'él', withMeaning: 'Pronombre personal («Él ganó»)', withoutTilde: 'el', withoutMeaning: 'Artículo determinado («el premio»)' },
  { withTilde: 'mí', withMeaning: 'Pronombre personal («Es para mí»)', withoutTilde: 'mi', withoutMeaning: 'Determinante posesivo / nota («mi casa»)' },
  { withTilde: 'sí', withMeaning: 'Afirmación / pronombre («Sí voy»)', withoutTilde: 'si', withoutMeaning: 'Conjunción condicional / nota («Si vienes...»)' },
  { withTilde: 'té', withMeaning: 'Sustantivo: bebida («Un té con limón»)', withoutTilde: 'te', withoutMeaning: 'Pronombre personal («Te vi ayer»)' },
  { withTilde: 'dé', withMeaning: 'Verbo dar («Espero que me dé permiso»)', withoutTilde: 'de', withoutMeaning: 'Preposición («mesa de madera»)' },
  { withTilde: 'sé', withMeaning: 'Verbo saber o ser («Ya lo sé», «Sé puntual»)', withoutTilde: 'se', withoutMeaning: 'Pronombre («Se durmió pronto»)' },
  { withTilde: 'más', withMeaning: 'Adverbio de cantidad («Quiero más tiempo»)', withoutTilde: 'mas', withoutMeaning: 'Conjunción adversativa = pero' },
];

export const UNIT4_GUIDED_EXAMPLES: GuidedStepExample[] = [
  {
    id: 'u4-g1',
    title: 'Los 3 ejemplos de clase: decía, leed y agua',
    subtitle: 'Punto de partida de clase',
    prompt: 'decía  ·  leed  ·  agua',
    steps: [
      {
        label: '1. de-cí-a (HIATO con tilde obligatoria)',
        detail: 'Vocales juntas: i (cerrada) + a (abierta). Al pronunciarla, el golpe de voz cae sobre la cerrada «í» (de-CÍ-a).',
        result: 'Separación: de-cí-a → HIATO. Lleva tilde en la «í» obligatoriamente para romper el diptongo (aunque acabe en vocal).',
      },
      {
        label: '2. le-ed (HIATO sin tilde)',
        detail: 'Vocales juntas: e (abierta) + e (abierta). Dos vocales abiertas (o iguales) SIEMPRE se separan en sílabas distintas.',
        result: 'Separación: le-ed → HIATO. Sigue las reglas generales: es aguda (golpe en -ed) y acaba en -d (ni vocal, ni n, ni s) → SIN tilde.',
      },
      {
        label: '3. a-gua (DIPTONGO sin tilde)',
        detail: 'Vocales juntas: u (cerrada átona) + a (abierta). El golpe de voz está en «a-» (A-gua), así que «ua» permanece unida.',
        result: 'Separación: a-gua → DIPTONGO. Es llana acabada en vocal → SIN tilde.',
      },
    ],
    finalTakeaway:
      'Mira qué claro: «decía» (cerrada tónica + abierta = hiato con tilde), «leed» (abierta + abierta = hiato por regla general), «agua» (cerrada átona + abierta = diptongo).',
  },
  {
    id: 'u4-g2',
    title: 'Dos casos de examen: estudiáis y camión',
    subtitle: 'Triptongos y diptongos con tilde',
    prompt: 'es-tu-diáis  ·  ca-mión',
    steps: [
      {
        label: '1. es-tu-diáis (TRIPTONGO con tilde)',
        detail: 'Tres vocales seguidas: i (cerrada) + a (abierta tónica) + i (cerrada) en el mismo golpe de voz.',
        result: 'Separación: es-tu-diáis → TRIPTONGO. Es aguda acabada en -s → lleva tilde en la vocal abierta del centro (á).',
      },
      {
        label: '2. ca-mión (DIPTONGO con tilde)',
        detail: 'i (cerrada átona) + o (abierta tónica) van juntas en la última sílaba.',
        result: 'Separación: ca-mión → DIPTONGO. Es aguda acabada en -n → lleva tilde en la vocal abierta (ó).',
      },
    ],
    finalTakeaway:
      'En diptongos y triptongos con tilde, la tilde recae siempre sobre la vocal ABIERTA (a, e, o), nunca sobre la cerrada átona.',
  },
];

export const UNIT4_SYLLABLE_PRACTICE: SyllableExerciseItem[] = [
  {
    id: 'u4-s1',
    word: 'decía',
    syllables: 'de-cí-a',
    phenomenon: 'Hiato',
    accentClass: 'Llana',
    explanation: 'La vocal cerrada «í» es tónica junto a la abierta «a»: se separan (de-cí-a) formando un HIATO que siempre lleva tilde.',
  },
  {
    id: 'u4-s2',
    word: 'leed',
    syllables: 'le-ed',
    phenomenon: 'Hiato',
    accentClass: 'Aguda',
    explanation: 'Dos vocales abiertas iguales (e + e) SIEMPRE se separan: le-ed (HIATO). Es aguda acabada en -d, por eso no lleva tilde.',
  },
  {
    id: 'u4-s3',
    word: 'agua',
    syllables: 'a-gua',
    phenomenon: 'Diptongo',
    accentClass: 'Llana',
    explanation: 'Cerrada átona (u) + abierta (a) se pronuncian en un solo golpe de voz: a-gua (DIPTONGO). Llana terminada en vocal → sin tilde.',
  },
  {
    id: 'u4-s4',
    word: 'estudiáis',
    syllables: 'es-tu-diáis',
    phenomenon: 'Triptongo',
    accentClass: 'Aguda',
    explanation: 'Tres vocales seguidas en la misma sílaba (i + á + i): TRIPTONGO. Aguda acabada en -s → tilde en la vocal abierta «á».',
  },
  {
    id: 'u4-s5',
    word: 'poeta',
    syllables: 'po-e-ta',
    phenomenon: 'Hiato',
    accentClass: 'Llana',
    explanation: 'Dos vocales abiertas (o + e) siempre se separan en sílabas distintas: po-e-ta (HIATO). Llana acabada en vocal → sin tilde.',
  },
  {
    id: 'u4-s6',
    word: 'ciudad',
    syllables: 'ciu-dad',
    phenomenon: 'Diptongo',
    accentClass: 'Aguda',
    explanation: 'Dos vocales cerradas distintas (i + u) forman SIEMPRE DIPTONGO a efectos ortográficos: ciu-dad. Aguda acabada en -d → sin tilde.',
  },
  {
    id: 'u4-s7',
    word: 'baúl',
    syllables: 'ba-úl',
    phenomenon: 'Hiato',
    accentClass: 'Aguda',
    explanation: 'Abierta (a) + cerrada tónica (ú): se separan formando HIATO (ba-úl) y lleva tilde obligatoria en la «ú» aunque acabe en -l.',
  },
  {
    id: 'u4-s8',
    word: 'murciélago',
    syllables: 'mur-cié-la-go',
    phenomenon: 'Diptongo',
    accentClass: 'Esdrújula',
    explanation: '«ié» es cerrada átona + abierta tónica: DIPTONGO (mur-cié-la-go). Como es esdrújula, lleva tilde siempre en la vocal abierta «é».',
  },
  {
    id: 'u4-s9',
    word: 'país',
    syllables: 'pa-ís',
    phenomenon: 'Hiato',
    accentClass: 'Aguda',
    explanation: 'Abierta (a) + cerrada tónica (í): se separan formando HIATO (pa-ís) con tilde obligatoria sobre la «í».',
  },
  {
    id: 'u4-s10',
    word: 'exámenes',
    syllables: 'e-xá-me-nes',
    phenomenon: 'Ninguno',
    accentClass: 'Esdrújula',
    explanation: 'No tiene vocales juntas (Ninguno), y el golpe de voz cae en la antepenúltima sílaba: es ESDRÚJULA (siempre lleva tilde).',
  },
];

export const UNIT4_TILDE_PRACTICE: TildeExerciseItem[] = [
  {
    id: 'u4-t-ex1',
    plainWord: 'decia',
    accentedWord: 'decía',
    accentIndex: 3,
    ruleOption: 'Hiato de vocal cerrada tónica (í/ú) + abierta: siempre lleva tilde',
    ruleOptions: [
      'Aguda acabada en vocal',
      'Llana que no acaba en -n, -s ni vocal',
      'Hiato de vocal cerrada tónica (í/ú) + abierta: siempre lleva tilde',
      'No lleva tilde',
    ],
    contextSentence: 'Ella siempre ___ la verdad en clase.',
    explanation: '«de-cí-a» tiene un hiato con cerrada tónica «í». Rompe la regla de las llanas y lleva tilde SIEMPRE en la «í».',
  },
  {
    id: 'u4-t-ex2',
    plainWord: 'leed',
    accentedWord: 'leed',
    accentIndex: null,
    ruleOption: 'No lleva tilde: hiato de abiertas, aguda acabada en -d',
    ruleOptions: [
      'Hiato de vocal cerrada tónica: siempre lleva tilde',
      'No lleva tilde: hiato de abiertas, aguda acabada en -d',
      'Esdrújula: siempre lleva tilde',
      'Tilde diacrítica',
    ],
    contextSentence: 'Por favor, ___ el enunciado con calma.',
    explanation: '«le-ed» es un hiato de dos vocales abiertas (sigue las reglas generales). Como es aguda acabada en -d, NO lleva tilde.',
  },
  {
    id: 'u4-t-ex3',
    plainWord: 'camion',
    accentedWord: 'camión',
    accentIndex: 4,
    ruleOption: 'Aguda acabada en -n con diptongo (tilde en la vocal abierta)',
    ruleOptions: [
      'Aguda acabada en -n con diptongo (tilde en la vocal abierta)',
      'Hiato de cerrada tónica + abierta',
      'Llana acabada en -n',
      'No lleva tilde',
    ],
    contextSentence: 'El ___ de mudanzas aparcó en la esquina.',
    explanation: '«ca-mión» tiene diptongo «ió» y es aguda acabada en -n; la tilde se coloca siempre sobre la vocal abierta «ó».',
  },
  {
    id: 'u4-t-ex4',
    plainWord: 'arbol',
    accentedWord: 'árbol',
    accentIndex: 0,
    ruleOption: 'Llana que no acaba en vocal, -n ni -s',
    ruleOptions: [
      'Aguda acabada en -l',
      'Llana que no acaba en vocal, -n ni -s',
      'Esdrújula: siempre lleva tilde',
      'No lleva tilde',
    ],
    contextSentence: 'Nos sentamos a la sombra de aquel ___.',
    explanation: '«ár-bol» tiene el golpe de voz en la penúltima sílaba (llana) y termina en -l (no es vocal, -n ni -s) → lleva tilde.',
  },
  {
    id: 'u4-t-ex5',
    plainWord: 'pais',
    accentedWord: 'país',
    accentIndex: 2,
    ruleOption: 'Hiato de abierta + cerrada tónica (í/ú): siempre lleva tilde',
    ruleOptions: [
      'Monosílabo con tilde diacrítica',
      'Diptongo agudo acabado en -s',
      'Hiato de abierta + cerrada tónica (í/ú): siempre lleva tilde',
      'No lleva tilde',
    ],
    contextSentence: 'España es un ___ con mucha historia.',
    explanation: '«pa-ís» se separa en dos sílabas porque la cerrada «í» lleva la fuerza → hiato con tilde obligatoria en la «í».',
  },
  {
    id: 'u4-t-ex6',
    plainWord: 'tu',
    accentedWord: 'tú',
    accentIndex: 1,
    ruleOption: 'Tilde diacrítica: pronombre personal (para distinguirlo del posesivo)',
    ruleOptions: [
      'Aguda acabada en vocal',
      'Tilde diacrítica: pronombre personal (para distinguirlo del posesivo)',
      'Hiato con cerrada tónica',
      'No lleva tilde por ser monosílabo',
    ],
    contextSentence: '¿Sabes si ___ vendrás mañana a la excursión?',
    explanation: 'Aquí sustituye a una persona (pronombre personal), así que lleva tilde diacrítica «tú» para distinguirse del determinante posesivo «tu».',
  },
  {
    id: 'u4-t-ex7',
    plainWord: 'examen',
    accentedWord: 'examen',
    accentIndex: null,
    ruleOption: 'No lleva tilde: llana acabada en -n',
    ruleOptions: [
      'Esdrújula: siempre lleva tilde',
      'No lleva tilde: llana acabada en -n',
      'Aguda acabada en -n',
      'Hiato de cerrada tónica',
    ],
    contextSentence: 'Mañana tenemos el ___ de Lengua.',
    explanation: '«e-XA-men» es llana y termina en -n, así que NO lleva tilde (su plural «exámenes» sí lleva por ser esdrújula).',
  },
  {
    id: 'u4-t-ex8',
    plainWord: 'fui',
    accentedWord: 'fui',
    accentIndex: null,
    ruleOption: 'No lleva tilde: monosílabo sin tilde diacrítica',
    ruleOptions: [
      'Hiato con cerrada tónica',
      'Aguda acabada en vocal',
      'No lleva tilde: monosílabo sin tilde diacrítica',
      'Tilde diacrítica de verbo',
    ],
    contextSentence: 'Ayer ___ al concierto con mis amigas.',
    explanation: '«fui, fue, dio, vio, ti» son monosílabos que NUNCA llevan tilde en español.',
  },
  {
    id: 'u4-t-ex9',
    plainWord: 'donde',
    accentedWord: 'dónde',
    accentIndex: 1,
    ruleOption: 'Interrogativo indirecto: siempre lleva tilde',
    ruleOptions: [
      'Llana que no acaba en vocal',
      'Interrogativo indirecto: siempre lleva tilde',
      'Hiato de abiertas',
      'No lleva tilde',
    ],
    contextSentence: 'No sé ___ dejé mis auriculares.',
    explanation: 'Aunque no haya signos ¿?, esconde una pregunta («¿Dónde los dejé?»): interrogativa indirecta → lleva tilde «dónde».',
  },
];

export const UNIT4_EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'u4-tr1',
    title: 'Poner tilde a monosílabos que NO la llevan (fue, fui, dio, vio, ti)',
    wrongExample: 'Escribir *fué*, *fuí*, *dió*, *vió* o *tí*.',
    rightExample: 'NUNCA llevan tilde: fue, fui, dio, vio, ti, fe, bien.',
    explanation: 'Los monosílabos no se acentúan salvo los 8 pares de tilde diacrítica. «Ti» no tiene pareja posesiva (el posesivo es «tu»), por eso jamás lleva tilde.',
    trick: 'Repite mentalmente: «Fui, fue, dio, vio y ti no llevan tilde jamás».',
  },
  {
    id: 'u4-tr2',
    title: 'Poner la tilde en la vocal equivocada en un diptongo',
    wrongExample: 'Escribir *camíon* o *tambíen*.',
    rightExample: 'camión, también, murciélago, después (siempre en la vocal ABIERTA).',
    explanation: 'En un diptongo de abierta + cerrada, si pones la tilde en la cerrada lo conviertes en un hiato y cambias la pronunciación.',
    trick: 'Vocal abierta (a, e, o) gana la tilde en el diptongo; si las dos son cerradas (ui, iu), gana la segunda (cuídate).',
  },
  {
    id: 'u4-tr3',
    title: 'Olvidar que «decía / había / frío / país» rompen la regla de las llanas',
    wrongExample: 'Pensar que «decía» o «había» no llevan tilde porque son llanas acabadas en vocal.',
    rightExample: 'Llevan tilde SIEMPRE porque hay hiato de cerrada tónica (í, ú) + abierta.',
    explanation: 'La regla del hiato con cerrada tónica está por encima de las reglas generales de agudas y llanas.',
    trick: 'Si escuchas una «i» o una «u» fuerte pegada a «a, e, o» (de-CÍ-a, ha-BÍ-a, ba-ÚL, ma-ÍZ), pon tilde sin dudar.',
  },
  {
    id: 'u4-tr4',
    title: 'Creer que en «guerra» o «queso» hay diptongo',
    wrongExample: 'Decir que «guerra» o «paquete» tienen diptongo «ue».',
    rightExample: 'No hay diptongo porque la «u» es muda (no se pronuncia). En «pingüino» o «paraguas» sí suena la «u», ahí SÍ hay diptongo.',
    explanation: 'Los diptongos son combinaciones de sonidos vocálicos reales, no solo letras escritas.',
    trick: 'Pronúnciala despacio: si la «u» NO suena (queso, guitarra), no existe diptongo.',
  },
  {
    id: 'u4-tr5',
    title: 'Confundir «qué / dónde / cuándo» con tilde y sin tilde',
    wrongExample: 'Escribir *No se donde esta tu libro* sin tildes.',
    rightExample: '«No sé dónde está tu libro» → «dónde» lleva tilde porque es una pregunta indirecta (aunque no tenga signos ¿?).',
    explanation: 'Las interrogativas indirectas (con verbos como saber, preguntar, decir, ignorar) también llevan tilde en qué, quién, cuál, cómo, cuándo, dónde, cuánto.',
    trick: 'Si puedes imaginar la pregunta escondida («¿Dónde está?»), lleva tilde.',
  },
];

export const UNIT4_MINITEST: QuizQuestion[] = [
  {
    id: 'u4-q1',
    unitId: 'u4',
    prompt: '¿Cómo se separa en sílabas «decía» y qué fenómeno vocálico presenta?',
    options: [
      'de-cía — Diptongo',
      'de-cí-a — Hiato',
      'dec-í-a — Triptongo',
      'de-ci-a — Diptongo',
    ],
    correctIndex: 1,
    explanation: 'La cerrada «í» lleva el golpe de voz junto a la abierta «a», por lo que se separan en sílabas distintas (de-cí-a): es un HIATO.',
  },
  {
    id: 'u4-q2',
    unitId: 'u4',
    prompt: '¿Por qué la palabra «leed» es un hiato y NO lleva tilde?',
    options: [
      'Porque tiene dos cerradas y es llana',
      'Porque tiene dos vocales abiertas (le-ed), sigue la regla general y es aguda acabada en -d',
      'Porque es un monosílabo',
      'Porque es un diptongo agudo',
    ],
    correctIndex: 1,
    explanation: 'Dos vocales abiertas (e + e) forman hiato (le-ed) y siguen las reglas generales: es aguda terminada en -d, así que no lleva tilde.',
    trapTag: 'Hiato de abiertas',
  },
  {
    id: 'u4-q3',
    unitId: 'u4',
    prompt: '¿Cuál de estas palabras contiene un DIPTONGO?',
    options: ['poeta', 'baúl', 'agua', 'aéreo'],
    correctIndex: 2,
    explanation: 'En «a-gua» la cerrada átona «u» y la abierta «a» se pronuncian juntas en la misma sílaba (diptongo). «Po-e-ta», «ba-úl» y «a-é-re-o» tienen hiatos.',
  },
  {
    id: 'u4-q4',
    unitId: 'u4',
    prompt: '¿Qué palabra contiene un TRIPTONGO correctamente acentuado?',
    options: ['decíais', 'estudiáis', 'limpíeis', 'aéreo'],
    correctIndex: 1,
    explanation: '«es-tu-diáis» junta cerrada átona + abierta tónica + cerrada átona (i + á + i), aguda acabada en -s con tilde en la vocal abierta central.',
  },
  {
    id: 'u4-q5',
    unitId: 'u4',
    prompt: '¿Qué pareja de palabras está escrita CORRECTAMENTE según la RAE?',
    options: [
      'fué — árbol',
      'dio — exámenes',
      'tí — camión',
      'vió — país',
    ],
    correctIndex: 1,
    explanation: '«dio» es monosílabo (sin tilde) y «exámenes» es esdrújula (con tilde). «Fue», «ti» y «vio» nunca llevan tilde.',
    trapTag: 'Monosílabos',
  },
  {
    id: 'u4-q6',
    unitId: 'u4',
    prompt: 'Elige la oración donde TODAS las tildes diacríticas estén bien puestas:',
    options: [
      'Tu me dijiste que el té gusta mucho.',
      'Tú me dijiste que a él le gusta el té.',
      'Tú me dijiste que a el le gusta el te.',
      'Tu me dijiste que a él le gusta el té.',
    ],
    correctIndex: 1,
    explanation: '«Tú» (pronombre personal), «él» (pronombre personal) y «té» (infusión) llevan tilde diacrítica; «el» (artículo) no lleva.',
  },
  {
    id: 'u4-q7',
    unitId: 'u4',
    prompt: '¿Por qué lleva tilde la palabra «lápiz»?',
    options: [
      'Porque es aguda acabada en -z',
      'Porque es esdrújula',
      'Porque es llana y no acaba en vocal, -n ni -s',
      'Porque tiene un hiato',
    ],
    correctIndex: 2,
    explanation: '«lá-piz» tiene la sílaba tónica en la penúltima posición (llana) y acaba en -z (consonante distinta de -n o -s), por tanto lleva tilde.',
  },
  {
    id: 'u4-q8',
    unitId: 'u4',
    prompt: '¿Cuál de estas palabras NO tiene diptongo aunque aparezcan dos vocales escritas seguidas?',
    options: ['ciudad', 'cuaderno', 'guitarra', 'aire'],
    correctIndex: 2,
    explanation: 'En «gui-ta-rra» la letra «u» es muda (no se pronuncia), así que no existe encuentro de dos sonidos vocálicos.',
    trapTag: 'U muda',
  },
];
