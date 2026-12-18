import { useState } from 'react';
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
import { suggest, needsWork, type Result } from './assessment';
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
        aria-label={(active ? 'Detener audio de ' : 'Escuchar ') + name}
        title={active ? 'Detener' : 'Escuchar'}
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
function Feedback({ result: r, previous }: { result: Result; previous?: Result }) {
  return (
    <div className="speechFeedback" role="status">
      <div>
        <h4>Tu pronunciación {r.score !== undefined && <b>{r.score} / 100</b>}</h4>
        {previous?.score !== undefined && <small>Intento anterior · {previous.score} / 100</small>}
      </div>
      <div className="speechMetrics">
        {(
          [
            ['Precisión', r.accuracy],
            ['Fluidez', r.fluency],
            ['Frase completa', r.completeness],
          ] as const
        ).map(([label, n]) => (
          <label key={label}>
            {label} <b>{n}</b>
            <progress value={n} max={100} />
          </label>
        ))}
      </div>
      <p>{suggest(r)}</p>
      <div className="speechWords">
        {r.words.map((w, i) => (
          <span key={i} className={needsWork(w) ? 'reviewSound' : ''}>
            {w.word} <b>{w.error === 'Omission' ? 'sin detectar' : (w.accuracy ?? '–')}</b>
          </span>
        ))}
      </div>
      <small>
        Estimación de Azure para practicar. El ruido o el acento pueden cambiar el resultado. No cuenta
        para tu nota.
      </small>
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
  const [index, show] = useState(0);
  const [translated, toggle] = useState(helper);
  const [done, mark] = useState<number[]>([]);
  const { locale, prompts } = topicFor(topicId)!;
  const prompt = prompts[index],
    id = promptId(topicId, index);
  const recording = v.mode === 'recording',
    testing = v.mode === 'assessing';
  const heard = v.heard,
    own = v.attempt;
  const word = prompt.text.toLowerCase().indexOf(prompt.focus);
  const parts = [
    prompt.text.slice(0, word),
    prompt.text.slice(word, word + prompt.focus.length),
    prompt.text.slice(word + prompt.focus.length),
  ];
  function move(i: number) {
    if (own && !done.includes(index)) mark([...done, index]);
    show(i);
    v.reset();
    toggle(helper);
  }
  const warning = v.warning;
  const count = done.length + (own && !done.includes(index) ? 1 : 0);
  return (
    <section className="oral" aria-labelledby="oral-title">
      <div className="oralTop">
        <h3 id="oral-title">
          <Headphones /> Práctica oral{' '}
          <span lang={locale}>{locale === 'fr-FR' ? 'Écoute et répète' : 'Listen and repeat'}</span>
        </h3>
        <div className="oralSteps" aria-label="Frases">
          {prompts.map((_, i) => (
            <button
              key={i}
              disabled={v.busy}
              aria-label={'Frase ' + (i + 1)}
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
      <div className="oralBody">
        <div className="oralModel">
          <div className="oralRow">
            <small>1 · Escucha el modelo</small>
            <button
              className="oralSlow"
              disabled={v.busy || !!v.playing}
              aria-pressed={v.slow}
              onClick={() => v.setSlow(!v.slow)}
            >
              {v.slow ? '0,72× · Lento' : '1× · Normal'}
            </button>
          </div>
          <p className="oralPhrase" lang={locale}>
            {parts[0]}
            <mark>{parts[1]}</mark>
            {parts[2]}
          </p>
          {(translated || helper) && <p className="translation">{prompt.meaning}</p>}
          <div className="oralButtons">
            <button className="listen" disabled={v.busy} onClick={() => v.play(id, prompt.text, true)}>
              {v.playing === id ? (
                <>
                  <Square /> Detener
                </>
              ) : (
                <>
                  <Volume2 />
                  {heard ? 'Volver a escuchar' : 'Escuchar frase'}
                </>
              )}
            </button>
            <button disabled={v.busy} onClick={() => v.play(id + '-word', prompt.focus)}>
              {v.playing === id + '-word' ? <Square /> : <AudioLines />}
              <span lang={locale}>{prompt.focus}</span>
            </button>
            {!helper && (
              <button className="oralLink" onClick={() => toggle(!translated)}>
                {translated ? 'Ocultar traducción' : 'Traducir'}
              </button>
            )}
          </div>
          <p className="oralHint">
            <Lightbulb />
            {prompt.tip}
          </p>
        </div>
        <div className="oralTry">
          <small>2 · Repite y compara</small>
          {recording ? (
            <>
              <div className="recordMeter">
                <span>Grabando · {Math.floor(v.level.seconds)} / 15 s</span>
                <meter
                  aria-label="Volumen del micrófono"
                  min={0}
                  max={1}
                  value={Math.min(1, v.level.volume * 8)}
                />
              </div>
              <div className="oralButtons">
                <button className="stopVoice" onClick={v.finish}>
                  <Square /> Terminar
                </button>
                <button onClick={v.cancel}>Cancelar</button>
              </div>
            </>
          ) : v.mode === 'permission' || testing ? (
            <div role="status">
              {testing ? 'Analizando la frase…' : 'Permite el acceso al micrófono…'}{' '}
              <button onClick={v.cancel}>Cancelar</button>
            </div>
          ) : (
            <>
              {own ? (
                <div className="take">
                  <button
                    aria-label={v.playing === 'self' ? 'Detener mi voz' : 'Escuchar mi voz'}
                    onClick={() => v.play('self', '', false, own.wav)}
                  >
                    {v.playing === 'self' ? <Square /> : <Play />} Mi voz
                  </button>
                  <div aria-hidden="true">
                    {Array.from({ length: 32 }, (_, i) => (
                      <i
                        key={i}
                        style={{
                          height:
                            Math.min(100, 9 + own.peaks[Math.floor((i * own.peaks.length) / 32)] * 600) +
                            '%',
                        }}
                      />
                    ))}
                  </div>
                  <span>{own.seconds.toFixed(1)} s</span>
                  <button aria-label="Borrar grabación" onClick={v.discard}>
                    <Trash2 />
                  </button>
                </div>
              ) : (
                <p>
                  {heard
                    ? 'Cuando estés listo, lee solo la frase en voz alta. Tienes hasta 15 segundos.'
                    : 'Escucha primero la frase entera. Después podrás grabarte y comparar tu voz con el modelo.'}
                </p>
              )}
              <div className="oralButtons">
                {own && v.cloud && !v.result && (
                  <button className="listen" onClick={() => v.evaluate(id)}>
                    Evaluar con Azure
                  </button>
                )}
                <button
                  className={own ? '' : 'listen'}
                  disabled={!heard || !!v.playing}
                  onClick={v.record}
                >
                  <Mic />
                  {own ? 'Repetir' : 'Grabar mi voz'}
                </button>
              </div>
              <p className="privacy">
                {v.cloud
                  ? 'Solo «Evaluar con Azure» envía tu voz a Microsoft. Lee la frase sin añadir datos personales.'
                  : 'Compara el sonido resaltado con tu grabación. La evaluación automática está desactivada.'}{' '}
                Maisua no guarda tu voz.
              </p>
            </>
          )}
          {warning && !warning.id.includes('-p-') && !warning.id.endsWith('-summary') && (
            <p role="alert">{warning.message}</p>
          )}
        </div>
      </div>
      {v.result && <Feedback result={v.result} previous={v.previous} />}
      <footer>
        <button disabled={v.busy || !index} onClick={() => move(index - 1)}>
          <ChevronLeft />
          Anterior
        </button>
        <span aria-live="polite">
          {count === prompts.length
            ? '¡Ronda completa!'
            : count + ' de ' + prompts.length + ' practicadas'}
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
              Reiniciar
            </>
          ) : (
            <>
              Siguiente
              <ChevronRight />
            </>
          )}
        </button>
      </footer>
    </section>
  );
}
