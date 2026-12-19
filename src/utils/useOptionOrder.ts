import { useMemo, useState } from 'react';
import { newOptionSeed, presentOptions, type OptionsQuestion } from './optionOrder';

export function useOptionOrder(questions: readonly OptionsQuestion[], initialSeed?: number) {
  const [seed, setSeed] = useState(() => initialSeed ?? newOptionSeed());
  const options = useMemo(() => presentOptions(questions, seed), [questions, seed]);
  return { options, seed, reshuffle: () => setSeed(newOptionSeed()) };
}
