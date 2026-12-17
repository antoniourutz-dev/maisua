import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import {
  buildMeteorLanes,
  evaluateSequenceAttempt,
  getArcadeComboMultiplier,
  getMeteorWavesForFilter,
  getSequencePuzzlesForFilter,
  METEOR_WAVES,
  scoreMeteorHit,
  SEQUENCE_PUZZLES,
  shuffleTilesNonSolved,
  stepMeteorFall,
} from './arcadeGamesEngine';

describe('arcadeGamesEngine — Meteor Defense & Sequence Builder pure logic', () => {
  it('covers all 13 official subjects in both Meteor Waves and Sequence Puzzles', () => {
    assert.equal(ALL_SUBJECTS_CATALOG.length, 13);
    for (const subj of ALL_SUBJECTS_CATALOG) {
      const waves = getMeteorWavesForFilter(subj.id);
      assert.ok(waves.length >= 3, `Expected >=3 meteor waves for ${subj.id}`);
      const puzzles = getSequencePuzzlesForFilter(subj.id);
      assert.ok(puzzles.length >= 2, `Expected >=2 sequence puzzles for ${subj.id}`);
    }
    assert.equal(getMeteorWavesForFilter('mixto').length, 10);
    assert.equal(getSequencePuzzlesForFilter('mixto').length, 8);
  });

  it('builds 3 distinct lanes with exactly 1 correct meteor', () => {
    const lanes = buildMeteorLanes(METEOR_WAVES[0], 3);
    assert.equal(lanes.length, 3);
    assert.equal(lanes.filter((l) => l.isCorrect).length, 1);
    assert.deepEqual(
      lanes.map((l) => l.lane),
      [0, 1, 2]
    );
  });

  it('clamps delta time and advances meteor fall faster in turbo mode', () => {
    const normalStep = stepMeteorFall(10, 0.05, 'normal', 0);
    const turboStep = stepMeteorFall(10, 0.05, 'turbo', 0);
    assert.ok(turboStep > normalStep);

    // Huge dt (e.g. tab switch 10s) must clamp to 0.05s and never teleport meteor
    const clampedStep = stepMeteorFall(10, 10, 'normal', 0);
    assert.equal(clampedStep, normalStep);
  });

  it('rewards higher altitude hits and combo multipliers cleanly', () => {
    assert.equal(getArcadeComboMultiplier(1), 1);
    assert.equal(getArcadeComboMultiplier(3), 2);
    assert.equal(getArcadeComboMultiplier(5), 3);
    assert.equal(getArcadeComboMultiplier(7), 4);

    const highHit = scoreMeteorHit(10, 3, 'normal');
    const lowHit = scoreMeteorHit(75, 3, 'normal');
    assert.ok(highHit.points > lowHit.points);
    assert.equal(highHit.multiplier, 2);
  });

  it('never leaves shuffled sequence tiles already solved and validates order accurately', () => {
    for (let i = 0; i < SEQUENCE_PUZZLES.length; i++) {
      const p = SEQUENCE_PUZZLES[i];
      const shuffled = shuffleTilesNonSolved(p.orderedTiles, i + 1);
      assert.equal(shuffled.length, p.orderedTiles.length);
      const isSameOrder = shuffled.every((t, idx) => t === p.orderedTiles[idx]);
      assert.equal(isSameOrder, false, `Puzzle ${p.id} started already solved!`);
    }

    const ok = evaluateSequenceAttempt(['A', 'B', 'C'], ['A', 'B', 'C'], 3);
    assert.equal(ok.isCorrect, true);
    assert.equal(ok.pointsAwarded, 110);

    const bad = evaluateSequenceAttempt(['A', 'C', 'B'], ['A', 'B', 'C'], 1);
    assert.equal(bad.isCorrect, false);
    assert.equal(bad.matchedCount, 1);
    assert.equal(bad.pointsAwarded, 0);
  });
});
