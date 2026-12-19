import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readWeeklyAnswers, weeklyChallenge } from './weeklyChallenge';

test('La rotación cambia el lunes en Madrid, incluso cuando aún es domingo UTC', () => {
  const before = weeklyChallenge(new Date('2026-12-27T22:59:59Z'));
  const after = weeklyChallenge(new Date('2026-12-27T23:00:00Z'));
  assert.equal(before.title, 'Euskara');
  assert.equal(before.monday, '2026-12-21');
  assert.equal(after.title, 'Natur Zientziak');
  assert.equal(after.monday, '2026-12-28');
  assert.deepEqual(after, weeklyChallenge(new Date('2026-12-30T12:00:00Z')));
});

test('Cuatro semanas sin ítems repetidos ni posición correcta fija; índices canónicos intactos', () => {
  const ids = new Set<string>();
  for (const date of ['2026-12-21', '2026-12-28', '2027-01-04', '2027-01-11']) {
    const { questions } = weeklyChallenge(new Date(date));
    assert.equal(questions.length, 5);
    assert.deepEqual(new Set(questions.map((q) => q.order.indexOf(q.correctIndex))), new Set([0, 1, 2, 3]));
    for (const q of questions) {
      assert(!ids.has(q.id));
      assert.deepEqual([...q.order].sort(), [0, 1, 2, 3]);
      assert(q.explanation);
      ids.add(q.id);
    }
  }
  assert.equal(ids.size, 20);
});

test('Conserva primera respuesta y última, e ignora datos inválidos u otros retos', () => {
  const plan = weeklyChallenge(new Date('2026-12-21'));
  const id = plan.questions[0].id;
  assert.deepEqual(readWeeklyAnswers(JSON.stringify({
    [id]: { first: 3, latest: 0 },
    'not-in-plan': { first: 0, latest: 0 },
    [plan.questions[1].id]: { first: 9, latest: 0 },
  }), plan), { [id]: { first: 3, latest: 0 } });
  assert.deepEqual(readWeeklyAnswers('invalido', plan), {});
});
