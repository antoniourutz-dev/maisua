import type { SubjectLanguage } from '../types/subjects';
import type { ArenaSubjectFilter } from './multiGamesEngine';
import type { SubjectId } from '../types/subjects';

export interface DecoderWordItem {
  id: string;
  subjectId: SubjectId;
  subjectLabel: string;
  language: SubjectLanguage;
  word: string; // Uppercase display word (may contain accents or spaces)
  clue: string;
  explanation: string;
}

export const MAX_DECODER_MISTAKES = 6;

export const DECODER_WORDS: DecoderWordItem[] = [
  // Lengua Castellana (3)
  {
    id: 'dw-len-1',
    subjectId: 'lengua',
    subjectLabel: 'Lengua Castellana',
    language: 'castellano',
    word: 'HIATO',
    clue: 'Encuentro de dos vocales juntas que se pronuncian en sílabas distintas (ej. pa-ís).',
    explanation: 'En un hiato las dos vocales se separan en sílabas diferentes, al contrario que en el diptongo.',
  },
  {
    id: 'dw-len-2',
    subjectId: 'lengua',
    subjectLabel: 'Lengua Castellana',
    language: 'castellano',
    word: 'METÁFORA',
    clue: 'Figura literaria que identifica un término real con otro imaginario sin usar «como».',
    explanation: 'Ejemplo de metáfora: «Las perlas de tu boca» (dientes). Si llevara «como», sería un símil.',
  },
  {
    id: 'dw-len-3',
    subjectId: 'lengua',
    subjectLabel: 'Lengua Castellana',
    language: 'castellano',
    word: 'SINTAGMA',
    clue: 'Palabra o grupo de palabras organizado alrededor de un núcleo con una función sintáctica.',
    explanation: 'Pueden ser nominal (SN), verbal (SV), adjetival (SAdj), adverbial (SAdv) o preposicional (SPrep).',
  },

  // Euskara (3)
  {
    id: 'dw-eus-1',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    word: 'ERGATIBOA',
    clue: 'NOR-NORK esaldietan subjektuari jartzen zaion -K kasu gramatikala.',
    explanation: 'NORK kasuari ergatiboa deitzen zaio: «Maddik sagarra jan du».',
  },
  {
    id: 'dw-eus-2',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    word: 'BERTSOA',
    clue: 'Ahozko euskal literaturako kantu neurtu eta errimatua, inprobisatua sarritan.',
    explanation: 'Bertsolaritzan doinu, neurri (zortziko handia/txikia) eta errima zehatzak erabiltzen dira.',
  },
  {
    id: 'dw-eus-3',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    word: 'ADITZA',
    clue: 'Esaldiko ekintza edo egoera adierazten duen hitz nagusia (NOR, NOR-NORK...).',
    explanation: 'Euskaraz aditza laguntzailearekin jokatzen da gehienetan (jaten dut, etorri naiz).',
  },

  // Matemáticas (3)
  {
    id: 'dw-mat-1',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    word: 'ECUACIÓN',
    clue: 'Igualdad algebraica con una incógnita (x) que solo se cumple para un valor.',
    explanation: 'Resolver una ecuación es despejar la incógnita x para que ambos miembros sean iguales.',
  },
  {
    id: 'dw-mat-2',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    word: 'HIPOTENUSA',
    clue: 'El lado más largo de un triángulo rectángulo, opuesto al ángulo de 90°.',
    explanation: 'Según el Teorema de Pitágoras: h² = a² + b².',
  },
  {
    id: 'dw-mat-3',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    word: 'FRACCIÓN',
    clue: 'Expresión formada por un numerador y un denominador que representa partes de un todo.',
    explanation: 'Una fracción irreducible se obtiene dividiendo numerador y denominador entre su MCD.',
  },

  // Natur Zientziak (3)
  {
    id: 'dw-nat-1',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    word: 'KLOROPLASTOA',
    clue: 'Landare-zeluletan fotosintesia egiten duen organulu berdea.',
    explanation: 'Kloroplastoko klorofilak eguzki-argia xurgatzen du materia organikoa sortzeko.',
  },
  {
    id: 'dw-nat-2',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    word: 'EKOSISTEMA',
    clue: 'Ingurune fisikoak (biotopoa) eta izaki bizidunek (biozenosia) osatzen duten sistema.',
    explanation: 'Urdaibai eta Gorbeia Euskadiko ekosistema babestu garrantzitsuenetakoak dira.',
  },
  {
    id: 'dw-nat-3',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    word: 'MITOKONDRIA',
    clue: 'Zelularen «energia-zentrala», arnasketa zelularra egiten duen organulua.',
    explanation: 'Mitokondriek mantenugaietatik eta oxigenotik energia (ATP) lortzen dute.',
  },

  // Science CLIL (3)
  {
    id: 'dw-sci-1',
    subjectId: 'science',
    subjectLabel: 'Science (CLIL)',
    language: 'english',
    word: 'DENSITY',
    clue: 'Physical property equal to mass divided by volume (d = m / V).',
    explanation: 'Objects with a density lower than 1.0 g/cm³ float in liquid water.',
  },
  {
    id: 'dw-sci-2',
    subjectId: 'science',
    subjectLabel: 'Science (CLIL)',
    language: 'english',
    word: 'HYPOTHESIS',
    clue: 'A testable educated prediction made before designing a scientific experiment.',
    explanation: 'In the scientific method, experiments are run to confirm or reject a hypothesis.',
  },
  {
    id: 'dw-sci-3',
    subjectId: 'science',
    subjectLabel: 'Science (CLIL)',
    language: 'english',
    word: 'GRAVITY',
    clue: 'Attractive force that pulls objects toward Earth and gives mass its weight in Newtons.',
    explanation: 'Weight = Mass × Gravity (g ≈ 9.8 m/s² on Earth).',
  },

  // English (3)
  {
    id: 'dw-eng-1',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    word: 'YESTERDAY',
    clue: 'Time expression that tells you to use the Past Simple tense.',
    explanation: 'Keywords like yesterday, last week, and ago always signal Past Simple.',
  },
  {
    id: 'dw-eng-2',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    word: 'ADJECTIVE',
    clue: 'Word that describes a noun and goes BEFORE it in English (e.g. a fast train).',
    explanation: 'English adjectives never take a plural -s (two green books, not greens).',
  },
  {
    id: 'dw-eng-3',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    word: 'AUXILIARY',
    clue: 'Helper verb like DO, DOES, or DID used to form negatives and questions.',
    explanation: 'After DID or DIDN’T, the main verb always stays in its base infinitive form.',
  },

  // Geografía e Historia (3)
  {
    id: 'dw-geo-1',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geografía e Historia',
    language: 'castellano',
    word: 'NEOLÍTICO',
    clue: 'Etapa de la Prehistoria en la que nacen la agricultura, la ganadería y el sedentarismo.',
    explanation: 'El paso de cazadores-recolectores nómadas a agricultores sedentarios se llama Revolución Neolítica.',
  },
  {
    id: 'dw-geo-2',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geografía e Historia',
    language: 'castellano',
    word: 'LATITUD',
    clue: 'Distancia angular medida en grados Norte o Sur respecto al Ecuador (0°).',
    explanation: 'Junto con la longitud (Este/Oeste respecto a Greenwich), ubica cualquier punto del planeta.',
  },
  {
    id: 'dw-geo-3',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geografía e Historia',
    language: 'castellano',
    word: 'DEMOCRACIA',
    clue: 'Sistema político nacido en la Atenas clásica donde los ciudadanos votaban en la Asamblea.',
    explanation: 'Del griego demos (pueblo) y kratos (poder): el gobierno del pueblo.',
  },

  // Valores Cívicos y Éticos (3)
  {
    id: 'dw-val-1',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    word: 'EMPATÍA',
    clue: 'Capacidad de ponerse en el lugar de otra persona y comprender cómo se siente.',
    explanation: 'La empatía y la escucha activa son claves para resolver conflictos de forma pacífica.',
  },
  {
    id: 'dw-val-2',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    word: 'IGUALDAD',
    clue: 'Principio de los Derechos Humanos por el que todas las personas tienen los mismos derechos.',
    explanation: 'Artículo 1 de la DUDH (1948): Todos los seres humanos nacen libres e iguales en dignidad y derechos.',
  },
  {
    id: 'dw-val-3',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    word: 'DIÁLOGO',
    clue: 'Herramienta pacífica para escuchar argumentos y llegar a acuerdos respetuosos.',
    explanation: 'El diálogo asertivo defiende tus ideas sin herir ni faltar al respeto a los demás.',
  },

  // Educación Física (3)
  {
    id: 'dw-ef-1',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Educación Física',
    language: 'castellano',
    word: 'PULSO',
    clue: 'Número de latidos del corazón por minuto que indica la intensidad del ejercicio.',
    explanation: 'Para medirlo rápido en clase: cuenta los latidos durante 15 segundos y multiplica por 4.',
  },
  {
    id: 'dw-ef-2',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Educación Física',
    language: 'castellano',
    word: 'BRÚJULA',
    clue: 'Instrumento de orientación en montaña cuya aguja imantada siempre apunta al Norte.',
    explanation: 'Junto al mapa topográfico, permite seguir rumbos seguros en salidas por el monte.',
  },
  {
    id: 'dw-ef-3',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Educación Física',
    language: 'castellano',
    word: 'RESISTENCIA',
    clue: 'Capacidad física que permite mantener un esfuerzo aeróbico durante un tiempo prolongado.',
    explanation: 'Las 4 capacidades físicas básicas son resistencia, fuerza, velocidad y flexibilidad.',
  },

  // Plástica (3)
  {
    id: 'dw-pla-1',
    subjectId: 'plastica',
    subjectLabel: 'Plástica y Audiovisual',
    language: 'castellano',
    word: 'TEXTURA',
    clue: 'Cualidad visual o táctil de la superficie de un objeto (lisa, rugosa, suave...).',
    explanation: 'Las texturas pueden ser naturales (corteza de árbol) o artificiales (papel arrugado, tejido).',
  },
  {
    id: 'dw-pla-2',
    subjectId: 'plastica',
    subjectLabel: 'Plástica y Audiovisual',
    language: 'castellano',
    word: 'SIMETRÍA',
    clue: 'Equilibrio compositivo en el que dos mitades se corresponden como en un espejo.',
    explanation: 'La simetría axial utiliza un eje central y transmite orden y estabilidad visual.',
  },
  {
    id: 'dw-pla-3',
    subjectId: 'plastica',
    subjectLabel: 'Plástica y Audiovisual',
    language: 'castellano',
    word: 'VIÑETA',
    clue: 'Cada uno de los recuadros que componen una página de cómic y muestran un instante.',
    explanation: 'En el cómic se combinan viñetas, bocadillos de diálogo y onomatopeyas.',
  },

  // Música (3)
  {
    id: 'dw-mus-1',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    word: 'TXALAPARTA',
    clue: 'Instrumento vasco tradicional de percusión de madera tocado entre dos personas.',
    explanation: 'Uno marca el ritmo base (ttakun) y el otro responde e improvisa (herrena).',
  },
  {
    id: 'dw-mus-2',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    word: 'TIMBRE',
    clue: 'Cualidad del sonido que permite distinguir qué instrumento o voz está sonando.',
    explanation: 'Las 4 cualidades del sonido son altura, duración, intensidad y timbre.',
  },
  {
    id: 'dw-mus-3',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    word: 'PENTAGRAMA',
    clue: 'Conjunto de cinco líneas y cuatro espacios paralelos donde se escriben las notas.',
    explanation: 'Al principio del pentagrama se coloca la clave (como la clave de Sol) para dar nombre a las notas.',
  },

  // Tecnología (3)
  {
    id: 'dw-tec-1',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    word: 'ALGORITMO',
    clue: 'Secuencia ordenada y finita de pasos que resuelve un problema en programación.',
    explanation: 'Antes de programar bloques o código, diseñamos el algoritmo o diagrama de flujo.',
  },
  {
    id: 'dw-tec-2',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    word: 'VOLTAJE',
    clue: 'Tensión eléctrica medida en Voltios (V) que impulsa los electrones por el circuito.',
    explanation: 'Según la Ley de Ohm: V = I · R.',
  },
  {
    id: 'dw-tec-3',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    word: 'PARALELO',
    clue: 'Tipo de circuito con ramas independientes: si se funde una bombilla, las demás siguen encendidas.',
    explanation: 'Las instalaciones eléctricas de nuestras casas siempre se conectan en paralelo.',
  },

  // Français (3)
  {
    id: 'dw-fra-1',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    word: 'COLLÈGE',
    clue: 'Établissement scolaire en France équivalent à la ESO (11-15 ans).',
    explanation: 'En France, la 5e au collège correspond à 1º de ESO.',
  },
  {
    id: 'dw-fra-2',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    word: 'BONJOUR',
    clue: 'Salutation polie en français utilisée pendant la journée.',
    explanation: 'Le soir on utilise «Bonsoir», et pour dire adieu on dit «Au revoir».',
  },
  {
    id: 'dw-fra-3',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    word: 'FAMILLE',
    clue: 'Groupe formé par les parents, les frères, les sœurs et les grands-parents.',
    explanation: 'Vocabulaire clé : le père, la mère, le frère, la sœur, les grands-parents.',
  },
];

