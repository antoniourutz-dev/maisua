import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bank,
  byKey,
  dueQuestions,
  empty,
  lessons,
  lessonById,
  makeSession,
  recordAnswer,
} from './learning';
import { projects, terms } from '../data/projects';
import { getSearchIndex } from './searchEngine';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { shiftDateKey } from './studioEngine';

const day = '2026-12-31';
const q = bank[0];
test('Cada pregunta de repaso tiene identificador, opciones distintas, respuesta y explicación', () => {
  assert.equal(bank.length, byKey.size);
  assert.ok(bank.length >= 293);
  for (const item of bank) {
    assert.ok(item.prompt.trim() && item.explanation.trim(), item.key);
    assert.ok(item.options[item.correctIndex]?.trim(), item.key);
    assert.equal(new Set(item.options).size, item.options.length, item.key);
    if (item.lesson) assert.equal(lessonById.get(item.lesson)?.subject, item.subject);
  }
});
test('Espaciado por días naturales, límite de 30 días y reinicio tras un error', () => {
  let state = empty,
    date = day;
  for (const interval of [1, 3, 7, 14, 30, 30]) {
    state = recordAnswer(state, q.key, q.correctIndex, date);
    const due = shiftDateKey(date, interval);
    assert.equal(state.results[q.key].due, due);
    assert.equal(dueQuestions(state.results, date).length, 0);
    assert.equal(dueQuestions(state.results, due)[0].key, q.key);
    state = recordAnswer(state, q.key, q.correctIndex, date);
    assert.equal(state.results[q.key].due, due);
    date = due;
  }
  state = recordAnswer(state, q.key, (q.correctIndex + 1) % q.options.length, date);
  assert.equal(state.results[q.key].streak, 0);
  assert.equal(state.results[q.key].due, date);
  assert.equal(state.results[q.key].hits, 12);
  assert.equal(state.results[q.key].attempts, 13);
});
test('Los valores desconocidos no cambian el historial', () => {
  assert.equal(recordAnswer(empty, '?', 0, day), empty);
  for (const n of [-1, 0.5, q.options.length, NaN])
    assert.equal(recordAnswer(empty, q.key, n, day), empty);
});
test('El repaso comienza por los fallos, filtra por materia y no repite preguntas', () => {
  const item = bank.at(-1)!;
  const s = recordAnswer(empty, item.key, (item.correctIndex + 1) % item.options.length, day);
  const items = makeSession(s.results, day, 10);
  assert.equal(items[0].key, item.key);
  assert.equal(new Set(items.map((x) => x.key)).size, 10);
  assert.equal(makeSession(s.results, day, 5, undefined, true).length, 1);
  assert.equal(makeSession(s.results, day, 5, 'lengua', true).length, 0);
  for (const c of ALL_SUBJECTS_CATALOG) {
    const session = makeSession({}, day, 5, c.id);
    assert.equal(session.length, 5);
    assert.ok(session.every((x) => x.subject === c.id));
  }
  assert.equal(new Set(makeSession({}, day, 13).map((x) => x.subject)).size, 13);
});
test('Hay una actividad bilingüe vinculada a cada lección y ocho proyectos por trimestre', () => {
  assert.equal(lessonById.size, 56);
  assert.deepEqual(
    terms.map((ids) => ids.length),
    [8, 8, 8],
  );
  assert.equal(new Set(terms.flat()).size, projects.length);
  assert.deepEqual(new Set(terms.flat()), new Set(projects.map((p) => p.id)));
  assert.deepEqual(new Set(projects.flatMap((p) => p.lessons)), new Set(lessons.map((l) => l.id)));
  for (const p of projects)
    for (const b of [p.es, p.eu]) {
      assert.equal(b.criteria.length, 3);
      for (const text of [b.title, b.task, b.model, b.hint, ...b.criteria]) assert.ok(text.trim(), p.id);
    }
});
test('Los resultados llevan a la lección o al proyecto que se ha encontrado', () => {
  const docs = getSearchIndex();
  for (const l of lessons.filter((l) => l.subject !== 'lengua')) {
    const found = docs.find((doc) => doc.id === 'subj-th-' + l.id);
    assert.equal(found?.anchor, l.id);
    assert.equal(found?.targetSubjectId, l.subject);
  }
  for (const p of projects)
    assert.ok(docs.some((d) => d.targetView === 'projects' && d.anchor === p.id));
  assert.ok(docs.filter((d) => d.id.startsWith('th-')).every((d) => d.anchor));
});
test('Dos sesiones mixtas sucesivas dan prioridad a materias aún no practicadas', () => {
  const first = makeSession({}, day, 5);
  const next = first.reduce((s, item) => recordAnswer(s, item.key, item.correctIndex, day), empty);
  const second = makeSession(next.results, day, 5);
  assert.equal(new Set([...first, ...second].map((x) => x.subject)).size, 10);
});

test('P0: comprobaciones de lección aisladas por materia y de los intentos de Repaso', async () => {
  const { quickCheckKey, recordQuickCheck } = await import('./learning');
  const firsts = (['matematicas', 'euskara', 'natur-zientziak', 'english'] as const).map((id) =>
    bank.find((q) => q.subject === id && q.key.startsWith('check/'))!);
  assert.ok(firsts.every(Boolean));
  const [math, ...other] = firsts;
  let state = recordQuickCheck(empty, math.subject, math.lesson!, math.correctIndex, day);
  state = JSON.parse(JSON.stringify(state));
  assert.equal(state.quickChecks?.[math.key], math.correctIndex);
  for (const q of other) {
    assert.equal(state.quickChecks?.[q.key], undefined);
    assert.equal(state.results[q.key], undefined);
    assert.notEqual(quickCheckKey(q.subject, math.lesson!), math.key);
  }
  state = recordAnswer(state, other[0].key, other[0].correctIndex, day);
  assert.equal(state.quickChecks?.[other[0].key], undefined);
  assert.equal(recordQuickCheck(state, other[0].subject, math.lesson!, 0, day), state);
});

test('P0: migración conserva intentos y trabajos sin contar las rachas ni respuestas antiguas como nuevas', async () => {
  const { migrateReviewHistory } = await import('./learning');
  const result = { picked: q.correctIndex, hits: 8, attempts: 12, streak: 6, due: '2027-01-30' };
  const old = { ...empty, reviewHistoryVersion: undefined, notes: { lesson: 'nota' },
    work: { project: { text: 'proyecto', checks: [true], done: true } },
    results: { [q.key]: result, 'check/undefined': result, 'check/mat-t1': result } };
  const state = migrateReviewHistory(old, day);
  assert.deepEqual(state.legacyQuickChecks, { 'check/undefined': result, 'check/mat-t1': result });
  assert.deepEqual(Object.keys(state.results), [q.key]);
  assert.equal(state.results[q.key].streak, 0);
  assert.equal(state.results[q.key].due, day);
  assert.equal(state.results[q.key].lastBeforeOptionCorrection, true);
  assert.deepEqual(state.results[q.key].beforeOptionCorrection, { hits: 8, attempts: 12 });
  assert.equal(state.notes, old.notes);
  assert.equal(state.work, old.work);
  const next = recordAnswer(state, q.key, q.correctIndex, day);
  assert.equal(next.results[q.key].streak, 1);
  assert.equal(next.results[q.key].hits - next.results[q.key].beforeOptionCorrection!.hits, 1);
  assert.equal(migrateReviewHistory(next, day), next);
});
