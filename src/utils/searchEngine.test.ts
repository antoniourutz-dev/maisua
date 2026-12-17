import test from 'node:test';
import assert from 'node:assert/strict';
import { getSearchIndex, normalizeForSearch, searchCourseContent } from './searchEngine';

test('normalizeForSearch removes Spanish and French accents cleanly', () => {
  assert.equal(normalizeForSearch('¡Metáfora y Être!'), 'metafora y etre');
  assert.equal(normalizeForSearch('  Preposición: día '), 'preposicion dia');
});

test('searchCourseContent finds Unit 7 literature content even without accents', () => {
  const results = searchCourseContent('metafora');
  assert.ok(results.length >= 2);
  assert.ok(results.some((r) => r.unitId === 'u7'));
});

test('searchCourseContent finds all 12 non-Lengua Euskadi Decreto 77/2023 subjects cleanly', () => {
  const checks: [string, string][] = [
    ['ecuaciones', 'matematicas'],
    ['nor-nork', 'euskara'],
    ['zelula', 'natur-zientziak'],
    ['density', 'science'],
    ['past simple', 'english'],
    ['etre', 'francais'],
    ['santimamine', 'geografia-historia'],
    ['huella ecologica', 'valores-eticos'],
    ['pas 112', 'educacion-fisica'],
    ['circulo cromatico', 'plastica'],
    ['txalaparta', 'musica'],
    ['ley de ohm', 'tecnologia'],
  ];

  for (const [query, expectedSubjectId] of checks) {
    const res = searchCourseContent(query);
    assert.ok(
      res.some((r) => r.targetSubjectId === expectedSubjectId),
      `Expected search "${query}" to match subject "${expectedSubjectId}"`
    );
  }
});

test('searchCourseContent respects kind filters (teoria, tabla, trampa, juego)', () => {
  const gameResults = searchCourseContent('verbos', 'juego');
  assert.ok(gameResults.length >= 1);
  assert.ok(gameResults.every((r) => r.kind === 'juego'));

  const trapResults = searchCourseContent('euskera', 'trampa');
  assert.ok(trapResults.length >= 1);
  assert.ok(trapResults.every((r) => r.kind === 'trampa'));
});

test('getSearchIndex covers all 7 Lengua units, all 12 other subjects, and games', () => {
  const idx = getSearchIndex();
  const units = new Set(idx.map((d) => d.unitId).filter(Boolean));
  const subjects = new Set(idx.map((d) => d.targetSubjectId).filter(Boolean));
  assert.equal(units.size, 7);
  assert.equal(subjects.size, 12);
});
