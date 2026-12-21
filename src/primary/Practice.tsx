import { useState, useRef, useEffect } from 'react';
import { ArrowRight, Lightbulb, Volume2, Mic, Trash2, RotateCcw, CheckCircle2 } from 'lucide-react';
import { useOptionOrder } from '../utils/useOptionOrder';
import { tr, type Language, type Lesson } from './course';
import { mix, localQuestion, practiceLanguage, type Activity } from './engine';
import { capture } from '../oral/record';

export function Reading({ lesson, lang }: { lesson: Lesson; lang: Language }) {
  const t = (v: string) => tr(v, lang);
  const [msg, message] = useState('');
  const [status, set] = useState<'ready' | 'waiting' | 'recording' | 'closing'>('ready');
  const [time, tick] = useState(0);
  const [url, audio] = useState('');
  const recording = useRef<ReturnType<typeof capture> | null>(null);
  const player = useRef<HTMLAudioElement>(null);
  const speak = (rate: number) => {
    const engine = window.speechSynthesis;
    if (!engine) {
      message(t('No hay voz disponible.|Ez dago ahotsik.'));
      return;
    }
    engine.cancel();
    player.current?.pause();
    message('');
    const speech = new SpeechSynthesisUtterance(t(lesson.example));
    speech.lang = practiceLanguage(lesson, lang);
    speech.rate = rate;
    speech.onerror = (e) => {
      if (!['interrupted', 'canceled'].includes(e.error))
        message(
          t(
            'No se pudo leer. Comprueba las voces del dispositivo.|Ezin izan da irakurri. Egiaztatu gailuaren ahotsak.',
          ),
        );
    };
    engine.speak(speech);
  };
  useEffect(
    () => () => {
      recording.current?.cancel();
      window.speechSynthesis?.cancel();
    },
    [],
  );
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  function record() {
    window.speechSynthesis?.cancel();
    audio('');
    message('');
    set('waiting');
    tick(0);
    recording.current = capture({
      onReady: () => set('recording'),
      onLevel: (seconds) => tick(Math.floor(seconds)),
      onClosing: () => set('closing'),
      onDecoding: () => set('closing'),
      onDone: (attempt) => {
        set('ready');
        audio(URL.createObjectURL(attempt.wav));
      },
      onError: (issue) => {
        set('ready');
        message(
          t(
            issue === 'silence'
              ? 'No se oye tu voz. Prueba más cerca.|Ez da ahotsa entzuten. Hurbildu pixka bat.'
              : issue === 'permissionDenied'
                ? 'Sin permiso para usar el micrófono.|Ez dago mikrofonoa erabiltzeko baimenik.'
                : 'No se pudo grabar. Puedes seguir leyendo.|Ezin izan da grabatu. Irakurtzen jarrai dezakezu.',
          ),
        );
      },
    });
  }
  return (
    <div className="lh-reading">
      <div className="lh-row">
        <button className="secondary" disabled={status !== 'ready'} onClick={() => speak(0.92)}>
          <Volume2 />
          {t('Escuchar|Entzun')}
        </button>
        <button className="secondary" disabled={status !== 'ready'} onClick={() => speak(0.69)}>
          {t('Despacio|Poliki')}
        </button>
        <button
          className="link"
          onClick={() => {
            window.speechSynthesis?.cancel();
            player.current?.pause();
          }}
        >
          {t('Parar audio|Gelditu audioa')}
        </button>
      </div>
      {['english', 'euskara', 'lengua'].includes(lesson.subject) && (
        <>
          <p className="fine">
            {t(
              'Lee en voz alta. Tu voz se queda en este dispositivo y se borra al salir de la lectura. Hasta 30 segundos.|Irakurri ozen. Ahotsa gailu honetan geratzen da eta irakurketatik irtetean ezabatzen da. 30 segundo gehienez.',
            )}
          </p>
          <div className="lh-row">
            {status === 'ready' ? (
              <button className="secondary" onClick={record}>
                <Mic />
                {t(url ? 'Volver a grabar|Berriro grabatu' : 'Grabarme|Grabatu')}
              </button>
            ) : (
              <>
                {status === 'recording' ? (
                  <button className="primary" onClick={() => recording.current?.finish()}>
                    {t('Terminar|Amaitu')} · {time} s
                  </button>
                ) : (
                  <span role="status">
                    {t(
                      status === 'waiting'
                        ? 'Esperando permiso…|Baimenaren zain…'
                        : 'Preparando audio…|Audioa prestatzen…',
                    )}
                  </span>
                )}
                <button
                  className="link"
                  onClick={() => {
                    recording.current?.cancel();
                    set('ready');
                  }}
                >
                  {t('Cancelar|Utzi')}
                </button>
              </>
            )}
            {url && (
              <>
                <audio
                  ref={player}
                  src={url}
                  controls
                  controlsList="nodownload"
                  onPlay={() => window.speechSynthesis?.cancel()}
                />
                <button className="link" onClick={() => audio('')}>
                  <Trash2 />
                  {t('Borrar mi voz|Nire ahotsa ezabatu')}
                </button>
              </>
            )}
          </div>
        </>
      )}
      {msg && <p role="status">{msg}</p>}
    </div>
  );
}

