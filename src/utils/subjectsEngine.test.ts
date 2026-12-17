import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NON_LENGUA_SUBJECTS,
  calculateAllOtherSubjectsStars,
  calculateGeometryAreas,
  calculateOhmsLaw,
  calculateSubjectStars,
  createEmptySubjectProgress,
  createInitialSubjectsProgress,
  evaluateDensityInWater,
  evaluateHeartRateZone,
  getEuskadiGradeLabel,
  getWaterStateFromTemp,
  mixPrimaryPigments,
  simplifyFraction,
} from './subjectsEngine';

test('simplifyFraction reduces fractions and computes percentages cleanly', () => {
  const f1 = simplifyFraction(6, 8);
  assert.equal(f1.num, 3);
  assert.equal(f1.den, 4);
  assert.equal(f1.percent, 75);
  assert.equal(f1.decimal, '0,75');

  const f2 = simplifyFraction(2, 5);
  assert.equal(f2.num, 2);
  assert.equal(f2.den, 5);
  assert.equal(f2.percent, 40);
});

test('calculateGeometryAreas computes rectangle, triangle, and circle areas accurately', () => {
  const res = calculateGeometryAreas(10, 4, 3);
  assert.equal(res.rectangleArea, 40);
  assert.equal(res.rectanglePerimeter, 28);
  assert.equal(res.triangleArea, 20);
  assert.ok(Math.abs(res.circleArea - 28.27) < 0.05);
});

test('getWaterStateFromTemp classifies Solid, Liquid, and Gas accurately', () => {
  assert.equal(getWaterStateFromTemp(-10).state, 'Solid (Ice)');
  assert.equal(getWaterStateFromTemp(0).state, 'Solid (Ice)');
  assert.equal(getWaterStateFromTemp(25).state, 'Liquid (Water)');
  assert.equal(getWaterStateFromTemp(100).state, 'Gas (Water Vapour)');
});

test('evaluateDensityInWater distinguishes floating and sinking objects', () => {
  const wood = evaluateDensityInWater(16, 20);
  assert.equal(wood.density, 0.8);
  assert.equal(wood.floats, true);

  const iron = evaluateDensityInWater(78, 10);
  assert.equal(iron.density, 7.8);
  assert.equal(iron.floats, false);
});

test('calculateOhmsLaw computes current, power, and brightness cleanly', () => {
  const res = calculateOhmsLaw(12, 4);
  assert.equal(res.currentA, 3);
  assert.equal(res.powerW, 36);
  assert.equal(res.brightness, 'alta');

  const dim = calculateOhmsLaw(6, 12);
  assert.equal(dim.currentA, 0.5);
  assert.equal(dim.brightness, 'baja');
});

test('evaluateHeartRateZone classifies aerobic zone for a 12-year-old student', () => {
  const aerobic = evaluateHeartRateZone(12, 36);
  assert.equal(aerobic.maxHr, 208);
  assert.equal(aerobic.bpm, 144);
  assert.equal(aerobic.zoneLabel, 'Zona Aeróbica Saludable');

  const warmup = evaluateHeartRateZone(12, 24);
  assert.equal(warmup.zoneLabel, 'Calentamiento / Recuperación');
});

test('mixPrimaryPigments produces exact secondary colors and complements', () => {
  const green = mixPrimaryPigments('cian', 'amarillo');
  assert.equal(green.name, 'Verde');
  assert.equal(green.complementName, 'Magenta');

  const violet = mixPrimaryPigments('magenta', 'cian');
  assert.equal(violet.name, 'Violeta');
  assert.equal(violet.complementName, 'Amarillo');
});

test('getEuskadiGradeLabel returns official Decreto 77/2023 codes', () => {
  assert.equal(getEuskadiGradeLabel(9.5).code, 'SB');
  assert.equal(getEuskadiGradeLabel(7.5).code, 'NT');
  assert.equal(getEuskadiGradeLabel(6.2).code, 'BI');
  assert.equal(getEuskadiGradeLabel(5.0).code, 'SU');
  assert.equal(getEuskadiGradeLabel(3.8).code, 'IN');
});

test('calculateSubjectStars and initial progress cover all 12 non-Lengua subjects', () => {
  assert.equal(NON_LENGUA_SUBJECTS.length, 12);
  const empty = createEmptySubjectProgress();
  assert.equal(calculateSubjectStars(empty), 0);

  const studied = { ...empty, visitedTabs: ['mapa-mental', 'laboratorio'] as const };
  assert.equal(
    calculateSubjectStars({ ...empty, visitedTabs: [...studied.visitedTabs] }),
    1
  );

  const practiced = {
    ...empty,
    visitedTabs: ['laboratorio', 'teoria'] as ('laboratorio' | 'teoria')[],
    completedPracticeIds: ['p1', 'p2', 'p3'],
  };
  assert.equal(calculateSubjectStars(practiced), 2);

  const mastered = { ...practiced, bestQuizGrade: 8.75 };
  assert.equal(calculateSubjectStars(mastered), 3);

  const all = createInitialSubjectsProgress();
  all.subjects.matematicas = mastered;
  all.subjects.musica = practiced;
  all.subjects.tecnologia = mastered;
  assert.equal(calculateAllOtherSubjectsStars(all), 8);
});
