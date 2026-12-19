import { missions } from '../data/labMissions';
import type { AppView, UnitId } from '../types/course';
import type { SubjectId, SubjectQuizQuestion } from '../types/subjects';
import { ALL_UNIT_SOURCES, EXTRA_SUBJECT_SOURCES } from '../data/courses';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { getLessonEnrichment } from '../data/subjectLessonsIndex';
import { FINAL_EXAM_QUESTIONS } from '../data/finalExam';
import { getTrueFalseRoundsForFilter } from './multiGamesEngine';
import { shiftDateKey } from './studioEngine';
import { sciencePractice } from '../data/scienceReasoning';

export interface Lesson {
  id: string;
  title: string;
  subject: SubjectId;
  view: AppView;
}

export const lessons: Lesson[] = [
  ...ALL_UNIT_SOURCES.map(({ meta }): Lesson => ({
    ...meta,
    subject: 'lengua',
    view: { type: 'unit', unitId: meta.id, tab: 'explicacion' },
  })),
  ...EXTRA_SUBJECT_SOURCES.flatMap((c) =>
    c.topics.map((t): Lesson => ({
      id: t.id,
      title: t.title,
      subject: c.id,
      view: { type: 'subject', subjectId: c.id, topic: t.id, tab: 'teoria' },
    })),
  ),
];
export const lessonById = new Map(lessons.map((l) => [l.id, l]));
export const metaFor = (id: SubjectId) => ALL_SUBJECTS_CATALOG.find((m) => m.id === id)!;

export interface Question extends SubjectQuizQuestion {
  key: string;
  subject: SubjectId;
  lesson?: string;
  hint?: string;
  unitId?: UnitId;
}

export const bank: Question[] = [
  ...[...ALL_UNIT_SOURCES.flatMap((u) => u.test), ...FINAL_EXAM_QUESTIONS].map((q): Question => ({
    ...q,
    subject: 'lengua',
    lesson: q.unitId,
    key: 'lengua/' + q.id,
  })),
  ...EXTRA_SUBJECT_SOURCES.flatMap((c) => [
    ...c.topics.map((t) => {
      const check = getLessonEnrichment(t.id)!.quickCheck;
      return {
        ...check,
        prompt: check.question,
        id: t.id,
        key: 'check/' + t.id,
        lesson: t.id,
        subject: c.id,
      };
    }),
    ...c.practices.map((q) => ({ ...q, subject: c.id, key: c.id + '/practice/' + q.id })),
    ...c.quiz.map((q) => ({ ...q, subject: c.id, key: c.id + '/quiz/' + q.id })),
  ]),
  ...EXTRA_SUBJECT_SOURCES.flatMap((c) =>
    c.topics.flatMap((t) => {
      const glossary = getLessonEnrichment(t.id)!.glossary;
      const label = {
        castellano: '¿Qué concepto corresponde a esta definición?',
        euskera: 'Zein kontzepturi dagokio definizio hau?',
        english: 'Which term matches this definition?',
        francais: 'Quel terme correspond à cette définition ?',
      }[c.language];
      return glossary.map(({ term, definition }, i): Question => {
        const options = glossary.map((item) => item.term);
        return {
          id: t.id + '-' + i,
          key: 'term/' + t.id + '/' + i,
          lesson: t.id,
          subject: c.id,
          prompt: label + ' ' + definition,
          options,
          correctIndex: i,
          explanation: term + ' · ' + definition,
        };
      });
    }),
  ),
  ...sciencePractice.map((q): Question => ({
    ...q, key: 'science/practice/' + q.id, subject: 'science', lesson: q.topicId,
  })),
  ...Object.entries(missions).map(([id, m]): Question => ({
    id: 'lab-' + id,
    key: 'lab/' + id,
    subject: lessonById.get(m.topic)!.subject,
    lesson: m.topic,
    prompt: m.prompt,
    hint: m.experiment,
    options: m.options,
    correctIndex: m.correctIndex,
    explanation: m.explanation,
  })),
  ...ALL_SUBJECTS_CATALOG.flatMap((s) =>
    getTrueFalseRoundsForFilter(s.id).map((r): Question => ({
      subject: s.id,
      id: r.id,
      key: 'tf/' + s.id + '/' + r.id,
      prompt: r.statement,
      options: {
        castellano: ['Verdadero', 'Falso'],
        euskera: ['Egia', 'Gezurra'],
        english: ['True', 'False'],
        francais: ['Vrai', 'Faux'],
      }[s.language],
      correctIndex: r.isTrue ? 0 : 1,
      explanation: r.explanation,
    })),
  ),
];
export const byKey = new Map(bank.map((q) => [q.key, q]));

