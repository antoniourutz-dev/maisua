import { problem, variants } from './numbers';
import test from 'node:test';
import assert from 'node:assert/strict';
import { subjects, tr } from './course';
import {
  lessonsFor,
  activities,
  localQuestion,
  mark,
  nextLesson,
  progress,
  reviewQueue,
  termCheck,
  initial,
} from './engine';
import { projectsFor, projectLessons } from './projects';
import { presentOptions } from '../utils/optionOrder';

for (const grade of [3, 4] as const) {
  const lessons = lessonsFor(grade);
  const bank = lessons.flatMap(activities);
  test(
    'LH ' + grade + ' · siete áreas, tres trimestres equilibrados y actividades completas ES/EU',
    () => {
      assert.equal(lessons.length, 96);
      assert.equal(subjects.length, 7);
      assert.equal(new Set(lessons.map((l) => l.slug)).size, 96);
      for (const subject of subjects) {
        assert.deepEqual(
          lessons.filter((l) => l.subject === subject).map((l) => l.term),
          [1, 2, 3].flatMap((term) =>
            Array(['matematicas', 'natur-zientziak'].includes(subject) ? 6 : 4).fill(term),
          ),
        );
      }
      for (const lang of ['es', 'eu'] as const) {
        for (const l of lessons) {
          for (const text of [l.title, l.example, l.guide, l.order, l.create]) {
            assert.ok(tr(text, lang).trim().length > 0, l.id);
            assert.ok(text.split('|').length <= 2, l.id);
          }
        }
        for (const a of bank) {
          const q = localQuestion(a, lang);
          assert.ok(q.options.length >= 3 && q.options.every((o) => o.trim()), a.id);
          assert.equal(new Set(q.options).size, q.options.length, a.id);
          assert.ok(q.explanation && q.prompt && q.context);
          if (!a.sort) assert.ok(q.options[q.correctIndex]);
        }
      }
      const opts = presentOptions(bank, 12345);
      const counts = [0, 0, 0];
      bank.forEach((a, i) => {
        if (!a.sort) counts[opts[i].findIndex((o) => o.originalIndex === a.correctIndex)]++;
      });
      assert.deepEqual(counts, [64, 64, 64]);
    },
  );
  test(
    'LH ' + grade + ' · enlaces trimestrales entre tareas y recursos, sin referencias rotas',
    () => {
      const ps = projectsFor(grade);
      assert.deepEqual(
        ps.map((p) => p.term),
        [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3],
      );
      for (const p of ps) {
        assert.equal(p.steps.length, 3);
        const links = projectLessons[grade][p.index - 1];
        assert.equal(links.length, 3);
        for (const slug of links)
          assert.ok(
            lessons.some((l) => l.slug === slug),
            slug,
          );
      }
    },
  );
}
test('576 actividades diferenciadas y aprendizaje separado por curso', () => {
  const all = [...lessonsFor(3), ...lessonsFor(4)];
  assert.equal(new Set(all.flatMap(activities).map((a) => a.id)).size, 576);
  const r = activities(all[0]).reduce(
    (results, a) => mark(results, a.id, 0, true, '2026-03-01', false),
    {},
  );
  assert.equal(progress(all[0], r), 3);
  for (const l of all.slice(1)) assert.equal(progress(l, r), 0);
  assert.notEqual(
    nextLesson(lessonsFor(3), { ...initial, results: r, recent: [all[0].id] }).id,
    all[0].id,
  );
});
test('Ayuda y errores no dan estrella al repetir. El repaso prioriza el error y respeta el intervalo.', () => {
  const bank = lessonsFor(3).flatMap(activities);
  const [a, b, c] = bank.map((q) => q.id);
  const day = '2026-03-10';
  let result = mark({}, a, 0, true, day, true);
  result = mark(result, b, 1, false, day, false);
  result = mark(result, c, -1, true, day, false);
  assert.deepEqual(
    reviewQueue(bank, result, day).map((q) => q.id),
    [b],
  );
  result = mark(result, b, 0, true, day, false);
  result = mark(result, a, 0, true, day, false);
  assert.deepEqual(Object.values(result).filter((x) => x.first).length, 1);
  assert.equal(result[a].streak, 1);
  result = mark(result, b, 0, true, '2026-03-11', false);
  assert.equal(result[b].due, '2026-03-14');
});
test('Cada prueba de ciclo usa 14 unidades distintas y dos actividades por área', () => {
  for (const grade of [3, 4] as const)
    for (let n = 0; n < 4; n++) {
      const questions = termCheck(lessonsFor(grade), n);
      assert.equal(new Set(questions.map((a) => a.lesson.id)).size, 14);
      assert.ok(questions.every((x) => !n || x.lesson.term === n));
      for (const id of subjects)
        assert.equal(questions.filter((x) => x.lesson.subject === id).length, 2);
    }
});

test('Cada unidad matemática admite ocho problemas numéricos distintos y completos en ambos idiomas', () => {
  let count = 0;
  for (const g of [3, 4] as const)
    for (const l of lessonsFor(g).filter((l) => l.subject === 'matematicas')) {
      for (const lang of ['es', 'eu'] as const) {
        const seen = new Set<string>();
        for (let j = 0; j < variants; j++) {
          const { prompt, answer, work } = problem(l.slug, j);
          const q = tr(prompt, lang);
          assert.match(q, /\d/, l.id);
          assert.doesNotMatch(q + work, /NaN|undefined/);
          assert.ok(Number.isInteger(answer) && answer >= 0 && answer < 100000);
          assert.ok(work.length);
          seen.add(q);
        }
        assert.equal(seen.size, variants, l.id + ' ' + lang);
      }
      count += variants;
    }
  assert.equal(count, 288);
  assert.equal(problem('time', 0).answer, 12);
  assert.equal(problem('duration', 0).answer, 72);
  assert.equal(problem('canje', 0).answer, 171);
  assert.equal(problem('fractions', 7).answer, 80);
});

test('El itinerario agota cada trimestre aunque las áreas tengan distinta longitud', () => {
  const units = lessonsFor(3);
  const completed = units
    .filter((l) => l.number <= 4)
    .flatMap(activities)
    .reduce((r, q) => mark(r, q.id, 0, true, '2026-02-01', false), {});
  const next = nextLesson(units, { ...initial, results: completed });
  assert.equal(next.term, 1);
  assert.equal(next.number, 5);
});
