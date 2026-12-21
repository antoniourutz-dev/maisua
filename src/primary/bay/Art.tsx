import type { Station } from './engine';
import { range } from './engine';

export function Coast() {
  return (
    <svg
      className="bay-coast"
      viewBox="0 0 760 280"
      aria-hidden="true"
      preserveAspectRatio="xMaxYMax meet"
    >
      <defs>
        <linearGradient id="tide" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#52ced2" />
          <stop offset="1" stopColor="#1588a6" />
        </linearGradient>
        <linearGradient id="coast-fade">
          <stop stopColor="#ddf6f3" />
          <stop offset="1" stopColor="#ddf6f3" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="554" cy="93" r="72" fill="#ffefb0" />
      <g fill="#fff" opacity=".92">
        <path d="M56 96q3-24 43-21 25-53 68-11 38-5 41 32M297 60q2-15 24-16 24-39 49-6 28-2 30 22M625 88q4-18 33-16 29-39 59-4 30-3 43 20" />
      </g>
      <path fill="#9adbd4" d="M0 180L172 94l54 34 95-55 114 66 40-30 118 36 167-48v111H0" />
      <path fill="#3ba6a2" d="M0 176Q85 115 205 146T435 152Q498 103 586 152L760 96v103H0" />
      <path d="M0 170H760V280H0" fill="url(#tide)" />
      <path d="M0 178Q126 107 278 168L404 178Z" fill="#296176" />
      <g stroke="#edffff" strokeWidth="2.8" strokeLinecap="round" opacity=".7">
        {range(42).map((j) => (
          <path
            key={j}
            d={'M' + ((j * 97) % 745) + ' ' + (179 + ((j * 19) % 101)) + 'h' + ((j % 4) * 10 + 5)}
          />
        ))}
      </g>
      <g fill="none" stroke="#22607a" strokeWidth="3" strokeLinecap="round">
        <path d="M204 49q10-2 15 8 4-10 15-8M248 70q6-1 10 5 5-6 11-5M488 58q10-2 15 8 4-10 15-8M528 35q7 0 9 6 3-6 10-6" />
      </g>
      <path d="M416 195l40-39 52 6 27-27 53 7 172-10v79l-71-13-64 8-44-11-34 7z" fill="#21566c" />
      <path fill="#367c81" d="M456 156l52 6 27-27 53 7 172-10v65l-77-16-50 13-65-17-44 13z" />
      <path
        fill="#74b86d"
        d="M427 175q46-46 102-33 42-32 89-11 88-38 142-18v55l-51-10-88 12-58-15-41 18-61-9z"
      />
      <path
        fill="#b9dd78"
        d="M456 155q38-27 73-13 42-32 89-11 88-38 142-18v21q-55-20-155 10l-60-6-33 17z"
      />
      <g transform="translate(568 15)">
        <path d="M-20 130l10-91h25l9 91Z" fill="#fffbeb" />
        <path d="M-10 39h25l9 91H6Z" fill="#c2dbdf" />
        <path d="M-16 91l2-19h32l2 19zM-12 57l2-18h25l2 18Z" fill="#f35f47" />
        <path d="M-19 38h42v6h-42zM-12 17h28v21h-28z" fill="#153f56" />
        <path d="M-8 22H12V35H-8Z" fill="#ffd367" />
        <path d="M-17 19L2 4l19 15Z" fill="#e24f42" />
        <path d="M-5 130v-15q6-9 12 0v15M-3 98h6v7h-6" fill="#204b5d" />
        <path d="M-8 23L-160 11v48L-8 33z" fill="#fffcd9" opacity=".6" />
      </g>
      {[0, 1, 2, 3].map((v) => (
        <g key={v} transform={'translate(' + (606 + v * 40) + ' ' + (109 - (v % 2) * 13) + ')'}>
          <path fill="#ffeabd" d="M0 38V10L16 0l17 10v28" />
          <path fill="#fffdf3" d="M1 38V10L16 0l4 9v29" />
          <path
            fill={['#be423c', '#ec7650', '#256388', '#d95342'][v]}
            d="M-4 12L15-5h12l12 17H16l-6-6-6 6z"
          />
          <path fill="#21546a" d="M6 17h6v6H6zM23 17h6v6h-6zM7 28h6v10H7zM23 28h6v6h-6z" />
        </g>
      ))}
      <g className="bay-float" transform="translate(284 94)">
        <path fill="#16455c" d="M60 4h4v123h-4z" />
        <path fill="#ff7553" d="M64 5l28 8-28 9z" />
        <path fill="#fffcf0" d="M55 15Q37 52 3 97l52 6z" />
        <path fill="#ffd16d" d="M70 34l39 68H70z" />
        <path fill="#e05a42" d="M-7 108h125l-22 26H15z" />
        <path fill="#184c62" d="M6 123h100l-10 11H15z" />
        <path stroke="#bafaff" strokeWidth="5" strokeLinecap="round" d="M-9 136h124" />
      </g>
      <path fill="url(#coast-fade)" d="M0 0h270v280H0Z" />
    </svg>
  );
}

