import { EUSKARA_CONTENT, NATUR_ZIENTZIAK_CONTENT } from '../data/subjectEuskaraAndNatur';

const DAY = 86_400_000;
const FIRST = Date.UTC(2026, 11, 21);
const madrid = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
});

export type WeeklyAnswers = Record<string, { first: number; latest: number }>;

const schedule = [
  { title: 'Euskara', content: EUSKARA_CONTENT, ids: ['eus-q1', 'eus-q4', 'eus-p3', 'eus-p4', 'eus-p5'] },
  { title: 'Natur Zientziak', content: NATUR_ZIENTZIAK_CONTENT, ids: ['nat-q1', 'nat-q8', 'nat-p4', 'nat-p5', 'nat-p6'] },
  { title: 'Euskara', content: EUSKARA_CONTENT, ids: ['eus-p6', 'eus-q7', 'eus-p1', 'eus-p2', 'eus-q8'] },
  { title: 'Natur Zientziak', content: NATUR_ZIENTZIAK_CONTENT, ids: ['nat-p3', 'nat-q4', 'nat-q5', 'nat-q6', 'nat-q7'] },
];

export function weeklyChallenge(now: Date) {
  const part = Object.fromEntries(madrid.formatToParts(now).map(({ type, value }) => [type, value]));
  const day = Date.UTC(Number(part.year), Number(part.month) - 1, Number(part.day));
  const index = Math.floor((day - FIRST) / (7 * DAY));
  const monday = FIRST + index * 7 * DAY;
  const block = schedule[((index % schedule.length) + schedule.length) % schedule.length];
  const bank = [...block.content.practices, ...block.content.quiz];
  const questions = block.ids.flatMap((id, i) => {
    const question = bank.find((q) => q.id === id);
    if (!question?.options[question.correctIndex] || new Set(question.options).size !== question.options.length)
      return [];
    const others = question.options.map((_, n) => n).filter((n) => n !== question.correctIndex);
    const shift = ((index + i) % question.options.length + question.options.length) % question.options.length;
    others.splice(shift, 0, question.correctIndex);
    return [{ ...question, order: others }];
  });
  return { monday: new Date(monday).toISOString().slice(0, 10), title: block.title, questions };
}

export function readWeeklyAnswers(raw: string | null, plan: ReturnType<typeof weeklyChallenge>): WeeklyAnswers {
  try {
    const source = JSON.parse(raw ?? '{}');
    return Object.fromEntries(plan.questions.flatMap((q) => {
      const match = source?.[q.id];
      return Number.isInteger(match?.first) && q.order.includes(match.first) &&
        Number.isInteger(match.latest) && q.order.includes(match.latest)
        ? [[q.id, { first: match.first, latest: match.latest }]] : [];
    }));
  } catch {
    return {};
  }
}
