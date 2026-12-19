import models from './models.json' with { type: 'json' };
import type { Reserve } from './quota.ts';

const voices = { 'en-GB': 'en-GB-SoniaNeural', 'fr-FR': 'fr-FR-DeniseNeural' } as const;
type Locale = keyof typeof voices;
type Model = { text: string; locale: Locale };
type Sound = { AccuracyScore: number };
type AzureWord = {
  Word: string;
  AccuracyScore: number;
  ErrorType: string;
  Phonemes?: (Sound & { PronunciationAssessment?: Sound })[];
  PronunciationAssessment?: { AccuracyScore: number; ErrorType: string };
};
type Metrics = {
  PronScore: number;
  AccuracyScore: number;
  FluencyScore: number;
  CompletenessScore: number;
};
type Assessment = {
  RecognitionStatus: string;
  DisplayText?: string;
  NBest?: (Metrics & {
    Display?: string;
    PronunciationAssessment?: Metrics;
    Words?: AzureWord[];
  })[];
};
const validScore = (n: unknown): n is number => typeof n === 'number' && n >= 0 && n <= 100;
export function normalise(data: Assessment) {
  const best = data.NBest?.[0];
  if (!best || !Array.isArray(best.Words) || !best.Words.length) return;
  const metrics = best.PronunciationAssessment ?? best;
  const scores = {
    pronScore: metrics.PronScore,
    accuracy: metrics.AccuracyScore,
    fluency: metrics.FluencyScore,
    completeness: metrics.CompletenessScore,
  };
  if (!Object.values(scores).every(validScore)) return;
  const words = best.Words.map((w) => {
    const assessment = w.PronunciationAssessment ?? w;
    const phonemes = w.Phonemes?.map((p) => (p.PronunciationAssessment ?? p).AccuracyScore);
    return {
      word: w.Word,
      accuracy: assessment.AccuracyScore,
      errorType: assessment.ErrorType,
      ...(assessment.ErrorType !== 'Omission' &&
      assessment.ErrorType !== 'Insertion' &&
      phonemes?.length &&
      phonemes.every(validScore)
        ? { phonemes }
        : {}),
    };
  });
  if (
    words.some(
      (w) =>
        !w.word ||
        !validScore(w.accuracy) ||
        !['None', 'Mispronunciation', 'Omission', 'Insertion'].includes(w.errorType),
    )
  )
    return;
  return { recognizedText: best.Display ?? data.DisplayText ?? '', scores, words };
}

// Check the actual PCM payload independently of the filename and browser metadata.
export function validWav(audio: ArrayBuffer) {
  if (audio.byteLength <= 44 || audio.byteLength > 2_000_000) return false;
  const view = new DataView(audio);
  const u32 = (i: number) => view.getUint32(i, true);
  const u16 = (i: number) => view.getUint16(i, true);
  const tag = (i: number) => String.fromCharCode(...new Uint8Array(audio, i, 4));
  if (tag(0) !== 'RIFF' || u32(4) !== audio.byteLength - 8 || tag(8) !== 'WAVE') return false;
  let format = false,
    data = false;
  for (let i = 12; i < audio.byteLength;) {
    if (i + 8 > audio.byteLength) return false;
    const size = u32(i + 4),
      start = i + 8;
    if (start + size > audio.byteLength) return false;
    if (tag(i) === 'fmt ') {
      if (
        format ||
        size < 16 ||
        u16(start) !== 1 ||
        u16(start + 2) !== 1 ||
        u32(start + 4) !== 16000 ||
        u32(start + 8) !== 32000 ||
        u16(start + 12) !== 2 ||
        u16(start + 14) !== 16
      )
        return false;
      format = true;
    } else if (tag(i) === 'data') {
      if (!format || data || !size || size % 2 || size > 30 * 32000) return false;
      data = true;
    }
    i = start + size + (size % 2);
  }
  return format && data;
}

const responseHeaders = {
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};
const error = (status: number, message: string) =>
  Response.json({ error: message }, { status, headers: responseHeaders });
