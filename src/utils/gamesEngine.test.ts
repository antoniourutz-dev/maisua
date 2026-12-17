import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMemoryScore,
  calculateRoundPoints,
  classifyVocalPair,
  getGameRank,
  getStreakMultiplier,
  getUnlockedAchievements,
} from './gamesEngine';
import { createInitialProgress } from './courseEngine';

test('classifyVocalPair accurately classifies diptongos and hiatos', () => {
  const agua = classifyVocalPair('u', 'a');
  assert.equal(agua.phenomenon, 'Diptongo');
  assert.equal(agua.exampleWord, 'agua');

  const leed = classifyVocalPair('e', 'e');
  assert.equal(leed.phenomenon, 'Hiato');
  assert.equal(leed.exampleWord, 'leed');

  const decia = classifyVocalPair('í', 'a');
  assert.equal(decia.phenomenon, 'Hiato');
  assert.equal(decia.exampleWord, 'decía');

  const ciudad = classifyVocalPair('i', 'u');
  assert.equal(ciudad.phenomenon, 'Diptongo');
  assert.equal(ciudad.exampleWord, 'ciudad');

  const poeta = classifyVocalPair('o', 'e');
  assert.equal(poeta.phenomenon, 'Hiato');
  assert.equal(poeta.exampleWord, 'poeta');
});

test('getStreakMultiplier and calculateRoundPoints scale properly', () => {
  assert.equal(getStreakMultiplier(1), 1);
  assert.equal(getStreakMultiplier(3), 2);
  assert.equal(getStreakMultiplier(6), 3);
  assert.equal(calculateRoundPoints(20, 1), 20);
  assert.equal(calculateRoundPoints(20, 4), 40);
  assert.equal(calculateRoundPoints(20, 7), 60);
});

test('calculateMemoryScore rewards efficient matches and enforces minimum', () => {
  assert.equal(calculateMemoryScore(6, 6), 300);
  assert.equal(calculateMemoryScore(6, 10), 240);
  assert.equal(calculateMemoryScore(6, 40), 80);
});

test('getGameRank assigns inclusive motivational ranks by score ratio', () => {
  assert.equal(getGameRank(260, 300).title, '¡Nivel Leyenda de la Lengua!');
  assert.equal(getGameRank(180, 300).title, '¡Superdetective de 10!');
  assert.equal(getGameRank(60, 300).title, '¡Estrella en entrenamiento!');
});

test('getUnlockedAchievements unlocks badges based on real progress', () => {
  const fresh = createInitialProgress();
  const initialBadges = getUnlockedAchievements(fresh);
  assert.equal(initialBadges.length, 9);
  assert.equal(initialBadges.filter((b) => b.unlocked).length, 0);

  fresh.units.u1.visitedTabs = ['explicacion', 'tablas', 'guiado'];
  fresh.units.u5.practiceCompletedIds = ['u5-p1', 'u5-p2'];
  fresh.units.u5.bestTestScore = 7;
  fresh.gameHighScores.cazapalabras = 220;
  fresh.gameHighScores['parejas-relampago'] = 270;
  const updated = getUnlockedAchievements(fresh);
  assert.equal(updated.find((b) => b.id === 'ach-curious')?.unlocked, true);
  assert.equal(updated.find((b) => b.id === 'ach-gamer')?.unlocked, true);
  assert.equal(updated.find((b) => b.id === 'ach-u5')?.unlocked, true);
});
