import { shiftDateKey } from '../utils/studioEngine';

export type Grade = 3 | 4 | 7;
export type Language = 'es' | 'eu';
export const skills = ['line', 'share', 'rail', 'plot', 'pattern', 'wheel'] as const;
export type Skill = (typeof skills)[number];
export const names = {
  line: 'Cumbre de Gorbeia|Gorbeiako tontorra',
  share: 'Vivero de Urdaibai|Urdaibaiko mintegia',
  rail: 'Estación de Gasteiz|Gasteizko geltokia',
  plot: 'Huertas de Armentia|Armentiako baratzeak',
  pattern: 'Faro de Zumaia|Zumaiako itsasargia',
  wheel: 'Feria de Tolosa|Tolosako azoka',
};
export const concepts: Record<Grade, string[]> = {
  3: [
    'Decenas y unidades|Hamarrekoak eta batekoak',
    'Partes iguales|Zati berdinak',
    'Horas y minutos|Orduak eta minutuak',
    'Filas y columnas|Lerroak eta zutabeak',
    'Series crecientes|Segida gorakorrak',
    'Más y menos probable|Probableagoa eta ez hain probablea',
  ],
  4: [
    'Centenas y decenas|Ehunekoak eta hamarrekoak',
    'Fracción de una cantidad|Kantitate baten zatikia',
    'Duración de viajes|Bidaien iraupena',
    'Área y perímetro|Azalera eta perimetroa',
    'Reglas de formación|Eraketa-arauak',
    'Sucesos equiprobables|Aukera bereko gertaerak',
  ],
  7: [
    'Enteros y desplazamientos|Zenbaki osoak eta desplazamenduak',
    'Porcentajes y fracciones|Ehunekoak eta zatikiak',
    'Velocidad y tiempo|Abiadura eta denbora',
    'Modelización geométrica|Modelizazio geometrikoa',
    'Expresiones y ecuaciones|Adierazpenak eta ekuazioak',
    'Probabilidad de Laplace|Laplaceren probabilitatea',
  ],
};
export const concept = (grade: Grade, skill: Skill) => concepts[grade][skills.indexOf(skill)];
const units: Record<Grade, string[][]> = {
  3: [
    ['linea', 'places', 'canje', 'market', 'monedas'],
    ['parts', 'share', 'resto'],
    ['time', 'medir'],
    ['rows', 'shapes', 'mirar', 'mirror'],
    ['patron', 'tablas'],
    ['azar', 'conteo'],
  ],
  4: [
    ['miles', 'round', 'budget'],
    ['fractions', 'fractionline', 'quotient'],
    ['duration', 'units'],
    ['tiles', 'cubes', 'traslado'],
    ['igual', 'partir', 'loops', 'coach'],
    ['chips', 'data', 'mode'],
  ],
  7: [['mat-t1'], ['mat-t2'], ['mat-t5'], ['mat-t4'], ['mat-t3'], ['mat-t5']],
};
export function lessons(grade: Grade, skill: Skill) {
  return units[grade][skills.indexOf(skill)].map((key) =>
    grade === 7 ? key : 'lh' + grade + '-matematicas-' + key,
  );
}
export const related = (grade: Grade, id?: string) =>
  skills.find((s) => lessons(grade, s).includes(id ?? ''));
export const stages = {
  entry: 'Punto de partida|Abiapuntua',
  bridge: 'Paso a paso|Urratsez urrats',
  solo: 'Por tu cuenta|Zeure kabuz',
  transfer: 'Otro contexto|Beste egoera bat',
  recall: 'Repaso espaciado|Berrikuspen tartekatua',
  extra: 'Práctica libre|Praktika librea',
};
export type Stage = keyof typeof stages;
export type Issue =
  | 'direction'
  | 'limit'
  | 'unit'
  | 'complement'
  | 'hour'
  | 'duration'
  | 'edge'
  | 'area'
  | 'constant'
  | 'index'
  | 'compare'
  | 'whole'
  | 'reason';
