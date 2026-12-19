import { FARO_SCALES } from '../data/faroRouteContent';
export const FARO_WORK_ID = 'prototype:faro:costa';
export const FARO_ROUTE_KEY = 'maisua.prototype.faro.route.v1';
export const FARO_STAGES = ['experiment', 'game', 'check', 'project', 'review'] as const;
export type FaroStage = typeof FARO_STAGES[number];
export type MeasureDraft = { raw: string; unit: string; reason: string };
export const emptyMeasure = (): MeasureDraft => ({ raw: '', unit: '', reason: '' });
export type LockedMeasure = Pick<MeasureDraft,'raw'|'unit'>;
export function lockableMeasure(value?: LockedMeasure): LockedMeasure | undefined {
  if (!value || typeof value.raw !== 'string' || !/^\d{1,6}(?:[.,]\d{1,3})?$/.test(value.raw) ||
      !['cm','m'].includes(value.unit)) return;
  return {raw:value.raw, unit:value.unit};
}
export type Attempt = { choice: number; correct: boolean; day: string; measure?: MeasureDraft; lockedBeforeReason?: true };
export type FaroState = {
  stage: FaroStage;
  started: boolean;
  scale: number;
  mapCm: number;
  game: { index: number; last?: Attempt; completed: number };
  measurement?: Partial<Record<'check'|'review',MeasureDraft>>;
  locked?: Partial<Record<'check'|'review',LockedMeasure>>;
  first?: Attempt;
  review?: Attempt;
  projectEntered?: boolean;
  deckId?: string;
};
export const initialFaro = (): FaroState => ({
  stage: 'experiment', started: false, scale: 20000, mapCm: 3, game: { index: 0, completed: 0 },
});

const cleanMeasure = (x?: MeasureDraft) => x && typeof x.raw === 'string' && /^[\d.,]{0,10}$/.test(x.raw) &&
  ['','cm','m'].includes(x.unit) && typeof x.reason === 'string' && /^[a-z-]{0,30}$/.test(x.reason) ? x : undefined;
const isAttempt = (a: unknown): a is Attempt => {
  const x = a as Partial<Attempt> | undefined;
  return !!x && typeof x.correct === 'boolean' && Number.isInteger(x.choice) &&
    Number(x.choice) >= 0 && Number(x.choice) < 6 && typeof x.day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x.day);
};
export function readFaro(raw: string | null): FaroState {
  const empty = initialFaro();
  try {
    const x = JSON.parse(raw ?? 'null') as FaroState | null;
    if (!x || !FARO_STAGES.includes(x.stage) || typeof x.started !== 'boolean') return empty;
    const valid = isAttempt(x.first);
    return {
      stage: x.stage === 'review' && !valid || x.stage === 'project' && !valid ? 'check' : x.stage,
      started: x.started,
      scale: FARO_SCALES.some(n => n===x.scale) ? x.scale : empty.scale,
      mapCm: [1,2,3,4,5].includes(x.mapCm) ? x.mapCm : empty.mapCm,
      game: {
        index: Number.isInteger(x.game?.index) && x.game.index >= 0 && x.game.index < 20 ? x.game.index : 0,
        completed: Number.isInteger(x.game?.completed) && x.game.completed >= 0 && x.game.completed <= 20 ? x.game.completed : 0,
        last: isAttempt(x.game?.last) ? x.game.last : undefined,
      },
      measurement: {check:cleanMeasure(x.measurement?.check), review:cleanMeasure(x.measurement?.review)},
      locked: { check:lockableMeasure(x.locked?.check), review:lockableMeasure(x.locked?.review) },
      first: valid ? {...x.first!,measure:cleanMeasure(x.first?.measure)} : undefined,
      review: valid && isAttempt(x.review) ? {...x.review,measure:cleanMeasure(x.review.measure)} : undefined,
      projectEntered: valid && x.projectEntered === true,
      deckId: valid && typeof x.deckId === 'string' && x.deckId.length < 120 ? x.deckId : undefined,
    };
  } catch { return empty; }
}
export function localFaro(): FaroState {
  try { return readFaro(localStorage.getItem(FARO_ROUTE_KEY)); }
  catch { return initialFaro(); }
}
export const canReviewFaro = (state: FaroState, day: string) => !!state.first && day > state.first.day;
