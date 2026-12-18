export type WordMark = { word: string; accuracy?: number; error: string };
export type Result = {
  accuracy: number;
  fluency: number;
  completeness: number;
  score?: number;
  words: WordMark[];
};
export function validScore(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
    ? Math.round(value)
    : undefined;
}
type Metrics = {
  AccuracyScore?: number;
  FluencyScore?: number;
  CompletenessScore?: number;
  PronScore?: number;
  ErrorType?: string;
};
type AzureItem = Metrics & { PronunciationAssessment?: Metrics; Word?: string; Words?: AzureItem[] };
export function assess(payload: { RecognitionStatus?: string; NBest?: AzureItem[] }): Result | null {
  const best = payload?.NBest?.[0];
  if (payload?.RecognitionStatus !== 'Success' || !best) return null;
  const stats = best.PronunciationAssessment ?? best;
  const accuracy = validScore(stats.AccuracyScore),
    fluency = validScore(stats.FluencyScore),
    completeness = validScore(stats.CompletenessScore);
  if (accuracy === undefined || fluency === undefined || completeness === undefined) return null;
  const words: WordMark[] = [];
  for (const item of best.Words ?? []) {
    const detail = item.PronunciationAssessment ?? item;
    // Do not return off-script speech in the response.
    if (typeof item.Word !== 'string' || !item.Word || detail.ErrorType === 'Insertion') continue;
    words.push({
      word: item.Word,
      accuracy: validScore(detail.AccuracyScore),
      error: detail.ErrorType ?? 'None',
    });
  }
  return { accuracy, fluency, completeness, score: validScore(stats.PronScore), words };
}
export const needsWork = (w: WordMark) =>
  w.error === 'Omission' ||
  w.error === 'Mispronunciation' ||
  (w.accuracy !== undefined && w.accuracy < 70);
export function suggest(r: Result) {
  const missed = r.words.find((w) => w.error === 'Omission');
  if (missed)
    return 'Puede que no se oyera «' + missed.word + '». Repite la frase sin saltarte esa parte.';
  const practice = r.words.filter(needsWork).sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0))[0];
  if (practice)
    return 'Practica «' + practice.word + '» despacio y después vuelve a leer la frase entera.';
  if (r.completeness < 85) return 'Prueba a leer hasta el final de la frase sin perder ninguna palabra.';
  if (r.fluency < 75) return 'Escucha dónde hace pausas la voz y prueba a unir las palabras en grupos.';
  if (r.accuracy < 75)
    return 'Repite a velocidad lenta y fíjate en el sonido que se propone en la pista.';
  return '¡Se entiende bien! Prueba ahora a decirlo sin mirar la frase.';
}
