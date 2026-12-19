import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FARO_SCALES, evaluateFaroChoice, evaluateFaroMeasure, faroExperimentRow, faroRouteContent,
} from './faroRouteContent';
import { projects } from './projects';

test('La fila del mapa y de la tabla comparte una conversión única en las 20 posiciones', () => {
  for (const scale of FARO_SCALES) for (let mapCm = 1; mapCm <= 5; mapCm++) {
    const row = faroExperimentRow(scale, mapCm);
    assert.equal(row.realM, row.realCm / 100);
    assert.equal(row.realM, mapCm * row.metresPerMapCm);
  }
  assert.equal(faroExperimentRow(20_000, 3).realM, 600);
  assert.throws(() => faroExperimentRow(20_000, 0), RangeError);
});

test('Primer intento y repaso distintos: coma decimal, unidad y justificación separadas', () => {
  const { check, review } = faroRouteContent;
  assert.notEqual(check.id, review.id);
  assert.deepEqual([check.value, review.value], [750 / 100, 1_200 / 300 * 2]);
  const [yes, badUnit, badReason] = [
    evaluateFaroMeasure(check, '7,5', 'cm', 'same-units'),
    evaluateFaroMeasure(check, '7.5', 'm', 'same-units'),
    evaluateFaroMeasure(check, '7.5', 'cm', 'wrong-way'),
  ];
  assert.deepEqual([yes?.valueCorrect, yes?.reasonCorrect], [true, true]);
  assert.deepEqual([badUnit?.valueCorrect, badUnit?.reasonCorrect], [false, true]);
  assert.deepEqual([badReason?.valueCorrect, badReason?.reasonCorrect], [true, false]);
  assert.equal(evaluateFaroMeasure(check, '', 'cm', 'same-units'), undefined);
  assert.equal(evaluateFaroMeasure(check, '0x7', 'cm', 'same-units'), undefined);
  assert.equal(evaluateFaroMeasure(check, '7.5', 'cm', ''), undefined);
  assert.equal(evaluateFaroMeasure(review, '8', 'cm', 'four-bars')?.valueCorrect, true);
});

test('Juego y justificación no tienen una posición correcta fija ni enunciados idénticos', () => {
  const { game, check, review } = faroRouteContent;
  const all = [...game, check.reasoning, review.reasoning];
  assert.equal(new Set(all.map(item => item.id)).size, all.length);
  assert.equal(new Set(game.map(q => q.options.findIndex(o => o.id === q.correct))).size, 3);
  assert.ok(projects.some(p => p.id === faroRouteContent.projectId && p.lessons.includes('mat-t2')));
  for (const item of all) {
    assert.equal(item.options.filter(o => o.id === item.correct).length, 1);
    assert.equal(new Set(item.options.map(o => o.id)).size, item.options.length);
    assert.equal(evaluateFaroChoice(item, ''), undefined);
    for (const o of item.options) {
      const result = evaluateFaroChoice(item, o.id);
      assert.equal(result?.correct, o.id === item.correct);
      assert.ok(result?.feedback.es && result.feedback.eu);
    }
  }
});
