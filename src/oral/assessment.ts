const errors = ['None', 'Mispronunciation', 'Omission', 'Insertion'] as const;
export type Word = {
  phonemes?: number[];
  word: string;
  accuracy: number;
  errorType: (typeof errors)[number];
};
export type Result = {
  recognizedText: string;
  scores: { pronScore: number; accuracy: number; fluency: number; completeness: number };
  words: Word[];
};

function score(n: unknown) {
  return typeof n === 'number' && n >= 0 && n <= 100;
}

export function isResult(value: unknown): value is Result {
  const r = value as Result | null;
  return (
    typeof r?.recognizedText === 'string' &&
    score(r.scores?.pronScore) &&
    score(r.scores.accuracy) &&
    score(r.scores.fluency) &&
    score(r.scores.completeness) &&
    Array.isArray(r.words) &&
    r.words.length > 0 &&
    r.words.every(
      (w) =>
        typeof w?.word === 'string' &&
        w.word.trim() &&
        score(w.accuracy) &&
        errors.includes(w.errorType) &&
        (w.phonemes === undefined ||
          (Array.isArray(w.phonemes) && w.phonemes.length <= 100 && w.phonemes.every(score))),
    )
  );
}

export function tone(w: Word) {
  if (w.errorType === 'Omission' || w.accuracy < 60) return 'low';
  return w.accuracy < 80 || w.errorType !== 'None' ? 'medium' : 'high';
}

// The pilot can return a successful HTTP response with just punctuation for silence.
export function isNoSpeech({ recognizedText, scores, words }: Result) {
  return (
    !/[\p{L}\p{N}]/u.test(recognizedText) &&
    words.length > 0 &&
    words.every((w) => w.errorType === 'Omission') &&
    scores.pronScore === 0 &&
    scores.accuracy === 0 &&
    scores.fluency === 0 &&
    scores.completeness === 0
  );
}

// Scripted reading without prosody. Explain only reproducible scores.
// The displayed mark always comes from Azure, even if its weighting changes.
export function readingWeights(scores: Result['scores']) {
  const metrics = (['accuracy', 'fluency', 'completeness'] as const)
    .map((key) => ({ key, value: scores[key] }))
    .sort((a, b) => a.value - b.value);
  const parts = metrics.map((item, i) => ({ ...item, weight: i === 0 ? 60 : 20 }));
  const total = parts.reduce((sum, p) => sum + p.value * p.weight, 0);
  return Math.round(total / 10) / 10 === scores.pronScore ? parts : undefined;
}

export function coaching({ words, scores }: Result) {
  const omitted = words.find((w) => w.errorType === 'Omission');
  if (omitted) return { tip: 'focus', word: omitted.word } as const;
  if (scores.fluency < 80 && scores.fluency < Math.min(scores.accuracy, scores.completeness))
    return { tip: 'rhythm' } as const;
  const byAccuracy = [...words].sort((a, b) => a.accuracy - b.accuracy);
  const target =
    byAccuracy.find((w) => w.errorType === 'Mispronunciation') ??
    byAccuracy.find((w) => w.errorType === 'None' && w.accuracy < 80);
  if (target) return { tip: 'focus', word: target.word } as const;
  if (words.some((w) => w.errorType === 'Insertion')) return { tip: 'extra' } as const;
  if (scores.completeness < 80) return { tip: 'whole' } as const;
  if (scores.accuracy < 80) return { tip: 'clarity' } as const;
  return { tip: 'praise' } as const;
}

// A reading score describes a single utterance. Keep the service's exact values.
export function scoreNotice({ scores, words }: Result) {
  if (scores.pronScore !== 100) return;
  if (!readingWeights(scores) || words.some((w) => tone(w) !== 'high')) return 'reviewScore';
  return 'topScore';
}

export function checkOmission(result: Result, last: string) {
  const target = result.words.find((w) => w.word.toLowerCase() === last);
  if (!target || !result.words.some((w) => w !== target && w.errorType === 'None'))
    return 'unclear';
  if (target.errorType === 'Omission' && result.scores.pronScore < 100) return 'detected';
  return 'notDetected';
}
