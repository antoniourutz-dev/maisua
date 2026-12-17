import type { CourseProgress } from '../types/course';
import { calculateUnitStars } from './courseEngine';

export type GameId =
  | 'lluvia-meteoritos'
  | 'constructor-expres'
  | 'descifra-concepto'
  | 'trivial-global'
  | 'cazapalabras'
  | 'detective-verbos'
  | 'constructor-sintaxis'
  | 'duelo-tildes'
  | 'parejas-relampago'
  | 'verdadero-trampa';

export type VowelInput = 'a' | 'e' | 'o' | 'i' | 'u' | 'í' | 'ú';

export interface VocalPairAnalysis {
  phenomenon: 'Diptongo' | 'Hiato';
  subtype: string;
  syllableBehavior: 'Se quedan JUNTAS en la misma sílaba' | 'Se SEPARAN en sílabas distintas';
  tildeRule: string;
  exampleWord: string;
  exampleSplit: string;
}

const OPEN_VOWELS = new Set<VowelInput>(['a', 'e', 'o']);
const STRESSED_CLOSED = new Set<VowelInput>(['í', 'ú']);
const CLOSED_VOWELS = new Set<VowelInput>(['i', 'u']);

const PAIR_EXAMPLES: Record<string, { word: string; split: string }> = {
  ua: { word: 'agua', split: 'a-gua' },
  ee: { word: 'leed', split: 'le-ed' },
  ía: { word: 'decía', split: 'de-cí-a' },
  aí: { word: 'país', split: 'pa-ís' },
  aú: { word: 'baúl', split: 'ba-úl' },
  iu: { word: 'ciudad', split: 'ciu-dad' },
  ui: { word: 'ruido', split: 'rui-do' },
  oe: { word: 'poeta', split: 'po-e-ta' },
  eo: { word: 'león', split: 'le-ón' },
  ai: { word: 'aire', split: 'ai-re' },
  ei: { word: 'peine', split: 'pei-ne' },
  ia: { word: 'piano', split: 'pia-no' },
  ie: { word: 'cielo', split: 'cie-lo' },
  io: { word: 'camión', split: 'ca-mión' },
  ue: { word: 'fuego', split: 'fue-go' },
  uo: { word: 'antiguo', split: 'an-ti-guo' },
  au: { word: 'causa', split: 'cau-sa' },
  eu: { word: 'Europa', split: 'Eu-ro-pa' },
  oi: { word: 'boina', split: 'boi-na' },
  ío: { word: 'frío', split: 'frí-o' },
  úa: { word: 'grúa', split: 'grú-a' },
  ae: { word: 'caer', split: 'ca-er' },
  ea: { word: 'teatro', split: 'te-a-tro' },
  oa: { word: 'toalla', split: 'to-a-lla' },
  ao: { word: 'cacao', split: 'ca-ca-o' },
  ii: { word: 'chiita', split: 'chi-i-ta' },
  uu: { word: 'duunviro', split: 'du-un-vi-ro' },
};

/**
 * Classifies any 2-vowel combination in Spanish for the interactive Visual Vocal Magnet Lab.
 */
export function classifyVocalPair(v1: VowelInput, v2: VowelInput): VocalPairAnalysis {
  const key = `${v1}${v2}`;
  const matched = PAIR_EXAMPLES[key];

  const base1 = v1 === 'í' ? 'i' : v1 === 'ú' ? 'u' : v1;
  const base2 = v2 === 'í' ? 'i' : v2 === 'ú' ? 'u' : v2;

  if (base1 === base2) {
    return {
      phenomenon: 'Hiato',
      subtype: 'Dos vocales iguales',
      syllableBehavior: 'Se SEPARAN en sílabas distintas',
      tildeRule:
        'Siguen las reglas generales de agudas, llanas y esdrújulas (ej. le-ed no lleva tilde por ser aguda en -d).',
      exampleWord:
        matched?.word ??
        (base1 === 'e' ? 'leed' : base1 === 'a' ? 'azahar' : base1 === 'o' ? 'zoo' : 'chiita'),
      exampleSplit:
        matched?.split ??
        (base1 === 'e'
          ? 'le-ed'
          : base1 === 'a'
          ? 'a-za-har'
          : base1 === 'o'
          ? 'zo-o'
          : 'chi-i-ta'),
    };
  }

  if (OPEN_VOWELS.has(v1) && OPEN_VOWELS.has(v2)) {
    return {
      phenomenon: 'Hiato',
      subtype: 'Vocal abierta + vocal abierta',
      syllableBehavior: 'Se SEPARAN en sílabas distintas',
      tildeRule:
        'Dos vocales fuertes nunca caben en la misma sílaba. Siguen las reglas generales (le-ón sí; po-e-ta no).',
      exampleWord: matched?.word ?? 'poeta',
      exampleSplit: matched?.split ?? 'po-e-ta',
    };
  }

  if (
    (STRESSED_CLOSED.has(v1) && OPEN_VOWELS.has(v2)) ||
    (OPEN_VOWELS.has(v1) && STRESSED_CLOSED.has(v2))
  ) {
    return {
      phenomenon: 'Hiato',
      subtype: 'Vocal cerrada tónica (í / ú) + vocal abierta',
      syllableBehavior: 'Se SEPARAN en sílabas distintas',
      tildeRule:
        '¡SIEMPRE lleva tilde sobre la í o la ú! Esta regla rompe las normas de agudas y llanas (de-cí-a, pa-ís, ba-úl).',
      exampleWord: matched?.word ?? 'decía',
      exampleSplit: matched?.split ?? 'de-cí-a',
    };
  }

  if (
    (CLOSED_VOWELS.has(v1) || STRESSED_CLOSED.has(v1)) &&
    (CLOSED_VOWELS.has(v2) || STRESSED_CLOSED.has(v2))
  ) {
    return {
      phenomenon: 'Diptongo',
      subtype: 'Dos vocales cerradas distintas (iu / ui)',
      syllableBehavior: 'Se quedan JUNTAS en la misma sílaba',
      tildeRule:
        'A efectos de acentuación siempre forman diptongo. Si les toca tilde por regla general, va en la 2ª vocal (cuí-da-te).',
      exampleWord: matched?.word ?? 'ciudad',
      exampleSplit: matched?.split ?? 'ciu-dad',
    };
  }

  return {
    phenomenon: 'Diptongo',
    subtype: OPEN_VOWELS.has(v1)
      ? 'Vocal abierta + vocal cerrada átona'
      : 'Vocal cerrada átona + vocal abierta',
    syllableBehavior: 'Se quedan JUNTAS en la misma sílaba',
    tildeRule:
      'Siguen las reglas generales. Si la palabra lleva tilde, se coloca SIEMPRE sobre la vocal abierta (ca-mión, náu-fra-go).',
    exampleWord: matched?.word ?? 'agua',
    exampleSplit: matched?.split ?? 'a-gua',
  };
}

