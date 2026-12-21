import { useState, useRef, useEffect } from 'react';
import { CheckCircle, Play, RotateCcw } from 'lucide-react';
import { type Language, type Grade, tr } from './course';
import { mix } from './engine';

type Props = { grade: Grade; lang: Language };
const label = (lang: Language) => (s: string) => tr(s, lang);
export const labs = ['array', 'fractions', 'compass', 'rhythm', 'pairs', 'mental'] as const;
export type Lab = (typeof labs)[number];
export const names: Record<Lab, string> = {
  array: 'Baldosas y perímetros|Lauzak eta perimetroak',
  fractions: 'Mosaico de fracciones|Zatikien mosaikoa',
  compass: 'Rumbo al faro|Itsasargirantz',
  rhythm: 'Crea tu ritmo|Sortu zure erritmoa',
  pairs: 'Parejas en inglés|Bikoteak ingelesez',
  mental: 'Cálculo mental|Buruzko kalkulua',
};
export function LabContent({ lab, grade, lang }: Props & { lab: Lab }) {
  const Panel = {
    array: Tiles,
    fractions: Fractions,
    compass: Compass,
    rhythm: Rhythm,
    pairs: Pairs,
    mental: Mental,
  }[lab];
  return (
    <div className="lh-box lh-lab">
      <h2>{tr(names[lab], lang)}</h2>
      <Panel key={lab} grade={grade} lang={lang} />
    </div>
  );
}
function Tiles({ grade, lang }: Props) {
  const t = label(lang);
  const [x, width] = useState(3),
    [y, height] = useState(2);
  const ok = grade === 3 ? x * y === 24 : x * y === 24 && 2 * (x + y) === 22;
  return (
    <>
      <p>
        {t(
          grade === 3
            ? 'Forma un rectángulo de 24 baldosas. ¿Cuántas soluciones encuentras?|Osatu 24 lauzako laukizuzena. Zenbat soluzio aurkitu dituzu?'
            : 'Busca un rectángulo con 24 cuadrados y 22 unidades de perímetro.|Bilatu 24 karratu eta 22 unitateko perimetroa dituen laukizuzena.',
        )}
      </p>
      <div
        className="lh-tiles"
        style={{ gridTemplateColumns: 'repeat(' + x + ',1fr)', width: x * 10 + '%' }}
      >
        {Array.from({ length: x * y }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <label>
        {t('Columnas|Zutabeak')} · {x}
        <input type="range" min="1" max="10" value={x} onChange={(e) => width(+e.target.value)} />
      </label>
      <label>
        {t('Filas|Ilarak')} · {y}
        <input type="range" min="1" max="10" value={y} onChange={(e) => height(+e.target.value)} />
      </label>
      <output>
        {x} × {y} = {x * y} · {t('Perímetro|Perimetroa')} = {2 * (x + y)}
      </output>
      <Success ok={ok} lang={lang} />
    </>
  );
}
function Success({ ok, lang }: { ok: boolean; lang: Language }) {
  return (
    <div aria-live="polite">
      {ok && (
        <b className="lh-row">
          <CheckCircle />
          {tr('¡Reto conseguido!|Erronka lortu duzu!', lang)}
        </b>
      )}
    </div>
  );
}
function Fractions({ grade, lang }: Props) {
  const t = label(lang);
  const [selected, paint] = useState<number[]>([]);
  const [n, split] = useState(8);
  const k = selected.length,
    goal = grade === 3 ? 0.5 : 0.75;
  return (
    <>
      <p>
        {t(
          grade === 3
            ? 'Pinta la mitad de la barra. Prueba después con otro número de partes.|Margotu barraren erdia. Probatu gero beste zati kopuru batekin.'
            : 'Representa 3/4 de dos maneras diferentes. ¿Es posible con seis partes iguales enteras?|Irudikatu 3/4 bi modutan. Posible al da sei zati oso berdinekin?',
        )}
      </p>
      <div className="lh-row">
        {[2, 4, 6, 8].map((i) => (
          <button
            className="secondary"
            key={i}
            aria-pressed={i === n}
            onClick={() => {
              split(i);
              paint([]);
            }}
          >
            {i}
          </button>
        ))}
      </div>
      <div className="lh-fraction">
        {Array.from({ length: n }, (_, i) => (
          <button
            key={i}
            aria-pressed={selected.includes(i)}
            aria-label={t('Parte|Zatia') + ' ' + (i + 1)}
            onClick={() =>
              paint(selected.includes(i) ? selected.filter((v) => v !== i) : [...selected, i])
            }
          >
            {selected.includes(i) ? '✓' : ''}
          </button>
        ))}
      </div>
      <output>
        {k} / {n} {k / n === goal ? '=' : k / n < goal ? '<' : '>'} {grade === 3 ? '1/2' : '3/4'}
      </output>
      <Success ok={k / n === goal} lang={lang} />
    </>
  );
}
function Compass({ grade, lang }: Props) {
  const t = label(lang);
  const n = grade === 3 ? 4 : 5,
    end = n - 1,
    start = n * (n - 1),
    blocked = grade === 3 ? [6, 9] : [1, 6, 8, 11, 13, 16, 18];
  const [path, route] = useState([start]);
  const p = path.at(-1)!;
  return (
    <>
      <p>
        {t(
          'Llega al faro sin pisar rocas. El norte está arriba. Intenta dar el menor número de pasos.|Iritsi itsasargira harriak zapaldu gabe. Iparra goian dago. Egin ahalik eta pauso gutxien.',
        )}
      </p>
      <div className="lh-map" style={{ gridTemplateColumns: 'repeat(' + n + ',1fr)' }}>
        {Array.from({ length: n * n }, (_, i) => (
          <span className={p === i ? 'here' : blocked.includes(i) ? 'rock' : ''} key={i}>
            {p === i
              ? '⚓'
              : i === end
                ? '🚩'
                : blocked.includes(i)
                  ? '▲'
                  : path.includes(i)
                    ? '●'
                    : ''}
          </span>
        ))}
      </div>
      <div className="lh-row">
        {[
          [-n, '↑ Norte|↑ Iparra'],
          [1, '→ Este|→ Ekialdea'],
          [n, '↓ Sur|↓ Hegoa'],
          [-1, '← Oeste|← Mendebaldea'],
        ].map(([d, title]) => {
          const dest = p + Number(d);
          return (
            <button
              className="secondary"
              key={d}
              disabled={
                p === end ||
                dest < 0 ||
                dest >= n * n ||
                blocked.includes(dest) ||
                Math.abs((dest % n) - (p % n)) > 1
              }
              onClick={() => route([...path, dest])}
            >
              {t(String(title))}
            </button>
          );
        })}
      </div>
      <output>
        {path.length - 1} {t('pasos|pauso')}
      </output>
      <Success lang={lang} ok={p === end} />
      <button className="link" onClick={() => route([start])}>
        <RotateCcw />
        {t('Empezar de nuevo|Berriz hasi')}
      </button>
    </>
  );
}
function Rhythm({ grade, lang }: Props) {
  const t = label(lang);
  const [beats, set] = useState(
    grade === 3 ? [true, true, false, true] : [true, false, true, true, true, false, true, true],
  );
  const [tempo, speed] = useState(85),
    [playing, beat] = useState(-1),
    [error, fail] = useState(false);
  const ctx = useRef<AudioContext | null>(null);
  const timer = useRef<number>(0);
  function stop() {
    clearInterval(timer.current);
    void ctx.current?.close();
    ctx.current = null;
  }
  useEffect(() => stop, []);
  function play() {
    stop();
    try {
      const audio = (ctx.current = new AudioContext());
      void audio.resume().catch(() => fail(true));
      let i = 0;
      const hit = () => {
        if (i === beats.length * 2) {
          stop();
          beat(-1);
          return;
        }
        const pos = i++ % beats.length;
        beat(pos);
        if (!beats[pos]) return;
        const tone = audio.createOscillator(),
          gain = audio.createGain();
        tone.frequency.value = pos % 4 === 0 ? 620 : 430;
        gain.gain.value = 0.14;
        gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.14);
        tone.connect(gain);
        gain.connect(audio.destination);
        tone.start();
        tone.stop(audio.currentTime + 0.15);
      };
      hit();
      timer.current = window.setInterval(hit, 60000 / tempo);
    } catch {
      fail(true);
      stop();
      beat(-1);
    }
  }
  return (
    <>
      <p>
        {t(
          'Activa los golpes y deja huecos para los silencios. Escucha dos vueltas y acompaña con palmas.|Aktibatu kolpeak eta utzi hutsuneak isiluneetarako. Entzun bi aldiz eta lagundu txaloka.',
        )}
      </p>
      <div className="lh-row">
        {beats.map((v, i) => (
          <button
            key={i}
            className="secondary"
            disabled={playing !== -1}
            aria-pressed={v}
            aria-current={playing === i ? 'step' : undefined}
            onClick={() => set(beats.map((b, j) => (j === i ? !b : b)))}
          >
            {i + 1} {v ? '●' : '–'}
          </button>
        ))}
      </div>
      <label>
        {t('Pulsos por minuto|Pultsuak minutuko')} · {tempo}
        <input
          type="range"
          disabled={playing !== -1}
          min="56"
          max="136"
          value={tempo}
          onChange={(e) => speed(+e.target.value)}
        />
      </label>
      <button
        className="primary"
        onClick={
          playing === -1
            ? play
            : () => {
                stop();
                beat(-1);
              }
        }
      >
        <Play />
        {t(playing === -1 ? 'Escuchar|Entzun' : 'Parar|Gelditu')}
      </button>
      {error && <p role="status">{t('Audio no disponible.|Ez dago audiorik.')}</p>}
    </>
  );
}
const words3 = [
  'pencil: lápiz|arkatza',
  'apple: manzana|sagarra',
  'rainy: lluvioso|euritsua',
  'chair: silla|aulkia',
  'pear: pera|udarea',
  'book: libro|liburua',
  'coat: abrigo|berokia',
  'dog: perro|txakurra',
];
const words4 = [
  'usually: normalmente|normalean',
  'on foot: a pie|oinez',
  'bakery: panadería|okindegia',
  'stork: cigüeña|zikoina',
  'yesterday: ayer|atzo',
  'taller: más alto|altuagoa',
  'rain: lluvia|euria',
  'cousins: primos|lehengusuak',
];
function Pairs({ grade, lang }: Props) {
  const t = label(lang);
  const [words] = useState(() =>
    mix(grade === 3 ? words3 : words4)
      .slice(0, 5)
      .map((w) => w.split(': ')),
  );
  const [order] = useState(() => mix([0, 1, 2, 3, 4]));
  const [picked, select] = useState(-1),
    [done, match] = useState<number[]>([]),
    [error, wrong] = useState(false);
  return (
    <>
      <p>
        {t(
          'Elige una palabra en inglés y luego su significado.|Aukeratu ingelesezko hitza eta gero haren esanahia.',
        )}
      </p>
      <div className="lh-pairs">
        <div>
          {words.map(([w], i) => (
            <button
              key={w}
              className={done.includes(i) ? 'matched' : ''}
              disabled={done.includes(i)}
              aria-pressed={i === picked}
              onClick={() => {
                select(i);
                wrong(false);
              }}
            >
              {w} {done.includes(i) && '✓'}
            </button>
          ))}
        </div>
        <div>
          {order.map((i) => (
            <button
              className={done.includes(i) ? 'matched' : ''}
              disabled={done.includes(i) || picked === -1}
              key={i}
              onClick={() => {
                wrong(i !== picked);
                if (i === picked) {
                  match([...done, i]);
                  select(-1);
                }
              }}
            >
              {t(words[i][1])} {done.includes(i) && '✓'}
            </button>
          ))}
        </div>
      </div>
      <output>
        {done.length}/5 {error && t('Prueba otra pareja.|Probatu beste bikote bat.')}
      </output>
      <Success ok={done.length === 5} lang={lang} />
    </>
  );
}
function Mental({ grade, lang }: Props) {
  const t = label(lang);
  const [rounds] = useState(() =>
    mix(Array.from({ length: 9 }, (_, i) => i + 2))
      .slice(0, 6)
      .map((a) => {
        const b = 2 + Math.floor(Math.random() * 8);
        return grade === 3
          ? { text: a + ' × ' + b, answer: a * b, tip: Array(a).fill(b).join(' + ') }
          : { text: a * b + ' ÷ ' + a, answer: b, tip: a + ' × ? = ' + a * b };
      }),
  );
  const [index, next] = useState(0),
    [value, type] = useState(''),
    [hint, show] = useState(false);
  const now = rounds[index];
  return !now ? (
    <Success lang={lang} ok />
  ) : (
    <form
      className="lh-stack"
      onSubmit={(e) => {
        e.preventDefault();
        if (Number(value) !== now.answer) {
          show(true);
          return;
        }
        next(index + 1);
        type('');
        show(false);
      }}
    >
      <small>{index + 1} / 6</small>
      <label>
        {now.text} ={' '}
        <input
          inputMode="numeric"
          className="field"
          required
          autoComplete="off"
          value={value}
          onChange={(e) => type(e.target.value)}
        />
      </label>
      {hint && (
        <p role="status">
          {t('Pista|Pista')} · {now.tip}
        </p>
      )}
      <button className="primary">{t('Comprobar|Egiaztatu')}</button>
    </form>
  );
}