/** Normalize accented vowels/cedilla while keeping Ñ distinct */
export function normalizeDecoderChar(ch: string): string {
  const upper = ch.toUpperCase();
  if (upper === 'Ñ') return 'Ñ';
  return upper
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z]/g, '');
}

/** Check if a normalized letter exists anywhere in the secret word */
export function isLetterInWord(word: string, letter: string): boolean {
  const target = normalizeDecoderChar(letter);
  if (!target) return false;
  for (const ch of word) {
    if (normalizeDecoderChar(ch) === target) return true;
  }
  return false;
}

/** Count how many guessed letters are NOT in the secret word */
export function countWrongGuesses(word: string, guessedLetters: string[]): number {
  let wrong = 0;
  for (const letter of guessedLetters) {
    if (!isLetterInWord(word, letter)) wrong++;
  }
  return wrong;
}

/** True when every alphabetic character in the word has been guessed */
export function isWordSolved(word: string, guessedLetters: string[]): boolean {
  const guessedSet = new Set(guessedLetters.map(normalizeDecoderChar));
  for (const ch of word) {
    const norm = normalizeDecoderChar(ch);
    if (norm && !guessedSet.has(norm)) return false;
  }
  return true;
}

/** Find the first unguessed normalized letter for the hint power-up */
export function getNextHintLetter(word: string, guessedLetters: string[]): string | null {
  const guessedSet = new Set(guessedLetters.map(normalizeDecoderChar));
  for (const ch of word) {
    const norm = normalizeDecoderChar(ch);
    if (norm && !guessedSet.has(norm)) return norm;
  }
  return null;
}

