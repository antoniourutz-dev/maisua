import type {
  CalendarStickerId,
  CustomFlashcard,
  CustomMindMap,
  ExamEvent,
  StudyStudioState,
  StudyTask,
} from '../types/studio';

export interface CalendarStickerMeta {
  id: CalendarStickerId;
  label: string;
  shortLabel: string;
  chipBg: string;
  chipBorder: string;
  chipText: string;
  tiltClass: string;
}

export const CALENDAR_STICKERS_CATALOG: CalendarStickerMeta[] = [
  {
    id: 'examen',
    label: '¡Examen!',
    shortLabel: 'Examen',
    chipBg: 'bg-rose-100',
    chipBorder: 'border-rose-300',
    chipText: 'text-rose-900',
    tiltClass: '-rotate-3',
  },
  {
    id: 'entrega',
    label: 'Entrega / Trabajo',
    shortLabel: 'Entrega',
    chipBg: 'bg-amber-100',
    chipBorder: 'border-amber-300',
    chipText: 'text-amber-900',
    tiltClass: 'rotate-3',
  },
  {
    id: 'repaso',
    label: 'Super Repaso',
    shortLabel: 'Repaso',
    chipBg: 'bg-violet-100',
    chipBorder: 'border-violet-300',
    chipText: 'text-violet-900',
    tiltClass: '-rotate-2',
  },
  {
    id: 'estrella',
    label: '¡Día Top!',
    shortLabel: 'Top',
    chipBg: 'bg-yellow-100',
    chipBorder: 'border-yellow-300',
    chipText: 'text-yellow-900',
    tiltClass: 'rotate-6',
  },
  {
    id: 'excursion',
    label: 'Excursión',
    shortLabel: 'Salida',
    chipBg: 'bg-emerald-100',
    chipBorder: 'border-emerald-300',
    chipText: 'text-emerald-900',
    tiltClass: '-rotate-3',
  },
  {
    id: 'deporte',
    label: 'Partido / Entreno',
    shortLabel: 'Deporte',
    chipBg: 'bg-sky-100',
    chipBorder: 'border-sky-300',
    chipText: 'text-sky-900',
    tiltClass: 'rotate-2',
  },
  {
    id: 'cumple',
    label: 'Cumple / Fiesta',
    shortLabel: 'Fiesta',
    chipBg: 'bg-pink-100',
    chipBorder: 'border-pink-300',
    chipText: 'text-pink-900',
    tiltClass: '-rotate-6',
  },
  {
    id: 'musica',
    label: 'Música / Arte',
    shortLabel: 'Arte',
    chipBg: 'bg-fuchsia-100',
    chipBorder: 'border-fuchsia-300',
    chipText: 'text-fuchsia-900',
    tiltClass: 'rotate-3',
  },
  {
    id: 'descanso',
    label: 'Relax / Peli',
    shortLabel: 'Relax',
    chipBg: 'bg-teal-100',
    chipBorder: 'border-teal-300',
    chipText: 'text-teal-900',
    tiltClass: '-rotate-2',
  },
  {
    id: 'alerta',
    label: '¡No olvidar!',
    shortLabel: 'Aviso',
    chipBg: 'bg-orange-100',
    chipBorder: 'border-orange-300',
    chipText: 'text-orange-900',
    tiltClass: 'rotate-3',
  },
];

/** Toggle a sticker on a specific calendar date (up to maxPerDay unique stickers) */
export function toggleDateSticker(
  currentMap: Record<string, CalendarStickerId[]>,
  dateKey: string,
  stickerId: CalendarStickerId,
  maxPerDay = 3
): Record<string, CalendarStickerId[]> {
  const existing = currentMap[dateKey] ?? [];
  let nextList: CalendarStickerId[];

  if (existing.includes(stickerId)) {
    nextList = existing.filter((id) => id !== stickerId);
  } else {
    const combined = [...existing, stickerId];
    nextList = combined.length > maxPerDay ? combined.slice(combined.length - maxPerDay) : combined;
  }

  const nextMap = { ...currentMap };
  if (nextList.length === 0) {
    delete nextMap[dateKey];
  } else {
    nextMap[dateKey] = nextList;
  }
  return nextMap;
}