export function getStreakMultiplier(streak: number): number {
  if (streak >= 6) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function calculateRoundPoints(basePoints: number, streakAfterHit: number): number {
  return basePoints * getStreakMultiplier(streakAfterHit);
}

/**
 * Computes score for the Memory ("Parejas Relámpago") game.
 * Perfect 6-pair game in 6 moves -> 300 pts; scales down gently with extra tries, minimum 80 pts upon completion.
 */
export function calculateMemoryScore(totalPairs: number, movesUsed: number): number {
  if (totalPairs <= 0) return 0;
  const extraMoves = Math.max(0, movesUsed - totalPairs);
  return Math.max(80, totalPairs * 50 - extraMoves * 15);
}

export function getGameRank(score: number, maxPossible: number): {
  title: string;
  message: string;
} {
  const ratio = maxPossible > 0 ? score / maxPossible : 0;
  if (ratio >= 0.8) {
    return {
      title: '¡Nivel Leyenda de la Lengua!',
      message: '¡Lo has clavado! Tienes reflejos de 10 y dominas este tema de sobra.',
    };
  }
  if (ratio >= 0.5) {
    return {
      title: '¡Superdetective de 10!',
      message: '¡Partidaza! Con una ronda más bates tu propio récord seguro.',
    };
  }
  return {
    title: '¡Estrella en entrenamiento!',
    message: '¡Buen calentamiento! Cada partida te hace más rápida y segura para el examen.',
  };
}

export interface AchievementBadge {
  id: string;
  title: string;
  requirement: string;
  tone: 'violet' | 'indigo' | 'teal' | 'amber' | 'rose' | 'emerald' | 'sky' | 'fuchsia';
  unlocked: boolean;
}

export function getUnlockedAchievements(progress: CourseProgress): AchievementBadge[] {
  const totalVisited =
    progress.units.u1.visitedTabs.length +
    progress.units.u2.visitedTabs.length +
    progress.units.u3.visitedTabs.length +
    progress.units.u4.visitedTabs.length +
    progress.units.u5.visitedTabs.length +
    progress.units.u6.visitedTabs.length +
    progress.units.u7.visitedTabs.length;

  const gamesPlayedCount = Object.values(progress.gameHighScores).filter((s) => s > 0).length;

  return [
    {
      id: 'ach-curious',
      title: 'Mente Curiosa',
      requirement: 'Visita 3 apartados de estudio',
      tone: 'violet',
      unlocked: totalVisited >= 3,
    },
    {
      id: 'ach-u1',
      title: 'Reina de las Categorías',
      requirement: 'Consigue 2+ estrellas en Unidad 1',
      tone: 'violet',
      unlocked: calculateUnitStars(progress.units.u1) >= 2,
    },
    {
      id: 'ach-u2',
      title: 'Viajera del Verbo',
      requirement: 'Consigue 2+ estrellas en Unidad 2',
      tone: 'indigo',
      unlocked: calculateUnitStars(progress.units.u2) >= 2,
    },
    {
      id: 'ach-u3',
      title: 'Arquitecta Sintáctica',
      requirement: 'Consigue 2+ estrellas en Unidad 3',
      tone: 'teal',
      unlocked: calculateUnitStars(progress.units.u3) >= 2,
    },
    {
      id: 'ach-u4',
      title: 'Guardiana de las Tildes',
      requirement: 'Consigue 2+ estrellas en Unidad 4',
      tone: 'amber',
      unlocked: calculateUnitStars(progress.units.u4) >= 2,
    },
    {
      id: 'ach-u5',
      title: 'Embajadora de Euskadi',
      requirement: 'Consigue 2+ estrellas en Unidad 5',
      tone: 'emerald',
      unlocked: calculateUnitStars(progress.units.u5) >= 2,
    },
    {
      id: 'ach-u6',
      title: 'Reportera Antibulos',
      requirement: 'Consigue 2+ estrellas en Unidad 6',
      tone: 'sky',
      unlocked: calculateUnitStars(progress.units.u6) >= 2,
    },
    {
      id: 'ach-u7',
      title: 'Estrella Literaria',
      requirement: 'Consigue 2+ estrellas en Unidad 7',
      tone: 'fuchsia',
      unlocked: calculateUnitStars(progress.units.u7) >= 2,
    },
    {
      id: 'ach-gamer',
      title: 'Campeona de los Juegos',
      requirement: 'Completa al menos 2 minijuegos',
      tone: 'rose',
      unlocked: gamesPlayedCount >= 2,
    },
  ];
}
