import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialEngagementState,
  getDailyMissions,
  getGlobalAchievements,
  normalizeEngagementForToday,
  recordEngagementActivity,
} from './engagementEngine.ts';
import { createInitialProgress } from './courseEngine.ts';
import { createInitialSubjectsProgress } from './subjectsEngine.ts';

test('recordEngagementActivity increments daily counters and consecutive day streak', () => {
  let state = createInitialEngagementState('2026-05-10');
  state = recordEngagementActivity(state, 'game', '2026-05-10');
  assert.equal(state.streakDays, 1);
  assert.equal(state.gamesPlayedToday, 1);

  state = recordEngagementActivity(state, 'flashcard', '2026-05-10');
  state = recordEngagementActivity(state, 'flashcard', '2026-05-10');
  const missions = getDailyMissions(state);
  assert.equal(missions.find((m) => m.id === 'play-game')?.completed, true);
  assert.equal(missions.find((m) => m.id === 'master-cards')?.completed, true);
  assert.equal(missions.find((m) => m.id === 'solve-practice')?.completed, false);

  // Next consecutive day keeps and increments streak, resets daily counters
  state = recordEngagementActivity(state, 'practice', '2026-05-11');
  assert.equal(state.streakDays, 2);
  assert.equal(state.gamesPlayedToday, 0);
  assert.equal(state.practicesOrQuizzesToday, 1);

  // Skipping two days resets streak to 0 on normalize
  const skipped = normalizeEngagementForToday(state, '2026-05-14');
  assert.equal(skipped.streakDays, 0);
});

test('getGlobalAchievements returns 12 medals across all curriculum areas and unlocks accurately', () => {
  const lengua = createInitialProgress();
  const subjects = createInitialSubjectsProgress();

  const initial = getGlobalAchievements(lengua, subjects);
  assert.equal(initial.length, 12);
  assert.equal(initial.filter((a) => a.unlocked).length, 0);

  subjects.subjects.euskara.visitedTabs.push('mapa-mental');
  subjects.subjects.english.visitedTabs.push('mapa-mental');
  subjects.subjects.francais.visitedTabs.push('mapa-mental');
  subjects.subjects.matematicas.completedPracticeIds.push('mat-p1');

  const updated = getGlobalAchievements(lengua, subjects);
  assert.equal(updated.find((a) => a.id === 'first-step')?.unlocked, true);
  assert.equal(updated.find((a) => a.id === 'polyglot-euskadi')?.unlocked, true);
  assert.equal(updated.find((a) => a.id === 'math-mind')?.unlocked, true);
});
