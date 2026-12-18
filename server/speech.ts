import type { IncomingMessage, ServerResponse } from 'node:http';
import { Buffer } from 'node:buffer';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../src/data/subjectEnglishAndFrench.ts';
import { ENGLISH_AND_FRENCH_LESSONS } from '../src/data/lessonsEnglishAndFrench.ts';
import { assess } from '../src/oral/assessment.ts';
import { oralTopics, promptId, type Locale } from '../src/oral/course.ts';

type Line = { locale: Locale; text: string; practice?: boolean };
const texts = new Map<string, Line>();
for (const [id, { locale, prompts }] of Object.entries(oralTopics)) {
  prompts.forEach((p, i) => {
    texts.set(promptId(id, i), { locale, text: p.text, practice: true });
    texts.set(promptId(id, i) + '-word', { locale, text: p.focus });
  });
  const lesson = ENGLISH_AND_FRENCH_LESSONS.find((l) => l.topicId === id)!;
  const topic = [...ENGLISH_CONTENT.topics, ...FRANCAIS_CONTENT.topics].find((t) => t.id === id)!;
  texts.set(id + '-summary', { locale, text: topic.summary });
  lesson.sections.forEach((s, i) =>
    s.paragraphs.forEach((text, j) => texts.set(id + '-p-' + i + '-' + j, { locale, text })),
  );
}
const maxBytes = 44 + 16000 * 2 * 15;
export function isRecording(b: Buffer) {
  return (
    b.length >= 44 + 16000 &&
    b.length <= maxBytes &&
    b.length % 2 === 0 &&
    b.toString('ascii', 0, 4) === 'RIFF' &&
    b.readUInt32LE(4) === b.length - 8 &&
    b.toString('ascii', 8, 16) === 'WAVEfmt ' &&
    b.readUInt32LE(16) === 16 &&
    b.readUInt16LE(20) === 1 &&
    b.readUInt16LE(22) === 1 &&
    b.readUInt32LE(24) === 16000 &&
    b.readUInt32LE(28) === 32000 &&
    b.readUInt16LE(32) === 2 &&
    b.readUInt16LE(34) === 16 &&
    b.toString('ascii', 36, 40) === 'data' &&
    b.readUInt32LE(40) === b.length - 44
  );
}
function xml(s: string) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
export function createSpeech(env: Record<string, string | undefined>, request = fetch) {
  const key = env.AZURE_SPEECH_KEY?.trim(),
    region = env.AZURE_SPEECH_REGION?.trim(),
    origin = env.MAISUA_ORIGIN;
  const host =
    origin && URL.canParse(origin) && new URL(origin).origin === origin ? new URL(origin).host : '';
  const enabled = !!(
    host &&
    key &&
    region &&
    /^[a-z0-9]+$/.test(region) &&
    origin &&
    env.MAISUA_SPEECH_ENABLED === '1'
  );
  // Only cache audio synthesized from fixed course material. Never cache attempts or scores.
  const audio = new Map<string, Buffer>();
  let windowStart = 0,
    used = 0,
    day = '',
    daily = 0,
    inFlight = 0;
  const limit = Number(env.MAISUA_SPEECH_DAILY_LIMIT ?? 300);
  return async function speech(req: IncomingMessage, res: ServerResponse, next: () => void) {
    const path = req.url ?? '';
    if (!path.startsWith('/api/oral/')) return next();
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    const json = (status: number, data: unknown = {}) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };
    if (path === '/api/oral/status' && req.method === 'GET')
      return json(200, { enabled: enabled && req.headers.host === host });
    if (!enabled) return json(503);
    const match = path.match(/^\/api\/oral\/(listen|assess)\/([a-z0-9-]+)$/);
    const line = match && texts.get(match[2]);
    if (!match || !line) return json(404);
    const testing = match[1] === 'assess';
    if (req.method !== (testing ? 'POST' : 'GET')) return json(405);
    if (
      req.headers.host !== host ||
      (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') ||
      (testing && (req.headers.origin !== origin || req.headers['x-maisua-oral'] !== '1'))
    )
      return json(403);
    if (testing && (!line.practice || req.headers['content-type'] !== 'audio/wav')) return json(400);
    const play = (buf: Buffer) => {
      res.writeHead(200, {
        'Content-Type': 'audio/mpeg',
        'Content-Length': buf.length,
        'Cache-Control': 'private, max-age=86400',
      });
      res.end(buf);
    };
    const cached = audio.get(match[2]);
    if (!testing && cached) return play(cached);
    const now = Date.now(),
      date = new Date(now).toISOString().slice(0, 10);
    if (now - windowStart >= 60000) {
      windowStart = now;
      used = 0;
    }
    if (day !== date) {
      day = date;
      daily = 0;
    }
    if (used >= 60 || !(daily < limit) || inFlight >= 8) return json(429);
    inFlight++;
    const controller = new AbortController();
    const cancel = () => controller.abort();
    const timeout = setTimeout(cancel, 18000);
    res.once('close', cancel);
    try {
      const { locale, text } = line;
      const headers: Record<string, string> = { 'Ocp-Apim-Subscription-Key': key! };
      let url: string, body: string | Uint8Array<ArrayBuffer>;
      if (testing) {
        const len = Number(req.headers['content-length']);
        if (!Number.isInteger(len) || len > maxBytes || len < 16044) return json(413);
        const chunks: Buffer[] = [];
        let total = 0;
        for await (const chunk of req) {
          total += chunk.length;
          if (total > len) return json(413);
          chunks.push(chunk);
        }
        const b = Buffer.concat(chunks);
        if (b.length !== len || !isRecording(b)) return json(400);
        body = new Uint8Array(b);
        url =
          'https://' +
          region +
          '.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=' +
          locale +
          '&format=detailed';
        headers['Content-Type'] = 'audio/wav; codecs=audio/pcm; samplerate=16000';
        headers.Accept = 'application/json';
        headers['Pronunciation-Assessment'] = Buffer.from(
          JSON.stringify({
            ReferenceText: text,
            GradingSystem: 'HundredMark',
            Granularity: 'Word',
            Dimension: 'Comprehensive',
            EnableMiscue: 'True',
          }),
          'utf8',
        ).toString('base64');
      } else {
        url = 'https://' + region + '.tts.speech.microsoft.com/cognitiveservices/v1';
        headers['Content-Type'] = 'application/ssml+xml';
        headers['X-Microsoft-OutputFormat'] = 'audio-24khz-48kbitrate-mono-mp3';
        headers['User-Agent'] = 'Maisua';
        const voice = locale === 'en-GB' ? 'en-GB-SoniaNeural' : 'fr-FR-DeniseNeural';
        body =
          '<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="' +
          locale +
          '"><voice name="' +
          voice +
          '">' +
          xml(text) +
          '</voice></speak>';
      }
      if (used >= 60 || daily >= limit) return json(429);
      used++;
      daily++;
      const response = await request(url, {
        method: 'POST',
        headers,
        body,
        redirect: 'error',
        signal: controller.signal,
      });
      if (!response.ok) return json(response.status === 429 ? 429 : 502);
      if (testing) {
        const result = assess(await response.json());
        return result ? json(200, result) : json(422);
      }
      const data = Buffer.from(await response.arrayBuffer());
      if (!data.length) return json(502);
      audio.set(match[2], data);
      return play(data);
    } catch {
      if (!res.headersSent && !res.destroyed) json(502);
    } finally {
      clearTimeout(timeout);
      res.off('close', cancel);
      inFlight--;
    }
  };
}
