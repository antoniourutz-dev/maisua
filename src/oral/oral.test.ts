import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createSpeech, isRecording } from '../../server/speech.ts';
import { assess, suggest } from './assessment';
import { encodeWav, volume } from './record';
import { oralTopics, topicFor } from './course';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../data/subjectEnglishAndFrench';

test('Cada tema de Inglés y Francés incluye cuatro modelos y una pista por frase', () => {
  const topics = [...ENGLISH_CONTENT.topics, ...FRANCAIS_CONTENT.topics];
  assert.equal(Object.keys(oralTopics).length, topics.length);
  for (const t of topics) {
    const unit = topicFor(t.id)!;
    assert.equal(unit.locale, t.id.startsWith('eng') ? 'en-GB' : 'fr-FR');
    assert.equal(unit.prompts.length, 4);
    for (const p of unit.prompts) {
      assert.ok(p.text.toLowerCase().includes(p.focus));
      assert.ok(p.tip && p.meaning);
    }
  }
  assert.equal(topicFor('toString'), undefined);
});
test('PCM mono a 16 kHz, máximo 15 segundos, verifica el tamaño y el formato', () => {
  for (const rate of [44100, 48000, 16000]) {
    const b = Buffer.from(encodeWav(new Float32Array(rate * 18).fill(0.25), rate));
    assert.equal(b.length, 480044);
    assert.equal(b.readInt16LE(44), 8192);
    assert.ok(isRecording(b));
    assert.equal(isRecording(b.subarray(0, 20000)), false);
    b.writeUInt16LE(2, 22);
    assert.equal(isRecording(b), false);
  }
  assert.equal(volume(new Float32Array(500)), 0);
  assert.equal(isRecording(Buffer.alloc(10)), false);
});
const response = {
  RecognitionStatus: 'Success',
  NBest: [
    {
      PronScore: 83.8,
      AccuracyScore: 89,
      FluencyScore: 77,
      CompletenessScore: 94,
      Words: [
        { Word: 'camille', AccuracyScore: 58, ErrorType: 'Mispronunciation' },
        { Word: 'extra', ErrorType: 'Insertion' },
      ],
    },
  ],
};
test('No se inventan notas ante silencios, fallos o resultados incompletos', () => {
  assert.equal(assess({ RecognitionStatus: 'NoMatch' }), null);
  assert.equal(assess({ RecognitionStatus: 'Success', NBest: [{ AccuracyScore: 100 }] }), null);
  const r = assess(response)!;
  assert.equal(r.score, 84);
  assert.equal(r.words.length, 1);
  assert.match(suggest(r), /camille/);
  assert.match(suggest({ ...r, words: [{ word: 'bonjour', error: 'Omission' }] }), /bonjour/);
});
async function withSpeech(
  testing: (base: string, calls: { url: string; init: RequestInit }[]) => Promise<void>,
  active = true,
) {
  const calls: { url: string; init: RequestInit }[] = [];
  const server = createServer();
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + (server.address() as AddressInfo).port;
  const handle = createSpeech(
    {
      MAISUA_ORIGIN: base,
      MAISUA_SPEECH_ENABLED: active ? '1' : '0',
      AZURE_SPEECH_REGION: 'westeurope',
      AZURE_SPEECH_KEY: 'unit-test-secret',
      MAISUA_SPEECH_DAILY_LIMIT: '2',
    },
    async (url, init) => {
      calls.push({ url: String(url), init: init! });
      return String(url).includes('.tts.') ? new Response('audio') : Response.json(response);
    },
  );
  server.on('request', (req, res) => void handle(req, res, () => res.end()));
  try {
    await testing(base, calls);
  } finally {
    server.closeAllConnections();
    server.close();
  }
}
const post = (origin: string) => ({
  method: 'POST',
  headers: { origin, 'X-Maisua-Oral': '1', 'Content-Type': 'audio/wav' },
  body: encodeWav(new Float32Array(32000).fill(0.1), 16000),
});
test('Servicio cerrado por defecto, sin llamadas de pago', async () => {
  await withSpeech(async (base, calls) => {
    assert.deepEqual(await (await fetch(base + '/api/oral/status')).json(), { enabled: false });
    assert.equal((await fetch(base + '/api/oral/assess/eng-t1-phrase-0', post(base))).status, 503);
    assert.equal(calls.length, 0);
  }, false);
});
test('La evaluación solo permite frases conocidas, origen configurado y un WAV validado', async () => {
  await withSpeech(async (base, calls) => {
    const route = base + '/api/oral/assess/fra-t1-phrase-1';
    assert.equal((await fetch(route, post('https://otro.invalid'))).status, 403);
    assert.equal((await fetch(route, { ...post(base), body: new Uint8Array(19000) })).status, 400);
    assert.equal((await fetch(route + '-word', post(base))).status, 400);
    assert.equal((await fetch(route + '-extra', post(base))).status, 404);
    assert.equal(calls.length, 0);
    const r = await fetch(route, post(base));
    assert.equal(r.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await r.json(), assess(response));
    assert.match(calls[0].url, /language=fr-FR/);
    const headers = new Headers(calls[0].init.headers);
    const conf = JSON.parse(
      Buffer.from(headers.get('Pronunciation-Assessment')!, 'base64').toString('utf8'),
    );
    assert.equal(conf.ReferenceText, 'Je m’appelle Camille.');
    assert.equal(conf.Granularity, 'Word');
  });
});
test('La lectura reutiliza solo audio del curso y respeta el límite de llamadas', async () => {
  await withSpeech(async (base, calls) => {
    const url = base + '/api/oral/listen/';
    for (const id of ['eng-t1-phrase-0', 'eng-t1-phrase-0', 'fra-t1-p-0-0']) {
      assert.equal(await (await fetch(url + id)).text(), 'audio');
    }
    assert.match(String(calls[0].init.body), /SoniaNeural/);
    assert.match(String(calls[1].init.body), /DeniseNeural/);
    assert.equal((await fetch(url + 'eng-t1-summary')).status, 429);
    assert.equal(calls.length, 2);
  });
});