/** Score a solved round based on remaining shields, streak, and whether hint was used */
export function scoreDecoderRound(
  wrongCount: number,
  streak: number,
  usedHint: boolean
): number {
  const shieldsLeft = Math.max(0, MAX_DECODER_MISTAKES - wrongCount);
  const base = 40 + shieldsLeft * 8 - (usedHint ? 10 : 0);
  const mult = streak >= 4 ? 2 : streak >= 2 ? 1.5 : 1;
  return Math.max(15, Math.round(base * mult));
}

export function getDecoderWordsForFilter(filter: ArenaSubjectFilter): DecoderWordItem[] {
  if (filter === 'mixto') {
    // 1 per subject (first wave of each of 13 subjects), then rotated
    const ordered: DecoderWordItem[] = [];
    const bySubj = new Map<string, DecoderWordItem[]>();
    for (const item of DECODER_WORDS) {
      const arr = bySubj.get(item.subjectId) ?? [];
      arr.push(item);
      bySubj.set(item.subjectId, arr);
    }
    for (let round = 0; round < 3; round++) {
      for (const list of bySubj.values()) {
        if (list[round]) ordered.push(list[round]);
      }
    }
    return ordered.slice(0, 8);
  }
  return DECODER_WORDS.filter((item) => item.subjectId === filter);
}