const audioResponse = (audio: Blob) =>
  new Response(audio, {
    headers: {
      ...responseHeaders,
      'Content-Type': 'audio/mpeg',
      'Cache-Control': 'private, max-age=2592000, immutable',
    },
  });
const escapeText = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const catalogue = Object.values(models) as Model[];
// The omission check reads a shorter line; STT scores the fixed full reference.
// English is already in models.json. The French control is not a TTS model.
const assessmentOnly: readonly Model[] = [
  { locale: 'fr-FR', text: 'Je vais au cinéma demain.' },
];
const assessmentCatalogue = [...catalogue, ...assessmentOnly];
const maxBody = 1_000_000;

// Enforce the size while streaming, even when Content-Length is absent.
async function boundedMultipart(req: Request) {
  const claimed = req.headers.get('content-length');
  if (claimed !== null && (!/^\d+$/.test(claimed) || Number(claimed) > maxBody)) return 'large';
  const contentType = req.headers.get('content-type');
  if (!contentType?.toLowerCase().startsWith('multipart/form-data;') || !req.body)
    return 'invalid';
  const reader = req.body.getReader();
  const bytes = new Uint8Array(maxBody);
  let length = 0;
  let expired = false;
  const timer = setTimeout(() => {
    expired = true;
    void reader.cancel().catch(() => undefined);
  }, 5000);
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.byteLength > maxBody - length) {
        void reader.cancel().catch(() => undefined);
        return 'large';
      }
      bytes.set(value, length);
      length += value.byteLength;
    }
  } catch {
    return 'invalid';
  } finally {
    clearTimeout(timer);
    reader.releaseLock();
  }
  if (expired) return 'invalid';
  return new Response(bytes.subarray(0, length), { headers: { 'Content-Type': contentType } })
    .formData().catch(() => 'invalid' as const);
}

