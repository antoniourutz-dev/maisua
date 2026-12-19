import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, byKey, lessonById, recordAnswer, empty } from '../../src/utils/learning.ts';
import { pilot, proposal, render } from './pilot.ts';

function permutations<T>(values: readonly T[]): T[][] {
  return values.length ? values.flatMap((first, i) =>
    permutations(values.filter((_, n) => n !== i)).map(rest => [first, ...rest])) : [[]];
}

test('Con piloto apagado no cambia ningún ejercicio seleccionable', () => {
  assert.strictEqual(proposal(false).eligible, bank);
});
test('Versiones únicas, alternativas del mismo formato, una clave y referencias válidas', () => {
  assert.equal(new Set(pilot.map(q => q.key)).size, pilot.length);
  assert.equal(new Set(pilot.map(q => q.legacyKey)).size, pilot.length);
  assert.ok(pilot.filter(q => q.options.some(o => o.linkedLesson)).length >= 3);
  for (const q of pilot) {
    assert.ok(byKey.has(q.legacyKey));
    assert.equal(q.options.length, 4);
    assert.equal(new Set(q.options.map(o => o.label.toLowerCase().normalize('NFC'))).size, 4);
    assert.equal(q.options.filter(o => o.id === q.correct).length, 1);
    assert.equal(new Set(q.options.map(o => o.id)).size, 4);
    assert.equal(byKey.get(q.legacyKey)!.explanation.split(' · ')[0], q.options.find(o => o.id === q.correct)!.label);
    for (const o of q.options) {
      assert.ok(o.feedback.trim());
      if (o.linkedLesson) {
        assert.ok(lessonById.has(o.linkedLesson));
        assert.notEqual(o.linkedLesson, byKey.get(q.legacyKey)!.lesson);
      }
    }
  }
});
test('24 órdenes por pregunta: texto, feedback e índice guardado permanecen unidos', () => {
  const archive = proposal(true).historical;
  for (const q of pilot) {
    const frequencies = [0, 0, 0, 0];
    const archived = archive.get(q.key)!;
    for (const order of permutations([0, 1, 2, 3])) {
      const shown = render(q, order);
      frequencies[shown.findIndex(o => o.id === q.correct)]++;
      for (const option of shown) {
        assert.equal(archived.options[option.canonicalIndex], option.label);
        assert.equal(q.options[option.canonicalIndex].feedback, option.feedback);
        assert.equal(option.id === q.correct, option.canonicalIndex === archived.correctIndex);
      }
    }
    assert.deepEqual(frequencies, [6, 6, 6, 6]);
  }
});
test('Activación simulada, sin reinterpretar aciertos ni errores históricos', () => {
  const active = proposal(true);
  assert.equal(active.eligible.length, bank.length);
  assert.equal(active.historical.size, bank.length + pilot.length);
  for (const q of pilot) {
    const legacy = byKey.get(q.legacyKey)!;
    assert.strictEqual(active.historical.get(q.legacyKey), legacy);
    assert.ok(!active.eligible.includes(legacy));
    assert.equal(active.eligible.filter(item => item.key === q.key).length, 1);
    for (const picked of [legacy.correctIndex, (legacy.correctIndex + 1) % legacy.options.length]) {
      const synthetic = recordAnswer(empty, q.legacyKey, picked, '2026-01-01');
      const stored = JSON.parse(JSON.stringify(synthetic)).results;
      assert.equal(active.historical.get(q.legacyKey)!.options[stored[q.legacyKey].picked], legacy.options[picked]);
      assert.equal(stored[q.legacyKey].hits, Number(picked === legacy.correctIndex));
      assert.equal(stored[q.key], undefined);
    }
  }
});