/** Remove all stickers from a given calendar date */
export function clearDateStickers(
  currentMap: Record<string, CalendarStickerId[]>,
  dateKey: string
): Record<string, CalendarStickerId[]> {
  if (!(dateKey in currentMap)) return currentMap;
  const nextMap = { ...currentMap };
  delete nextMap[dateKey];
  return nextMap;
}

const STUDIO_STORAGE_KEY = 'euskadi_1eso_study_studio_v1';

/** Format a local Date into YYYY-MM-DD safely without UTC shift */
export function formatLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Add/subtract calendar days from a YYYY-MM-DD date string */
export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + deltaDays);
  return formatLocalDateKey(dt);
}

/** Compute whole days remaining from referenceDateKey to targetDateKey */
export function getDaysUntilDate(targetDateKey: string, referenceDateKey: string): number {
  const [ty, tm, td] = targetDateKey.split('-').map(Number);
  const [ry, rm, rd] = referenceDateKey.split('-').map(Number);
  const targetUtc = Date.UTC(ty, (tm || 1) - 1, td || 1);
  const refUtc = Date.UTC(ry, (rm || 1) - 1, rd || 1);
  return Math.round((targetUtc - refUtc) / 86_400_000);
}

export interface CalendarCell {
  dateKey: string;
  dayNumber: number;
  inCurrentMonth: boolean;
}

/** Build a Monday-first 6-week (42-cell) calendar grid for any year & 0-indexed month */
export function buildMonthCalendarGrid(year: number, monthIndex: number): CalendarCell[] {
  const firstOfMonth = new Date(year, monthIndex, 1);
  // Convert JS Sun=0..Sat=6 into Mon=0..Sun=6
  const startWeekday = (firstOfMonth.getDay() + 6) % 7;
  const cells: CalendarCell[] = [];

  for (let i = 0; i < 42; i++) {
    const dt = new Date(year, monthIndex, 1 - startWeekday + i);
    cells.push({
      dateKey: formatLocalDateKey(dt),
      dayNumber: dt.getDate(),
      inCurrentMonth: dt.getMonth() === monthIndex,
    });
  }
  return cells;
}

/** Generate 3 spaced-repetition study tasks leading up to an exam */
export function generateExamStudyPlan(
  exam: ExamEvent,
  todayKey: string
): StudyTask[] {
  const daysLeft = getDaysUntilDate(exam.date, todayKey);
  const clampToToday = (candidate: string) =>
    getDaysUntilDate(candidate, todayKey) < 0 ? todayKey : candidate;

  const d1 = clampToToday(shiftDateKey(exam.date, daysLeft >= 4 ? -3 : -2));
  const d2 = clampToToday(shiftDateKey(exam.date, -1));
  const d3 = daysLeft >= 6 ? clampToToday(shiftDateKey(exam.date, -5)) : d1;

  const topicSuffix = exam.topics.trim() ? `: ${exam.topics.trim()}` : '';

  const rawTasks: StudyTask[] = [
    {
      id: `plan-${exam.id}-1`,
      date: d3,
      subjectId: exam.subjectId,
      title: `Leer lección y hacer esquema (${exam.title}${topicSuffix})`,
      minutes: 25,
      done: false,
      linkedExamId: exam.id,
    },
    {
      id: `plan-${exam.id}-2`,
      date: d1 === d3 && daysLeft >= 2 ? clampToToday(shiftDateKey(exam.date, -2)) : d1,
      subjectId: exam.subjectId,
      title: `Practicar ejercicios y tarjetas 3D (${exam.title})`,
      minutes: 20,
      done: false,
      linkedExamId: exam.id,
    },
    {
      id: `plan-${exam.id}-3`,
      date: d2,
      subjectId: exam.subjectId,
      title: `Repaso final + test rápido antes del examen (${exam.title})`,
      minutes: 20,
      done: false,
      linkedExamId: exam.id,
    },
  ];

  return rawTasks;
}

/** Format seconds into MM:SS for the Pomodoro focus timer */
export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/** Leitner mastery promotion/demotion helper */
export function updateFlashcardBox(
  card: CustomFlashcard,
  knewIt: boolean
): CustomFlashcard {
  const nextBox: 1 | 2 | 3 = knewIt
    ? card.box === 1
      ? 2
      : 3
    : 1;
  return { ...card, box: nextBox };
}

