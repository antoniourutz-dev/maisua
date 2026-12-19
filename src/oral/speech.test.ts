import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  speechHandler,
  validWav,
  normalise,
} from '../../supabase/functions/maisua-voz-piloto/speech.ts';
import { quotaClient } from '../../supabase/functions/maisua-voz-piloto/quota.ts';
import models from '../../supabase/functions/maisua-voz-piloto/models.json' with { type: 'json' };
import { controlReading, oralTopics } from './course';
import { challenges } from './challenges';
import { encodeWav } from './record';
import { isResult } from './assessment';

const url = 'https://example.test/functions/v1/maisua-voz-piloto';
const headers = { apikey: 'test', Authorization: 'Bearer test' };
const sample = encodeWav(new Float32Array(4000).fill(0.25), 16000);
const origin = 'https://example.test';
const options = {
  enabled: true,
  region: 'francecentral',
  allowedOrigins: origin,
  reserve: async () => 'ok' as const,
};
const makePost = (language = 'fr-FR', text = 'Je vais au cinéma.') => {
  const body = new FormData();
  body.append('audio', new Blob([sample], { type: 'audio/wav' }), 'voz.wav');
  body.append('language', language);
  body.append('referenceText', text);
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
  }, options);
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
  }, options);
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
  }, options);
  const pending = handler(makePost());
  assert.equal((await handler(makePost())).status, 429);
  assert.equal((await pending).status, 429);
  assert.equal(calls, 1);
  assert.equal((await handler(makePost())).status, 422);
  assert.equal(calls, 2);
});
test('CORS cerrado, operación desactivada por defecto y región explícita', async () => {
  const never: typeof fetch = async () => assert.fail('Unexpected outbound call');
  const reserve = async () => assert.fail('Unexpected reservation');
  const handler = speechHandler(['test'], 'test', never, { ...options, reserve });
  const denied = await handler(new Request(url, { method: 'OPTIONS', headers: { origin: 'https://other.test' } }));
  assert.equal(denied.status, 403);
  assert.equal(denied.headers.get('Access-Control-Allow-Origin'), null);
  const preflight = await handler(new Request(url, { method: 'OPTIONS', headers: { origin } }));
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  for (const config of [{}, { ...options, region: 'eastus' }, { ...options, allowedOrigins: '*' }]) {
    const locked = speechHandler(['test'], 'test', never, { ...config, reserve });
    assert.equal((await locked(makePost())).status, 403);
  }
});

test('Valida texto del catálogo e idioma como par, y usa la grafía canónica', async () => {
  let reservations = 0;
  let outbound = 0;
  const handler = speechHandler(['test'], 'test', async (destination, init) => {
    outbound++;
    assert.equal(new URL(String(destination)).searchParams.get('language'), 'fr-FR');
    const config = JSON.parse(Buffer.from(new Headers(init?.headers).get('Pronunciation-Assessment')!, 'base64').toString('utf8'));
    assert.equal(config.ReferenceText, 'Je vais au cinéma.');
    return Response.json(data);
  }, { ...options, reserve: async () => { reservations++; return 'ok'; } });
  assert.equal((await handler(makePost('fr-FR', 'Une autre phrase.'))).status, 400);
  assert.equal((await handler(makePost('en-GB'))).status, 400);
  assert.equal((await handler(makePost('fr-FR', 'Je vais au cinéma'))).status, 400);
  assert.equal(reservations, 0);
  assert.equal(outbound, 0);
  assert.equal((await handler(makePost('fr-FR', 'Je vais au cinéma.'.normalize('NFD')))).status, 200);
  assert.equal(reservations, 1);
  assert.equal(outbound, 1);
});

test('Tamaño real del multipart se limita antes de reservar, sin Content-Length', async () => {
  const handler = speechHandler(['test'], 'test', async () => assert.fail('Unexpected outbound call'), {
    ...options,
    reserve: async () => assert.fail('Unexpected reservation'),
  });
  const body = new FormData();
  body.append('audio', new Blob([new Uint8Array(1_000_000)], { type: 'audio/wav' }), 'voz.wav');
  body.append('language', 'fr-FR');
  body.append('referenceText', 'Je vais au cinéma.');
  const request = new Request(url, { method: 'POST', headers, body });
  assert.equal(request.headers.get('content-length'), null);
  assert.equal((await handler(request)).status, 413);
});

test('STT y TTS sin caché requieren permiso global y fallan cerrado', async () => {
  for (const reason of ['rate', 'daily', 'monthly', 'unavailable'] as const) {
    let calls = 0;
    const reserve = async () => { calls++; return reason; };
    const handler = speechHandler(['test'], 'test', async () => assert.fail('Unexpected outbound call'), { ...options, reserve });
    const want = reason === 'unavailable' ? 502 : 429;
    assert.equal((await handler(makePost())).status, want);
    assert.equal((await handler(makeGet(Object.keys(models)[0]))).status, want);
    assert.equal(calls, 2);
  }
});

test('Reserva transmite únicamente credencial interna y cuerpo vacío. Alerta sin datos personales', async () => {
  let warnings = 0;
  const reserve = quotaClient(origin, 'synthetic-server-key', async (destination, init) => {
    assert.equal(String(destination), origin + '/rest/v1/rpc/maisua_voice_reserve');
    assert.deepEqual(Object.fromEntries(new Headers(init?.headers)), {
      apikey: 'synthetic-server-key',
      'content-type': 'application/json',
    });
    assert.equal(init?.body, '{}');
    assert.equal(init?.redirect, 'error');
    return Response.json('ok_warning');
  }, () => { warnings++; });
  assert.equal(await reserve(), 'ok');
  assert.equal(warnings, 1);
  for (const bad of [Response.json('other'), new Response(null, { status: 503 })]) {
    assert.equal(await quotaClient(origin, 'synthetic-server-key', async () => bad)(), 'unavailable');
  }
});

test('Controles de omisión: referencias fijas de inglés y francés admitidas solo en STT', async () => {
  const calls: string[] = [];
  const handler = speechHandler(['test'], 'test', async (url, init) => {
    const params = new URL(String(url)).searchParams;
    calls.push(params.get('language')!);
    const cfg = JSON.parse(Buffer.from(new Headers(init?.headers).get('Pronunciation-Assessment')!, 'base64').toString('utf8'));
    const control = controlReading[params.get('language') as keyof typeof controlReading];
    assert.equal(cfg.ReferenceText, control.text.slice(0, -1) + ' ' + control.last + '.');
    return Response.json({ RecognitionStatus: 'NoMatch' });
  }, options);
  for (const [locale, control] of Object.entries(controlReading)) {
    const line = control.text.slice(0, -1) + ' ' + control.last + '.';
    assert.equal((await handler(makePost(locale, line))).status, 422);
  }
  assert.equal((await handler(makeGet(encodeURIComponent('Je vais au cinéma demain.')))).status, 400);
  assert.equal((await handler(makePost('fr-FR', 'Je vais au cinéma demain soir.'))).status, 400);
  assert.deepEqual(calls, ['en-GB', 'fr-FR']);
});
