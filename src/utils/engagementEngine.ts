import type { CourseProgress } from '../types/course';
import type { NonLenguaSubjectId, PlatformSubjectsProgress } from '../types/subjects';
import { calculateTotalStars } from './courseEngine';
import { NON_LENGUA_SUBJECTS } from './subjectsEngine';

export interface DailyEngagementState {
  optionHistoryVersion?: 1;
  previousStreakDays?: number;
  lastActiveDate: string; // YYYY-MM-DD
  streakDays: number;
  todayDate: string; // YYYY-MM-DD
  gamesPlayedToday: number;
  flashcardsToday: number;
  practicesOrQuizzesToday: number;
  claimedMissionIds: string[];
}

export interface DailyMissionItem {
  id: 'play-game' | 'master-cards' | 'solve-practice';
  title: string;
  target: number;
  current: number;
  rewardPoints: number;
  completed: boolean;
  claimed: boolean;
}

export interface GlobalAchievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  category: 'Lenguas' | 'Ciencias' | 'Sociales' | 'Artes' | 'Retos';
}

const STORAGE_KEY = 'euskadi_1eso_daily_engagement_v1';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getPreviousDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return getLocalDateKey(dt);
}

export function createInitialEngagementState(todayKey: string = getLocalDateKey()): DailyEngagementState {
  return {
    optionHistoryVersion: 1,
    lastActiveDate: '',
    streakDays: 0,
    todayDate: todayKey,
    gamesPlayedToday: 0,
    flashcardsToday: 0,
    practicesOrQuizzesToday: 0,
    claimedMissionIds: [],
  };
}

export function normalizeEngagementForToday(
  state: DailyEngagementState,
  todayKey: string = getLocalDateKey()
): DailyEngagementState {
  if (state.todayDate === todayKey) return state;

  const yesterdayKey = getPreviousDateKey(todayKey);
  const keepStreak = state.lastActiveDate === yesterdayKey || state.lastActiveDate === todayKey;

  return {
    ...state,
    todayDate: todayKey,
    streakDays: keepStreak ? state.streakDays : 0,
    gamesPlayedToday: 0,
    flashcardsToday: 0,
    practicesOrQuizzesToday: 0,
    claimedMissionIds: [],
  };
}

export type EngagementActivityKind = 'game' | 'flashcard' | 'practice';

export function recordEngagementActivity(
  prev: DailyEngagementState,
  kind: EngagementActivityKind,
  todayKey: string = getLocalDateKey()
): DailyEngagementState {
  const normalized = normalizeEngagementForToday(prev, todayKey);
  const yesterdayKey = getPreviousDateKey(todayKey);

  let nextStreak = normalized.streakDays;
  if (normalized.lastActiveDate !== todayKey) {
    nextStreak = normalized.lastActiveDate === yesterdayKey ? normalized.streakDays + 1 : 1;
  }

  return {
    ...normalized,
    lastActiveDate: todayKey,
    streakDays: nextStreak,
    gamesPlayedToday: normalized.gamesPlayedToday + (kind === 'game' ? 1 : 0),
    flashcardsToday: normalized.flashcardsToday + (kind === 'flashcard' ? 1 : 0),
    practicesOrQuizzesToday: normalized.practicesOrQuizzesToday + (kind === 'practice' ? 1 : 0),
  };
}

export function getDailyMissions(state: DailyEngagementState): DailyMissionItem[] {
  return [
    {
      id: 'play-game',
      title: 'Juega 1 partida en la Sala de Juegos',
      target: 1,
      current: Math.min(1, state.gamesPlayedToday),
      rewardPoints: 30,
      completed: state.gamesPlayedToday >= 1,
      claimed: state.claimedMissionIds.includes('play-game'),
    },
    {
      id: 'master-cards',
      title: 'Domina 2 tarjetas de las materias',
      target: 2,
      current: Math.min(2, state.flashcardsToday),
      rewardPoints: 30,
      completed: state.flashcardsToday >= 2,
      claimed: state.claimedMissionIds.includes('master-cards'),
    },
    {
      id: 'solve-practice',
      title: 'Completa 2 actividades de práctica o repaso',
      target: 2,
      current: Math.min(2, state.practicesOrQuizzesToday),
      rewardPoints: 40,
      completed: state.practicesOrQuizzesToday >= 2,
      claimed: state.claimedMissionIds.includes('solve-practice'),
    },
  ];
}

export function loadEngagementState(): DailyEngagementState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialEngagementState();
    const parsed = JSON.parse(raw) as Partial<DailyEngagementState>;
    const merged: DailyEngagementState = {
      ...createInitialEngagementState(),
      ...parsed,
      claimedMissionIds: Array.isArray(parsed.claimedMissionIds) ? parsed.claimedMissionIds : [],
    };
    return normalizeEngagementForToday(migrateEngagementOptionHistory({
      ...merged, optionHistoryVersion: parsed.optionHistoryVersion,
    }));
  } catch {
    return createInitialEngagementState();
  }
}

export function migrateEngagementOptionHistory(state: DailyEngagementState): DailyEngagementState {
  if (state.optionHistoryVersion === 1) return state;
  return {
    ...state,
    optionHistoryVersion: 1,
    previousStreakDays: state.streakDays || undefined,
    streakDays: 0,
    lastActiveDate: '',
  };
}

