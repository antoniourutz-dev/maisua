import test from 'node:test';
import assert from 'node:assert/strict';
import { masterySummary, recordMastery } from './masteryPoints';

test('only new first independent successes count; report respects subject', () => {
  const practice = recordMastery({}, 'question/math/a', 'matematicas', 'practice', 'first-correct');
  const review = recordMastery(practice, 'question/eu/a', 'euskara', 'review', 'first-correct');
  const game = recordMastery(review, 'game/sequence/a', 'matematicas', 'game', 'first-correct');
  assert.equal(masterySummary(game).points, 30);
  assert.equal(masterySummary(game, 'matematicas').points, 20);
  assert.equal(recordMastery(game, 'question/math/a', 'matematicas', 'game', 'first-correct'), game);
});

test('wrong, historical or helped attempts do not turn into new evidence on retry or reload', () => {
  let ledger = recordMastery({}, 'help', 'lengua', 'review', 'hint-seen');
  assert.equal(masterySummary(ledger).assisted, 0);
  ledger = JSON.parse(JSON.stringify(ledger));
  ledger = recordMastery(ledger, 'help', 'lengua', 'review', 'first-correct');
  ledger = recordMastery(ledger, 'miss', 'lengua', 'practice', 'first-miss');
  ledger = recordMastery(ledger, 'exam', 'lengua', 'exam', 'prior');
  for (const key of ['miss', 'exam', 'help']) {
    assert.equal(recordMastery(ledger, key, 'lengua', 'review', 'first-correct'), ledger);
  }
  assert.deepEqual(masterySummary(ledger), { points: 0, hits: 0, assisted: 1 });
});
