const errors = ['None', 'Mispronunciation', 'Omission', 'Insertion'] as const;
export type Word = { word: string; accuracy: number; errorType: (typeof errors)[number] };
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
        errors.includes(w.errorType),
    )
  );
}

export function tone(w: Word) {
  if (w.errorType === 'Omission' || w.accuracy < 60) return 'low';
  return w.accuracy < 80 ? 'medium' : 'high';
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
