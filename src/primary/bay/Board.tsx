import { useState } from 'react';
import {
  Anchor,
  Bird,
  Check,
  ChevronDown,
  ChevronUp,
  Flower2,
  Mail,
  Minus,
  Mountain,
  Plus,
  Sailboat,
  Sprout,
  Waves,
} from 'lucide-react';
import { type Language, tr } from '../course';
import {
  type Mission,
  animals,
  arrows,
  beds,
  block,
  clues,
  coins,
  money,
  range,
  steps,
  sum,
  voyage,
} from './engine';

const birdNames = ['Pato|Ahatea', 'Garza|Lertxuna', 'Gaviota|Kaioa', 'Mirlo|Zozoa'];
const symbols = ['●', '▲', '◆', '✦'];
const badges = ['🦦', '🦊', '🦉', '🐇', '🐻'];
const toggle = (x: number[], i: number) => (x.includes(i) ? x.filter((j) => i !== j) : [...x, i]);
const place = (x: number[], i: number, value: number) => x.map((a, j) => (j === i ? value : a));
type BoardProps = {
  m: Mission;
  x: number[];
  play: (a: number[]) => void;
  lang: Language;
  frame: number | null;
  hinted: boolean;
};
export function Board({ m, x, play, lang, frame, hinted }: BoardProps) {
  const t = (s: string) => tr(s, lang);
  const [repeat, count] = useState(1);
  const [picked, select] = useState(0);
  const [marked, mark] = useState<number[]>([]);
  const coord = (i: number, n: number) =>
    t('Fila |Ilara ') + (Math.floor(i / n) + 1) + t(', columna |, zutabe ') + ((i % n) + 1);
  const label = (n: number, v: string) => v + ' ' + n;
  switch (m.kind) {
    case 'sail': {
      const trip = voyage(m, x),
        upto = frame ?? 0;
      const boat = trip.path[Math.min(upto, trip.path.length - 1)];
      return (
        <>
          <div className="bay-sea" style={{ gridTemplateColumns: 'repeat(' + m.n + ',1fr)' }}>
            {range(m.n * m.n).map((i) => {
              const reef = m.rocks.includes(i),
                port = i === m.port,
                post = m.mail.includes(i);
              const visited = trip.path.slice(0, upto + 1).includes(i);
              return (
                <span
                  key={i}
                  className={reef ? 'reef' : port ? 'port' : post ? 'post' : visited ? 'trail' : ''}
                  role="img"
                  aria-label={
                    coord(i, m.n) +
                    ' · ' +
                    t(
                      i === boat
                        ? 'Barco|Ontzia'
                        : reef
                          ? 'Roca|Arroka'
                          : port
                            ? 'Destino|Helmuga'
                            : post
                              ? visited
                                ? 'Recogida|Jasota'
                                : 'Carta|Gutuna'
                              : 'Agua|Ura',
                    )
                  }
                >
                  {i === boat ? (
                    <Sailboat />
                  ) : reef ? (
                    <Mountain />
                  ) : port ? (
                    <Anchor />
                  ) : post ? (
                    visited ? (
                      <Check />
                    ) : (
                      <Mail />
                    )
                  ) : visited ? (
                    '•'
                  ) : i % 4 === 0 ? (
                    <Waves />
                  ) : null}
                </span>
              );
            })}
          </div>
          <div className="bay-program">
            {x.map((c, j) => (
              <button
                type="button"
                className={trip.blocks[upto] === j ? 'executing' : ''}
                key={j}
                onClick={() => play(x.filter((_, p) => j !== p))}
                aria-label={
                  t('Quitar bloque |Kendu blokea ') +
                  (j + 1) +
                  ' ' +
                  arrows[c % 4] +
                  ' × ' +
                  steps(c)
                }
              >
                {arrows[c % 4]}
                {steps(c) > 1 ? ' ×' + steps(c) : ''}
              </button>
            ))}
            {x.length === 0 && t('Tu ruta aparecerá aquí|Hemen agertuko da zure bidea')}{' '}
            <b>
              {x.length}/{m.limit}
            </b>
          </div>
          <div className="bay-tools">
            <label>
              {t('Pasos|Pausoak')}{' '}
              <select value={repeat} onChange={(e) => count(+e.target.value)}>
                {range(m.n - 1).map((j) => (
                  <option key={j}>{j + 1}</option>
                ))}
              </select>
            </label>
            {arrows.map((a, j) => (
              <button
                key={a}
                aria-label={t(
                  ['Norte|Iparra', 'Este|Ekialdea', 'Sur|Hegoa', 'Oeste|Mendebaldea'][j],
                )}
                disabled={x.length >= m.limit}
                onClick={() => {
                  play([...x, block(j, repeat)]);
                  count(1);
                }}
              >
                {a}
              </button>
            ))}
          </div>
          <span className="bay-key">
            <Anchor />
            {t('Faro|Itsasargia')} · <Mail />
            {t('Carta|Gutuna')} · <Mountain />
            {t('Evita las rocas|Saihestu arrokak')}
          </span>
        </>
      );
    }
    case 'garden': {
      const { perimeter } = beds(x, m.n);
      return (
        <>
          <div className="bay-metrics">
            <span>
              <Sprout />
              {t('Área|Azalera')}{' '}
              <b>
                {x.length} / {m.area}
              </b>
            </span>
            <span>
              {t('Valla|Hesia')}{' '}
              <b>
                {perimeter} / {m.edge}
              </b>
            </span>
          </div>
          <div className="bay-land" style={{ gridTemplateColumns: 'repeat(' + m.n + ',1fr)' }}>
            {range(m.n * m.n).map((i) => {
              const on = x.includes(i),
                n = m.n;
              const exposed = [
                !x.includes(i - n),
                i % n === n - 1 || !x.includes(i + 1),
                !x.includes(i + n),
                i % n === 0 || !x.includes(i - 1),
              ];
              return (
                <button
                  key={i}
                  aria-pressed={on}
                  aria-label={coord(i, n)}
                  onClick={() => play(toggle(x, i))}
                  style={on ? { borderWidth: exposed.map((v) => (v ? '4px' : '0')).join(' ') } : {}}
                >
                  {on ? i % 3 ? <Sprout /> : <Flower2 /> : <Plus />}
                </button>
              );
            })}
          </div>
          <span className="bay-key">
            {t(
              'Toca para plantar o retirar. Cuenta los bordes de madera.|Ukitu landatzeko edo kentzeko. Zenbatu zurezko ertzak.',
            )}
          </span>
        </>
      );
    }
    case 'glass':
      return (
        <>
          <div className="bay-metrics">
            <span>{t(m.slide ? 'Traslación → 3|Translazioa → 3' : 'Simetría ↔|Simetria ↔')}</span>
          </div>
          <div className="bay-glass">
            {range(36).map((i) =>
              i % 6 < 3 ? (
                <span
                  key={i}
                  className={m.left.includes(i) ? 'filled' : ''}
                  role="img"
                  aria-label={
                    coord(i, 6) + ' ' + t(m.left.includes(i) ? 'Cristal|Beira' : 'Vacío|Hutsik')
                  }
                >
                  {m.left.includes(i) ? '◆' : ''}
                </span>
              ) : (
                <button
                  key={i}
                  aria-pressed={x.includes(i)}
                  aria-label={coord(i, 6)}
                  onClick={() => play(toggle(x, i))}
                >
                  {x.includes(i) ? '◆' : ''}
                </button>
              ),
            )}
          </div>
          <span className="bay-key">
            {t(
              'Toca las casillas de la derecha para poner o quitar cristales.|Ukitu eskuineko laukiak beirak jarri edo kentzeko.',
            )}
          </span>
        </>
      );
    case 'shop':
      return (
        <>
          <div className="bay-receipt">
            <div>
              <small>{t('Precio|Prezioa')}</small>
              {money(m.price)}
            </div>
            <div>
              <small>{t('Entregan|Emandakoa')}</small>
              {money(m.paid)}
            </div>
            <div>
              <small>{t('Tu cambio|Zure kanbioa')}</small>
              {money(sum(x))}
            </div>
          </div>
          <div className="bay-tray">
            {x.length
              ? x.map((c, i) => (
                  <button
                    className={'bay-coin c' + c}
                    key={i}
                    aria-label={t('Retirar |Kendu ') + money(c)}
                    onClick={() => play(x.filter((_, j) => i !== j))}
                  >
                    {c >= 100 ? c / 100 + '€' : c + 'c'}
                  </button>
                ))
              : t('Deja aquí el cambio|Utzi hemen kanbioa')}
          </div>
          <div className="bay-purse">
            {coins.map((c) => (
              <button
                key={c}
                className={'bay-coin c' + c}
                disabled={x.length >= 18}
                aria-label={t('Añadir |Gehitu ') + money(c)}
                onClick={() => play([...x, c])}
              >
                {c >= 100 ? c / 100 + '€' : c + 'c'}
              </button>
            ))}
          </div>
          <span className="bay-key">
            {x.length}/18 ·{' '}
            {t('Toca una moneda para ponerla o quitarla.|Ukitu txanpon bat jarri edo kentzeko.')}
          </span>
        </>
      );
    case 'bridge':
      return (
        <>
          <div className="bay-water">
            <strong>
              {t('Boya|Buia')} · {m.top}/{m.bottom}
            </strong>
            <div className="bay-strip">
              {range(m.bottom).map((i) => (
                <i className={i < m.top ? 'water-on' : ''} key={i} />
              ))}
            </div>
            <div className="bay-pier">
              <div className="bay-buoy" style={{ left: (m.top / m.bottom) * 100 + '%' }} />
              <div className="bay-strip">
                {range(m.parts).map((i) => (
                  <i className={i < x.length ? 'plank' : ''} key={i} />
                ))}
              </div>
            </div>
            <strong>
              {t('Muelle|Kaia')} · {x.length}/{m.parts}
            </strong>
          </div>
          <div className="bay-tools">
            <button disabled={!x.length} onClick={() => play(x.slice(0, -1))}>
              <Minus /> 1/{m.parts}
            </button>
            <button disabled={x.length >= m.parts} onClick={() => play([...x, 1])}>
              <Plus /> 1/{m.parts}
            </button>
          </div>
          <span className="bay-key">
            {t(
              'Cada tablón mide una parte de la fila inferior.|Ohol bakoitza beheko ilarako zati bat da.',
            )}
          </span>
        </>
      );
    case 'crane': {
      const mass = x[0] * m.count + m.ballast;
      const angle = Math.max(-11, Math.min(11, (m.total - mass) * 1.5));
      return (
        <>
          <div className="bay-scale">
            <div style={{ transform: 'rotate(' + angle + 'deg)' }} className="bay-beam">
              <div className="bay-pan" style={{ transform: 'rotate(' + -angle + 'deg)' }}>
                <div>
                  {range(m.count).map((i) => (
                    <i key={i}>{x[0]}</i>
                  ))}
                  <b>+ {m.ballast}</b>
                </div>
              </div>
              <div className="bay-pan east" style={{ transform: 'rotate(' + -angle + 'deg)' }}>
                <strong>{m.total} kg</strong>
              </div>
            </div>
          </div>
          <output>
            {m.count} × {x[0]} + {m.ballast} {hinted ? '= ' + mass + ' ' : ''}
            {mass === m.total ? '=' : mass < m.total ? '<' : '>'} {m.total} kg
          </output>
          <div className="bay-tools">
            {[-5, -1, 1, 5].map((d) => (
              <button
                key={d}
                disabled={x[0] + d < 1 || x[0] + d > 30}
                onClick={() => play([x[0] + d])}
              >
                {d > 0 ? '+' : ''}
                {d} kg
              </button>
            ))}
          </div>
          <span className="bay-key">
            {t(
              'Un toque cambia el peso de todas las cajas.|Ukitu batek kutxa guztien pisua aldatzen du.',
            )}
          </span>
        </>
      );
    }
    case 'birds':
      return (
        <>
          <div className="bay-flock">
            {m.flock.map((j, i) => (
              <button
                key={i}
                className={'flock-' + j}
                aria-label={label(i + 1, t(birdNames[j]))}
                aria-pressed={marked.includes(i)}
                onClick={() => mark(toggle(marked, i))}
              >
                <Bird />
                {symbols[j]}
              </button>
            ))}
          </div>
          <div className="bay-chart">
            {m.bins.map((_, j) => (
              <div key={j} className={'flock-' + j}>
                <button
                  disabled={x[j] >= 12}
                  aria-label={t('Subir |Igo ') + t(birdNames[j])}
                  onClick={() => play(place(x, j, x[j] + 1))}
                >
                  <ChevronUp />
                </button>
                <div className="bay-bar">
                  <i style={{ height: (x[j] / 12) * 100 + '%' }} />
                  {x[j]}
                </div>
                <button
                  disabled={!x[j]}
                  aria-label={t('Bajar |Jaitsi ') + t(birdNames[j])}
                  onClick={() => play(place(x, j, x[j] - 1))}
                >
                  <ChevronDown />
                </button>
                <b>
                  {symbols[j]} {t(birdNames[j])}
                </b>
              </div>
            ))}
          </div>
          <span className="bay-key">
            {t('Marca los dibujos que ya has contado.|Markatu zenbatu dituzun irudiak.')}
          </span>
        </>
      );
    case 'mail':
      return (
        <>
          <ol className="bay-clues" lang={m.english ? 'en' : m.basque ? 'eu' : lang}>
            {clues(m, lang).map((clue) => (
              <li key={clue}>{clue}</li>
            ))}
          </ol>
          <div className="bay-houses">
            {x.map((a, i) => (
              <button
                key={i}
                aria-label={label(i + 1, t('Casa|Etxea')) + (a === -1 ? '' : ' ' + t(animals[a]))}
                onClick={() => {
                  const next = x.map((v) => (v === picked ? -1 : v));
                  next[i] = a === picked ? -1 : picked;
                  play(next);
                  const free = range(m.houses).find((j) => !next.includes(j));
                  if (free !== undefined) select(free);
                }}
              >
                <b>{i + 1}</b>
                {a < 0 ? '?' : badges[a]}
              </button>
            ))}
          </div>
          <div className="bay-animals">
            {range(m.houses).map((i) => (
              <button key={i} aria-pressed={picked === i} onClick={() => select(i)}>
                <span aria-hidden="true">{badges[i]}</span>
                {m.english ? ['Otter', 'Fox', 'Owl', 'Hare', 'Bear'][i] : t(animals[i])}
                {x.includes(i) && <Check />}
              </button>
            ))}
          </div>
        </>
      );
  }
}
