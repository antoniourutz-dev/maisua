import type {
  CourseProgress,
  ExamAttempt,
  MistakeRecord,
  QuizQuestion,
  UnitId,
  UnitProgress,
  UnitTabId,
  VerbExerciseItem,
  VerbTemplateFields,
} from '../types/course';

export const STORAGE_KEY = 'lengua_1eso_progreso_v1';

export const ALL_UNITS: UnitId[] = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7'];
export const ALL_TABS: UnitTabId[] = [
  'explicacion',
  'tablas',
  'guiado',
  'practica',
  'errores',
  'test',
];

export const MAX_COURSE_STARS = ALL_UNITS.length * 3 + 3; // 7 * 3 + 3 exam bonus = 24 stars

export function createInitialProgress(): CourseProgress {
  const emptyUnit = (): UnitProgress => ({
    visitedTabs: [],
    practiceCompletedIds: [],
    bestTestScore: null,
    testTotal: 8,
  });

  return {
    optionHistoryVersion: 1,
    previousExamAttempts: [],
    points: 0,
    units: {
      u1: emptyUnit(),
      u2: emptyUnit(),
      u3: emptyUnit(),
      u4: emptyUnit(),
      u5: emptyUnit(),
      u6: emptyUnit(),
      u7: emptyUnit(),
    },
    mistakes: [],
    masteredMistakeIds: [],
    gameHighScores: {
      'lluvia-meteoritos': 0,
      'constructor-expres': 0,
      'descifra-concepto': 0,
      'trivial-global': 0,
      cazapalabras: 0,
      'detective-verbos': 0,
      'constructor-sintaxis': 0,
      'duelo-tildes': 0,
      'parejas-relampago': 0,
      'verdadero-trampa': 0,
    },
    bestExam: null,
    lastExam: null,
  };
}

export function loadProgress(): CourseProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<CourseProgress>;
    const initial = createInitialProgress();
    return migrateCourseOptionHistory({
      optionHistoryVersion: parsed.optionHistoryVersion,
      previousExamAttempts: Array.isArray(parsed.previousExamAttempts) ? parsed.previousExamAttempts : [],
      points: typeof parsed.points === 'number' ? parsed.points : 0,
      units: {
        u1: { ...initial.units.u1, ...(parsed.units?.u1 ?? {}) },
        u2: { ...initial.units.u2, ...(parsed.units?.u2 ?? {}) },
        u3: { ...initial.units.u3, ...(parsed.units?.u3 ?? {}) },
        u4: { ...initial.units.u4, ...(parsed.units?.u4 ?? {}) },
        u5: { ...initial.units.u5, ...(parsed.units?.u5 ?? {}) },
        u6: { ...initial.units.u6, ...(parsed.units?.u6 ?? {}) },
        u7: { ...initial.units.u7, ...(parsed.units?.u7 ?? {}) },
      },
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      masteredMistakeIds: Array.isArray(parsed.masteredMistakeIds)
        ? parsed.masteredMistakeIds
        : [],
      previousGameHighScores: parsed.previousGameHighScores,
      gameHighScores: {
        ...initial.gameHighScores,
        ...(parsed.gameHighScores ?? {}),
      },
      bestExam: parsed.bestExam ?? null,
      lastExam: parsed.lastExam ?? null,
    });
  } catch {
    return createInitialProgress();
  }
}

export function migrateCourseOptionHistory(progress: CourseProgress): CourseProgress {
  if (progress.optionHistoryVersion === 1) return progress;
  const gameHighScores = { ...progress.gameHighScores };
  const previousGameHighScores = { ...progress.previousGameHighScores };
  for (const id of ['trivial-global', 'verdadero-trampa', 'cazapalabras', 'detective-verbos', 'duelo-tildes'] as const) {
    if (gameHighScores[id] > 0) {
      previousGameHighScores[id] = gameHighScores[id];
      gameHighScores[id] = 0;
    }
  }
  return {
    ...progress,
    optionHistoryVersion: 1,
    gameHighScores,
    previousGameHighScores,
    units: Object.fromEntries(ALL_UNITS.map((id) => {
      const unit = progress.units[id];
      return [id, {
        ...unit,
        bestTestBeforeOptionCorrection: unit.bestTestScore !== null,
        previousTestBest: unit.bestTestScore === null ? undefined : {
          score: unit.bestTestScore, total: unit.testTotal,
        },
      }];
    })) as CourseProgress['units'],
    previousExamAttempts: [...(progress.previousExamAttempts ?? []), ...[progress.bestExam, progress.lastExam].filter(
      (attempt, i, saved): attempt is ExamAttempt =>
        !!attempt && (i === 0 || !saved[0] || JSON.stringify(saved[0]) !== JSON.stringify(attempt)),
    ).map((attempt) => ({ ...attempt, beforeOptionCorrection: true }))],
    bestExam: null,
    lastExam: null,
  };
}

