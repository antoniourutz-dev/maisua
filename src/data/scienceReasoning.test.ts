import test from 'node:test';
import assert from 'node:assert/strict';
import { sciencePractice } from './scienceReasoning';
import { SCIENCE_CONTENT } from './subjectMathAndScience';
import { getLessonEnrichment } from './subjectLessonsIndex';
import { byKey, empty, recordAnswer } from '../utils/learning';
import { scienceLabs } from '../components/ScienceEvidenceLab';

test('Science adds two distinct 12-item trails and preserves the six original practice IDs', () => {
  const keys = new Set(sciencePractice.map(q => q.id));
  assert.equal(keys.size, 24);
  assert.equal(SCIENCE_CONTENT.practices.length, 6);
  assert.deepEqual(SCIENCE_CONTENT.practices.filter(q => !keys.has(q.id)).map(q => q.id), [
    'sci-p1', 'sci-p2', 'sci-p3', 'sci-p4', 'sci-p5', 'sci-p6',
  ]);
  assert.equal(SCIENCE_CONTENT.quiz.length, 8);
  for (const id of ['sci-t2', 'sci-t3'] as const) {
    const items = sciencePractice.filter(q => q.topicId === id);
    assert.equal(items.length, 12);
    assert.ok(new Set(items.map(q => q.skill)).size >= 7);
    assert.ok(getLessonEnrichment(id)!.sections.length >= 4);
    for (const q of items) {
      assert.equal(new Set(q.options).size, 3);
      assert.ok(q.context && q.explanation && q.languageHelp && q.criterion);
      const key = 'science/practice/' + q.id;
      assert.equal(byKey.get(key)?.lesson, id);
      for (const index of [0, 1, 2]) {
        const { results } = recordAnswer(empty, key, index, '2026-01-01');
        assert.equal(results[key].hits, Number(index === q.correctIndex));
        assert.equal(results[key].picked, index);
      }
    }
  }
});

test('Model data support distinct outcomes and have readings for every axis value', () => {
  for (const lab of Object.values(scienceLabs)) {
    assert.equal(lab.scenes.length, 2);
    assert.notEqual(lab.scenes[0].correct, lab.scenes[1].correct);
    for (const scene of lab.scenes) {
      assert.equal(scene.readings.length, lab.keys.length);
      for (const readings of scene.readings) {
        assert.equal(readings.length, lab.times.length);
        assert.ok(readings.every(n => n >= lab.ticks[0] && n <= lab.ticks.at(-1)!));
      }
    }
  }
  const heating = scienceLabs['sci-t2'].scenes;
  assert.deepEqual(heating.map(s => s.readings[0].slice(1, 3)), [[0, 0], [20, 30]]);
  const motion = scienceLabs['sci-t3'].scenes;
  assert.deepEqual(motion.map(s => s.readings.map(line => line.at(-1)! / 20)), [[2, 2], [1.5, 2]]);
});