export function saveEngagementState(state: DailyEngagementState): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function isOtherSubjectStarted(
  progress: PlatformSubjectsProgress,
  id: NonLenguaSubjectId
): boolean {
  const rec = progress.subjects[id];
  return (
    rec.visitedTabs.length > 0 ||
    rec.masteredFlashcardIds.length > 0 ||
    rec.completedPracticeIds.length > 0 ||
    rec.bestQuizGrade !== null ||
    rec.bestQuickScore > 0
  );
}

export function getGlobalAchievements(
  lenguaProgress: CourseProgress,
  subjectsProgress: PlatformSubjectsProgress
): GlobalAchievement[] {
  const lenguaStars = calculateTotalStars(lenguaProgress);
  const lenguaStarted = lenguaStars > 0 || lenguaProgress.points > 0;
  const startedOtherCount = NON_LENGUA_SUBJECTS.filter((id) =>
    isOtherSubjectStarted(subjectsProgress, id)
  ).length;
  const totalStarted = (lenguaStarted ? 1 : 0) + startedOtherCount;

  const maxGameScore = Math.max(
    0,
    ...Object.values(lenguaProgress.gameHighScores),
    ...NON_LENGUA_SUBJECTS.map((id) => subjectsProgress.subjects[id].bestQuickScore)
  );

  const hasAnyQuizPassed =
    (lenguaProgress.bestExam?.gradeOver10 ?? 0) >= 5 ||
    NON_LENGUA_SUBJECTS.some((id) => (subjectsProgress.subjects[id].bestQuizGrade ?? 0) >= 5);

  return [
    {
      id: 'first-step',
      title: 'Primer Paso 1º ESO',
      description: 'Empieza a explorar tu primera asignatura del curso.',
      unlocked: totalStarted >= 1,
      category: 'Retos',
    },
    {
      id: 'polyglot-euskadi',
      title: 'Políglota de Euskadi',
      description: 'Explora Euskara, English y Français en inmersión real.',
      unlocked:
        isOtherSubjectStarted(subjectsProgress, 'euskara') &&
        isOtherSubjectStarted(subjectsProgress, 'english') &&
        isOtherSubjectStarted(subjectsProgress, 'francais'),
      category: 'Lenguas',
    },
    {
      id: 'math-mind',
      title: 'Mente Matemática',
      description: 'Completa una práctica o mini-test en Matemáticas.',
      unlocked:
        subjectsProgress.subjects.matematicas.completedPracticeIds.length > 0 ||
        subjectsProgress.subjects.matematicas.bestQuizGrade !== null,
      category: 'Ciencias',
    },
    {
      id: 'bilingual-scientist',
      title: 'Científico/a Bilingüe',
      description: 'Investiga en Natur Zientziak (euskara) y Science (English).',
      unlocked:
        isOtherSubjectStarted(subjectsProgress, 'natur-zientziak') &&
        isOtherSubjectStarted(subjectsProgress, 'science'),
      category: 'Ciencias',
    },
    {
      id: 'history-chronicler',
      title: 'Cronista del Tiempo',
      description: 'Explora Geografía e Historia y el mapa de Euskadi.',
      unlocked: isOtherSubjectStarted(subjectsProgress, 'geografia-historia'),
      category: 'Sociales',
    },
    {
      id: 'civic-star',
      title: 'Ciudadano/a 5 Estrellas',
      description: 'Explora Valores Cívicos y Éticos y la huella ecológica.',
      unlocked: isOtherSubjectStarted(subjectsProgress, 'valores-eticos'),
      category: 'Sociales',
    },
    {
      id: 'artist-musician',
      title: 'Artista & Músico/a',
      description: 'Crea en los laboratorios de Plástica y Música.',
      unlocked:
        isOtherSubjectStarted(subjectsProgress, 'plastica') &&
        isOtherSubjectStarted(subjectsProgress, 'musica'),
      category: 'Artes',
    },
    {
      id: 'healthy-sport',
      title: 'Deporte & PAS 112',
      description: 'Explora Educación Física, pulso y primeros auxilios.',
      unlocked: isOtherSubjectStarted(subjectsProgress, 'educacion-fisica'),
      category: 'Artes',
    },
    {
      id: 'digital-maker',
      title: 'Maker Digital',
      description: 'Experimenta en Tecnología y Digitalización.',
      unlocked: isOtherSubjectStarted(subjectsProgress, 'tecnologia'),
      category: 'Ciencias',
    },
    {
      id: 'lengua-master',
      title: 'Estrella de Lengua',
      description: 'Consigue 3 o más estrellas en Lengua Castellana.',
      unlocked: lenguaStars >= 3,
      category: 'Lenguas',
    },
    {
      id: 'arcade-champ',
      title: 'Campeón/a de Juegos',
      description: 'Supera los 150 puntos en cualquier minijuego.',
      unlocked: maxGameScore >= 150,
      category: 'Retos',
    },
    {
      id: 'all-rounder',
      title: 'Todoterreno 1º ESO',
      description: 'Aprueba un test /10 e inicia al menos 6 asignaturas.',
      unlocked: hasAnyQuizPassed && totalStarted >= 6,
      category: 'Retos',
    },
  ];
}
