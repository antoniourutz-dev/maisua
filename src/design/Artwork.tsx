import { memo, useId, useEffect, useState } from 'react';
import { fonts, source, crop, type Art, type Layer } from './model';
let ctx: CanvasRenderingContext2D | null;
export const family = (l: Layer) =>
  fonts[l.font ?? 'sans'] +
  ', ' +
  (l.font === 'mono' ? 'monospace' : ['serif', 'book'].includes(l.font ?? '') ? 'serif' : 'sans-serif');
export function typeset(l: Layer) {
  ctx ??= document.createElement('canvas').getContext('2d')!;
  const c = ctx,
    leading = l.leading || 1.13;
  function lines(size: number) {
    c.font = (l.italic ? 'italic ' : '') + (l.bold ? 'bold ' : '') + size + 'px ' + family(l);
    const out: string[] = [];
    for (const para of (l.text || '').split('\n')) {
      let line = '';
      for (const word of para.split(/\s+/)) {
        const next = line ? line + ' ' + word : word;
        if (c.measureText(next).width <= l.w) {
          line = next;
          continue;
        }
        if (line) out.push(line);
        line = '';
        for (const letter of word) {
          if (line && c.measureText(line + letter).width > l.w) {
            out.push(line);
            line = '';
          }
          line += letter;
        }
      }
      out.push(line);
    }
    return out;
  }
  let size = l.size || 36,
    rows = lines(size);
  if (rows.length * size * leading > l.h) {
    let low = 0,
      high = size;
    for (let i = 0; i < 11; i++) {
      const k = (low + high) / 2;
      if (lines(k).length * k * leading <= l.h) low = k;
      else high = k;
    }
    size = Math.max(0.1, low);
    rows = lines(size);
  }
  return { rows, size, dy: leading * size };
}
const paths = {
  triangle: 'M50 0L100 100H0Z',
  diamond: 'M50 0L100 50L50 100L0 50Z',
  star: 'M50 0L64 32L100 38L74 63L81 100L50 82L19 100L26 63L0 38L36 32Z',
  arrow: 'M0 30H56V0L100 50L56 100V70H0Z',
  bubble: 'M20 0H80Q100 0 100 20V56Q100 76 80 76H40L12 100L19 76Q0 76 0 56V20Q0 0 20 0',
  hex: 'M25 0H75L100 50L75 100H25L0 50Z',
  heart: 'M50 100Q-20 45 8 10Q28 -12 50 16Q72 -12 92 10Q120 45 50 100',
  arch: 'M0 100V50A50 50 0 0 1 100 50V100Z',
  wave: 'M0 35Q25 -17 50 35T100 35V100H0Z',
};
const chartColors = [
  '#ed8042',
  '#5288d9',
  '#8c68ce',
  '#db4263',
  '#2e9b91',
  '#be923a',
  '#613ea3',
  '#4191ba',
  '#a24e16',
];
function Chart({ item: l }: { item: Layer }) {
  const data = l.bars!,
    max = Math.max(0.00001, ...data.map((b) => b.value)),
    sum = data.reduce((s, b) => s + b.value, 0) || 1;
  const slot = 500 / data.length,
    colors = [l.fill, ...chartColors];
  const nameSize = Math.min(17, (slot * 1.6) / Math.max(...data.map((b) => b.name.length)));
  let offset = 0;
  return (
    <svg
      viewBox="0 0 520 360"
      width={l.w}
      height={l.h}
      fontFamily="Arial, sans-serif"
      fill="#192d3c"
      fontSize="18"
      fontWeight="bold"
    >
      <rect width="520" height="360" rx="14" fill="#ffffff" />
      {l.chart === 'ring' ? (
        data.map(({ name, value }, i) => {
          const fraction = (value / sum) * 100,
            old = offset;
          offset += fraction;
          return (
            <g key={i}>
              <circle
                cx="142"
                cy="180"
                r="100"
                pathLength="100"
                fill="none"
                strokeWidth="62"
                stroke={colors[i]}
                strokeDasharray={fraction + ' ' + (100 - fraction)}
                strokeDashoffset={-old}
                transform="rotate(-90 142 180)"
              />
              <rect
                x="295"
                y={169 + (i - (data.length - 1) / 2) * 33}
                width="16"
                height="16"
                fill={colors[i]}
              />
              <text
                x="322"
                y={182 + (i - (data.length - 1) / 2) * 33}
                fontSize={Math.min(17, 300 / (name.length + String(value).length + 2))}
              >
                {name} · {value}
              </text>
            </g>
          );
        })
      ) : (
        <>
          <path d="M10 310H510" stroke="#90a5a7" strokeWidth="2" />
          {l.chart === 'curve' && (
            <polyline
              points={data
                .map((b, i) => [10 + slot * (i + 0.5), 310 - (b.value / max) * 255].join(','))
                .join(' ')}
              fill="none"
              stroke={l.fill}
              strokeWidth="5"
            />
          )}
          {data.map(({ name, value }, i) => {
            const x = 10 + slot * (i + 0.5),
              y = 310 - (value / max) * 255;
            return (
              <g key={i} textAnchor="middle">
                {l.chart === 'curve' ? (
                  <circle cx={x} cy={y} r="8" fill={l.fill} />
                ) : (
                  <rect
                    x={x - slot * 0.34}
                    y={y}
                    rx="6"
                    width={slot * 0.68}
                    height={310 - y}
                    fill={l.fill}
                  />
                )}
                <text x={x} y={y - 18} fontSize={Math.min(20, (slot * 1.6) / String(value).length)}>
                  {value}
                </text>
                <text x={x} y="339" fontSize={nameSize}>
                  {name}
                </text>
              </g>
            );
          })}
        </>
      )}
    </svg>
  );
}
function Picture({ item: l }: { item: Layer }) {
  const url = source(l.src!);
  const [ratio, set] = useState(l.ratio);
  useEffect(() => {
    if (l.ratio) {
      set(l.ratio);
      return;
    }
    const img = new Image();
    img.onload = () => set(img.naturalWidth / img.naturalHeight);
    img.src = url;
    return () => {
      img.onload = null;
    };
  }, [url, l.ratio]);
  const r = l.ratio ?? ratio;
  return (
    <image
      href={url}
      {...(r ? crop(l, r) : { width: l.w, height: l.h })}
      preserveAspectRatio={r ? 'none' : l.fit === 'contain' ? 'xMidYMid meet' : 'xMidYMid slice'}
      style={{ filter: 'brightness(' + (l.brightness ?? 1) + ') saturate(' + (l.saturation ?? 1) + ')' }}
      transform={l.flip ? 'translate(' + l.w + ' 0) scale(-1 1)' : undefined}
    >
      <title>{l.alt}</title>
    </image>
  );
}
function Content({ item: l }: { item: Layer }) {
  const id = 'crop' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const { kind, w, h, radius, fill } = l;
  if (kind === 'image') {
    return (
      <g clipPath={'url(#' + id + ')'}>
        <defs>
          <clipPath id={id}>
            <rect width={w} height={h} rx={radius} />
          </clipPath>
        </defs>
        <Picture item={l} />
      </g>
    );
  }
  if (kind === 'text') {
    const { rows, size, dy } = typeset(l);
    const x = l.align === 'center' ? w / 2 : l.align === 'right' ? w : 0;
    return (
      <text
        textAnchor={x === 0 ? 'start' : x === w ? 'end' : 'middle'}
        fontFamily={family(l)}
        fontSize={size}
        fontWeight={l.bold ? 'bold' : 'normal'}
        fontStyle={l.italic ? 'italic' : 'normal'}
        textDecoration={l.underline ? 'underline' : 'none'}
        fill={fill}
      >
        {rows.map((r, i) => (
          <tspan key={i} x={x} y={size * 0.81 + Math.max(0, dy - size) / 2 + i * dy}>
            {r}
          </tspan>
        ))}
      </text>
    );
  }
  if (kind === 'pen')
    return (
      <polyline
        strokeWidth={l.weight || 4}
        points={l.path!.map((p) => p.x * w + ',' + p.y * h).join(' ')}
        stroke={fill}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  if (kind === 'chart') return <Chart item={l} />;
  const attrs = { fill, stroke: l.stroke, strokeWidth: l.weight ?? 0 };
  if (kind === 'oval') return <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} {...attrs} />;
  if (kind === 'rect' || kind === 'line') return <rect width={w} height={h} rx={radius} {...attrs} />;
  const k = Math.min(w, h) / 100;
  return (
    <path
      d={paths[kind]}
      {...attrs}
      strokeWidth={(l.weight ?? 0) / k}
      strokeLinejoin="round"
      transform={'scale(' + w / 100 + ' ' + h / 100 + ')'}
    />
  );
}
const Item = memo(function Item({ l, edit }: { l: Layer; edit: boolean }) {
  return (
    <g
      data-layer={l.id}
      opacity={l.opacity}
      transform={
        'translate(' + l.x + ' ' + l.y + ') rotate(' + l.angle + ' ' + l.w / 2 + ' ' + l.h / 2 + ')'
      }
      style={{ pointerEvents: edit && l.locked ? 'none' : undefined }}
    >
      {edit && <rect width={l.w} height={l.h} fill="transparent" />}
      <Content item={l} />
    </g>
  );
});
export const Artwork = memo(function Artwork({
  art,
  w,
  h,
  edit = false,
  editing,
}: {
  art: Art;
  w: number;
  h: number;
  edit?: boolean;
  editing?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="artwork"
      viewBox={'0 0 ' + w + ' ' + h}
      width={w}
      height={h}
      role="img"
      aria-label={
        art.layers
          .filter((l) => !l.hidden)
          .map((l) => l.text || l.alt)
          .filter(Boolean)
          .join('. ') || 'Diseño'
      }
    >
      {art.background && <rect width={w} height={h} fill={art.background} />}
      {art.layers.map((l) => !l.hidden && editing !== l.id && <Item key={l.id} l={l} edit={edit} />)}
    </svg>
  );
});
