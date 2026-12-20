import type { SubjectId } from '../types/subjects';

export type MasteryOutcome = 'hint-seen' | 'first-correct' | 'first-miss' | 'assisted' | 'prior';
export type MasterySource = 'practice' | 'review' | 'game' | 'exam';
export type MasteryLedger = Record<string, { subject: SubjectId; source: MasterySource; outcome: MasteryOutcome }>;
export const POINTS_PER_FIRST_CORRECT = 10;

export function recordMastery(
  ledger: MasteryLedger,
  key: string,
  subject: SubjectId,
  source: MasterySource,
  outcome: MasteryOutcome,
): MasteryLedger {
  const prior = Object.hasOwn(ledger, key) ? ledger[key] : undefined;
  if (prior && prior.outcome !== 'hint-seen') return ledger;
  if (prior && outcome === 'hint-seen') return ledger;
  const next = prior && outcome !== 'prior' ? 'assisted' : outcome;
  return { ...ledger, [key]: { subject, source, outcome: next } };
}

export function masterySummary(ledger: MasteryLedger = {}, subject?: SubjectId) {
  const outcomes = Object.values(ledger).filter((entry) => !subject || entry.subject === subject);
  const hits = outcomes.filter((entry) => entry.outcome === 'first-correct').length;
  return {
    hits,
    points: hits * POINTS_PER_FIRST_CORRECT,
    assisted: outcomes.filter((entry) => entry.outcome === 'assisted').length,
  };
}
