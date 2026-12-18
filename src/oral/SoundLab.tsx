import { useState } from 'react';
import { AudioLines, Volume2, Square } from 'lucide-react';
import type { Voice } from './useVoice';
import { tone } from './assessment';

export function SoundLab({ voice: v }: { voice: Voice }) {
  const { t } = v;
  const items = v.result!.words.flatMap((word, index) =>
    word.phonemes?.length && word.errorType !== 'Omission' && word.errorType !== 'Insertion'
      ? [{ word, index, sounds: word.phonemes, lowest: Math.min(...word.phonemes) }]
      : [],
  );
  const [picked, pick] = useState<number>();
  if (!items.length) return null;
  const current =
    items.find((item) => item.index === picked) ??
    items.reduce((a, b) => (a.lowest <= b.lowest ? a : b));
  const { word, index, sounds, lowest } = current;
  const weakest = sounds.indexOf(lowest);
  const playing = v.playing === 'lab-' + index;
  return (
    <section className="soundLab" aria-label={t.lab}>
      <h5>
        <AudioLines />
        {t.lab}
      </h5>
      <p>{t.phonemeHelp}</p>
      <div className="oralButtons" role="group" aria-label={t.pickSoundWord}>
        {items.map((item) => (
          <button
            key={item.index}
            lang={v.locale}
            aria-pressed={item.index === index}
            onClick={() => {
              if (v.playing) v.cancel();
              pick(item.index);
            }}
          >
            {item.word.word}
          </button>
        ))}
      </div>
      <div className="oralRow">
        <button onClick={() => v.play('lab-' + index, word.word)} aria-pressed={playing}>
          {playing ? <Square /> : <Volume2 />} {playing ? t.stop : t.play}{' '}
          <span lang={v.locale}>{word.word}</span>
        </button>
        <span role="status">
          {lowest < 80 ? t.practiseSound + ' ' + (weakest + 1) + ' · ' + word.word : t.soundGood}
        </span>
      </div>
      <ol>
        {sounds.map((value, i) => (
          <li key={i} className={tone({ word: word.word, accuracy: value, errorType: 'None' })}>
            <span>
              {t.sound} {i + 1}
            </span>
            <strong>{value.toLocaleString([v.language, 'es'])}</strong>
            <i aria-hidden="true" style={{ width: value + '%' }} />
          </li>
        ))}
      </ol>
      <p>{t.soundsNote}</p>
    </section>
  );
}
