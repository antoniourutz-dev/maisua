import { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Lightbulb,
  Mic,
  Play,
  Square,
  Trash2,
  Volume2,
  Check,
  RotateCcw,
} from 'lucide-react';
import { promptId, topicFor } from './course';
import { coaching, readingWeights, tone } from './assessment';
import { useLearning } from '../components/Learning';
import type { Voice } from './useVoice';
import './oral.css';

export function ReadLine({
  voice: v,
  id,
  text,
  name,
}: {
  voice: Voice;
  id: string;
  text: string;
  name: string;
}) {
  const active = v.playing === id;
  return (
    <span className="readLine">
      <button
        aria-label={(active ? v.t.stop : v.t.play) + ' ' + name}
        title={active ? v.t.stop : v.t.play}
        disabled={v.busy}
        aria-pressed={active}
        onClick={() => v.play(id, text)}
      >
        {active ? <Square /> : <Volume2 />}
      </button>
      {v.warning?.id === id && <span role="alert">{v.warning.message}</span>}
    </span>
  );
}
function Recording({ voice: v, model }: { voice: Voice; model?: string }) {
  const { t, attempt: own } = v;
  if (!own) return null;
  return (
    <div className="take">
      <button className="listen" onClick={() => v.play('self', '', false, own.wav)}>
        {v.playing === 'self' ? <Square /> : <Play />}{' '}
        {v.playing === 'self' ? t.stopOwn : t.playOwn}
      </button>
      {model && (
        <button onClick={() => v.play('comparison', model)}>
          {v.playing === 'comparison' ? (
            <>
              <Square /> {t.stop}
            </>
          ) : (
            <>
              <Volume2 /> {t.playModel}
            </>
          )}
        </button>
      )}
      <div aria-hidden="true">
        {Array.from({ length: 32 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                Math.min(100, 9 + (own.peaks[Math.floor((i * own.peaks.length) / 32)] ?? 0) * 600) +
                '%',
            }}
          />
        ))}
      </div>
      <span>
        {own.seconds.toLocaleString([v.language, 'es'], {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}{' '}
        s
      </span>
      <button aria-label={t.erase} title={t.erase} onClick={v.eraseRecording}>
        <Trash2 />
      </button>
    </div>
  );
}