/** Export a mind map into clean structured study outline text */
export function exportMindMapAsOutline(map: CustomMindMap): string {
  const lines: string[] = [
    `ESQUEMA DE ESTUDIO — ${map.title.toUpperCase()}`,
    `Tema central: ${map.centerTopic}`,
    '',
  ];
  map.branches.forEach((branch, idx) => {
    lines.push(`${idx + 1}. ${branch.title}`);
    branch.items.forEach((item) => {
      if (item.trim()) {
        lines.push(`   • ${item.trim()}`);
      }
    });
    lines.push('');
  });
  return lines.join('\n').trim();
}

export function createStarterMindMaps(): CustomMindMap[] {
  const now = Date.now();
  return [
    {
      id: 'map-starter-ecuaciones',
      title: 'Ecuaciones de 1er grado',
      centerTopic: 'ax + b = c',
      subjectId: 'matematicas',
      updatedAt: now,
      branches: [
        {
          id: 'b-1',
          title: '1. Transposición',
          color: 'violet',
          items: ['Lo que suma pasa restando', 'Lo que resta pasa sumando'],
        },
        {
          id: 'b-2',
          title: '2. Despejar la x',
          color: 'emerald',
          items: ['Lo que multiplica pasa dividiendo', 'Ej: 2x = 10 → x = 5'],
        },
        {
          id: 'b-3',
          title: '3. Comprobar',
          color: 'amber',
          items: ['Sustituye x en la ecuación inicial', 'Izquierda = Derecha'],
        },
      ],
    },
    {
      id: 'map-starter-zelula',
      title: 'Zelula (Natur Zientziak)',
      centerTopic: 'ZELULA',
      subjectId: 'natur-zientziak',
      updatedAt: now - 1000,
      branches: [
        {
          id: 'bz-1',
          title: 'Prokariotoa',
          color: 'sky',
          items: ['Nukleorik gabe (DNA libre)', 'Bakterioak'],
        },
        {
          id: 'bz-2',
          title: 'Animalia-zelula',
          color: 'rose',
          items: ['Nukleoa + Mitokondriak', 'Zelula-paretarik ez'],
        },
        {
          id: 'bz-3',
          title: 'Landare-zelula',
          color: 'emerald',
          items: ['Kloroplastoak (fotosintesia)', 'Zelula-pareta + Bakuolo handia'],
        },
      ],
    },
    {
      id: 'map-starter-nornork',
      title: 'Aditza: NOR vs NOR-NORK',
      centerTopic: 'EUSKAL ADITZA',
      subjectId: 'euskara',
      updatedAt: now - 2000,
      branches: [
        {
          id: 'be-1',
          title: 'NOR (Objekturik ez)',
          color: 'emerald',
          items: ['Ni naiz / Zu zara / Hura da', 'Gu gara / Zuek zarete / Haiek dira'],
        },
        {
          id: 'be-2',
          title: 'NOR-NORK (-K ergatiboa)',
          color: 'violet',
          items: ['Nik dut / Zuk duzu / Hark du', 'Subjektuak beti -K darama!'],
        },
        {
          id: 'be-3',
          title: 'Plurala (ditut / ditu)',
          color: 'amber',
          items: ['Sagarra jaten dut (1)', 'Sagarrak jaten ditut (asko)'],
        },
      ],
    },
  ];
}

export function createStarterFlashcards(): CustomFlashcard[] {
  const now = Date.now();
  return [
    {
      id: 'fc-starter-ohm',
      subjectId: 'tecnologia',
      front: '¿Cuál es la fórmula de la Ley de Ohm y qué significa cada letra?',
      back: 'V = I · R (Voltaje en Voltios = Intensidad en Amperios × Resistencia en Ohmios).',
      hint: 'Triángulo VIR: tapa la letra que quieres calcular.',
      box: 1,
      createdAt: now,
    },
    {
      id: 'fc-starter-euskara',
      subjectId: 'euskara',
      front: 'Zergatik darama «Maddik» -K atzizkia «Maddik liburua irakurri du» esaldian?',
      back: 'NOR-NORK aditza delako: ekintza egiten duen subjektuak ergatiboa (-K) behar du beti.',
      hint: 'Galdetu: NORK irakurri du?',
      box: 1,
      createdAt: now - 1000,
    },
    {
      id: 'fc-starter-english',
      subjectId: 'english',
      front: 'How do you make the negative of "She went to Bilbao" in Past Simple?',
      back: 'She didn’t go to Bilbao. (After DID / DIDN’T, the main verb returns to base form!).',
      hint: 'Remember the DID-Gate rule!',
      box: 2,
      createdAt: now - 2000,
    },
    {
      id: 'fc-starter-science',
      subjectId: 'science',
      front: 'What is the density formula and when does an object float in water?',
      back: 'Density = Mass / Volume (g/cm³). It floats if its density is lower than water (1.0 g/cm³).',
      hint: 'Compare with 1 g/cm³.',
      box: 1,
      createdAt: now - 3000,
    },
  ];
}