export function speechHandler(
  publishable: string[],
  speechKey: string | undefined,
  send: typeof fetch = fetch,
  { allowedOrigins = '', region = '', enabled = false, reserve }: {
    allowedOrigins?: string;
    region?: string;
    enabled?: boolean;
    reserve?: Reserve;
  } = {},
) {
  const origins = allowedOrigins.split(',').map((s) => s.trim()).filter((s) => {
    try { return new URL(s).origin === s && s.startsWith('https://'); }
    catch { return false; }
  });
  // This is only an isolate guard. All new Azure calls also need a shared permit.
  let occupied = false;
  const cache = new Map<string, Blob>();
  async function handle(req: Request): Promise<Response> {
    if (req.method === 'OPTIONS')
      return new Response(null, { status: 204, headers: responseHeaders });
    if (req.method !== 'GET' && req.method !== 'POST') return error(405, 'method_not_allowed');
    const api = req.headers.get('apikey');
    if (!api || !publishable.includes(api) || req.headers.get('Authorization') !== 'Bearer ' + api)
      return error(403, 'forbidden');
    const reserveCall = reserve;
    if (!enabled || !speechKey || region !== 'francecentral' || !reserveCall || !origins.length)
      return error(403, 'unavailable');
    const query = new URL(req.url).searchParams;
    let model: Model | undefined,
      id = '';
    if (req.method === 'GET') {
      id = query.get('model') ?? '';
      if (query.size !== 1 || !Object.hasOwn(models, id)) return error(400, 'unknown_model');
      model = models[id as keyof typeof models] as Model;
      const previous = cache.get(id);
      if (previous) return audioResponse(previous);
    } else if (query.size) return error(400, 'invalid_request');
    if (occupied) return error(429, 'busy');
    occupied = true;
    try {
      async function permit(call: Reserve) {
        const outcome = await call();
        if (outcome === 'daily' || outcome === 'monthly' || outcome === 'rate') {
          const denied = error(429, outcome === 'rate' ? 'rate_limited' : 'quota_limited');
          if (outcome === 'rate') denied.headers.set('Retry-After', '60');
          return denied;
        }
        if (outcome !== 'ok') return error(502, 'quota_unavailable');
      }
      const headers = new Headers({ 'Ocp-Apim-Subscription-Key': speechKey });
      if (model) {
        const { locale, text } = model;
        headers.set('Content-Type', 'application/ssml+xml');
        headers.set('X-Microsoft-OutputFormat', 'audio-24khz-48kbitrate-mono-mp3');
        headers.set('User-Agent', 'Maisua');
        const body =
          '<speak version="1.0" xml:lang="' +
          locale +
          '"><voice name="' +
          voices[locale] +
          '">' +
          escapeText(text) +
          '</voice></speak>';
        const denied = await permit(reserveCall);
        if (denied) return denied;
        const result = await send(
          `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,
          {
            method: 'POST',
            headers,
            body,
            redirect: 'error',
            signal: AbortSignal.timeout(7500),
          },
        );
        if (result.status === 429) return error(429, 'busy');
        if (!result.ok || !result.headers.get('Content-Type')?.startsWith('audio/mpeg'))
          return error(502, 'synthesis_failed');
        const audio = await result.blob();
        if (!audio.size || audio.size > 500000) return error(502, 'invalid_model');
        cache.set(id, audio);
        return audioResponse(audio);
      }
      const form = await boundedMultipart(req);
      if (form === 'large') return error(413, 'too_large');
      if (form === 'invalid' || [...form.keys()].length !== 3 ||
        ['audio', 'referenceText', 'language'].some((key) => form.getAll(key).length !== 1))
        return error(400, 'invalid_request');
      const file = form.get('audio');
      const text = form.get('referenceText');
      const language = form.get('language');
      if (!(file instanceof Blob) || typeof text !== 'string' || text.length > 300)
        return error(400, 'invalid_request');
      const line = assessmentCatalogue.find((item) => item.locale === language && item.text === text.normalize('NFC'));
      if (!line) return error(400, 'unknown_phrase');
      const wav = await file.arrayBuffer();
      if (!validWav(wav)) return error(400, 'invalid_wav');
      const denied = await permit(reserveCall);
      if (denied) return denied;
      const config = {
        ReferenceText: line.text,
        GradingSystem: 'HundredMark',
        Dimension: 'Comprehensive',
        Granularity: 'Phoneme',
        EnableMiscue: true,
      };
      const encoded = btoa(
        String.fromCharCode(...new TextEncoder().encode(JSON.stringify(config))),
      );
      headers.set('Pronunciation-Assessment', encoded);
      headers.set('Content-Type', 'audio/wav; codecs=audio/pcm; samplerate=16000');
      headers.set('Accept', 'application/json');
      const result = await send(
        `https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=` +
          line.locale +
          '&format=detailed',
        {
          method: 'POST',
          headers,
          body: wav,
          redirect: 'error',
          signal: AbortSignal.timeout(20000),
        },
      );
      if (result.status === 429) return error(429, 'busy');
      if (!result.ok) return error(502, 'assessment_failed');
      const data: Assessment = await result.json();
      if (['NoMatch', 'InitialSilenceTimeout', 'BabbleTimeout'].includes(data.RecognitionStatus))
        return error(422, 'no_recognition');
      const payload = data.RecognitionStatus === 'Success' && normalise(data);
      return payload
        ? Response.json(payload, { headers: responseHeaders })
        : error(502, 'invalid_assessment');
    } catch {
      return error(502, 'speech_unavailable');
    } finally {
      occupied = false;
    }
  }

  return async (req: Request): Promise<Response> => {
    const origin = req.headers.get('origin');
    const denied = origin && !origins.includes(origin);
    const response = denied ? error(403, 'origin_not_allowed') : await handle(req);
    response.headers.set('Vary', 'Origin');
    response.headers.delete('Access-Control-Allow-Origin');
    if (origin && !denied) response.headers.set('Access-Control-Allow-Origin', origin);
    return response;
  };
}
