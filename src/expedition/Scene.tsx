import type { Skill } from './path';
import { useId } from 'react';

const palettes = {
  line: ['#ffd4ad', '#ffebc1', '#9486bc', '#505187', '#2e3464'],
  share: ['#98ddf4', '#ffe9b6', '#59b8a8', '#267b70', '#124f51'],
  rail: ['#94ccf7', '#ffe3cc', '#759dce', '#496eac', '#284469'],
  plot: ['#ffe0a2', '#f8f6cd', '#9cca83', '#528b60', '#27564a'],
  pattern: ['#c3afff', '#ffb49a', '#826fa6', '#515687', '#22365c'],
  wheel: ['#ffd0ac', '#fff3ba', '#e29383', '#b94d66', '#72375d'],
};
export function Balloon() {
  return (
    <g strokeLinejoin="round">
      <path d="M-11 12L-7 32H7L11 12" stroke="#573e43" strokeWidth="2" fill="none" />
      <path fill="#f45338" d="M0 22C-8 22-27 4-27-12A27 27 0 0 1 27-12Q27 5 6 22Z" />
      <path fill="#fff1bf" d="M-6 22Q-27-33 0-39Q27-33 6 22Z" />
      <path fill="#ffb02e" d="M-3 22Q-12-34 0-39Q12-34 3 22Z" />
      <path fill="#733d30" d="M-9 29H9L7 39H-7Z" />
      <rect x="-10" y="27" width="20" height="5" rx="2" fill="#c56c26" />
    </g>
  );
}
export function Sprout() {
  return (
    <g>
      <path d="M0 10Q1-4-10-6" fill="none" stroke="#136c59" strokeWidth="2" />
      <path d="M0 1Q-13 3-13-9Q-2-10 0 1" fill="#00896f" />
      <path d="M0 4Q0-10 13-9Q13 3 0 4" fill="#73b83c" />
    </g>
  );
}
export function Train() {
  return (
    <g>
      <path d="M-78-16H45Q60-16 78 7Q81 16 70 16H-78Z" fill="#fff7d6" />
      <path d="M-78 7H76Q83 16 68 16H-78Z" fill="#ef563c" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={-70 + i * 22} y={-10} rx="3" width="16" height="12" fill="#274464" />
      ))}
      <path d="M44-13H54L69 2H49Z" fill="#274464" />
      <path d="M-43-16L-52-26H-27" stroke="#2e3852" fill="none" strokeWidth="3" />
      {[-56, -22, 22, 57].map((x) => (
        <circle key={x} cx={x} cy="16" r="5" fill="#1e3755" />
      ))}
    </g>
  );
}
export function Scene({ skill }: { skill: Skill }) {
  const id = useId(),
    [sky, sun, far, mid, near] = palettes[skill];
  return (
    <svg
      className="xp-scene"
      viewBox="0 0 360 142"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={sky} />
          <stop offset="1" stopColor={sun} />
        </linearGradient>
      </defs>
      <rect width="360" height="142" fill={'url(#' + id + ')'} />
      <circle cx="89" cy="57" r="32" fill="#fff8d5" />
      <path
        d="M27 50Q26 41 36 42Q49 21 64 43Q75 40 77 50M248 28Q250 19 261 20Q273 3 285 20Q296 18 299 28"
        fill="#fff"
        opacity=".72"
      />
      <path d="M0 91L57 62L92 79L154 40L238 88L288 46L360 80V142H0Z" fill={far} />
      <path
        d="M123 60L154 40L183 57L160 52L153 57L147 52M262 68L288 46L312 57L294 55L289 60L281 56"
        fill="#fff8e6"
      />
      <path d="M0 75Q111 86 177 116Q268 63 360 86V143H0Z" fill={mid} />
      <path d="M0 135Q120 129 220 107T360 107V142H0Z" fill={near} />
      {skill !== 'pattern' &&
        [10, 35, 322, 340].map((x, i) => (
          <path
            key={x}
            d="M-10 0L-4-15H-8L0-36L8-15H4L11 0"
            transform={'translate(' + x + ' 115) scale(' + (1 + (i % 3) * 0.45) + ')'}
            fill={near}
          />
        ))}
      {skill === 'line' && (
        <g transform="translate(217 59) scale(1.19)">
          <Balloon />
        </g>
      )}
      {skill === 'share' && (
        <>
          <path d="M0 95Q176 121 360 85V142H0" fill="#54c1ce" />
          <path
            d="M32 113H94M259 125H315M88 132H111"
            stroke="#c3ffed"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <ellipse cx="187" cy="115" rx="60" ry="15" fill="#277c63" />
          <g transform="translate(185 82) scale(3.2)">
            <Sprout />
          </g>
        </>
      )}
      {skill === 'rail' && (
        <>
          <path
            d="M0 109H360M24 109V142M110 109V142M196 109V142M282 109V142"
            stroke="#243755"
            strokeWidth="11"
          />
          <g transform="translate(185 79) scale(1.28)">
            <Train />
          </g>
        </>
      )}
      {skill === 'plot' && (
        <>
          <path d="M63 139L107 88H252L295 139Z" fill="#ab6739" stroke="#ffcd81" strokeWidth="6" />
          {[0, 1, 2].flatMap((y) =>
            [0, 1, 2, 3, 4].map((x) => (
              <g
                key={y + '-' + x}
                transform={
                  'translate(' +
                  (118 + 31 * x + (x - 2) * y * 5) +
                  ' ' +
                  (83 + y * 19) +
                  ') scale(' +
                  (0.94 + y * 0.15) +
                  ')'
                }
              >
                <Sprout />
              </g>
            )),
          )}
        </>
      )}
      {skill === 'pattern' && (
        <>
          <path d="M0 103H360V142H0" fill="#4874a0" />
          <path d="M100 142Q189 69 307 142" fill="#203859" />
          <path d="M212 36L24 105L194 78" fill="#ffe89c" opacity=".8" />
          <path d="M192 116L202 44H226L237 116" fill="#fff1ce" />
          <path d="M197 85L199 69H230L232 85" fill="#f45948" />
          <path d="M194 48H233M203 46V30H224V46" stroke="#252941" strokeWidth="5" fill="#ffd544" />
          <path d="M195 28L214 14L233 28" fill="#dc453f" />
          <path d="M214 116V99" stroke="#193357" strokeWidth="9" />
        </>
      )}
      {skill === 'wheel' && (
        <>
          <path d="M108 126L186 35L264 126" fill="none" stroke="#662850" strokeWidth="10" />
          <circle cx="186" cy="67" r="52" fill="#76448a" stroke="#ffe8ac" strokeWidth="6" />
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={'rotate(' + i * 36 + ' 186 67)'}>
              <path d="M186 67L170 18H202Z" fill={i % 2 ? '#ff8556' : '#ffce57'} />
              <circle cx="186" cy="29" r="5" fill="#fff4d8" />
            </g>
          ))}
          <circle cx="186" cy="67" r="14" fill={near} />
        </>
      )}
    </svg>
  );
}
