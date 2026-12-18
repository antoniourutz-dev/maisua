import models from '../../supabase/functions/maisua-voz-piloto/models.json';
import type { Locale } from './course';
import { requestModel } from './supabase';

// Only pre-approved lesson lines can reach speech synthesis. Never cache microphone audio.
const cache = new Map<string, Blob>();
const ids = new Map(
  Object.entries(models).map(([id, line]) => [line.locale + '|' + line.text, id]),
);
export async function neuralModel(text: string, locale: Locale, signal: AbortSignal) {
  const id = ids.get(locale + '|' + text);
  if (!id || signal.aborted) return;
  const previous = cache.get(id);
  if (previous) return previous;
  const model = await requestModel(id, signal);
  if (model && !signal.aborted) {
    cache.set(id, model);
    return model;
  }
}
