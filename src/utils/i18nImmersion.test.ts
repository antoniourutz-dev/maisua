import test from 'node:test';
import assert from 'node:assert/strict';
import { getImmersionStrings, getLocalizedEuskadiGrade } from './i18nImmersion.ts';
import type { SubjectLanguage } from '../types/subjects.ts';

const ALL_LANGS: SubjectLanguage[] = ['castellano', 'euskera', 'english', 'francais'];

test('getImmersionStrings provides complete non-empty localized dictionaries for all 4 languages', () => {
  for (const lang of ALL_LANGS) {
    const t = getImmersionStrings(lang);
    assert.ok(t.tabs['mapa-mental'].label.length > 0);
    assert.ok(t.tabs.laboratorio.label.length > 0);
    assert.ok(t.tabs.teoria.label.length > 0);
    assert.ok(t.tabs.flashcards.label.length > 0);
    assert.ok(t.tabs.practica.label.length > 0);
    assert.ok(t.tabs.reto.label.length > 0);
    assert.ok(t.trueBtn.length > 0);
    assert.ok(t.trapBtn.length > 0);
    assert.ok(t.submitExamBtn.length > 0);
  }
});

test('non-Spanish dictionaries do not leak core Spanish UI labels', () => {
  const eu = getImmersionStrings('euskera');
  assert.equal(eu.tabs.teoria.label, '1. Ikasgai Osoak');
  assert.equal(eu.tabs['mapa-mental'].label, '2. Mapa Mentala');
  assert.equal(eu.trueBtn, 'Egia da!');
  assert.equal(eu.submitExamBtn, 'Zuzendu Mini-Azterketa');

  const en = getImmersionStrings('english');
  assert.equal(en.tabs.teoria.label, '1. Full Lessons');
  assert.equal(en.tabs['mapa-mental'].label, '2. Mind Map');
  assert.equal(en.trueBtn, 'It is True!');
  assert.equal(en.submitExamBtn, 'Check Mini-Quiz');

  const fr = getImmersionStrings('francais');
  assert.equal(fr.tabs.teoria.label, '1. Leçons Complètes');
  assert.equal(fr.tabs['mapa-mental'].label, '2. Carte Mentale');
  assert.equal(fr.trueBtn, 'C’est Vrai !');
  assert.equal(fr.submitExamBtn, 'Corriger le Mini-Quiz');
});

test('getLocalizedEuskadiGrade maps numeric scores across all 5 Decree 77/2023 bands', () => {
  assert.match(getLocalizedEuskadiGrade('euskera', 9.5).label, /Bikain/);
  assert.match(getLocalizedEuskadiGrade('euskera', 7.5).label, /Oso ongi/);
  assert.match(getLocalizedEuskadiGrade('english', 6.2).label, /Good/);
  assert.match(getLocalizedEuskadiGrade('francais', 5.0).label, /Assez Bien/);
  assert.match(getLocalizedEuskadiGrade('castellano', 3.4).label, /Insuficiente/);
});
