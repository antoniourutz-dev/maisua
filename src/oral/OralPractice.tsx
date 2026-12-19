import { useEffect, useId, useRef, useState } from 'react';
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
import { challenges } from './challenges';
import { ReadingCheck, type Answers } from './ReadingCheck';
import { controlReading, promptId, topicFor } from './course';
import { checkOmission, coaching, readingWeights, scoreNotice, tone } from './assessment';
import { useLearning } from '../components/Learning';
import type { Voice } from './useVoice';
import { SoundLab } from './SoundLab';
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

function Feedback({
  voice: v,
  model,
  control,
  onChallenge,
  onCheck,
}: {
  voice: Voice;
  model: string;
  control?: string;
  onChallenge?: () => void;
  onCheck: () => void;
}) {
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
  const notice = scoreNotice(v.result!);
  const referenceWords = words.filter((w) => w.errorType !== 'Insertion');
  const green = referenceWords.filter((w) => tone(w) === 'high').length;
  if (control) {
    const verdict = checkOmission(v.result!, control);
    return (
      <div ref={panel} className="speechFeedback">
        <p role="status" className={'oralNotice ' + verdict}>
          {t[verdict]}
        </p>
        <Recording voice={v} />
        {v.warning && <p role="alert">{v.warning.message}</p>}
        <p>
          {t.recognized} · <strong lang={locale}>{recognizedText || '—'}</strong>
        </p>
        <small>
          {t.source} · {points(scores.pronScore)} / 100
        </small>
      </div>
    );
  }
  return (
    <div className="speechFeedback" ref={panel}>
      <div className="scoreLine">
        <div role="status">
          <small>{t.source}</small>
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
      {notice && (
        <div className={'oralNotice ' + notice}>
          <p>{notice === 'topScore' && !onChallenge ? t.estimate : t[notice]}</p>
          <div className="oralButtons">
            {onChallenge && (
              <button className="listen" onClick={onChallenge}>
                {t.challenge}
              </button>
            )}
            <button onClick={onCheck}>{t.check}</button>
          </div>
        </div>
      )}
      <Recording voice={v} model={model} />
      {v.playing === 'comparison' && (v.loadingVoice || v.fallback) && (
        <small role="status">{v.loadingVoice ? t.loadingVoice : t.fallback}</small>
      )}
      {v.warning && <p role="alert">{v.warning.message}</p>}
      <p>
        {t.recognized} · <strong lang={locale}>{recognizedText || '—'}</strong>
      </p>
      <div className="oralRow">
        <small>{t.wordHint}</small>
        {referenceWords.length > 0 && (
          <small>
            {t.countHint} · {green} / {referenceWords.length}
          </small>
        )}
      </div>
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
      {!(notice && review.tip === 'praise') && (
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
      )}
      <SoundLab voice={v} />
      <details className="scoreGuide">
        <summary>{t.scoring}</summary>
        <p>{t.explanation}</p>
        <p>{t.wordScore}</p>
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
      {!notice && <small>{t.estimate}</small>}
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
  const [guided, setGuided] = useState(false);
  const [sendVoice, setSendVoice] = useState(false);
  const noticeId = useId();
  const [advanced, setAdvanced] = useState(false);
  const [checking, setChecking] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});
  const [index, show] = useState(0);
  const section = useRef<HTMLElement>(null);
  const [translated, toggle] = useState(false);
  const [practised, mark] = useState<string[]>([]);
  const { locale, prompts: basics } = topicFor(topicId)!;
  const tasks = challenges[topicId];
  const prompts = advanced ? tasks : basics;
  const control = controlReading[locale];
  const canRecord = checking || advanced || v.canRecord;
  const mayRecord = canRecord && !v.playing && (!guided || (v.configured && sendVoice));
  const instruction =
    guided && !v.configured
      ? t.unavailable
      : checking
        ? t.controlReady
        : advanced && !v.heard
          ? t.noModel
          : canRecord
            ? t.ready
            : t.first;
  const reference = checking
    ? control.text.slice(0, -1) + ' ' + control.last + '.'
    : prompts[index].text;
  const done = prompts.map((p) => practised.includes(p.text));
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
    if (!checking && completed && !done[index]) mark([...practised, prompt.text]);
    show(i);
    v.reset();
    toggle(false);
  }
  const warning = v.warning;
  const count = done.filter(Boolean).length + (completed && !done[index] ? 1 : 0);
  function switchExercise(isChallenge: boolean, check = false) {
    move(advanced === isChallenge ? index : 0);
    setAdvanced(isChallenge);
    setChecking(check);
    section.current?.scrollIntoView({ block: 'start' });
  }
  return (
    <section ref={section} lang={language} className="oral" aria-labelledby="oral-title">
      <div className="oralTop">
        <h3 id="oral-title">
          <Headphones /> {t.title}{' '}
          <span lang={locale}>{locale === 'fr-FR' ? 'Écoute et répète' : 'Listen and repeat'}</span>
        </h3>
        {!checking && (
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
                {done[i] && i !== index ? <Check /> : i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="oralToolbar">
        {checking ? (
          <button disabled={v.busy} onClick={() => switchExercise(advanced)}>
            <ChevronLeft />
            {t.back}
          </button>
        ) : (
          <>
            <div className="oralModes" role="group" aria-label={t.select}>
              {[false, true].map((flag) => (
                <button
                  key={String(flag)}
                  aria-pressed={advanced === flag}
                  disabled={v.busy}
                  onClick={() => {
                    if (advanced !== flag) switchExercise(flag);
                  }}
                >
                  {flag ? t.challenge : t.short}
                </button>
              ))}
            </div>
            <div className="oralModes">
              {[false, true].map((flag) => (
                <button
                  key={String(flag)}
                  disabled={v.busy}
                  aria-pressed={guided === flag}
                  onClick={() => {
                    if (guided !== flag) {
                      move(index);
                      setGuided(flag);
                      setSendVoice(false);
                    }
                  }}
                >
                  {flag ? t.evaluate : t.practice}
                </button>
              ))}
            </div>
          </>
        )}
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
        {checking ? (
          <div className="oralModel">
            <small>{t.control}</small>
            <strong className="oralPhrase" lang={locale}>
              {control.text}
            </strong>
            <p>
              {t.skip} · <em lang={locale}>{control.last}</em>
            </p>
            <p className="oralHint">{t.controlGuide}</p>
          </div>
        ) : (
          <div className="oralModel">
            <div className="oralRow">
              <small>1 · {advanced ? t.read : t.model}</small>
              <button
                className="oralSlow"
                disabled={v.busy || !!v.playing}
                aria-pressed={v.slow}
                onClick={() => v.setSlow(!v.slow)}
              >
                {v.slow ? '0,72× · ' + t.slow : '1× · ' + t.normal}
              </button>
            </div>
            {v.configured && (
              <label className="voiceModel">
                {t.voiceModel}
                <select
                  value={v.neural ? 'azure' : 'device'}
                  disabled={v.busy || !!v.playing}
                  onChange={(event) => v.setNeural(event.target.value === 'azure')}
                >
                  <option value="device">{t.device}</option>
                  <option value="azure">
                    Azure · {locale === 'en-GB' ? 'Sonia (UK)' : 'Denise (FR)'}
                  </option>
                </select>
              </label>
            )}
            <p className="oralPhrase" lang={locale}>
              {parts[0]}
              <mark>{parts[1]}</mark>
              {parts[2]}
            </p>
            {(translated || (helper && !advanced)) && (
              <p className="translation">
                {language === 'eu' ? prompt.eu.meaning : prompt.meaning}
              </p>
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
              {(!helper || advanced) && (
                <button className="oralLink" onClick={() => toggle(!translated)}>
                  {translated ? t.hide : t.translate}
                </button>
              )}
            </div>
            {(v.loadingVoice || v.fallback) && v.playing !== 'comparison' && (
              <small role="status">{v.loadingVoice ? t.loadingVoice : t.fallback}</small>
            )}
            <p className="oralHint">
              <Lightbulb />
              {language === 'eu' ? prompt.eu.tip : prompt.tip}
            </p>
          </div>
        )}
        <div className="oralTry">
          {!checking && <small>2 · {guided ? t.repeat : t.compare}</small>}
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
              {own && !guided ? <Recording voice={v} /> : !v.result && <p>{instruction}</p>}
              {(!guided || v.configured) && (
                <>
                  <div id={noticeId} className={guided ? 'voicePrivacy' : undefined}>
                    {guided ? (
                      <>
                        <strong>{t.privacyTitle}</strong>
                        <p>{t.privacy}</p>
                        <p>
                          {t.privacyStorage}{' '}
                          <a
                            href="https://learn.microsoft.com/en-us/legal/cognitive-services/speech-service/speech-to-text/data-privacy-security#data-storage-and-retention"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.privacySource}
                          </a>
                        </p>
                        <label className="voicePermission">
                          <input
                            type="checkbox"
                            checked={sendVoice}
                            aria-describedby={noticeId + '-choice'}
                            onChange={(event) => setSendVoice(event.target.checked)}
                          />
                          {t.privacyAllow}
                        </label>
                        <p id={noticeId + '-choice'}>{t.privacyChoice}</p>
                      </>
                    ) : (
                      <p className="privacy">{t.local}</p>
                    )}
                  </div>
                  <div className="oralButtons">
                    <button
                      className={!guided && own ? '' : 'listen'}
                      aria-describedby={noticeId}
                      disabled={!mayRecord}
                      onClick={() => {
                        if (mayRecord) v.record(guided ? reference : undefined);
                      }}
                    >
                      <Mic />
                      {completed ? t.retry : t.record}
                    </button>
                  </div>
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
      {v.result && (
        <Feedback
          voice={v}
          model={prompt.text}
          control={checking ? control.last : undefined}
          onChallenge={advanced ? undefined : () => switchExercise(true)}
          onCheck={() => switchExercise(advanced, true)}
        />
      )}
      {advanced && !checking && (
        <ReadingCheck
          voice={v}
          tasks={tasks}
          index={index}
          answers={answers}
          choose={(i) =>
            setAnswers((previous) => ({ ...previous, [index]: [...(previous[index] ?? []), i] }))
          }
        />
      )}
      {!checking && (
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
                mark(practised.filter((text) => !prompts.some((p) => p.text === text)));
                if (advanced) setAnswers({});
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
      )}
      {guided && v.configured && (checking || v.result?.scores.pronScore !== 100) && (
        <div className="oralCheckLink">
          <button
            className="oralLink"
            disabled={v.busy}
            onClick={() => switchExercise(advanced, !checking)}
          >
            {checking ? t.back : t.check}
          </button>
        </div>
      )}
    </section>
  );
}
