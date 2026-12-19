import test from 'node:test';
import assert from 'node:assert/strict';
import { EUSKARA_CONTENT } from './subjectEuskaraAndNatur';
import { getLessonEnrichment } from './subjectLessonsIndex';
import { bank } from '../utils/learning';

const sections = ['eus-t2', 'eus-t3'] as const;
const cards = EUSKARA_CONTENT.practices.filter(q => /^eus-t(?:2-vivo|3-pack)-/.test(q.id));
const words = (s: string) => s.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length ?? 0;
const strings = (value: unknown): string => typeof value === 'string'
  ? value
  : value && typeof value === 'object'
    ? Object.values(value).map(strings).join(' ')
    : '';

test('Euskara: 40 nuevas actividades integradas sin desplazar las seis prácticas existentes', () => {
  assert.equal(cards.length, 40);
  assert.equal(new Set(cards.map(q => q.id)).size, 40);
  assert.equal(new Set(cards.map(q => q.prompt)).size, 40);
  for (let i = 1; i <= 6; i++) assert.ok(EUSKARA_CONTENT.practices.some(q => q.id === 'eus-p' + i));
  for (const id of sections) {
    const topicCards = cards.filter(q => q.id.startsWith(id + '-'));
    assert.equal(topicCards.length, 20);
    const correctCounts = [0, 0, 0, 0];
    for (const q of topicCards) {
      assert.equal(q.topicId, id);
      assert.equal(q.options.length, 4);
      assert.equal(new Set(q.options.map(s => s.trim().normalize('NFC'))).size, 4);
      assert.ok(q.options[q.correctIndex]);
      assert.ok(q.hint && q.explanation && q.prompt);
      assert.doesNotMatch(q.explanation, /(?:\b(?:aukera|opción)\s+[ABCD]\b|erantzun zuzena [ABCD]\b)/i);
      correctCounts[q.correctIndex]++;
      const shared = bank.find(qb => qb.key === 'euskara/practice/' + q.id);
      assert.equal(shared?.correctIndex, q.correctIndex);
      assert.deepEqual(shared?.options, q.options);
    }
    assert.ok(correctCounts.every(n => n >= 3 && n <= 7));
  }
});

test('dos temas ampliados con práctica guiada y al menos la mediana de la base medida', () => {
  for (const id of sections) {
    const { topicId, sections: lessonSections, ...content } = getLessonEnrichment(id)!;
    assert.equal(topicId, id);
    assert.ok(lessonSections.length >= 4);
    assert.ok(words(strings({ ...content, sections: lessonSections })) >= 660);
  }
});
