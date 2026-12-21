import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Compass,
  Lightbulb,
  Play,
  RotateCcw,
  Trophy,
  Undo2,
} from 'lucide-react';
import { type Grade, type Language, tr } from '../course';
import { Badge, Coast, palette } from './Art';
import { Board } from './Board';
import {
  completed,
  diagnose,
  discovery,
  hint,
  initialBoard,
  instruction,
  keys,
  mission,
  nextLevel,
  range,
  record,
  stages,
  stations,
  voyage,
  type Log,
  type Station,
} from './engine';
import './bay.css';

type Props = {
  grade: Grade;
  lang: Language;
  log: Log;
  save: (l: Log) => void;
  visit: (k: Station) => void;
  back: () => void;
  station: Station;
};
const title = 'Bahía de los retos|Erronken badia';
export function Banner({ lang, log, open }: { lang: Language; log: Log; open?: () => void }) {
  const t = (s: string) => tr(s, lang);
  const total = keys.reduce((a, k) => a + completed(log, k), 0);
  return (
    <section className="bay-banner">
      <Coast />
      <div>
        <small>
          <Compass />
          {t('8 juegos · 64 misiones|8 jolas · 64 misio')}
        </small>
        <h2>{t(title)}</h2>
        <p>
          {t(
            'Traza rutas, construye y descubre cómo funciona el puerto.|Marraztu ibilbideak, eraiki eta ezagutu portuaren funtzionamendua.',
          )}
        </p>
        <div className="lh-row">
          {open && (
            <button className="primary" onClick={open}>
              {t('Explorar la bahía|Badia arakatu')} <ArrowRight />
            </button>
          )}
          <span>
            <Trophy />
            {total} / {stages * keys.length}
          </span>
        </div>
      </div>
    </section>
  );
}
export function Gallery({ lang, log, visit }: Pick<Props, 'lang' | 'log' | 'visit'>) {
  const t = (s: string) => tr(s, lang);
  return (
    <div className="lh-stack">
      <Banner lang={lang} log={log} />
      <div className="bay-gallery">
        {keys.map((k) => {
          const n = completed(log, k);
          return (
            <button className="bay-card" key={k} onClick={() => visit(k)}>
              <div style={{ backgroundColor: palette[k][0], color: palette[k][1] }}>
                <Badge kind={k} />
                <span>{n === stages ? <Trophy /> : <Play />}</span>
              </div>
              <h3>{t(stations[k][0])}</h3>
              <p>{t(stations[k][1])}</p>
              <div className="bay-progress">
                <progress value={n} max={stages} />
                {n}/{stages}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function BayReport({ lang, log, visit }: Pick<Props, 'lang' | 'log' | 'visit'>) {
  const t = (s: string) => tr(s, lang);
  return (
    <section className="lh-box lh-stack">
      <h2>{t(title)}</h2>
      <p>
        {t(
          'La primera solución se registra por misión. Sin ayuda significa a la primera y sin pista. Estos datos no añaden estrellas.|Misio bakoitzeko lehen soluzioa jasotzen da. Laguntzarik gabe, lehen saioan eta pistarik gabe. Datu hauek ez dute izarrik ematen.',
        )}
      </p>
      {keys.map((k) => {
        const list = Object.values(log[k] ?? {}),
          independent = list.filter((r) => r.solved && !r.misses && !r.guided).length;
        return (
          <div key={k} className="lh-stat">
            <strong>{t(stations[k][0])}</strong>
            <span>
              {completed(log, k)}/{stages}
            </span>
            <span>
              {independent} {t('sin ayuda|laguntzarik gabe')}
            </span>
            <button className="link" onClick={() => visit(k)}>
              {t(list.some((r) => !r.solved) ? 'Retomar|Jarraitu' : 'Jugar|Jokatu')} <ArrowRight />
            </button>
          </div>
        );
      })}
    </section>
  );
}
export function Game(props: Props) {
  const { lang, station: k, back, log } = props;
  const [level, setLevel] = useState(() => nextLevel(log, k));
  const [replay, restart] = useState(0);
  const t = (s: string) => tr(s, lang);
  const headline = useRef<HTMLHeadingElement>(null);
  function jump(n: number) {
    setLevel(n);
    restart((i) => i + 1);
    headline.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  return (
    <section className="bay-game">
      <div className="section-title">
        <button className="link" onClick={back}>
          <ChevronLeft />
          {t('Volver|Itzuli')}
        </button>
        <small>
          {t(title)} · {completed(log, k)}/{stages}
        </small>
      </div>
      <div className="section-title">
        <h1 tabIndex={-1} ref={headline}>
          {t(stations[k][0])}
        </h1>
        <div className="bay-levels">
          {range(stages).map((i) => (
            <button
              key={i}
              aria-label={
                t('Misión |Misioa ') +
                (i + 1) +
                (log[k]?.[i]?.solved ? t(' resuelta| ebatzita') : '')
              }
              aria-current={i === level ? 'step' : undefined}
              className={log[k]?.[i]?.solved ? 'passed' : ''}
              onClick={() => jump(i)}
            >
              {i + 1}
              {log[k]?.[i]?.solved && <Check />}
            </button>
          ))}
        </div>
      </div>
      <Round {...props} key={level + '-' + replay} level={level} jump={jump} />
    </section>
  );
}

function Round({
  station: k,
  grade,
  lang,
  log,
  save,
  level,
  jump,
  visit,
}: Props & { level: number; jump: (i: number) => void }) {
  const [m] = useState(() => mission(k, grade, level));
  const [history, edit] = useState<number[][]>(() => [initialBoard(m)]);
  const prior = log[k]?.[level];
  const [helped, help] = useState(false),
    [misses, miss] = useState(prior?.solved ? 0 : (prior?.misses ?? 0));
  const [message, say] = useState<string>(),
    [frame, animate] = useState<number | null>(null);
  const [version, reset] = useState(0);
  const won = message === '',
    x = history.at(-1)!;
  const t = (s: string) => tr(s, lang);
  const running = frame !== null && message === undefined;
  const steps = m.kind === 'sail' ? voyage(m, x).path.length : 0;
  const commit = () => {
    const result = diagnose(m, x);
    say(result);
    save(record(log, k, level, !result, false));
    if (result) miss((n) => n + 1);
  };
  useEffect(() => {
    if (!running) return;
    if (frame >= steps - 1) {
      commit();
      return;
    }
    const id = setTimeout(
      () => animate(frame + 1),
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 20 : 230,
    );
    return () => clearTimeout(id);
  }, [running, frame, steps]);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (message !== undefined) feedback.current?.scrollIntoView({ block: 'nearest' });
  }, [message, misses]);
  function play(value: number[]) {
    edit((h) => [...h.slice(-79), value]);
    say(undefined);
    animate(null);
  }
  const next = keys.find((key) => completed(log, key) < stages);
  return (
    <div className="bay-layout">
      <header style={{ background: palette[k][0] }}>
        <Badge kind={k} />
        <div>
          <small>
            {t('Misión|Misioa')} {level + 1} · {t(stations[k][1])}
          </small>
          <h2>{t(instruction(m))}</h2>
        </div>
      </header>
      <fieldset
        className={'bay-board ' + k}
        disabled={running || won}
        aria-label={t(stations[k][0])}
      >
        <Board
          key={version}
          m={m}
          x={x}
          play={play}
          lang={lang}
          frame={frame}
          hinted={helped || misses >= 2}
        />
      </fieldset>
      <aside className="bay-controls">
        {won ? (
          <div className="bay-win" role="status" ref={feedback}>
            <Trophy />
            <h2>
              {t(
                completed(log, k) === stages
                  ? '¡Estación completada!|Gunea osatuta!'
                  : '¡Misión resuelta!|Misioa ebatzita!',
              )}
            </h2>
            <p>{t(discovery(m, x))}</p>
            {completed(log, k) < stages ? (
              <button className="primary" onClick={() => jump(nextLevel(log, k))}>
                {t('Siguiente misión|Hurrengo misioa')}
                <ArrowRight />
              </button>
            ) : next ? (
              <button className="primary" onClick={() => visit(next)}>
                {t(stations[next][0])}
                <ArrowRight />
              </button>
            ) : (
              <strong>{t('¡Has completado toda la bahía!|Badia osoa osatu duzu!')}</strong>
            )}
            <button className="secondary" onClick={() => jump(level)}>
              <RotateCcw />
              {t('Probar otra estrategia|Probatu beste estrategia bat')}
            </button>
          </div>
        ) : (
          <>
            <button
              className="primary"
              disabled={running || history.length === 1 || message !== undefined}
              onClick={() => {
                if (k === 'sail') {
                  say(undefined);
                  animate(0);
                } else commit();
              }}
            >
              {k === 'sail' ? <Play /> : <Check />}
              {t(
                running
                  ? 'Navegando…|Nabigatzen…'
                  : k === 'sail'
                    ? 'Navegar|Nabigatu'
                    : 'Comprobar|Egiaztatu',
              )}
            </button>
            <div className="bay-tools">
              <button
                disabled={running || history.length === 1}
                onClick={() => {
                  edit(history.slice(0, -1));
                  say(undefined);
                  animate(null);
                }}
              >
                <Undo2 />
                {t('Deshacer|Desegin')}
              </button>
              <button
                disabled={running}
                onClick={() => {
                  edit([initialBoard(m)]);
                  say(undefined);
                  animate(null);
                  reset((v) => v + 1);
                }}
              >
                <RotateCcw />
                {t('Reiniciar|Berrabiarazi')}
              </button>
            </div>
            <div ref={feedback} role="status">
              {message && <p className="bay-error">{t(message)}</p>}
            </div>
            {helped || misses >= 2 ? (
              <p className="bay-hint">
                <Lightbulb />
                {t(hint(m))}
              </p>
            ) : (
              <button
                className="link"
                disabled={running}
                onClick={() => {
                  help(true);
                  save(record(log, k, level, false, true));
                }}
              >
                <Lightbulb />
                {t('Dame una pista|Eman pista bat')}
              </button>
            )}
            {misses >= 2 && level > 0 && (
              <button className="link" disabled={running} onClick={() => jump(level - 1)}>
                {t('Ensayar la misión anterior|Aurreko misioa probatu')}
              </button>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