export function storeExamAttempt(progress: CourseProgress, attempt: ExamAttempt): CourseProgress {
  if (attempt.beforeOptionCorrection) {
    return { ...progress, previousExamAttempts: [...(progress.previousExamAttempts ?? []), attempt] };
  }
  return {
    ...progress,
    lastExam: attempt,
    bestExam: !progress.bestExam || attempt.gradeOver10 > progress.bestExam.gradeOver10
      ? attempt : progress.bestExam,
  };
}

export function saveProgress(progress: CourseProgress): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function calculateExamGrade(correct: number, total: number): number {
  if (total <= 0) return 0;
  const clamped = Math.max(0, Math.min(correct, total));
  return Math.round((clamped / total) * 1000) / 100;
}

export interface GradeDescriptor {
  label:
    | 'Sobresaliente'
    | 'Notable'
    | 'Bien'
    | 'Suficiente'
    | 'Insuficiente';
  tone: 'emerald' | 'blue' | 'amber' | 'rose';
  message: string;
}

export function getSpanishGradeLabel(gradeOver10: number): GradeDescriptor {
  if (gradeOver10 >= 9) {
    return {
      label: 'Sobresaliente',
      tone: 'emerald',
      message: '¡Nivel de matrícula! Dominas el currículo completo de 1º de ESO de Euskadi.',
    };
  }
  if (gradeOver10 >= 7) {
    return {
      label: 'Notable',
      tone: 'blue',
      message: '¡Muy buen trabajo! Tienes una base sólida; repasa los fallos para llegar al 10.',
    };
  }
  if (gradeOver10 >= 6) {
    return {
      label: 'Bien',
      tone: 'blue',
      message: '¡Buen resultado! Refuerza las tablas y el banco de repaso para subir a Notable.',
    };
  }
  if (gradeOver10 >= 5) {
    return {
      label: 'Suficiente',
      tone: 'amber',
      message: '¡Aprobado! Practica las preguntas falladas en el Banco de Repaso para ir segura al examen.',
    };
  }
  return {
    label: 'Insuficiente',
    tone: 'rose',
    message: 'Aún falta afianzar algunos temas. Repasa las unidades con menos aciertos y vuelve a intentarlo.',
  };
}

export function calculateUnitStars(unit: UnitProgress): number {
  let stars = 0;
  const studied = unit.visitedTabs.length >= 3;
  const practiced = unit.practiceCompletedIds.length >= 2;
  const testRatio =
    unit.bestTestScore !== null && unit.testTotal > 0
      ? unit.bestTestScore / unit.testTotal
      : 0;

  if (studied || practiced || testRatio > 0) stars = 1;
  if (practiced || testRatio >= 0.5) stars = 2;
  if (testRatio >= 0.75 && practiced) stars = 3;
  return stars;
}

export function calculateTotalStars(progress: CourseProgress): number {
  const unitStars = ALL_UNITS.reduce(
    (acc, id) => acc + calculateUnitStars(progress.units[id]),
    0
  );
  const examBonus =
    progress.bestExam && progress.bestExam.gradeOver10 >= 8
      ? 3
      : progress.bestExam && progress.bestExam.gradeOver10 >= 5
      ? 1
      : 0;
  return unitStars + examBonus;
}

export function calculateCourseCompletion(progress: CourseProgress): number {
  const earned = Math.min(MAX_COURSE_STARS, calculateTotalStars(progress));
  return Math.round((earned / MAX_COURSE_STARS) * 100);
}

export interface StudentRank {
  level: number;
  title: string;
  nextMilestone: string;
}

