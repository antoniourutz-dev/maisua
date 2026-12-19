import type {
  NonLenguaSubjectId,
  PlatformSubjectsProgress,
  SubjectProgressRecord,
} from '../types/subjects';

export const SUBJECTS_STORAGE_KEY = 'euskadi_1eso_asignaturas_v1';

export const NON_LENGUA_SUBJECTS: NonLenguaSubjectId[] = [
  'matematicas',
  'euskara',
  'natur-zientziak',
  'science',
  'english',
  'francais',
  'geografia-historia',
  'valores-eticos',
  'educacion-fisica',
  'plastica',
  'musica',
  'tecnologia',
];

export function createEmptySubjectProgress(): SubjectProgressRecord {
  return {
    visitedTabs: [],
    masteredFlashcardIds: [],
    completedPracticeIds: [],
    bestQuizGrade: null,
    bestQuickScore: 0,
  };
}

export function createInitialSubjectsProgress(): PlatformSubjectsProgress {
  const subjects = {} as Record<NonLenguaSubjectId, SubjectProgressRecord>;
  for (const id of NON_LENGUA_SUBJECTS) {
    subjects[id] = createEmptySubjectProgress();
  }
  return {
    optionHistoryVersion: 1,
    points: 0,
    subjects,
  };
}

export function loadSubjectsProgress(): PlatformSubjectsProgress {
  if (typeof window === 'undefined') return createInitialSubjectsProgress();
  try {
    const raw = window.localStorage.getItem(SUBJECTS_STORAGE_KEY);
    if (!raw) return createInitialSubjectsProgress();
    const parsed = JSON.parse(raw) as Partial<PlatformSubjectsProgress>;
    const initial = createInitialSubjectsProgress();
    const mergedSubjects = {} as Record<NonLenguaSubjectId, SubjectProgressRecord>;
    for (const id of NON_LENGUA_SUBJECTS) {
      mergedSubjects[id] = {
        ...initial.subjects[id],
        ...(parsed.subjects?.[id] ?? {}),
      };
    }
    if (parsed.optionHistoryVersion !== 1) {
      for (const id of NON_LENGUA_SUBJECTS) {
        const rec = mergedSubjects[id];
        if (rec.bestQuizGrade !== null) {
          mergedSubjects[id] = { ...rec, bestQuizBeforeOptionCorrection: true, previousBestQuizGrade: rec.bestQuizGrade };
        }
      }
    }
    return {
      optionHistoryVersion: 1,
      points: typeof parsed.points === 'number' ? parsed.points : 0,
      subjects: mergedSubjects,
    };
  } catch {
    return createInitialSubjectsProgress();
  }
}

