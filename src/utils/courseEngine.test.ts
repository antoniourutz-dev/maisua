import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildExamAttempt,
  calculateCourseCompletion,
  calculateExamGrade,
  calculateUnitStars,
  checkSyllableAnswer,
  checkVerbTemplateAnswer,
  createInitialProgress,
  getSpanishGradeLabel,
  getStudentRank,
  MAX_COURSE_STARS,
  normalizeSyllables,
  recordMistake,
  resolveMistake,
} from './courseEngine';
import type { QuizQuestion, VerbExerciseItem } from '../types/course';

test('calculateExamGrade computes grade over 10 accurately', () => {
  assert.equal(calculateExamGrade(28, 28), 10);
  assert.equal(calculateExamGrade(15, 20), 7.5);
  assert.equal(calculateExamGrade(0, 20), 0);
  assert.equal(calculateExamGrade(7, 8), 8.75);
});

test('getSpanishGradeLabel returns proper Spanish academic labels', () => {
  assert.equal(getSpanishGradeLabel(9.5).label, 'Sobresaliente');
  assert.equal(getSpanishGradeLabel(7.5).label, 'Notable');
  assert.equal(getSpanishGradeLabel(6.2).label, 'Bien');
  assert.equal(getSpanishGradeLabel(5.0).label, 'Suficiente');
  assert.equal(getSpanishGradeLabel(4.25).label, 'Insuficiente');
});

test('calculateUnitStars awards 0 to 3 stars progressively', () => {
  assert.equal(
    calculateUnitStars({
      visitedTabs: [],
      practiceCompletedIds: [],
      bestTestScore: null,
      testTotal: 8,
    }),
    0
  );
  assert.equal(
    calculateUnitStars({
      visitedTabs: ['explicacion', 'tablas', 'guiado'],
      practiceCompletedIds: [],
      bestTestScore: null,
      testTotal: 8,
    }),
    1
  );
  assert.equal(
    calculateUnitStars({
      visitedTabs: ['explicacion', 'tablas', 'guiado'],
      practiceCompletedIds: ['p1', 'p2'],
      bestTestScore: 4,
      testTotal: 8,
    }),
    2
  );
  assert.equal(
    calculateUnitStars({
      visitedTabs: ['explicacion', 'tablas', 'guiado', 'practica', 'test'],
      practiceCompletedIds: ['p1', 'p2'],
      bestTestScore: 7,
      testTotal: 8,
    }),
    3
  );
});

test('recordMistake deduplicates and resolveMistake moves question to mastered', () => {
  const sampleQ: QuizQuestion = {
    id: 'q-test-1',
    unitId: 'u2',
    prompt: '¿Qué tiempo es recuperamos?',
    options: ['Presente', 'Futuro', 'Condicional', 'Imperfecto'],
    correctIndex: 0,
    explanation: 'En 1ª conjugación -amos coincide en presente y pretérito perfecto simple.',
  };

  let mistakes = recordMistake([], sampleQ, 1, 1000);
  assert.equal(mistakes.length, 1);
  assert.equal(mistakes[0].attempts, 1);

  mistakes = recordMistake(mistakes, sampleQ, 2, 2000);
  assert.equal(mistakes.length, 1);
  assert.equal(mistakes[0].attempts, 2);
  assert.equal(mistakes[0].lastWrongIndex, 2);

  const resolved = resolveMistake(mistakes, [], 'q-test-1');
  assert.equal(resolved.mistakes.length, 0);
  assert.deepEqual(resolved.masteredMistakeIds, ['q-test-1']);
});

test('normalizeSyllables and checkSyllableAnswer validate syllable splits', () => {
  assert.equal(normalizeSyllables(' de - cí - a '), 'de-cí-a');
  assert.equal(checkSyllableAnswer('de-cí-a', 'de-cí-a'), true);
  assert.equal(checkSyllableAnswer('le-ed', 'le-ed'), true);
  assert.equal(checkSyllableAnswer('a-gua', 'a-gua'), true);
  assert.equal(checkSyllableAnswer('ag-ua', 'a-gua'), false);
});

test('checkVerbTemplateAnswer handles dual valid forms like recuperamos', () => {
  const recuperamos: VerbExerciseItem = {
    id: 'v-rec',
    verbForm: 'recuperamos',
    expected: {
      infinitivo: 'recuperar',
      conjugacion: '1ª (-ar)',
      persona: '1ª',
      numero: 'Plural',
      tiempo: 'Presente',
      modo: 'Indicativo',
      forma: 'Personal',
      voz: 'Activa',
    },
    alternatives: {
      tiempo: ['Pretérito perfecto simple'],
    },
    explanation: 'Puede ser Presente o Pretérito perfecto simple según el contexto.',
  };

  const resPresent = checkVerbTemplateAnswer(recuperamos.expected, recuperamos);
  assert.equal(resPresent.isAllCorrect, true);

  const resPast = checkVerbTemplateAnswer(
    { ...recuperamos.expected, tiempo: 'Pretérito perfecto simple' },
    recuperamos
  );
  assert.equal(resPast.isAllCorrect, true);

  const resWrong = checkVerbTemplateAnswer(
    { ...recuperamos.expected, tiempo: 'Futuro simple', persona: '2ª' },
    recuperamos
  );
  assert.equal(resWrong.isAllCorrect, false);
  assert.equal(resWrong.correctCount, 6);
  assert.equal(resWrong.fieldResults.tiempo, false);
  assert.equal(resWrong.fieldResults.persona, false);
});

test('buildExamAttempt breaks down results across all 7 Euskadi units and getStudentRank progresses', () => {
  assert.equal(MAX_COURSE_STARS, 24);
  const qs: QuizQuestion[] = [
    {
      id: 'e1',
      unitId: 'u1',
      prompt: 'P1',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'Exp1',
    },
    {
      id: 'e5',
      unitId: 'u5',
      prompt: 'P5',
      options: ['A', 'B'],
      correctIndex: 1,
      explanation: 'Exp5',
    },
    {
      id: 'e7',
      unitId: 'u7',
      prompt: 'P7',
      options: ['A', 'B'],
      correctIndex: 0,
      explanation: 'Exp7',
    },
  ];
  const attempt = buildExamAttempt(qs, { e1: 0, e5: 0, e7: 0 }, 5000);
  assert.equal(attempt.score, 2);
  assert.equal(attempt.byUnit.u1.correct, 1);
  assert.equal(attempt.byUnit.u5.correct, 0);
  assert.equal(attempt.byUnit.u7.correct, 1);

  const progress = createInitialProgress();
  progress.bestExam = { ...attempt, gradeOver10: 9 };
  assert.equal(calculateCourseCompletion(progress), 13); // 3/24 = 12.5% -> 13%

  assert.equal(getStudentRank(0, 0).level, 1);
  assert.equal(getStudentRank(15, 400).level, 4);
  assert.equal(getStudentRank(21, 1700).level, 5);
});
