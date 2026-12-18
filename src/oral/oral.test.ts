import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  coaching,
  checkOmission,
  scoreNotice,
  readingWeights,
  isNoSpeech,
  isResult,
  tone,
  type Word,
  type Result,
} from './assessment';
import { encodeWav, downmix, volume } from './record';
import { challenges } from './challenges';
import { oralTopics, topicFor } from './course';
import { issueFor, assess } from './supabase';
import { copy } from './i18n';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../data/subjectEnglishAndFrench';

test('Todos los temas tienen modelos cortos y pistas en castellano y euskera', () => {
  const topics = [...ENGLISH_CONTENT.topics, ...FRANCAIS_CONTENT.topics];
  assert.equal(Object.keys(oralTopics).length, topics.length);
  for (const t of topics) {
    const unit = topicFor(t.id)!;
    assert.equal(unit.locale, t.id.startsWith('eng') ? 'en-GB' : 'fr-FR');
    assert.ok(unit.prompts.length >= 4);
    for (const p of unit.prompts) {
      assert.ok(p.text.length <= 300 && p.text.toLowerCase().includes(p.focus));
      assert.ok(p.tip && p.meaning && p.eu.tip && p.eu.meaning);
    }
  }
  assert.equal(topicFor('eng-t1')?.prompts[0].text, 'The weather is nice today.');
  assert.equal(topicFor('toString'), undefined);
});

test('WAV PCM de 16 bits, mono, 16 kHz, máximo 30 segundos y menos de 2 MB', () => {
  for (const rate of [44100, 48000, 16000, 8000]) {
    const b = Buffer.from(encodeWav(new Float32Array(rate * 31).fill(0.25), rate));
    assert.equal(b.length, 960044);
    assert.equal(b.toString('ascii', 0, 4), 'RIFF');
    assert.equal(b.readUInt32LE(4), b.length - 8);
    assert.equal(b.toString('ascii', 8, 16), 'WAVEfmt ');
    assert.equal(b.readUInt16LE(20), 1);
    assert.equal(b.readUInt16LE(22), 1);
    assert.equal(b.readUInt32LE(24), 16000);
    assert.equal(b.readUInt32LE(28), 32000);
    assert.equal(b.readUInt16LE(32), 2);
    assert.equal(b.readUInt16LE(34), 16);
    assert.equal(b.toString('ascii', 36, 40), 'data');
    assert.equal(b.readUInt32LE(40), b.length - 44);
    assert.equal(b.readInt16LE(44), 8192);
    assert.equal(b.readInt16LE(b.length - 2), 8192);
    assert.equal(encodeWav(new Float32Array(rate / 2), rate).byteLength, 16044);
  }
});
test('La mezcla de dos canales conserva el silencio y limita la saturación', () => {
  const mixed = downmix({
    numberOfChannels: 2,
    length: 3,
    getChannelData: (c) => new Float32Array([c ? -1 : 1, -2, 2]),
  });
  assert.equal(volume(mixed.slice(0, 1)), 0);
  const buffer = Buffer.from(encodeWav(mixed, 16000));
  assert.deepEqual(
    [44, 46, 48].map((i) => buffer.readInt16LE(i)),
    [0, -32767, 32767],
  );
});
const response = {
  recognizedText: 'The weather is nice.',
  scores: { pronScore: 69.8, accuracy: 72, fluency: 97, completeness: 60 },
  words: [{ word: 'weather', accuracy: 59, errorType: 'Mispronunciation' }],
};
test('Se preservan decimales y no se inventan notas ante datos incompletos', () => {
  assert.equal(isResult(response), true);
  for (const entry of [
    null,
    {},
    { ...response, scores: {} },
    { ...response, words: [] },
    { ...response, scores: { ...response.scores, accuracy: 101 } },
    { ...response, words: [{ word: 'the', accuracy: 99, errorType: 'Other' }] },
  ]) {
    assert.equal(isResult(entry), false);
  }
});
test('Palabras verdes, ámbar y rojas, con omisiones siempre en rojo', () => {
  const word = (accuracy: number, errorType: Word['errorType'] = 'None') =>
    tone({ word: 'today', accuracy, errorType });
  assert.equal(word(80), 'high');
  assert.equal(word(79.9), 'medium');
  assert.equal(word(60), 'medium');
  assert.equal(word(59.9, 'Mispronunciation'), 'low');
  assert.equal(word(90, 'Omission'), 'low');
});
test('Errores de la función en ambos idiomas', () => {
  assert.equal(issueFor(422), 'silence');
  assert.equal(issueFor(429), 'limit');
  for (const status of [400, 403, 405, 413, 422, 429, 500, 502, 504]) {
    for (const t of Object.values(copy)) assert.ok(t[issueFor(status)]);
  }
});
test('Sin configuración la evaluación queda desactivada', async () => {
  assert.equal(
    await assess(new Blob(), 'Hello.', 'en-GB', new AbortController().signal),
    'unavailable',
  );
});