export function saveSubjectsProgress(progress: PlatformSubjectsProgress): boolean {
  try {
    window.localStorage.setItem(SUBJECTS_STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

/**
 * Calculates 0 to 3 mastery stars for any of the 12 non-Lengua subjects.
 */
export function calculateSubjectStars(record: SubjectProgressRecord): number {
  let stars = 0;
  const studied = record.visitedTabs.length >= 2 || record.masteredFlashcardIds.length >= 2;
  const practiced = record.completedPracticeIds.length >= 3 || record.bestQuickScore >= 60;
  const passedQuiz = record.bestQuizGrade !== null && record.bestQuizGrade >= 7;

  if (studied || practiced || record.bestQuizGrade !== null) stars = 1;
  if (practiced || (record.bestQuizGrade !== null && record.bestQuizGrade >= 5)) stars = 2;
  if (passedQuiz && practiced) stars = 3;
  return stars;
}

export function calculateAllOtherSubjectsStars(progress: PlatformSubjectsProgress): number {
  return NON_LENGUA_SUBJECTS.reduce(
    (sum, id) => sum + calculateSubjectStars(progress.subjects[id]),
    0
  );
}

/**
 * Official Euskadi Decreto 77/2023 (Art. 32) grading labels over 10.
 */
export function getEuskadiGradeLabel(gradeOver10: number): {
  code: 'IN' | 'SU' | 'BI' | 'NT' | 'SB';
  label: string;
} {
  if (gradeOver10 >= 9) return { code: 'SB', label: 'Sobresaliente (SB)' };
  if (gradeOver10 >= 7) return { code: 'NT', label: 'Notable (NT)' };
  if (gradeOver10 >= 6) return { code: 'BI', label: 'Bien (BI)' };
  if (gradeOver10 >= 5) return { code: 'SU', label: 'Suficiente (SU)' };
  return { code: 'IN', label: 'Insuficiente (IN)' };
}

/**
 * Pure math helper for the Matemáticas interactive fraction lab.
 */
export function computeGcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(numerator: number, denominator: number): {
  num: number;
  den: number;
  decimal: string;
  percent: number;
} {
  const safeDen = denominator <= 0 ? 1 : Math.round(denominator);
  const safeNum = Math.max(0, Math.round(numerator));
  const d = computeGcd(safeNum, safeDen);
  return {
    num: safeNum / d,
    den: safeDen / d,
    decimal: (safeNum / safeDen).toFixed(2).replace('.', ','),
    percent: Math.round((safeNum / safeDen) * 100),
  };
}

/**
 * Pure geometry area helper for Matemáticas visual area explorer.
 */
export function calculateGeometryAreas(
  base: number,
  height: number,
  radius: number
): {
  rectangleArea: number;
  rectanglePerimeter: number;
  triangleArea: number;
  circleArea: number;
} {
  const b = Math.max(1, base);
  const h = Math.max(1, height);
  const r = Math.max(1, radius);
  return {
    rectangleArea: Math.round(b * h * 100) / 100,
    rectanglePerimeter: Math.round(2 * (b + h) * 100) / 100,
    triangleArea: Math.round(((b * h) / 2) * 100) / 100,
    circleArea: Math.round(Math.PI * r * r * 100) / 100,
  };
}

/**
 * Pure physics helper for the Science CLIL states-of-matter and density lab.
 */
export function getWaterStateFromTemp(tempC: number): {
  state: 'Solid (Ice)' | 'Liquid (Water)' | 'Gas (Water Vapour)';
  spanish: string;
  particleNote: string;
} {
  if (tempC <= 0) {
    return {
      state: 'Solid (Ice)',
      spanish: 'Sólido (Hielo)',
      particleNote: 'Particles are tightly locked in a fixed crystal lattice and vibrate in place.',
    };
  }
  if (tempC < 100) {
    return {
      state: 'Liquid (Water)',
      spanish: 'Líquido (Agua)',
      particleNote: 'Particles stay close together but slide freely past one another.',
    };
  }
  return {
    state: 'Gas (Water Vapour)',
    spanish: 'Gas (Vapor de agua)',
    particleNote: 'Particles move very fast, spread far apart, and fill the whole container.',
  };
}

export function evaluateDensityInWater(massGrams: number, volumeCm3: number): {
  density: number;
  floats: boolean;
  verdict: string;
} {
  const safeVol = volumeCm3 <= 0 ? 1 : volumeCm3;
  const density = Math.round((massGrams / safeVol) * 100) / 100;
  const floats = density <= 1.0;
  return {
    density,
    floats,
    verdict: floats
      ? 'FLOATS in water (D ≤ 1.00 g/cm³)'
      : 'SINKS in water (D > 1.00 g/cm³)',
  };
}

/**
 * Pure electronics helper for Tecnología Ohm's Law interactive lab.
 */
export function calculateOhmsLaw(
  voltageV: number,
  resistanceOhm: number
): {
  currentA: number;
  powerW: number;
  brightness: 'baja' | 'media' | 'alta';
} {
  const safeV = Math.max(0, voltageV);
  const safeR = Math.max(1, resistanceOhm);
  const currentA = Math.round((safeV / safeR) * 100) / 100;
  const powerW = Math.round(safeV * currentA * 100) / 100;
  const brightness: 'baja' | 'media' | 'alta' =
    currentA < 0.8 ? 'baja' : currentA < 2.2 ? 'media' : 'alta';
  return { currentA, powerW, brightness };
}

/**
 * Pure sports-science helper for Educación Física Heart Rate Zone lab.
 */
export function evaluateHeartRateZone(
  age: number,
  beatsIn15Sec: number
): {
  bpm: number;
  maxHr: number;
  percentMax: number;
  zoneLabel: string;
  advice: string;
} {
  const safeAge = Math.min(20, Math.max(8, Math.round(age)));
  const maxHr = 220 - safeAge;
  const bpm = Math.max(40, Math.round(beatsIn15Sec * 4));
  const percentMax = Math.round((bpm / maxHr) * 100);

  if (percentMax < 60) {
    return {
      bpm,
      maxHr,
      percentMax,
      zoneLabel: 'Calentamiento / Recuperación',
      advice: 'Esfuerzo suave ideal para calentar al inicio o volver a la calma al acabar.',
    };
  }
  if (percentMax <= 80) {
    return {
      bpm,
      maxHr,
      percentMax,
      zoneLabel: 'Zona Aeróbica Saludable',
      advice: '¡Ritmo perfecto! Mejoras tu resistencia y tu corazón mientras puedes hablar en frases cortas.',
    };
  }
  return {
    bpm,
    maxHr,
    percentMax,
    zoneLabel: 'Zona Intensa / Anaeróbica',
    advice: 'Esfuerzo muy alto (sprints o partido intenso): úsalo en intervalos breves y recupera después.',
  };
}

/**
 * Pure subtractive pigment mixer for Plástica CMY Color Wheel lab.
 */
export type PrimaryPigment = 'cian' | 'magenta' | 'amarillo';

export function mixPrimaryPigments(
  first: PrimaryPigment,
  second: PrimaryPigment
): {
  name: string;
  hex: string;
  type: 'Primario puro' | 'Secundario';
  complementName: string;
  complementHex: string;
  temperature: 'Frío' | 'Cálido';
} {
  const pair = [first, second].sort().join('+');
  switch (pair) {
    case 'cian+cian':
      return {
        name: 'Cian puro',
        hex: '#0284c7',
        type: 'Primario puro',
        complementName: 'Rojo-Naranja',
        complementHex: '#ea580c',
        temperature: 'Frío',
      };
    case 'magenta+magenta':
      return {
        name: 'Magenta puro',
        hex: '#db2777',
        type: 'Primario puro',
        complementName: 'Verde',
        complementHex: '#16a34a',
        temperature: 'Cálido',
      };
    case 'amarillo+amarillo':
      return {
        name: 'Amarillo puro',
        hex: '#eab308',
        type: 'Primario puro',
        complementName: 'Violeta',
        complementHex: '#7c3aed',
        temperature: 'Cálido',
      };
    case 'amarillo+cian':
      return {
        name: 'Verde',
        hex: '#16a34a',
        type: 'Secundario',
        complementName: 'Magenta',
        complementHex: '#db2777',
        temperature: 'Frío',
      };
    case 'amarillo+magenta':
      return {
        name: 'Naranja / Rojo cálido',
        hex: '#ea580c',
        type: 'Secundario',
        complementName: 'Cian',
        complementHex: '#0284c7',
        temperature: 'Cálido',
      };
    default:
      return {
        name: 'Violeta',
        hex: '#7c3aed',
        type: 'Secundario',
        complementName: 'Amarillo',
        complementHex: '#eab308',
        temperature: 'Frío',
      };
  }
}
