import type { ArenaSubjectFilter } from './multiGamesEngine';
import type { SubjectId } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { bank, type LearningState, type Question } from './learning';

export function shuffled<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Give each subject a turn before drawing a second item from any of them.
function deal<T>(groups: T[][], count: number) {
  const result: T[] = [];
  let active = shuffled(groups).filter((g) => g.length);
  while (active.length && result.length < count) {
    for (const g of active) {
      result.push(g.shift()!);
      if (result.length >= count) break;
    }
    active = active.filter((g) => g.length);
  }
  return result;
}
export function gameSet<T>(
  filter: ArenaSubjectFilter,
  source: (s: ArenaSubjectFilter) => T[],
  count: number,
) {
  return filter === 'mixto'
    ? deal(
        ALL_SUBJECTS_CATALOG.map((s) => shuffled(source(s.id))),
        count,
      )
    : shuffled(source(filter));
}
export function quizSet(
  filter: ArenaSubjectFilter,
  tf: boolean,
  results: LearningState['results'],
  day: string,
  count = 12,
) {
  const groups = new Map<SubjectId, Question[]>();
  const due: Question[] = [];
  const seen = new Set<string>();
  for (const q of shuffled(bank)) {
    if (q.key.startsWith('tf/') !== tf || (filter !== 'mixto' && q.subject !== filter)) continue;
    const fingerprint = q.subject + ' ' + (q.context || '') + q.prompt.trim();
    if (seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    if (results[q.key]?.due <= day) {
      due.push(q);
      continue;
    }
    if (!groups.has(q.subject)) groups.set(q.subject, []);
    groups.get(q.subject)!.push(q);
  }
  const ordered = [...groups.values()].map((g) =>
    g.sort((a, b) => (results[a.key]?.attempts ?? 0) - (results[b.key]?.attempts ?? 0)),
  );
  return [
    ...due.sort((a, b) => results[a.key].streak - results[b.key].streak),
    ...deal(ordered, count - due.length),
  ].slice(0, count);
}
