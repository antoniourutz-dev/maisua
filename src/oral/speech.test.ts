import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  speechHandler,
  validWav,
  normalise,
} from '../../supabase/functions/maisua-voz-piloto/speech.ts';
import models from '../../supabase/functions/maisua-voz-piloto/models.json' with { type: 'json' };
import { oralTopics } from './course';
import { challenges } from './challenges';
import { encodeWav } from './record';
import { isResult } from './assessment';

const url = 'https://example.test/functions/v1/maisua-voz-piloto';
const headers = { apikey: 'test', Authorization: 'Bearer test' };
const sample = encodeWav(new Float32Array(4000).fill(0.25), 16000);
const makePost = (language = 'fr-FR') => {
  const body = new FormData();
  body.append('audio', new Blob([sample], { type: 'audio/wav' }), 'voz.wav');
  body.append('language', language);
  body.append('referenceText', 'Je vais au cinéma.');
  return new Request(url, { method: 'POST', headers, body });
};
const makeGet = (id: string) => new Request(url + '?model=' + id, { headers });
const data = {
  RecognitionStatus: 'Success',
  NBest: [
    {
      Display: 'Au cinéma.',
      PronScore: 83.2,
      AccuracyScore: 72,
      FluencyScore: 100,
      CompletenessScore: 100,
      Words: [
        { Word: 'au', AccuracyScore: 100, ErrorType: 'None', Phonemes: [{ AccuracyScore: 100 }] },
        {
          Word: 'cinéma',
          AccuracyScore: 65,
          ErrorType: 'None',
          Phonemes: [{ AccuracyScore: 71 }, { AccuracyScore: 40 }, { AccuracyScore: 82 }],
        },
      ],
    },
  ],
};
test('Catálogo de síntesis limitado a las 65 lecturas y sus idiomas', () => {
  const texts = Object.entries(oralTopics).flatMap(([topic, { locale, prompts }]) =>
    [...prompts, ...challenges[topic]].map((p) => ({ locale, text: p.text })),
  );
  assert.equal(texts.length, 65);
  assert.deepEqual(Object.values(models), texts);
});
test('Una única evaluación por fonemas en formato UTF-8 conserva la puntuación y omite datos privados', async () => {
  let calls = 0;
  let sent: RequestInit | undefined;
  const handler = speechHandler(['test'], 'test', async (_url, init) => {
    calls++;
    sent = init;
    return Response.json(data);
  });
  const result = await handler(makePost());
  assert.equal(result.status, 200);
  assert.equal(calls, 1);
  assert.equal(result.headers.get('Cache-Control'), 'no-store');
  const config = JSON.parse(
    Buffer.from(new Headers(sent?.headers).get('Pronunciation-Assessment')!, 'base64').toString(
      'utf8',
    ),
  );
  assert.equal(config.ReferenceText, 'Je vais au cinéma.');
  assert.equal(config.Granularity, 'Phoneme');
  assert.equal(config.EnableMiscue, true);
  assert.equal(config.EnableProsodyAssessment, undefined);
  const payload = await result.json();
  assert.ok(isResult(payload));
  assert.equal(payload.scores.pronScore, 83.2);
  assert.deepEqual(payload.words[1].phonemes, [71, 40, 82]);
  assert.equal(isResult({ ...payload, words: [{ ...payload.words[1], phonemes: [101] }] }), false);
  assert.equal(
    isResult(
      normalise({
        ...data,
        NBest: [
          { ...data.NBest[0], Words: [{ Word: 'le', ErrorType: 'Omission', AccuracyScore: 0 }] },
        ],
      }),
    ),
    true,
  );
});
test('Solo voces permitidas, sin SSML externo, sin reenvíos y con caché exclusiva de modelos', async () => {
  const bodies: string[] = [];
  const handler = speechHandler(['test'], 'test', async (_url, init) => {
    bodies.push(String(init?.body));
    return new Response(new Uint8Array([1, 2]), { headers: { 'Content-Type': 'audio/mpeg' } });
  });
  assert.equal((await handler(new Request(url))).status, 403);
  assert.equal((await handler(makeGet('constructor'))).status, 400);
  assert.equal((await handler(makeGet('other&text=hello'))).status, 400);
  assert.equal((await handler(makePost('en-US'))).status, 400);
  assert.equal(bodies.length, 0);
  for (const locale of ['en-GB', 'fr-FR']) {
    const id = Object.entries(models).find(([, line]) => line.locale === locale)![0];
    const response = await handler(makeGet(id));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Content-Type'), 'audio/mpeg');
    assert.equal((await handler(makeGet(id))).status, 200);
  }
  assert.equal(bodies.length, 2);
  assert.match(bodies[0], /en-GB-SoniaNeural/);
  assert.match(bodies[1], /fr-FR-DeniseNeural/);
});
test('El servidor valida duración, formato y tamaño de datos WAV independientemente de la extensión', () => {
  assert.equal(validWav(sample), true);
  for (const [offset, n] of [
    [22, 2],
    [24, 8000],
    [34, 8],
    [40, 500000],
  ]) {
    const changed = sample.slice(0);
    new DataView(changed).setUint32(offset, n, true);
    assert.equal(validWav(changed), false);
  }
  const long = new Uint8Array(960046);
  long.set(new Uint8Array(sample));
  const view = new DataView(long.buffer);
  view.setUint32(4, long.length - 8, true);
  view.setUint32(40, long.length - 44, true);
  assert.equal(validWav(long.buffer), false);
});
test('Una petición simultánea se rechaza sin reintentar y se recupera tras un límite', async () => {
  let calls = 0;
  const handler = speechHandler(['test'], 'test', async () => {
    calls++;
    return calls === 1
      ? new Response(null, { status: 429 })
      : Response.json({ RecognitionStatus: 'NoMatch' });
  });
  const pending = handler(makePost());
  assert.equal((await handler(makePost())).status, 429);
  assert.equal((await pending).status, 429);
  assert.equal(calls, 1);
  assert.equal((await handler(makePost())).status, 422);
  assert.equal(calls, 2);
});
test('Respeta los orígenes del piloto y limita el uso por IP sin llamar a Azure', async () => {
  const origin = 'https://example.test';
  const handler = speechHandler(['test'], 'test', async () => assert.fail('Unexpected request'), {
    allowedOrigins: 'https://second.test, ' + origin,
  });
  const request = (host: string, ip = '192.0.2.1', method = 'GET') =>
    handler(new Request(url, { method, headers: { ...headers, origin: host, 'x-forwarded-for': ip } }));
  const denied = await request('https://other.test');
  assert.equal(denied.status, 403);
  assert.notEqual(denied.headers.get('Access-Control-Allow-Origin'), '*');
  const preflight = await request(origin, '192.0.2.1', 'OPTIONS');
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  for (let i = 0; i < 20; i++) assert.equal((await request(origin)).status, 400);
  assert.equal((await request(origin)).status, 429);
  assert.equal((await request(origin, '192.0.2.2')).status, 400);
});
