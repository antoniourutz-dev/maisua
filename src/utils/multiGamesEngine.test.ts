import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAllMultiSubjectMemoryDecks,
  getMemoryDecksForFilter,
  getTrivialRoundsForFilter,
  getTrueFalseRoundsForFilter,
} from './multiGamesEngine.ts';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog.ts';

test('getAllMultiSubjectMemoryDecks covers every one of the 13 official subjects with 6 pairs each', () => {
  const decks = getAllMultiSubjectMemoryDecks();
  assert.ok(decks.length >= 17, `Expected >= 17 decks, got ${decks.length}`);

  for (const subj of ALL_SUBJECTS_CATALOG) {
    const subjectDecks = getMemoryDecksForFilter(subj.id);
    assert.ok(subjectDecks.length >= 1, `Missing memory deck for ${subj.id}`);
    assert.equal(subjectDecks[0].pairs.length, 6, `Expected 6 pairs for ${subj.id}`);
    assert.equal(subjectDecks[0].language, subj.language);
  }
});

test('getTrueFalseRoundsForFilter returns valid rounds for Mixto (all 13 subjects) and every single subject', () => {
  const mixto = getTrueFalseRoundsForFilter('mixto');
  assert.equal(mixto.length, 13);
  const uniqueSubjects = new Set(mixto.map((r) => r.subjectId));
  assert.equal(uniqueSubjects.size, 13);

  for (const subj of ALL_SUBJECTS_CATALOG) {
    const rounds = getTrueFalseRoundsForFilter(subj.id);
    assert.ok(rounds.length >= 6, `Expected >= 6 true/false rounds for ${subj.id}`);
    assert.equal(rounds[0].language, subj.language);
  }
});

test('getTrivialRoundsForFilter returns valid multiple-choice questions for Mixto and every single subject', () => {
  const mixto = getTrivialRoundsForFilter('mixto');
  assert.equal(mixto.length, 13);

  for (const subj of ALL_SUBJECTS_CATALOG) {
    const rounds = getTrivialRoundsForFilter(subj.id);
    assert.ok(rounds.length >= 8, `Expected >= 8 trivial rounds for ${subj.id}`);
    for (const r of rounds) {
      assert.ok(r.options.length >= 4);
      assert.ok(r.correctIndex >= 0 && r.correctIndex < r.options.length);
    }
  }
});