export interface Result {
  picked: number;
  due: string;
  streak: number;
  attempts: number;
  hits: number;
}
export interface Work {
  text: string;
  checks: boolean[];
  done: boolean;
}
export interface LearningState {
  results: Record<string, Result>;
  examDraft?: Record<string, number>;
  observations?: Record<string, { guess: string; reflection: string }>;
  notes: Record<string, string>;
  bookmarks: string[];
  work: Record<string, Work>;
  recent: string[];
  language: 'es' | 'eu';
}
export const empty: LearningState = {
  results: {},
  notes: {},
  bookmarks: [],
  work: {},
  recent: [],
  language: 'es',
};
export const learningKey = 'maisua.learning.v1';

export function loadLearning(): LearningState {
  try {
    const data = JSON.parse(localStorage.getItem(learningKey) || '{}');
    const state = { ...empty, ...data };
    if (
      !Array.isArray(state.recent) ||
      !Array.isArray(state.bookmarks) ||
      !state.work ||
      !state.results ||
      !state.notes
    )
      return empty;
    return state;
  } catch {
    return empty;
  }
}

// Repetir el mismo día no permite saltar intervalos.
export function recordAnswer(
  prev: LearningState,
  key: string,
  picked: number,
  day: string,
): LearningState {
  const q = byKey.get(key);
  if (!q || !Number.isInteger(picked) || picked < 0 || picked >= q.options.length) return prev;
  const last = prev.results[key];
  const hit = picked === q.correctIndex;
  const streak = !hit ? 0 : last?.streak && last.due > day ? last.streak : (last?.streak ?? 0) + 1;
  const due =
    hit && last?.streak && last.due > day
      ? last.due
      : shiftDateKey(day, [0, 1, 3, 7, 14, 30][Math.min(5, streak)]);
  const result = {
    picked,
    due,
    streak,
    attempts: (last?.attempts ?? 0) + 1,
    hits: (last?.hits ?? 0) + Number(hit),
  };
  return { ...prev, results: { ...prev.results, [key]: result } };
}

export function dueQuestions(results: LearningState['results'], day: string, subject?: SubjectId) {
  return bank
    .filter((q) => (!subject || q.subject === subject) && results[q.key]?.due <= day)
    .sort(
      (a, b) =>
        results[a.key].streak - results[b.key].streak ||
        results[a.key].due.localeCompare(results[b.key].due),
    );
}

// Intercalar materias y priorizar preguntas nuevas frente a las ya acertadas.
export function makeSession(
  results: LearningState['results'],
  day: string,
  count: number,
  subject?: SubjectId,
  onlyDue = false,
) {
  const due = dueQuestions(results, day, subject);
  if (onlyDue || due.length >= count) return due.slice(0, count);
  const rest = bank.filter((q) => (!subject || q.subject === subject) && !due.includes(q));
  const totals = new Map<SubjectId, number>();
  for (const q of bank)
    totals.set(q.subject, (totals.get(q.subject) ?? 0) + (results[q.key]?.attempts ?? 0));
  const groups = new Map<SubjectId, Question[]>();
  for (const q of rest.sort(
    (a, b) => (results[a.key]?.attempts ?? 0) - (results[b.key]?.attempts ?? 0),
  )) {
    if (!groups.has(q.subject)) groups.set(q.subject, []);
    groups.get(q.subject)!.push(q);
  }
  while (due.length < count && groups.size) {
    for (const [id, items] of [...groups].sort(
      (a, b) =>
        (results[a[1][0].key]?.attempts ?? 0) - (results[b[1][0].key]?.attempts ?? 0) ||
        totals.get(a[0])! - totals.get(b[0])!,
    )) {
      due.push(items.shift()!);
      if (!items.length) groups.delete(id);
      if (due.length >= count) break;
    }
  }
  return due;
}
