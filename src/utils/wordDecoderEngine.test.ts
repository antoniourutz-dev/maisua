import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DECODER_WORDS,
  countWrongGuesses,
  getDecoderWordsForFilter,
  getNextHintLetter,
  isLetterInWord,
  isWordSolved,
  normalizeDecoderChar,
  scoreDecoderRound,
} from './wordDecoderEngine';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';

test('DECODER_WORDS covers every one of the 13 official subjects with 3 terms each', () => {
  assert.equal(DECODER_WORDS.length, 39);
  for (const subj of ALL_SUBJECTS_CATALOG) {
    const items = getDecoderWordsForFilter(subj.id);
    assert.equal(items.length, 3, `Expected 3 decoder terms for ${subj.id}`);
    for (const item of items) {
      assert.equal(item.language, subj.language);
    }
  }
  assert.equal(getDecoderWordsForFilter('mixto').length, 8);
});

test('normalizeDecoderChar maps accents to base letters while preserving Ñ', () => {
  assert.equal(normalizeDecoderChar('á'), 'A');
  assert.equal(normalizeDecoderChar('È'), 'E');
  assert.equal(normalizeDecoderChar('ñ'), 'Ñ');
  assert.equal(isLetterInWord('METÁFORA', 'A'), true);
  assert.equal(isLetterInWord('COLLÈGE', 'E'), true);
  assert.equal(isLetterInWord('METÁFORA', 'Z'), false);
});

test('isWordSolved, countWrongGuesses, getNextHintLetter and scoreDecoderRound behave accurately', () => {
  assert.equal(isWordSolved('HIATO', ['H', 'I', 'A', 'T']), false);
  assert.equal(getNextHintLetter('HIATO', ['H', 'I', 'A', 'T']), 'O');
  assert.equal(isWordSolved('HIATO', ['H', 'I', 'A', 'T', 'O']), true);
  assert.equal(countWrongGuesses('HIATO', ['H', 'X', 'Z']), 2);
  assert.ok(scoreDecoderRound(0, 3, false) > scoreDecoderRound(3, 1, true));
});
