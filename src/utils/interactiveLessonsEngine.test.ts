import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeGeoCoordinates,
  analyzeSoundWave,
  buildBasqueSentence,
  buildFrenchAllerSentence,
  computeDiscountSimulation,
  computePythagoras,
  computeRgbLightMix,
  convertMapScale,
  evaluateDigitalFactCheck,
  evaluatePulse15Seconds,
  evaluateSchoolBackpack,
  evaluateWaterParticleState,
  formatFrenchClock,
  getSimulatorForTopic,
  simulateCircuitSandbox,
  simulateGorbeiaEcosystem,
  simulatePlanetGravity,
  solveLinearEquation,
  transformEnglishSentence,
} from './interactiveLessonsEngine';
import { ALL_SUBJECT_LESSONS } from '../data/subjectLessonsIndex';

describe('interactiveLessonsEngine — pure simulator calculations', () => {
  it('maps every single one of the 49 lessons to a valid simulator', () => {
    assert.equal(ALL_SUBJECT_LESSONS.length, 49);
    for (const lesson of ALL_SUBJECT_LESSONS) {
      const kind = getSimulatorForTopic(lesson.topicId);
      assert.ok(kind && kind.length > 0, `Missing simulator for ${lesson.topicId}`);
    }
  });

  it('solves linear equations ax + b = c cleanly', () => {
    const sol = solveLinearEquation(2, 5, 17);
    assert.equal(sol.xValue, 6);
    assert.equal(sol.isInteger, true);
    assert.equal(sol.equationText, '2x + 5 = 17');
  });

  it('computes sneaker discount and optional 21% IVA accurately', () => {
    const res = computeDiscountSimulation(80, 25, false);
    assert.equal(res.savedAmount, 20);
    assert.equal(res.discountedPrice, 60);
    assert.equal(res.multiplier, 0.75);

    const withVat = computeDiscountSimulation(100, 20, true);
    assert.equal(withVat.discountedPrice, 80);
    assert.equal(withVat.finalPriceWithVat, 96.8);
  });

  it('detects Pythagorean triples and calculates hypotenuse', () => {
    const triple = computePythagoras(3, 4);
    assert.equal(triple.c, 5);
    assert.equal(triple.isExactTriple, true);
    assert.equal(triple.cSquared, 25);

    const nonTriple = computePythagoras(2, 3);
    assert.equal(nonTriple.isExactTriple, false);
    assert.equal(nonTriple.cSquared, 13);
  });

  it('evaluates water particle states across solid, liquid, and gas', () => {
    assert.equal(evaluateWaterParticleState(-15).state, 'solid');
    assert.equal(evaluateWaterParticleState(25).state, 'liquid');
    assert.equal(evaluateWaterParticleState(120).state, 'gas');
  });

  it('keeps Mass constant while changing Weight in Newtons across planets', () => {
    const earth = simulatePlanetGravity(50, 'earth');
    const moon = simulatePlanetGravity(50, 'moon');
    const jupiter = simulatePlanetGravity(50, 'jupiter');
    assert.equal(earth.massKg, 50);
    assert.equal(moon.massKg, 50);
    assert.equal(earth.weightNewtons, 490);
    assert.ok(moon.weightNewtons < earth.weightNewtons);
    assert.ok(jupiter.weightNewtons > earth.weightNewtons);
    assert.ok(moon.jumpHeightMeters > earth.jumpHeightMeters * 5);
  });

  it('builds accurate Basque NOR and NOR-NORK (-K ergative) sentences', () => {
    const nor = buildBasqueSentence('maddi', 'nor', 'liburua');
    assert.equal(nor.subjectForm, 'Maddi');
    assert.ok(nor.fullSentence.includes('da.'));

    const nork = buildBasqueSentence('maddi', 'nor-nork', 'liburua');
    assert.equal(nork.subjectForm, 'Maddik');
    assert.equal(nork.ergativeSuffix, '-k');
    assert.ok(nork.fullSentence.includes('irakurtzen du.'));
  });

  it('diagnoses Gorbeia ecosystem balance vs overgrazing vs collapse', () => {
    assert.equal(simulateGorbeiaEcosystem(85, 45, 20).status, 'balanced');
    assert.equal(simulateGorbeiaEcosystem(20, 45, 20).status, 'producer-collapse');
    assert.equal(simulateGorbeiaEcosystem(50, 48, 15).status, 'overgrazing');
  });

  it('enforces the English DID-Gate rule in Past Simple negative and questions', () => {
    const aff = transformEnglishSentence('She', 'go', 'past', 'affirmative');
    assert.equal(aff.mainVerbShown, 'went');
    const neg = transformEnglishSentence('She', 'go', 'past', 'negative');
    assert.equal(neg.mainVerbShown, 'go');
    assert.ok(neg.sentence.includes("didn't go"));
    const q = transformEnglishSentence('She', 'go', 'past', 'question');
    assert.ok(q.sentence.startsWith('Did she go'));
  });

  it('formats idiomatic French clock times (midi, minuit, et quart, moins le quart)', () => {
    assert.equal(formatFrenchClock(12, 0).frenchText, 'Il est midi.');
    assert.equal(formatFrenchClock(0, 0).frenchText, 'Il est minuit.');
    assert.equal(formatFrenchClock(3, 15).frenchText, 'Il est trois heures et quart.');
    assert.equal(formatFrenchClock(4, 45).frenchText, 'Il est cinq heures moins le quart.');
  });

  it('contracts French ALLER + lieu prepositions properly', () => {
    assert.equal(buildFrenchAllerSentence('Je', 'cinema').fullSentence, 'Je vais au cinéma.');
    assert.equal(buildFrenchAllerSentence('Nous', 'toilettes').fullSentence, 'Nous allons aux toilettes.');
    assert.equal(buildFrenchAllerSentence('Tu', 'ecole').fullSentence, "Tu vas à l'école.");
  });

  it('analyzes latitude/longitude hemispheres, climate zones, and map scales', () => {
    const bilbao = analyzeGeoCoordinates(43, -3);
    assert.equal(bilbao.hemisphereNS, 'Hemisferio Norte');
    assert.equal(bilbao.hemisphereEW, 'Hemisferio Oeste');
    assert.equal(bilbao.climateZone, 'Zona Templada');

    const scale = convertMapScale(4, 50000);
    assert.equal(scale.realKm, 2);
  });

  it('evaluates backpack weight limits and 15-second pulse zones', () => {
    assert.equal(evaluateSchoolBackpack(50, 4).level, 'safe');
    assert.equal(evaluateSchoolBackpack(50, 6).level, 'caution');
    assert.equal(evaluateSchoolBackpack(50, 9).level, 'overload');

    const aerobic = evaluatePulse15Seconds(36, 12);
    assert.equal(aerobic.bpm, 144);
    assert.equal(aerobic.zone, 'aerobic');
  });

  it('mixes RGB additive light and checks hearing safety threshold at 85 dB', () => {
    assert.equal(computeRgbLightMix(255, 255, 0).colorName, 'Amarillo luz (Rojo + Verde)');
    assert.equal(computeRgbLightMix(255, 255, 255).isAdditiveWhite, true);
    assert.equal(analyzeSoundWave(440, 65).closestNote, 'La 4 (diapasón)');
    assert.equal(analyzeSoundWave(440, 95).hearingSafety, 'danger');
  });

  it('simulates Series vs Parallel bulb failure and Ohm current accurately', () => {
    const serieBroken = simulateCircuitSandbox('serie', 6, true, true, 6);
    assert.equal(serieBroken.bulb1Lit, false);
    assert.equal(serieBroken.bulb2Lit, false);
    assert.equal(serieBroken.currentAmps, 0);

    const parallelBroken = simulateCircuitSandbox('paralelo', 6, true, true, 6);
    assert.equal(parallelBroken.bulb1Lit, false);
    assert.equal(parallelBroken.bulb2Lit, true);
    assert.equal(parallelBroken.currentAmps, 1);

    const fact = evaluateDigitalFactCheck([true, true, true, true]);
    assert.equal(fact.shieldPercent, 100);
  });
});
