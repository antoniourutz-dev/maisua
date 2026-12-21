import { useState, type PointerEvent } from 'react';
import { Undo2, RotateCcw, Minus, Plus } from 'lucide-react';
import { Balloon, Sprout, Train } from './Scene';
import { clock, signed, sum, type Board, type Task } from './tasks';
type Translator = (s: string) => string;
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
const clamp = (x: number, min: number, max: number) => Math.min(max, Math.max(min, x));
const transform = (x: number, y: number, scale = 1) =>
  'translate(' + x + ' ' + y + ') scale(' + scale + ')';
export function readout(q: Task, m: Board) {
  switch (q.skill) {
    case 'line':
      return q.a + sum(m) + ' · ' + m.length + ' / ' + q.max;
    case 'rail':
      return clock(m[0]);
    case 'plot':
      return m[0] + ' × ' + m[1];
    case 'wheel':
      return '★ ' + m[0] + ' · ● ' + (q.a - m[0]);
    default:
      return String(m[0]);
  }
}
function Line({ q, m }: { q: Task; m: Board }) {
  const { a, b } = q,
    goal = a + sum(q.solution),
    positions = [a, ...m.map((_, i) => a + sum(m.slice(0, i + 1)))];
  const current = positions.at(-1)!;
  const min = Math.min(goal, ...positions) - b * 0.55,
    max = Math.max(goal, ...positions) + b * 0.55;
  const at = (n: number) => 20 + (320 * (n - min)) / (max - min);
  const tick = q.grade === 7 ? 1 : q.c;
  return (
    <>
      <circle fill="#ffd47a" cx="73" cy="51" r="31" />
      <path fill="#d0d6ed" d="M0 129L71 67L91 79L135 49L242 135L312 65L360 90V156H0Z" />
      <path fill="#aed6dc" d="M0 130Q105 80 255 118T360 100V159H0Z" />
      <path d="M0 153H360" stroke="#30455b" strokeWidth="2" />
      {seq(Math.floor((max - min) / tick) + 1).map((i) => {
        const n = Math.ceil((min - a) / tick) * tick + a + i * tick;
        return (
          <path key={i} d={'M' + at(n) + ' 153v' + ((n - a) % b === 0 ? 11 : 5)} stroke="#30455b" />
        );
      })}
      {m.map((x, i) => (
        <path
          key={i}
          d={
            'M' +
            at(positions[i]) +
            ' 151 Q' +
            at(positions[i] + x / 2) +
            ' ' +
            (90 - i * 15) +
            ' ' +
            at(positions[i + 1]) +
            ' 151'
          }
          fill="none"
          stroke={x > 0 ? '#006a65' : '#ba4239'}
          strokeWidth="3"
          strokeDasharray={x < 0 ? '5 3' : ''}
        />
      ))}
      <g transform={transform(at(goal), 151)}>
        <path d="M0 0V-50" stroke="#192e49" strokeWidth="3" />
        <path d="M0-50L22-42L0-33Z" fill="#db4236" />
      </g>
      <g transform={transform(at(current), 53, 0.92)}>
        <Balloon />
      </g>
      <path d={'M' + at(current) + ' 91V148'} stroke="#1b364c" strokeDasharray="3 4" />
      <circle r="5" cx={at(current)} cy="153" fill="#1b364c" />
      <text x={at(a)} y="182">
        {a}
      </text>
      <text x={at(goal)} y="182" fill="#a02a21">
        {goal}
      </text>
    </>
  );
}
function ClockFace({ time, reference }: { time: number; reference: number }) {
  return (
    <>
      <path d="M0 147H360V196H0Z" fill="#b9dddc" />
      <path d="M0 163H360" stroke="#48607b" strokeWidth="6" />
      <g transform={transform(262, 141, 1.04)}>
        <Train />
      </g>
      <g transform={transform(92, 94)}>
        <circle r="80" fill="#fffdf3" stroke="#1a4059" strokeWidth="7" />
        {seq(60).map((i) => (
          <path
            key={i}
            transform={'rotate(' + i * 6 + ')'}
            d={'M0-74v' + (i % 5 === 0 ? 9 : 4)}
            stroke="#45607c"
            strokeWidth="2"
          />
        ))}
        {[12, 3, 6, 9].map((x, i) => (
          <text
            key={i}
            x={Math.sin((i * Math.PI) / 2) * 56}
            y={5 - Math.cos((i * Math.PI) / 2) * 56}
          >
            {x}
          </text>
        ))}
        <path
          d="M0 0V-37"
          stroke="#193956"
          strokeWidth="8"
          strokeLinecap="round"
          transform={'rotate(' + time * 0.5 + ')'}
        />
        <path
          d="M0 0V-53"
          stroke="#df4534"
          strokeWidth="5"
          strokeLinecap="round"
          transform={'rotate(' + time * 6 + ')'}
        />
        <circle r="6" fill="#193956" />
      </g>
      <rect x="194" y="21" width="138" height="72" rx="14" fill="#18354b" />
      <text x="263" y="53" style={{ fill: '#ffde88', fontSize: 24 }}>
        {clock(time)}
      </text>
      <text x="263" y="77" style={{ fill: 'white' }}>
        {signed(time - reference)} min
      </text>
    </>
  );
}
function Wheel({ n, stars, angle }: { n: number; stars: number; angle: number }) {
  const x = Math.sin(Math.PI / n) * 77,
    y = -Math.cos(Math.PI / n) * 77;
  return (
    <>
      <g transform={transform(180, 97)}>
        <g style={{ transform: 'rotate(' + angle + 'deg)' }} className="xp-spinning">
          {seq(n).map((i) => (
            <g key={i} transform={'rotate(' + (i * 360) / n + ')'}>
              <path
                d={'M0 0L' + -x + ' ' + y + 'A77 77 0 0 1 ' + x + ' ' + y + 'Z'}
                stroke="#fffbef"
                strokeWidth="1.5"
                fill={i < stars ? '#ffc656' : '#6553ad'}
              />
              <text x={0} y="-53" style={{ fontSize: 16, fill: i < stars ? '#714113' : 'white' }}>
                {i < stars ? '★' : '●'}
              </text>
            </g>
          ))}
          <circle r="12" fill="#1b3754" stroke="white" strokeWidth="3" />
        </g>
      </g>
      <path d="M167 6H193L180 32Z" fill="#e6523a" stroke="#762f3b" strokeWidth="2" />
    </>
  );
}
function Beacons({ q, x }: { q: Task; x: number }) {
  const inverse = q.max === 20,
    columns = inverse ? q.a * q.c + q.b : x;
  return (
    <>
      <rect width="360" height="196" fill="#203656" />
      {[1, 2, 3, 4].map((row, i) => {
        const value = row < 4 ? q.a * row + q.b : columns;
        const w = Math.min(17, 290 / Math.min(35, Math.max(value, 1)));
        return (
          <g key={row} transform={transform(0, 13 + 45 * i)}>
            <rect
              x="8"
              y="0"
              width="344"
              height="38"
              rx="9"
              fill={i === 3 ? '#466383' : '#172a46'}
            />
            <text x="26" y="24" style={{ fill: 'white' }}>
              {i < 3 ? row : inverse ? x : q.c}
            </text>
            {seq(value).map((j) => (
              <circle
                key={j}
                cx={48 + (j % 35) * w}
                cy={value > 35 ? 9 + Math.floor(j / 35) * 10 : 19}
                r={Math.min(value > 35 ? 4 : 6, w * 0.44)}
                fill={i < 3 ? (j < q.b ? '#ff8b79' : '#ffce5c') : '#82f5e1'}
              />
            ))}
          </g>
        );
      })}
    </>
  );
}
function Model({
  q,
  m,
  angle,
  change,
  grouped,
}: {
  q: Task;
  m: Board;
  angle: number;
  change?: (b: Board) => void;
  grouped: boolean;
}) {
  const { skill, a, b } = q,
    [x, y] = m;
  const split = a / b;
  const width = Math.min(49, 310 / b),
    height = Math.min(38, 163 / split);
  const left = (360 - width * b) / 2,
    top = (194 - height * split) / 2;
  const pointer = change && (skill === 'plot' || skill === 'share');
  function pick(e: PointerEvent<SVGSVGElement>) {
    if (!pointer) return;
    const svg = e.currentTarget,
      rect = svg.getBoundingClientRect();
    const px = (360 * (e.clientX - rect.left)) / rect.width,
      py = (196 * (e.clientY - rect.top)) / rect.height;
    if (skill === 'plot')
      change([clamp(Math.ceil((px - 97) / 21), 1, 8), clamp(Math.ceil((182 - py) / 21), 1, 8)]);
    else {
      const col = clamp(Math.floor((px - left) / width), 0, b - 1),
        row = clamp(Math.floor((py - top) / height), 0, split - 1);
      change([col * split + row + 1]);
    }
  }
  return (
    <svg
      className={'xp-svg ' + (pointer ? 'xp-touch' : '')}
      aria-hidden="true"
      viewBox="0 0 360 196"
      onPointerDown={(e) => {
        if (pointer) {
          e.currentTarget.setPointerCapture(e.pointerId);
          pick(e);
        }
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) pick(e);
      }}
    >
      {skill === 'line' ? (
        <Line q={q} m={m} />
      ) : skill === 'rail' ? (
        <ClockFace time={x} reference={q.initial[0]} />
      ) : skill === 'wheel' ? (
        <Wheel n={a} stars={x} angle={angle} />
      ) : skill === 'pattern' ? (
        <Beacons q={q} x={x} />
      ) : skill === 'plot' ? (
        <>
          {seq(64).map((i) => {
            const col = i % 8,
              row = Math.floor(i / 8),
              on = col < x && row < y;
            return (
              <rect
                key={i}
                x={97 + 21 * col}
                y={162 - 21 * row}
                width="19"
                height="19"
                rx="3"
                fill={on ? ((col + row) % 2 ? '#78be67' : '#55a775') : '#d0e3db'}
              />
            );
          })}
          <rect
            x="96"
            y={183 - y * 21}
            width={x * 21}
            height={y * 21}
            rx="4"
            fill="none"
            stroke="#114f4b"
            strokeWidth="3"
          />
          <circle
            cx={96 + x * 21}
            cy={183 - y * 21}
            r="7"
            stroke="#974229"
            strokeWidth="2"
            fill="#ffb356"
          />
          <text x={96 + x * 10.5} y={178 - y * 21}>
            {x}
          </text>
          <text x="79" y={187 - y * 10.5}>
            {y}
          </text>
        </>
      ) : (
        <>
          {grouped &&
            seq(b).map((i) => (
              <rect
                key={i}
                x={left + i * width + 1}
                y={top - 5}
                width={width - 2}
                height={height * split + 10}
                fill={i % 2 ? '#ffda8b' : '#b0e1ce'}
                rx="8"
              />
            ))}
          {seq(a).map((i) => (
            <g
              key={i}
              transform={transform(
                left + (Math.floor(i / split) + 0.5) * width,
                top + ((i % split) + 0.5) * height,
                Math.min(width, height) / 35,
              )}
            >
              <circle
                r="15"
                fill={i < x ? '#edfff1' : '#fff'}
                stroke={i < x ? '#117665' : '#91acae'}
                strokeWidth={i < x ? 2 : 1.5}
              />
              {i < x ? (
                q.stage === 'transfer' || q.stage === 'recall' ? (
                  <path d="M-7 0L-2 5L8-6" fill="none" stroke="#007363" strokeWidth="4" />
                ) : (
                  <Sprout />
                )
              ) : (
                <circle r="4" fill="#b9cecc" />
              )}
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
export function Workbench({
  q,
  m,
  set,
  t,
  locked = false,
}: {
  q: Task;
  m: Board;
  set?: (b: Board) => void;
  t: Translator;
  locked?: boolean;
}) {
  const [grouped, group] = useState(false);
  const [stats, show] = useState({ stars: 0, total: 0, angle: 0 });
  const [x, y] = m,
    { skill, min, max, step, a } = q;
  function change(next: Board) {
    if (!locked && next.join() !== m.join()) {
      set?.(next);
      show({ stars: 0, total: 0, angle: 0 });
    }
  }
  function draw(times: number) {
    let hits = 0,
      sector = 0;
    for (let i = 0; i < times; i++) {
      sector = Math.floor(Math.random() * a);
      if (sector < x) hits++;
    }
    show({
      total: stats.total + times,
      stars: stats.stars + hits,
      angle: Math.ceil(stats.angle / 360) * 360 + 720 - (sector * 360) / a,
    });
  }
  function row(label: string, i: number) {
    const value = m[i],
      adjust = (v: number) => change(m.map((n, j) => (j === i ? v : n)));
    return (
      <div className="xp-slider">
        <button
          aria-label={t('Reducir|Gutxitu') + ' ' + label}
          disabled={value <= min}
          onClick={() => adjust(value - step)}
        >
          <Minus />
        </button>
        <input
          aria-label={label}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => adjust(+e.target.value)}
        />
        <button
          aria-label={t('Aumentar|Handitu') + ' ' + label}
          disabled={value >= max}
          onClick={() => adjust(value + step)}
        >
          <Plus />
        </button>
      </div>
    );
  }
  return (
    <div className="xp-bench">
      <Model {...{ q, m, grouped, angle: stats.angle }} change={locked ? undefined : change} />
      <div className="xp-read">
        <span>{q.label}</span>
        <output>{readout(q, m)}</output>
      </div>
      {skill === 'line' && (
        <div className="xp-calc">
          {a} {m.map(signed).join(' ')}
          {m.length > 0 && ' = ' + (a + sum(m))}
        </div>
      )}
      {skill === 'plot' && (q.grade === 3 || locked || q.stage === 'bridge') && (
        <div className="xp-calc">
          {t('Interior|Barrua')} {x * y} m² · {t('Borde|Ertza')} {2 * (x + y)} m
        </div>
      )}
      {!locked && (
        <div className="xp-controls">
          {skill === 'line' ? (
            <>
              <div className="xp-pad">
                {[-q.b, -q.c, q.c, q.b].map((j) => (
                  <button key={j} disabled={m.length >= max} onClick={() => change([...m, j])}>
                    {signed(j)}
                  </button>
                ))}
              </div>
              <div className="xp-flex">
                <button disabled={!m.length} onClick={() => change(m.slice(0, -1))}>
                  <Undo2 />
                  {t('Deshacer|Desegin')}
                </button>
                <button disabled={!m.length} onClick={() => change([])}>
                  <RotateCcw />
                  {t('Reiniciar|Berrabiarazi')}
                </button>
              </div>
            </>
          ) : skill === 'rail' ? (
            <div className="xp-pad">
              {[-60, -step, step, 60].map((j) => (
                <button
                  key={j}
                  disabled={x + j > max || x + j < min}
                  onClick={() => change([x + j])}
                >
                  {signed(j)} min
                </button>
              ))}
            </div>
          ) : skill === 'plot' ? (
            <>
              <div className="xp-flex">
                {t('Toca una casilla o ajusta los lados.|Ukitu lauki bat edo doitu aldeak.')}
              </div>
              <div className="xp-row">
                <span>{t('Base|Oinarria')}</span>
                {row(t('Base|Oinarria'), 0)}
              </div>
              <div className="xp-row">
                <span>{t('Altura|Altuera')}</span>
                {row(t('Altura|Altuera'), 1)}
              </div>
            </>
          ) : (
            <>
              {row(q.label, 0)}
              {skill === 'share' && (
                <button aria-pressed={grouped} onClick={() => group(!grouped)}>
                  {grouped
                    ? t('Ocultar grupos|Ezkutatu multzoak')
                    : t('Ver grupos iguales|Ikusi multzo berdinak')}
                </button>
              )}
              {skill === 'wheel' && (
                <>
                  <div className="xp-flex">
                    <button onClick={() => draw(1)}>{t('Girar|Biratu')}</button>
                    <button onClick={() => draw(50)}>
                      {t('Simular 50 giros|Simulatu 50 bira')}
                    </button>
                  </div>
                  <div className="xp-calc" aria-live="polite">
                    {stats.total
                      ? t('En la prueba|Proban') +
                        ' · ★ ' +
                        stats.stars +
                        ' / ' +
                        stats.total +
                        ' · ● ' +
                        (stats.total - stats.stars) +
                        ' / ' +
                        stats.total
                      : t(
                          'Experimenta y compara los resultados.|Esperimentatu eta alderatu emaitzak.',
                        )}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