test('Silencio con HTTP 200 solo si no hay palabras, todo son omisiones y las cuatro notas son cero', () => {
  const silent: Result = {
    recognizedText: '.',
    scores: { pronScore: 0, accuracy: 0, fluency: 0, completeness: 0 },
    words: 'The weather is nice today'
      .split(' ')
      .map((word) => ({ word, accuracy: 0, errorType: 'Omission' })),
  };
  assert.ok(isNoSpeech(silent));
  assert.ok(isNoSpeech({ ...silent, recognizedText: '  ' }));
  assert.ok(!isNoSpeech({ ...silent, recognizedText: 'Ça.' }));
  assert.ok(
    !isNoSpeech({
      ...silent,
      words: [...silent.words, { word: 'is', accuracy: 0, errorType: 'Mispronunciation' }],
    }),
  );
  for (const key of Object.keys(silent.scores)) {
    assert.ok(!isNoSpeech({ ...silent, scores: { ...silent.scores, [key]: 1 } }));
  }
});

test('El desglose reproduce las notas de lectura sin prosodia y no sustituye la nota recibida', () => {
  for (const [pronScore, accuracy, fluency, completeness, lowest] of [
    [69.8, 72, 97, 60, 'completeness'],
    [62.6, 51, 100, 60, 'accuracy'],
    [95, 96, 93, 100, 'fluency'],
    [100, 100, 100, 100, 'accuracy'],
    [0, 0, 0, 0, 'accuracy'],
  ] as const) {
    const parts = readingWeights({ pronScore, accuracy, fluency, completeness });
    assert.equal(parts?.[0].key, lowest);
    assert.deepEqual(
      parts?.map((p) => p.weight),
      [60, 20, 20],
    );
  }
  assert.equal(readingWeights({ ...response.scores, pronScore: 90 }), undefined);
});
test('El consejo atiende a omisiones, claridad, fluidez y frase completa antes de felicitar', () => {
  const sample: Result = {
    recognizedText: 'Hello',
    scores: { pronScore: 100, accuracy: 100, fluency: 100, completeness: 100 },
    words: [{ word: 'hello', accuracy: 100, errorType: 'None' }],
  };
  assert.equal(coaching(sample).tip, 'praise');
  for (const [key, tip] of [
    ['fluency', 'rhythm'],
    ['accuracy', 'clarity'],
    ['completeness', 'whole'],
  ]) {
    assert.equal(coaching({ ...sample, scores: { ...sample.scores, [key]: 40 } }).tip, tip);
  }
  sample.words.push({ word: 'well', accuracy: 99, errorType: 'Insertion' });
  assert.equal(coaching(sample).tip, 'extra');
  assert.equal(tone(sample.words[1]), 'medium');
  sample.words.push(
    { word: 'my', accuracy: 55, errorType: 'Mispronunciation' },
    { word: 'name', accuracy: 20, errorType: 'Mispronunciation' },
  );
  assert.deepEqual(coaching(sample), { tip: 'focus', word: 'name' });
  sample.words.push({ word: 'is', accuracy: 0, errorType: 'Omission' });
  assert.deepEqual(coaching(sample), { tip: 'focus', word: 'is' });
});

test('Cada tema tiene cuatro retos distintos con evidencia, traducción y pistas en ambos idiomas', () => {
  assert.deepEqual(Object.keys(challenges).sort(), Object.keys(oralTopics).sort());
  const seen = new Set(
    Object.values(oralTopics).flatMap((unit) => unit.prompts.map((p) => p.text)),
  );
  for (const tasks of Object.values(challenges)) {
    assert.equal(tasks.length, 4);
    for (const task of tasks) {
      assert.ok(!seen.has(task.text));
      seen.add(task.text);
      assert.ok(task.text.length <= 300 && task.text.toLowerCase().includes(task.focus), task.text);
      assert.ok(task.evidence && task.text.includes(task.evidence), task.evidence);
      assert.ok(
        task.question.es &&
          task.question.eu &&
          task.meaning &&
          task.eu.meaning &&
          task.tip &&
          task.eu.tip,
      );
      assert.equal(new Set(task.options).size, 3);
      assert.ok(task.options[task.answer]);
    }
  }
});

test('El 100 se conserva y se distingue de una nota contradictoria o de una prueba de control', () => {
  const top: Result = {
    recognizedText: 'The weather is nice today.',
    scores: { pronScore: 100, accuracy: 100, fluency: 100, completeness: 100 },
    words: 'The weather is nice today'
      .split(' ')
      .map((word) => ({ word, accuracy: 100, errorType: 'None' })),
  };
  assert.equal(scoreNotice(top), 'topScore');
  assert.equal(checkOmission(top, 'today'), 'notDetected');
  assert.equal(checkOmission(top, 'demain'), 'unclear');
  assert.equal(scoreNotice({ ...top, scores: { ...top.scores, accuracy: 75 } }), 'reviewScore');
  const missed: Result = {
    ...top,
    words: [...top.words.slice(0, 4), { word: 'Today', accuracy: 0, errorType: 'Omission' }],
  };
  assert.equal(scoreNotice(missed), 'reviewScore');
  assert.equal(checkOmission(missed, 'today'), 'notDetected');
  const realistic = { ...missed, scores: response.scores };
  assert.equal(checkOmission(realistic, 'today'), 'detected');
  assert.equal(scoreNotice(realistic), undefined);
  assert.equal(top.scores.pronScore, 100);
});
