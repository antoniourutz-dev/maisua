import type { NumberTrack } from './DeepPractice';
import type { Log } from './bay/engine';
import { extraMaths3 } from './expansion/extraMaths3';
import { extraWorld3 } from './expansion/extraWorld3';
import { extraArts3 } from './expansion/extraArts3';
import { extraPe3 } from './expansion/extraPe3';
import { extraEnglish3 } from './expansion/extraEnglish3';
import { extraLengua3 } from './expansion/extraLengua3';
import { extraEuskara3 } from './expansion/extraEuskara3';
import { extraMaths4 } from './expansion/extraMaths4';
import { extraWorld4 } from './expansion/extraWorld4';
import { extraArts4 } from './expansion/extraArts4';
import { extraPe4 } from './expansion/extraPe4';
import { extraEnglish4 } from './expansion/extraEnglish4';
import { extraLengua4 } from './expansion/extraLengua4';
import { extraEuskara4 } from './expansion/extraEuskara4';
import { maths3, maths4 } from './math';
import { euskara3, euskara4, lengua3, lengua4 } from './languages';
import { english3, english4 } from './english';
import { world3, world4 } from './world';
import { arts3, arts4 } from './arts';
import { pe3, pe4 } from './movement';
import { curriculum, tr, type Unit, type Grade, type Lesson, type Language } from './course';
import { shiftDateKey } from '../utils/studioEngine';
import type { Result } from '../utils/learning';

// Preserve existing slugs, question IDs and term assignments as each term grows.
function weave(base: Unit[], extra: Unit[]) {
  const size = extra.length / 3;
  return [0, 1, 2].flatMap((t) => [
    ...base.slice(2 * t, 2 * t + 2),
    ...extra.slice(size * t, size * (t + 1)),
  ]);
}
const third = curriculum(3, {
  matematicas: weave(maths3, extraMaths3),
  euskara: weave(euskara3, extraEuskara3),
  lengua: weave(lengua3, extraLengua3),
  english: weave(english3, extraEnglish3),
  'natur-zientziak': weave(world3, extraWorld3),
  plastica: weave(arts3, extraArts3),
  'educacion-fisica': weave(pe3, extraPe3),
});
const fourth = curriculum(4, {
  matematicas: weave(maths4, extraMaths4),
  euskara: weave(euskara4, extraEuskara4),
  lengua: weave(lengua4, extraLengua4),
  english: weave(english4, extraEnglish4),
  'natur-zientziak': weave(world4, extraWorld4),
  plastica: weave(arts4, extraArts4),
  'educacion-fisica': weave(pe4, extraPe4),
});
export const lessonsFor = (grade: Grade) => (grade === 3 ? third : fourth);
export interface Progress extends Result {
  first: boolean;
}
export type Results = Record<string, Progress>;
export interface Personal {
  expedition?: import('../expedition/path').Journey;
  bay?: Log;
  numberLab?: Record<string, NumberTrack>;
  rubrics?: Record<string, boolean[]>;
  language: Language;
  helped?: Record<string, boolean>;
  checks?: { name: string; day: string; hits: number; total: number }[];
  recent: string[];
  results: Results;
  notes: Record<string, string>;
  bookmarks: string[];
  portfolio: Record<string, { text: string; checks: boolean[] }>;
}
export const initial: Personal = {
  language: 'es',
  recent: [],
  results: {},
  notes: {},
  bookmarks: [],
  portfolio: {},
};
export function activities(lesson: Lesson) {
  return [
    ...lesson.questions.map((q, i) => ({ ...q, id: lesson.id + '-q' + i, lesson, sort: false })),
    {
      prompt: lesson.order,
      id: lesson.id + '-order',
      options: lesson.steps,
      correctIndex: -1,
      explanation: lesson.steps.join(' → '),
      lesson,
      sort: true,
    },
  ];
}
export type Activity = ReturnType<typeof activities>[number];
export const progress = (l: Lesson, r: Results) =>
  activities(l).filter((a) => r[a.id]?.streak > 0).length;
export function mark(
  results: Results,
  key: string,
  picked: number,
  correct: boolean,
  today: string,
  helped: boolean,
) {
  const last = results[key];
  const early = last?.streak > 0 && last.due > today;
  const streak = correct ? (early ? last.streak : (last?.streak ?? 0) + 1) : 0;
  const due =
    correct && early ? last.due : shiftDateKey(today, [0, 1, 3, 7, 14, 30][Math.min(5, streak)]);
  return {
    ...results,
    [key]: {
      picked,
      streak,
      due,
      first: last?.first ?? (correct && !helped),
      attempts: (last?.attempts ?? 0) + 1,
      hits: (last?.hits ?? 0) + Number(correct),
    },
  };
}
export function localQuestion(a: Activity, language: Language) {
  return {
    id: a.id,
    key: a.id,
    subject: a.lesson.subject,
    lesson: a.lesson.id,
    context: tr(a.lesson.example, language),
    prompt: tr(a.prompt, language),
    correctIndex: a.correctIndex,
    options: a.options.map((v) => tr(v, language)),
    explanation: a.sort
      ? a.options.map((v) => tr(v, language)).join(' → ')
      : tr(a.explanation, language),
  };
}
export function mix<T>(items: readonly T[]) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export function reviewQueue(pool: Activity[], results: Results, today: string) {
  const due = mix(pool.filter((a) => results[a.id]?.due <= today)).sort(
    (a, b) =>
      results[a.id].streak - results[b.id].streak ||
      results[a.id].due.localeCompare(results[b.id].due),
  );
  return (
    due.length
      ? due
      : mix(pool).sort((a, b) => (results[a.id]?.attempts ?? 0) - (results[b.id]?.attempts ?? 0))
  ).slice(0, 6);
}
export function nextLesson(list: Lesson[], s: Personal) {
  const last = list.find((l) => l.id === s.recent[0]);
  return last && progress(last, s.results) < 3
    ? last
    : ([...list]
        .sort((a, b) => a.term - b.term || a.number - b.number)
        .find((l) => progress(l, s.results) < 3) ??
        last ??
        list[0]);
}
export const practiceLanguage = (lesson: Lesson, language: Language) =>
  (({ english: 'en-GB', lengua: 'es-ES', euskara: 'eu-ES' }) as Partial<Record<string, string>>)[
    lesson.subject
  ] ?? (language === 'eu' ? 'eu-ES' : 'es-ES');

// Two different units per area; the term filter never pulls a later unit into a term check.
export function termCheck(list: Lesson[], term: number) {
  const pool = term ? list.filter((l) => l.term === term) : list;
  return mix(
    Array.from(new Set(pool.map((l) => l.subject))).flatMap((subject) => {
      const [a, b] = mix(pool.filter((l) => l.subject === subject));
      return [activities(a)[Math.floor(Math.random() * 2)], activities(b)[2]];
    }),
  );
}
