import { isNoSpeech, isResult, type Result } from './assessment';
import type { Locale } from './course';

const url = import.meta.env?.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '');
const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
// No remote requests in the default build, even if a public endpoint is configured.
export const configured = import.meta.env?.VITE_ORAL_REMOTE_APPROVED === 'true' && !!url && !!key;

export type Issue =
  'silence' | 'limit' | 'unavailable' | 'network' | 'invalid' | 'contract' | 'large';
export function issueFor(status: number): Issue {
  switch (status) {
    case 422:
      return 'silence';
    case 429:
      return 'limit';
    case 413:
      return 'large';
    case 400:
      return 'invalid';
    case 403:
    case 405:
    case 503:
      return 'unavailable';
    case 500:
    case 502:
      return 'limit';
    default:
      return 'network';
  }
}

export async function assess(
  audio: Blob,
  referenceText: string,
  language: Locale,
  signal: AbortSignal,
): Promise<Result | Issue> {
  if (!configured) return 'unavailable';
  if (
    !referenceText.trim() ||
    referenceText.length > 300 ||
    !['fr-FR', 'en-GB'].includes(language) ||
    audio.type !== 'audio/wav' ||
    audio.size <= 44
  )
    return 'invalid';
  if (audio.size > 2_000_000) return 'large';
  const form = new FormData();
  form.set('audio', audio, 'voz.wav');
  form.set('referenceText', referenceText);
  form.set('language', language);
  try {
    const response = await fetch(url + '/functions/v1/maisua-voz-piloto', {
      method: 'POST',
      body: form,
      signal,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      headers: { Authorization: 'Bearer ' + key, apikey: key },
    });
    if (!response.ok) return issueFor(response.status);
    const data: unknown = await response.json().catch(() => null);
    if (!isResult(data)) return 'contract';
    return isNoSpeech(data) ? 'silence' : data;
  } catch {
    return 'network';
  }
}

export async function requestModel(id: string, signal: AbortSignal) {
  if (!configured || !/^[0-9a-f]{16}$/.test(id)) return;
  const response = await fetch(url + '/functions/v1/maisua-voz-piloto?model=' + id, {
    signal,
    credentials: 'omit',
    redirect: 'error',
    headers: { Authorization: 'Bearer ' + key, apikey: key },
  });
  if (!response.ok || response.headers.get('content-type')?.split(';')[0] !== 'audio/mpeg') return;
  const audio = await response.blob();
  if (audio.size > 0 && audio.size <= 500000) return audio;
}
