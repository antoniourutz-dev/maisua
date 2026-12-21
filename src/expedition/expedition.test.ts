import { forms, sheet, tally } from './sheets';
import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonById } from '../utils/learning';
import { lessonsFor } from '../primary/engine';
import {
  complete,
  dueCount,
  emptyTrack,
  fresh,
  lessons,
  recommendation,
  related,
  skills,
  stageFor,
  stages,
  track,
  type Grade,
  type Stage,
} from './path';
import { createTask, sum } from './tasks';
import { extension } from './extension';

const grades = [3, 4, 7] as const;
const phases = Object.keys(stages) as Stage[];
const date = '2026-12-27';
function endpoints(moves: number[], start: number, n: number) {
  let set = new Set([start]);
  for (let k = 0; k < n; k++) set = new Set([...set].flatMap((x) => moves.map((j) => x + j)));
  return set;
}
for (const grade of grades) {
  test('Enlaces de ida y vuelta a todas las unidades matemáticas · ' + grade, () => {
    const ids =
      grade === 7
        ? [...lessonById.values()].filter((l) => l.subject === 'matematicas').map((l) => l.id)
        : lessonsFor(grade)
            .filter((l) => l.subject === 'matematicas')
            .map((l) => l.id);
    assert.equal(ids.length, grade === 7 ? 5 : 18);
    const linked = skills.flatMap((s) => lessons(grade, s));
    assert.deepEqual(new Set(linked), new Set(ids));
    for (const id of ids) assert.ok(related(grade, id));
  });
  test(
    'Soluciones alcanzables y paridad ES/EU en 100 rondas de cada estación y fase · ' + grade,
    () => {
      for (const skill of skills)
        for (const mode of phases)
          for (let i = 0; i < 100; i++) {
            const q = createTask(grade, skill, i, mode, 'es'),
              eu = createTask(grade, skill, i, mode, 'eu');
            assert.notEqual(q.prompt, eu.prompt);
            for (const other of [q, eu]) {
              assert.ok(other.check(other.initial), 'Nunca se acepta el tablero sin actuar');
              assert.equal(other.check(q.solution), undefined);
              assert.ok(!other.prompt.includes('undefined'));
              assert.equal(new Set(other.options).size, 3);
              assert.equal(other.correct, q.correct);
              assert.deepEqual(other.solution, q.solution);
            }
            if (skill === 'line') {
              const moves = [q.b, q.c, -q.b, -q.c],
                goal = q.a + sum(q.solution);
              assert.ok(q.solution.every((x) => moves.includes(x)));
              assert.ok(endpoints(moves, q.a, q.max).has(goal));
              for (let d = 0; d < q.max; d++) assert.ok(!endpoints(moves, q.a, d).has(goal));
            } else
              for (const value of q.solution) {
                assert.ok(
                  Number.isInteger(value) &&
                    value >= q.min &&
                    value <= q.max &&
                    (value - q.min) % q.step === 0,
                );
              }
            if (mode === 'transfer' || mode === 'recall') {
              const answer = extension(q, q.solution, (s) => s.split('|')[0]).answer;
              assert.ok(Number.isInteger(answer) && answer > 0);
            }
          }
    },
  );
  test(
    'Todos los rectángulos y repartos permitidos, incluidas soluciones alternativas · ' + grade,
    () => {
      for (const mode of phases)
        for (let i = 0; i < 60; i++) {
          const other =
            mode === 'transfer' || mode === 'recall' || (mode === 'extra' && i % 2 === 1);
          const plot = createTask(grade, 'plot', i, mode, 'es');
          const { a, b } = plot;
          for (let x = 1; x <= 8; x++)
            for (let y = 1; y <= 8; y++) {
              const valid =
                grade === 3 ? x === a && y === b : (x === a && y === b) || (x === b && y === a);
              assert.equal(!plot.check([x, y]), valid);
            }
          const w = createTask(grade, 'wheel', i, mode, 'es');
          for (let stars = 0; stars <= w.a; stars++) {
            const dots = w.a - stars;
            const expected =
              grade === 3
                ? stars > 0 && dots > 0 && (other ? stars < dots : stars > dots)
                : grade === 4
                  ? stars === dots
                  : (other ? dots : stars) * w.b === w.a * w.c;
            assert.equal(!w.check([stars]), expected);
          }
          const q = createTask(grade, 'share', i, mode, 'es');
          for (let x = 0; x <= q.a; x++)
            assert.equal(!q.check([x]), (other ? q.a - x : x) * q.b === q.a * q.c);
          const rail = createTask(grade, 'rail', i, mode, 'es');
          assert.equal(rail.solution[0] - rail.initial[0], (other ? -1 : 1) * rail.b);
          const pattern = createTask(grade, 'pattern', i, mode, 'es');
          assert.equal(
            pattern.solution[0],
            other && grade !== 3 ? pattern.c : pattern.c * pattern.a + pattern.b,
          );
        }
    },
  );
}
test('El error, la pista y el modelo exigen otra prueba independiente antes del cambio de contexto', () => {
  for (const support of [
    { errors: 1, hints: 0 },
    { errors: 0, hints: 1 },
    { errors: 2, hints: 3 },
  ]) {
    const assisted = complete(emptyTrack(), 'entry', date, support);
    assert.equal(assisted.first, false);
    assert.equal(assisted.independent, 0);
    assert.equal(assisted.step, 'bridge');
    const again = complete(assisted, 'bridge', date, fresh());
    assert.equal(again.step, 'solo');
    assert.equal(again.due, undefined);
    const alone = complete(again, 'solo', date, fresh());
    assert.equal(alone.step, 'transfer');
    assert.equal(alone.first, false);
    const failed = complete(alone, 'transfer', date, support);
    assert.deepEqual(failed.transfer, [0, 1]);
    assert.equal(failed.due, undefined);
    assert.equal(failed.step, 'bridge');
  }
});
function ready() {
  const start = complete(emptyTrack(), 'entry', date, fresh());
  return complete(start, 'transfer', date, fresh());
}
test('La práctica libre no adelanta el recuerdo y no contamina su evidencia', () => {
  const before = ready();
  assert.equal(before.due, '2027-01-03');
  assert.equal(stageFor(before, '2027-01-02'), 'extra');
  const extra = complete(before, 'extra', '2027-01-02', fresh());
  assert.equal(extra.due, before.due);
  assert.deepEqual(extra.recall, [0, 0]);
  assert.equal(
    stageFor({ ...extra, pending: { ...fresh(), stage: 'extra', hints: 1 } }, '2027-01-03'),
    'recall',
  );
  const spaced = complete(extra, 'recall', '2027-01-03', fresh());
  assert.deepEqual(spaced.recall, [1, 1]);
  assert.equal(spaced.due, '2027-01-17');
  const failure = complete(spaced, 'recall', '2027-01-17', { errors: 1, hints: 0 });
  assert.deepEqual(failure.recall, [1, 2]);
  assert.deepEqual(spaced.recall, [1, 1]);
  assert.equal(failure.step, 'bridge');
  assert.equal(failure.due, undefined);
});
test('La ruta usa los errores del curso, los pendientes y las fechas sin premiar visitas', () => {
  for (const grade of grades) {
    const id = lessons(grade, 'share')[0];
    const key = grade === 7 ? 'check/matematicas/' + id : id + '-q1';
    const r = { [key]: { streak: 0, due: date, attempts: 1 } };
    assert.equal(recommendation(grade, {}, date, r).skill, 'share');
    assert.equal(recommendation(grade, { rail: ready() }, '2027-01-03', r).skill, 'rail');
    assert.equal(dueCount({ rail: ready() }, date), 0);
    assert.equal(dueCount({ rail: ready() }, '2027-01-03'), 1);
    const pending = { ...emptyTrack(), pending: { stage: 'entry' as Stage, errors: 1, hints: 0 } };
    assert.equal(recommendation(grade, { wheel: pending }, date, r).skill, 'wheel');
    assert.equal(recommendation(grade, { wheel: pending }, date, r, ['wheel']).skill, 'share');
  }
  assert.deepEqual(track({ line: { count: 5 } as any }, 'line'), emptyTrack());
});

test('Tres fichas fuera del juego por curso, con pauta bilingüe y datos diferentes', () => {
  for (const g of grades)
    for (const s of skills) {
      const items = forms.map((f) => sheet(g, f, s));
      assert.equal(new Set(items.map((item) => item.prompt)).size, 3);
      for (const { prompt, answer } of items) {
        assert.equal(prompt.split('|').length, 2);
        assert.ok(answer && !/NaN|undefined/.test(answer + prompt));
      }
    }
});
test('Un recuento vacío, incompleto o imposible no se confunde con un resultado de cero', () => {
  const empty = { assessed: '', alone: '', guided: '' };
  assert.equal(tally(empty).state, 'empty');
  assert.equal(tally({ ...empty, assessed: '4' }).state, 'incomplete');
  assert.equal(tally({ assessed: '2', alone: '2', guided: '1' }).state, 'invalid');
  assert.equal(tally({ assessed: '0', alone: '0', guided: '0' }).state, 'invalid');
  assert.deepEqual(tally({ assessed: '12', alone: '8', guided: '3' }), {
    state: 'ok',
    total: 12,
    alone: 8,
    guided: 3,
    pending: 1,
    rate: 67,
  });
});