export const palette = {
  sail: ['#c5edfa', '#0b668d'],
  garden: ['#def1bd', '#276640'],
  glass: ['#e4dcff', '#5e4098'],
  shop: ['#ffebc5', '#a04812'],
  bridge: ['#cef2ed', '#167179'],
  crane: ['#ffdbd6', '#a43d50'],
  birds: ['#d6eeff', '#245c8d'],
  mail: ['#ffdead', '#8c4621'],
} satisfies Record<Station, string[]>;

export function Badge({ kind: k }: { kind: Station }) {
  const ink = palette[k][1],
    coral = '#ff7e55',
    yellow = '#ffc447';
  return (
    <svg aria-hidden="true" viewBox="0 0 130 106" className="bay-art">
      <ellipse cx="65" cy="92" rx="49" ry="7" fill={ink} opacity=".15" />
      <g stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="white">
        {k === 'sail' && (
          <>
            <path d="M61 9v65M17 70h96L96 89H33Z" fill={coral} />
            <path d="M54 62V14L21 62Z" />
            <path fill={yellow} d="M69 62V26l33 36Z" />
            <path d="M14 89q13 8 26 0t26 0 26 0 26 0" fill="none" />
          </>
        )}
        {k === 'garden' && (
          <>
            <path d="M11 68l51-26 56 26-55 26Z" fill="#a5d654" />
            <path d="M11 68v8l52 25 55-25v-8L63 94Z" fill="#cd915d" />
            <path d="M37 55l55 26M40 82l52-26M64 65V38" />
            <path d="M64 53Q29 55 31 25q31 0 33 28M65 42q-3-31 34-32 0 30-34 32" fill="#4eb471" />
          </>
        )}
        {k === 'glass' && (
          <>
            <path d="M20 89V50a45 45 0 0 1 90 0v39Z" />
            <path d="M65 6L20 50l45 39 45-39z" fill="#ac9bff" />
            <path d="M65 28L42 50l23 18 23-18z" fill={yellow} />
            <path d="M65 6v83M20 50h90M12 90h106" />
          </>
        )}
        {k === 'shop' && (
          <>
            {[0, 1, 2].map((j) => (
              <rect key={j} x="15" y={76 - j * 12} width="57" height="13" rx="6" fill={yellow} />
            ))}
            <circle cx="78" cy="49" r="37" fill={yellow} />
            <circle cx="78" cy="49" r="29" fill="#fff2b9" />
            <text
              x="78"
              y="62"
              textAnchor="middle"
              fontSize="39"
              fontWeight="800"
              stroke="none"
              fill={ink}
            >
              €
            </text>
          </>
        )}
        {k === 'bridge' && (
          <>
            <path d="M15 28h100v53H15z" />
            {range(5).map((j) => (
              <rect
                key={j}
                x={15 + j * 20}
                y="28"
                width="20"
                height="53"
                fill={j < 3 ? yellow : 'white'}
              />
            ))}
            <path d="M15 17h60M15 12v10m60-10v10M11 90q13 7 26 0t26 0 26 0 26 0" fill="none" />
          </>
        )}
        {k === 'crane' && (
          <>
            <path d="M64 11v77m-24 0h48M17 27h95M27 27L9 60h36L27 27m74 0L83 60h36Z" fill="none" />
            <circle cx="64" cy="26" r="7" fill={yellow} />
            <path fill={coral} d="M6 60h42q-20 29-42 0m74 0h42q-20 29-42 0" />
          </>
        )}
        {k === 'birds' && (
          <>
            <path d="M53 73v15l-7 4m28-21v17l-7 4M89 33l29 5-29 9Z" fill={yellow} />
            <path d="M11 45q30 10 43-12c16-38 58-19 41 14-8 40-64 42-84-2Z" />
            <path d="M20 46l51-3Q50 78 20 46" fill="#67becf" />
            <circle cx="80" cy="32" r="3" fill={ink} />
          </>
        )}
        {k === 'mail' && (
          <>
            <rect x="14" y="25" width="102" height="64" rx="7" />
            <path d="M15 85l50-37 50 37" fill="#fff2c8" />
            <path d="M14 28l51 40 51-40Z" fill={yellow} />
            <circle cx="65" cy="62" r="11" fill={coral} />
          </>
        )}
      </g>
    </svg>
  );
}