export function createInitialStudioState(todayDate = new Date()): StudyStudioState {
  const todayKey = formatLocalDateKey(todayDate);
  const exam1Date = shiftDateKey(todayKey, 5);
  const exam2Date = shiftDateKey(todayKey, 9);

  const starterExams: ExamEvent[] = [
    {
      id: 'exam-starter-mat',
      subjectId: 'matematicas',
      title: 'Control de Ecuaciones y Fracciones',
      date: exam1Date,
      topics: 'Ecuaciones 1er grado, porcentajes y problemas',
      priority: 'alta',
      planGenerated: true,
    },
    {
      id: 'exam-starter-sci',
      subjectId: 'science',
      title: 'Unit 2 Quiz: Matter & Density',
      date: exam2Date,
      topics: 'Kinetic theory, states of matter, density = m/V',
      priority: 'media',
      planGenerated: false,
    },
  ];

  const starterTasks: StudyTask[] = [
    {
      id: 'task-starter-1',
      date: todayKey,
      subjectId: 'matematicas',
      title: 'Repasar 5 ecuaciones en la Pizarra de Cuadrícula',
      minutes: 20,
      done: false,
      linkedExamId: 'exam-starter-mat',
    },
    {
      id: 'task-starter-2',
      date: shiftDateKey(todayKey, 2),
      subjectId: 'euskara',
      title: 'Repasar tarjetas de NOR-NORK y jugar 1 partida de Constructor Exprés',
      minutes: 15,
      done: false,
    },
  ];

  const starterStickers: Record<string, CalendarStickerId[]> = {
    [todayKey]: ['estrella'],
    [shiftDateKey(todayKey, 2)]: ['repaso'],
    [shiftDateKey(todayKey, 3)]: ['excursion'],
    [exam1Date]: ['examen'],
    [shiftDateKey(todayKey, 6)]: ['deporte'],
    [exam2Date]: ['examen', 'repaso'],
  };

  return {
    exams: starterExams,
    tasks: starterTasks,
    dateStickers: starterStickers,
    flashcards: createStarterFlashcards(),
    mindMaps: createStarterMindMaps(),
    whiteboards: [],
    pomodoroSessionsCompleted: 0,
  };
}

export function loadStudioState(): StudyStudioState {
  if (typeof window === 'undefined') return createInitialStudioState();
  try {
    const raw = window.localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return createInitialStudioState();
    const parsed = JSON.parse(raw) as Partial<StudyStudioState>;
    const fallback = createInitialStudioState();
    return {
      exams: Array.isArray(parsed.exams) ? parsed.exams : fallback.exams,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : fallback.tasks,
      dateStickers:
        parsed.dateStickers && typeof parsed.dateStickers === 'object'
          ? parsed.dateStickers
          : fallback.dateStickers,
      flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : fallback.flashcards,
      mindMaps: Array.isArray(parsed.mindMaps) ? parsed.mindMaps : fallback.mindMaps,
      whiteboards: Array.isArray(parsed.whiteboards) ? parsed.whiteboards : [],
      pomodoroSessionsCompleted:
        typeof parsed.pomodoroSessionsCompleted === 'number'
          ? parsed.pomodoroSessionsCompleted
          : 0,
    };
  } catch {
    return createInitialStudioState();
  }
}

export function saveStudioState(state: StudyStudioState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors (e.g. if many large whiteboard snapshots are stored)
  }
}