function Feedback({ voice: v, model }: { voice: Voice; model: string }) {
  const { t, previous, locale } = v;
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = panel.current;
    if (element && element.getBoundingClientRect().bottom > window.innerHeight - 80)
      element.scrollIntoView({ block: 'start' });
  }, []);
  const { scores, recognizedText, words } = v.result!;
  const points = (n: number) => n.toLocaleString([v.language, 'es']);
  const review = coaching(v.result!);
  const weights = readingWeights(scores);
  return (
    <div className="speechFeedback" ref={panel}>
      <div className="scoreLine">
        <div role="status">
          <h4>
            {t.result} <b>{points(scores.pronScore)} / 100</b>
          </h4>
          {previous !== undefined && (
            <small>
              {t.last} · {points(previous)} / 100
            </small>
          )}
        </div>
        <div className="speechMetrics">
          {(['accuracy', 'fluency', 'completeness'] as const).map((metric) => (
            <label key={metric}>
              {t[metric]} <b>{points(scores[metric])} %</b>
              <progress max={100} value={scores[metric]} />
            </label>
          ))}
        </div>
      </div>
      <Recording voice={v} model={model} />
      {v.warning && <p role="alert">{v.warning.message}</p>}
      <p>
        {t.recognized} · <strong lang={locale}>{recognizedText || '—'}</strong>
      </p>
      <small>{t.wordHint}</small>
      <div className="speechWords">
        {words.map((w, i) => {
          const id = 'feedback-' + i;
          const active = v.playing === id;
          return (
            <button
              key={i}
              className={tone(w)}
              aria-pressed={active}
              onClick={() => v.play(id, w.word)}
            >
              <span>
                {active ? <Square /> : <Volume2 />}
                <strong lang={locale}>{w.word}</strong> {points(w.accuracy)}
              </span>
              {w.errorType !== 'None' && <span>{t[w.errorType]}</span>}
            </button>
          );
        })}
      </div>
      <p className="oralHint">
        <Lightbulb />
        <span>
          {t[review.tip]}
          {review.tip === 'focus' && (
            <>
              {' '}
              <strong lang={locale}>«{review.word}»</strong>.
            </>
          )}
        </span>
      </p>
      <details className="scoreGuide">
        <summary>{t.scoring}</summary>
        <p>{t.explanation}</p>
        {weights && (
          <>
            <p>{t.weights}</p>
            <ul>
              {weights.map(({ key, value, weight }) => (
                <li key={key}>
                  {t[key]}{' '}
                  <b>
                    {points(value)} × {v.language === 'eu' ? '% ' + weight : weight + ' %'}
                  </b>
                </li>
              ))}
            </ul>
          </>
        )}
      </details>
      <small>{t.estimate}</small>
    </div>
  );
}
export function OralPractice({
  topicId,
  voice: v,
  helper,
}: {
  topicId: string;
  voice: Voice;
  helper: boolean;
}) {
  const { update } = useLearning();
  const { t, language } = v;
  const [guided, setGuided] = useState(v.configured);
  const [index, show] = useState(0);
  const [translated, toggle] = useState(helper);
  const [done, mark] = useState<number[]>([]);
  const { locale, prompts } = topicFor(topicId)!;
  const prompt = prompts[index],
    id = promptId(topicId, index);

  const heard = v.heard,
    own = v.attempt;
  const completed = !!(own || v.result);
  const word = prompt.text.toLowerCase().indexOf(prompt.focus);
  const parts = [
    prompt.text.slice(0, word),
    prompt.text.slice(word, word + prompt.focus.length),
    prompt.text.slice(word + prompt.focus.length),
  ];
  function move(i: number) {
    if (completed && !done.includes(index)) mark([...done, index]);
    show(i);
    v.reset();
    toggle(helper);
  }
  const warning = v.warning;
  const count = done.length + (completed && !done.includes(index) ? 1 : 0);
  return (
    <section lang={language} className="oral" aria-labelledby="oral-title">
      <div className="oralTop">
        <h3 id="oral-title">
          <Headphones /> {t.title}{' '}
          <span lang={locale}>{locale === 'fr-FR' ? 'Écoute et répète' : 'Listen and repeat'}</span>
        </h3>
        <div className="oralSteps" aria-label={t.phrases}>
          {prompts.map((_, i) => (
            <button
              key={i}
              disabled={v.busy}
              aria-label={t.phrase + ' ' + (i + 1)}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => {
                if (index !== i) move(i);
              }}
            >
              {done.includes(i) && i !== index ? <Check /> : i + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="oralToolbar">
        <div className="oralModes">
          {[true, false].map((flag) => (
            <button
              key={String(flag)}
              disabled={v.busy}
              aria-pressed={guided === flag}
              onClick={() => {
                if (guided !== flag) {
                  v.reset();
                  setGuided(flag);
                }
              }}
            >
              {flag ? t.evaluate : t.practice}
            </button>
          ))}
        </div>
        <div className="oralLanguages" role="group" aria-label={t.language}>
          {(['es', 'eu'] as const).map((l) => (
            <button
              key={l}
              lang={l}
              aria-label={l === 'es' ? 'Castellano' : 'Euskara'}
              aria-pressed={language === l}
              onClick={() => update((s) => ({ ...s, language: l }))}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="oralBody">
        <div className="oralModel">
          <div className="oralRow">
            <small>1 · {t.model}</small>
            <button
              className="oralSlow"
              disabled={v.busy || !!v.playing}
              aria-pressed={v.slow}
              onClick={() => v.setSlow(!v.slow)}
            >
              {v.slow ? '0,72× · ' + t.slow : '1× · ' + t.normal}
            </button>
          </div>
          <p className="oralPhrase" lang={locale}>
            {parts[0]}
            <mark>{parts[1]}</mark>
            {parts[2]}
          </p>
          {(translated || helper) && (
            <p className="translation">{language === 'eu' ? prompt.eu.meaning : prompt.meaning}</p>
          )}
          <div className="oralButtons">
            <button
              className="listen"
              disabled={v.busy}
              onClick={() => v.play(id, prompt.text, true)}
            >
              {v.playing === id ? (
                <>
                  <Square /> {t.stop}
                </>
              ) : (
                <>
                  <Volume2 />
                  {heard ? t.replay : t.listen}
                </>
              )}
            </button>
            <button disabled={v.busy} onClick={() => v.play(id + '-word', prompt.focus)}>
              {v.playing === id + '-word' ? <Square /> : <AudioLines />}
              <span lang={locale}>{prompt.focus}</span>
            </button>
            {!helper && (
              <button className="oralLink" onClick={() => toggle(!translated)}>
                {translated ? t.hide : t.translate}
              </button>
            )}
          </div>
          <p className="oralHint">
            <Lightbulb />
            {language === 'eu' ? prompt.eu.tip : prompt.tip}
          </p>
        </div>
        <div className="oralTry">
          <small>2 · {guided ? t.repeat : t.compare}</small>
          {v.mode === 'recording' ? (
            <>
              <div className="recordMeter">
                <span>
                  {t.recording} · {Math.floor(v.level.seconds)} / 30 s
                </span>
                <meter
                  aria-label={t.volume}
                  min={0}
                  max={1}
                  value={Math.min(1, v.level.volume * 8)}
                />
              </div>
              <div className="oralButtons">
                <button className="stopVoice" onClick={v.finish}>
                  <Square /> {t.finish}
                </button>
                <button onClick={v.cancel}>{t.cancel}</button>
              </div>
            </>
          ) : v.mode !== 'ready' ? (
            <div role="status">
              {t[v.mode]} <button onClick={v.cancel}>{t.cancel}</button>
            </div>
          ) : (
            <>
              {own && !guided ? (
                <Recording voice={v} />
              ) : (
                !v.result && (
                  <p>{guided && !v.configured ? t.unavailable : v.canRecord ? t.ready : t.first}</p>
                )
              )}
              {(!guided || v.configured) && (
                <>
                  <div className="oralButtons">
                    <button
                      className={!guided && own ? '' : 'listen'}
                      disabled={!v.canRecord || !!v.playing}
                      onClick={() => v.record(guided ? prompt.text : undefined)}
                    >
                      <Mic />
                      {completed ? t.retry : t.record}
                    </button>
                  </div>
                  <p className="privacy">{guided ? t.privacy : t.local}</p>
                </>
              )}
            </>
          )}
          {warning &&
            !v.result &&
            !warning.id.includes('-p-') &&
            !warning.id.endsWith('-summary') && <p role="alert">{warning.message}</p>}
        </div>
      </div>
      {v.result && <Feedback voice={v} model={prompt.text} />}
      <footer>
        <button disabled={v.busy || !index} onClick={() => move(index - 1)}>
          <ChevronLeft />
          {t.previous}
        </button>
        <span aria-live="polite">
          {count === prompts.length ? t.complete : t.progress(count, prompts.length)}
        </span>
        <button
          disabled={v.busy}
          onClick={() => {
            if (index === prompts.length - 1) {
              move(0);
              mark([]);
            } else move(index + 1);
          }}
        >
          {index === prompts.length - 1 ? (
            <>
              <RotateCcw />
              {t.reset}
            </>
          ) : (
            <>
              {t.next}
              <ChevronRight />
            </>
          )}
        </button>
      </footer>
    </section>
  );
}