export interface Session {
  items: Activity[];
  kind: 'lesson' | 'review' | 'challenge' | 'game';
  name: string;
}
export function Practice({
  session,
  lang,
  answer,
  close,
  revisit,
  repeat,
  onHint,
  onFinish,
}: {
  session: Session;
  lang: Language;
  answer: (a: Activity, pick: number, hit: boolean, helped: boolean) => void;
  close: () => void;
  revisit: (l: Lesson) => void;
  repeat: () => void;
  onHint: (id: string) => void;
  onFinish: (hits: number) => void;
}) {
  const t = (v: string) => tr(v, lang);
  const { items, kind } = session;
  const [index, move] = useState(0);
  const [history, save] = useState<{ ok: boolean; helped: boolean; pick: number }[]>([]);
  const [hint, help] = useState(false);
  const [arrange, order] = useState<number[]>([]);
  const [sequence] = useState(() =>
    items.map((a) => {
      const ids = mix(a.options.map((_, i) => i));
      if (ids.every((v, i) => v === i)) ids.push(ids.shift()!);
      return ids;
    }),
  );
  const { options } = useOptionOrder(items);
  const current = items[index],
    result = history[index];
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    root.current?.focus();
    window.scrollTo(0, 0);
  }, [index]);
  const finish = (pick: number, ok: boolean) => {
    if (result) return;
    save([...history, { ok, helped: hint, pick }]);
    answer(current, pick, ok, hint);
    if (index + 1 === items.length && kind === 'challenge')
      onFinish(history.filter((h) => h.ok).length + Number(ok));
  };
  if (!current)
    return (
      <section className="lh-box lh-quiz" ref={root} tabIndex={-1}>
        <small>{session.name}</small>
        <h1>
          {history.filter((h) => h.ok).length} / {items.length} · {t('Aciertos|Asmatutakoak')}
        </h1>
        <p>
          {t('Sin pista|Pistarik gabe')} · {history.filter((h) => h.ok && !h.helped).length} /{' '}
          {items.length}
        </p>
        {history.map(
          (h, i) =>
            !h.ok && (
              <div className="lh-recap" key={items[i].id}>
                <b>{t(items[i].prompt)}</b>
                <p>{localQuestion(items[i], lang).explanation}</p>
                <button className="link" onClick={() => revisit(items[i].lesson)}>
                  {t('Volver a la explicación|Itzuli azalpenera')} <ArrowRight />
                </button>
              </div>
            ),
        )}
        <div className="lh-row">
          <button className="primary" onClick={close}>
            {t('Continuar|Jarraitu')}
            <ArrowRight />
          </button>
          <button className="secondary" onClick={repeat}>
            <RotateCcw />
            {t('Practicar de nuevo|Berriro egin')}
          </button>
        </div>
      </section>
    );
  const a = localQuestion(current, lang);
  const read = ['english', 'euskara', 'lengua'].includes(current.lesson.subject);
  const solution = a.options[a.correctIndex];
  return (
    <section className="lh-box lh-quiz" ref={root} tabIndex={-1}>
      <div className="section-title">
        <small>
          {session.name} · {index + 1}/{items.length}
        </small>
        <button className="link" onClick={close}>
          {t('Salir|Irten')}
        </button>
      </div>
      <progress max={items.length} value={history.length} />
      {(!current.sort || !read) && (
        <blockquote lang={practiceLanguage(current.lesson, lang)}>{a.context}</blockquote>
      )}
      <h1>{a.prompt}</h1>
      {current.sort ? (
        <>
          <p>
            {t(
              'Toca las piezas en orden. Toca una pieza colocada para quitarla.|Ukitu piezak ordenan. Ukitu jarritako pieza kentzeko.',
            )}
          </p>
          <div className="lh-arrange">
            {arrange.map((k, i) => (
              <button
                className="secondary"
                key={k}
                disabled={!!result}
                onClick={() => order(arrange.filter((j) => k !== j))}
              >
                {i + 1} · {a.options[k]}
              </button>
            ))}
          </div>
          <div className="lh-row">
            {sequence[index]
              .filter((k) => !arrange.includes(k))
              .map((k) => (
                <button key={k} className="secondary" onClick={() => order([...arrange, k])}>
                  {a.options[k]}
                </button>
              ))}
          </div>
          {!result && (
            <button
              className="primary"
              disabled={arrange.length !== a.options.length}
              onClick={() =>
                finish(
                  -1,
                  arrange.every((n, i) => n === i),
                )
              }
            >
              {t('Comprobar|Egiaztatu')}
            </button>
          )}
        </>
      ) : (
        <div className="lh-options">
          {options[index].map((o, i) => (
            <button
              disabled={!!result}
              key={o.originalIndex}
              className={
                result && a.correctIndex === o.originalIndex
                  ? 'right'
                  : result?.pick === o.originalIndex
                    ? 'wrong'
                    : ''
              }
              onClick={() => finish(o.originalIndex, a.correctIndex === o.originalIndex)}
            >
              <span>{'ABC'[i]}</span>
              {a.options[o.originalIndex]}
              {result && a.correctIndex === o.originalIndex && <CheckCircle2 />}
            </button>
          ))}
        </div>
      )}
      {!result &&
        kind !== 'challenge' &&
        (!hint ? (
          <button
            className="link"
            onClick={() => {
              help(true);
              onHint(current.id);
            }}
          >
            <Lightbulb />
            {t('Una pista|Pista bat')}
          </button>
        ) : (
          <p className="lh-tip">{t(current.lesson.guide)}</p>
        ))}
      {result && (
        <>
          <div className={'lh-tip ' + (result.ok ? 'right' : 'wrong')} role="status">
            <b>
              {result.ok ? t('¡Bien hecho!|Oso ondo!') : t('Para repasar|Berrikusteko')}
              {!result.ok && !current.sort ? ' · ' + solution : ''}
            </b>
            <p>{a.explanation}</p>
          </div>
          <button
            className="primary"
            onClick={() => {
              order([]);
              help(false);
              move(index + 1);
            }}
          >
            {t(index + 1 === items.length ? 'Ver resultado|Ikusi emaitza' : 'Siguiente|Hurrengoa')}
            <ArrowRight />
          </button>
        </>
      )}
    </section>
  );
}