export type Support = { hints: number; errors: number; issue?: Issue };
export type Evidence = { date: string; stage: Stage; independent: boolean; support: Support };
export type Track = {
  count: number;
  independent: number;
  first?: boolean;
  step: Exclude<Stage, 'extra'>;
  due?: string;
  transfer: [number, number];
  recall: [number, number];
  recent: Evidence[];
  pending?: Support & { stage: Stage };
};
export type Journey = Partial<Record<Skill, Track>>;
export const emptyTrack = (): Track => ({
  count: 0,
  independent: 0,
  step: 'entry',
  transfer: [0, 0],
  recall: [0, 0],
  recent: [],
});
export function track(j: Journey | undefined, s: Skill): Track {
  const v = j?.[s];
  return v &&
    Number.isSafeInteger(v.count) &&
    v.count >= 0 &&
    Object.hasOwn(stages, v.step) &&
    Array.isArray(v.recent) &&
    v.recent.every((e) => e?.support && Object.hasOwn(stages, e.stage)) &&
    Array.isArray(v.transfer) &&
    Array.isArray(v.recall) &&
    (!v.pending || Object.hasOwn(stages, v.pending.stage))
    ? v
    : emptyTrack();
}
export const stageFor = (v: Track, today: string): Stage => {
  if (v.due && v.due <= today) return 'recall';
  return v.pending?.stage ?? (v.due ? 'extra' : v.step);
};
export const fresh = (): Support => ({ errors: 0, hints: 0 });
export const clean = (support: Support) => !support.errors && !support.hints;
export function complete(v: Track, stage: Stage, date: string, support: Support): Track {
  const ok = clean(support);
  const recent = [{ stage, date, independent: ok, support }, ...v.recent].slice(0, 8);
  const next: Track = {
    ...v,
    pending: undefined,
    count: v.count + 1,
    independent: v.independent + Number(ok),
    recent,
  };
  if (stage === 'entry') next.first = ok;
  if (stage === 'transfer' || stage === 'recall')
    next[stage] = [v[stage][0] + Number(ok), v[stage][1] + 1];
  // Optional play does not postpone an existing review or award retention.
  if (stage === 'extra') return next;
  next.due = undefined;
  if (stage === 'bridge') next.step = 'solo';
  else if (!ok) next.step = 'bridge';
  else if (stage === 'transfer' || stage === 'recall') {
    next.step = 'recall';
    next.due = shiftDateKey(date, stage === 'transfer' ? 7 : 14);
  } else next.step = 'transfer';
  return next;
}
export type Results = Record<string, { streak: number; due: string; attempts: number }>;
export function recommendation(
  grade: Grade,
  j: Journey | undefined,
  today: string,
  results: Results = {},
  skip: Skill[] = [],
) {
  const keys = Object.keys(results).filter(
    (k) => results[k]?.attempts > 0 && results[k]?.streak === 0,
  );
  return skills
    .map((skill, index) => {
      const v = track(j, skill),
        stage = stageFor(v, today);
      const relatedError = lessons(grade, skill).some((id) =>
        keys.some((k) =>
          grade === 7
            ? k === 'check/' + id || k === 'check/matematicas/' + id
            : k.startsWith(id + '-'),
        ),
      );
      const priority = v.pending
        ? 0
        : stage === 'recall'
          ? 1
          : stage === 'bridge'
            ? 2
            : stage === 'solo'
              ? 3
              : stage === 'transfer'
                ? 4
                : stage === 'entry'
                  ? 5
                  : 6;
      return {
        skill,
        stage,
        relatedError,
        score: (skip.includes(skill) ? 100 : 0) + priority * 10 + (relatedError ? 0 : 2),
        date: v.due ?? '',
        count: v.count,
        index,
      };
    })
    .sort(
      (a, b) =>
        a.score - b.score || a.date.localeCompare(b.date) || a.count - b.count || a.index - b.index,
    )[0];
}
export const dueCount = (j: Journey | undefined, today: string) =>
  skills.filter((s) => (track(j, s).due ?? '9999') <= today).length;
export function phaseLabel(v: Track, today: string) {
  if (v.pending && v.pending.stage === stageFor(v, today)) return 'Continuar|Jarraitu';
  if (v.due && v.due > today) return 'Repasar el ' + v.due + '|Berrikusi ' + v.due;
  return stages[v.step];
}
