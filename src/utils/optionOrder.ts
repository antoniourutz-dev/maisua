/** Display only: scores, selections and persisted answers use the source index. */
export interface OptionsQuestion {
  readonly options: readonly string[];
  readonly correctIndex: number;
}

export interface PresentedOption {
  readonly text: string;
  readonly originalIndex: number;
}

export const newOptionSeed = () => Math.floor(Math.random() * 0x100000000);

function randomFromSeed(seed: number) {
  let state = seed >>> 0;
  // This is a repeatable presentation seed, not a security or authentication token.
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let n = Math.imul(state ^ (state >>> 15), state | 1);
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
    return ((n ^ (n >>> 14)) >>> 0) / 0x100000000;
  };
}

function shuffle<T>(list: T[], random: () => number): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

/** Balance by number of options; distribute the possible remainder randomly.
 *  Then shuffle the targets as a whole, not a predictable A/B/C/D cycle.
 */
export function presentOptions(questions: readonly OptionsQuestion[], seed: number) {
  const random = randomFromSeed(seed);
  const counts = new Map<number, number>();
  for (const q of questions) {
    if (q.correctIndex >= 0 && q.correctIndex < q.options.length) {
      counts.set(q.options.length, (counts.get(q.options.length) ?? 0) + 1);
    }
  }
  const slots = new Map<number, number[]>();
  for (const [size, count] of counts) {
    const remainderOrder = shuffle(Array.from({ length: size }, (_, i) => i), random);
    slots.set(size, shuffle(Array.from({ length: count }, (_, i) => remainderOrder[i % size]), random));
  }
  return questions.map(({ options, correctIndex }): PresentedOption[] => {
    const all = options.map((text, originalIndex) => ({ text, originalIndex }));
    if (correctIndex < 0 || correctIndex >= all.length) return shuffle(all, random);
    const correct = all[correctIndex];
    const distractors = shuffle(all.filter(({ originalIndex }) => originalIndex !== correctIndex), random);
    distractors.splice(slots.get(all.length)!.pop()!, 0, correct);
    return distractors;
  });
}
