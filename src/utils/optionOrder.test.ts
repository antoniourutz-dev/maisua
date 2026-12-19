import test from 'node:test';
import assert from 'node:assert/strict';
import { presentOptions } from './optionOrder';
import { FINAL_EXAM_QUESTIONS } from '../data/finalExam';
import { buildExamAttempt, createInitialProgress, migrateCourseOptionHistory, storeExamAttempt } from './courseEngine';
import { bank, empty, migrateLearningOptionHistory, recordAnswer } from './learning';
import { createInitialEngagementState, migrateEngagementOptionHistory, recordEngagementActivity } from './engagementEngine';

test('canonically graded final exam rejects any fixed display slot, whatever the session seed', () => {
  const snapshot = JSON.stringify(FINAL_EXAM_QUESTIONS);
  for (let seed = 0; seed < 80; seed++) {
    const run = presentOptions(FINAL_EXAM_QUESTIONS, seed);
    assert.deepEqual(run, presentOptions(FINAL_EXAM_QUESTIONS, seed));
    assert.deepEqual(run.map((r) => r.map((option) => option.originalIndex).sort()), Array.from({ length: 28 }, () => [0, 1, 2, 3]));
    for (let position = 0; position < 4; position++) {
      const answers = Object.fromEntries(FINAL_EXAM_QUESTIONS.map((q, i) => [q.id, run[i][position].originalIndex]));
      assert.equal(buildExamAttempt(FINAL_EXAM_QUESTIONS, answers).gradeOver10, 2.5);
    }
    const canonicalAnswers = Object.fromEntries(FINAL_EXAM_QUESTIONS.map((q, i) => [
      q.id,
      run[i].find((o) => o.text === q.options[q.correctIndex])!.originalIndex,
    ]));
    assert.equal(buildExamAttempt(FINAL_EXAM_QUESTIONS, JSON.parse(JSON.stringify(canonicalAnswers))).score, 28);
  }
  assert.notDeepEqual(presentOptions(FINAL_EXAM_QUESTIONS, 14), presentOptions(FINAL_EXAM_QUESTIONS, 15));
  assert.equal(JSON.stringify(FINAL_EXAM_QUESTIONS), snapshot);
});

test('correct display slots differ by at most one for each option count in a mixed session', () => {
  const mixed = bank.slice(0, 75).concat(bank.filter((q) => q.options.length === 2).slice(0, 9));
  const shown = presentOptions(mixed, 9);
  const counts = new Map<number, number[]>();
  for (const [i, q] of mixed.entries()) {
    const n = q.options.length;
    const c = counts.get(n) ?? Array(n).fill(0);
    c[shown[i].findIndex((o) => o.originalIndex === q.correctIndex)]++;
    counts.set(n, c);
  }
  for (const c of counts.values()) assert.ok(Math.max(...c) - Math.min(...c) <= 1);
});

test('the shipped answer feedback avoids original option-position references', () => {
  const ordinal = /\b(?:(?:la|el)\s+(?:primera|primer|segunda|segundo|tercera|tercer|cuarta|cuarto)\s+(?:opción|respuesta|frase)|(?:respuesta|opción|option|choice)\s+[A-D]\b)/iu;
  assert.deepEqual(bank.filter(({ explanation }) => ordinal.test(explanation)).map((q) => q.key), []);
});

test('legacy learning history is labeled, reopened for review, survives new attempts and only resets once', () => {
  const day = '2026-12-19';
  const q = bank[0];
  const legacy = { ...empty, optionHistoryVersion: undefined, examDraft: { q0: 2 },
    results: { [q.key]: { picked: q.correctIndex, due: '2027-01-03', streak: 7, attempts: 11, hits: 9 } } };
  const migrated = migrateLearningOptionHistory(legacy, day);
  assert.deepEqual(migrated.examDraft, legacy.examDraft);
  assert.deepEqual(migrated.results[q.key], {
    picked: q.correctIndex, due: day, streak: 0, attempts: 11, hits: 9,
    beforeOptionCorrection: { attempts: 11, hits: 9 }, lastBeforeOptionCorrection: true,
  });
  const corrected = recordAnswer(migrated, q.key, q.correctIndex, day);
  assert.equal(corrected.results[q.key].streak, 1);
  assert.equal(corrected.results[q.key].lastBeforeOptionCorrection, false);
  const oldDraft = recordAnswer(corrected, q.key, (q.correctIndex + 1) % q.options.length, day, true);
  assert.equal(oldDraft.results[q.key].streak, 1);
  assert.equal(oldDraft.results[q.key].picked, q.correctIndex);
  assert.equal(oldDraft.results[q.key].attempts, 13);
  assert.deepEqual(oldDraft.results[q.key].beforeOptionCorrection, { attempts: 12, hits: 9 });
  assert.equal(migrateLearningOptionHistory(oldDraft, day), oldDraft);
});

test('exam legacy best and last are retained as history but never lead corrected scores', () => {
  const original = buildExamAttempt(FINAL_EXAM_QUESTIONS, Object.fromEntries(FINAL_EXAM_QUESTIONS.map((q) => [q.id, q.correctIndex])), 500);
  const last = buildExamAttempt(FINAL_EXAM_QUESTIONS, {}, 600);
  const saved = migrateCourseOptionHistory({
    ...createInitialProgress(), optionHistoryVersion: undefined, bestExam: original, lastExam: last,
  });
  assert.equal(saved.bestExam, null);
  assert.equal(saved.lastExam, null);
  assert.deepEqual(saved.previousExamAttempts, [original, last].map((attempt) => ({ ...attempt, beforeOptionCorrection: true })));
  const updated = storeExamAttempt(saved, last);
  assert.equal(updated.bestExam, last);
  assert.equal(migrateCourseOptionHistory(updated), updated);
});

test('daily streak reset preserves counters and permits counting the first corrected activity that day', () => {
  const day = '2026-12-19';
  const saved = migrateEngagementOptionHistory({
    ...createInitialEngagementState(day), optionHistoryVersion: undefined, lastActiveDate: day,
    streakDays: 12, gamesPlayedToday: 2, claimedMissionIds: ['play-game'],
  });
  assert.equal(saved.streakDays, 0);
  assert.equal(saved.previousStreakDays, 12);
  assert.equal(saved.gamesPlayedToday, 2);
  assert.deepEqual(saved.claimedMissionIds, ['play-game']);
  const next = recordEngagementActivity(saved, 'practice', day);
  assert.equal(next.streakDays, 1);
  assert.equal(migrateEngagementOptionHistory(next), next);
});