export function getStudentRank(totalStars: number, points: number): StudentRank {
  if (totalStars >= 20 || points >= 1600) {
    return {
      level: 5,
      title: 'Leyenda de Lengua 1º ESO',
      nextMilestone: '¡Has alcanzado el máximo nivel del curso!',
    };
  }
  if (totalStars >= 14 || points >= 1000) {
    return {
      level: 4,
      title: 'Maestra de Euskadi',
      nextMilestone: 'Consigue 20 estrellas para alcanzar el Nivel 5',
    };
  }
  if (totalStars >= 8 || points >= 500) {
    return {
      level: 3,
      title: 'Detective de Textos',
      nextMilestone: 'Consigue 14 estrellas para subir a Nivel 4',
    };
  }
  if (totalStars >= 3 || points >= 150) {
    return {
      level: 2,
      title: 'Exploradora de Palabras',
      nextMilestone: 'Consigue 8 estrellas para subir a Nivel 3',
    };
  }
  return {
    level: 1,
    title: 'Aprendiz Curiosa',
    nextMilestone: 'Consigue 3 estrellas o 150 pts para subir a Nivel 2',
  };
}

export function recordMistake(
  mistakes: MistakeRecord[],
  question: QuizQuestion,
  wrongIndex: number,
  now = Date.now()
): MistakeRecord[] {
  const existing = mistakes.find((m) => m.questionId === question.id);
  if (existing) {
    return mistakes.map((m) =>
      m.questionId === question.id
        ? {
            ...m,
            lastWrongIndex: wrongIndex,
            attempts: m.attempts + 1,
            addedAt: now,
          }
        : m
    );
  }
  return [
    {
      questionId: question.id,
      unitId: question.unitId,
      prompt: question.prompt,
      context: question.context,
      options: question.options,
      correctIndex: question.correctIndex,
      lastWrongIndex: wrongIndex,
      explanation: question.explanation,
      addedAt: now,
      attempts: 1,
    },
    ...mistakes,
  ];
}

export function resolveMistake(
  mistakes: MistakeRecord[],
  masteredIds: string[],
  questionId: string
): { mistakes: MistakeRecord[]; masteredMistakeIds: string[] } {
  const nextMistakes = mistakes.filter((m) => m.questionId !== questionId);
  const nextMastered = masteredIds.includes(questionId)
    ? masteredIds
    : [...masteredIds, questionId];
  return { mistakes: nextMistakes, masteredMistakeIds: nextMastered };
}

export function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function normalizeSyllables(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s*-\s*/g, '-')
    .replace(/–|—/g, '-')
    .replace(/\s+/g, '-');
}

export function checkSyllableAnswer(
  userInput: string,
  expectedSyllables: string
): boolean {
  return normalizeSyllables(userInput) === normalizeSyllables(expectedSyllables);
}

export interface VerbCheckResult {
  isAllCorrect: boolean;
  correctCount: number;
  totalFields: number;
  fieldResults: Record<keyof VerbTemplateFields, boolean>;
}

export function checkVerbTemplateAnswer(
  userAnswer: VerbTemplateFields,
  exercise: VerbExerciseItem
): VerbCheckResult {
  const fields: (keyof VerbTemplateFields)[] = [
    'infinitivo',
    'conjugacion',
    'persona',
    'numero',
    'tiempo',
    'modo',
    'forma',
    'voz',
  ];

  const fieldResults = {} as Record<keyof VerbTemplateFields, boolean>;
  let correctCount = 0;

  for (const field of fields) {
    const userNorm = normalizeText(userAnswer[field]);
    const expectedNorm = normalizeText(exercise.expected[field]);
    const altValues = (exercise.alternatives?.[field] ?? []).map(normalizeText);
    const match = userNorm === expectedNorm || altValues.includes(userNorm);
    fieldResults[field] = match;
    if (match) correctCount += 1;
  }

  return {
    isAllCorrect: correctCount === fields.length,
    correctCount,
    totalFields: fields.length,
    fieldResults,
  };
}

export function buildExamAttempt(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
  now = Date.now()
): ExamAttempt {
  const byUnit: Record<UnitId, { correct: number; total: number }> = {
    u1: { correct: 0, total: 0 },
    u2: { correct: 0, total: 0 },
    u3: { correct: 0, total: 0 },
    u4: { correct: 0, total: 0 },
    u5: { correct: 0, total: 0 },
    u6: { correct: 0, total: 0 },
    u7: { correct: 0, total: 0 },
  };

  let score = 0;
  for (const q of questions) {
    byUnit[q.unitId].total += 1;
    if (selectedAnswers[q.id] === q.correctIndex) {
      score += 1;
      byUnit[q.unitId].correct += 1;
    }
  }

  return {
    score,
    total: questions.length,
    gradeOver10: calculateExamGrade(score, questions.length),
    byUnit,
    completedAt: now,
  };
}
