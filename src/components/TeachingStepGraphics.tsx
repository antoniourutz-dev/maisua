import type { SubjectAccent, SubjectLanguage } from '../types/subjects';

const ACCENT_HEX: Record<SubjectAccent, { main: string; soft: string; border: string }> = {
  violet: { main: '#6D28D9', soft: '#F5F3FF', border: '#DDD6FE' },
  indigo: { main: '#4338CA', soft: '#EEF2FF', border: '#C7D2FE' },
  emerald: { main: '#047857', soft: '#ECFDF5', border: '#A7F3D0' },
  teal: { main: '#0F766E', soft: '#F0FDFA', border: '#99F6E4' },
  sky: { main: '#0369A1', soft: '#F0F9FF', border: '#BAE6FD' },
  rose: { main: '#BE123C', soft: '#FFF1F2', border: '#FECDD3' },
  amber: { main: '#B45309', soft: '#FFFBEB', border: '#FDE68A' },
};

/* ============================================================
   1. 6 TEACHING STEP MINI-ILLUSTRATIONS (PlatformHub)
   ============================================================ */
export function TeachingStepThumb({ step }: { step: 1 | 2 | 3 | 4 | 5 | 6 }) {
  switch (step) {
    case 1:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#F5F3FF" />
          {/* Open illustrated textbook */}
          <rect x="26" y="18" width="76" height="60" rx="7" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.5" />
          <rect x="108" y="18" width="86" height="60" rx="7" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.5" />
          {/* Left page: colorful illustration */}
          <rect x="34" y="26" width="60" height="32" rx="5" fill="#DDD6FE" />
          <circle cx="52" cy="40" r="8" fill="#7C3AED" />
          <path d="M 38 56 L 54 44 L 68 54 L 82 40 L 92 56 Z" fill="#10B981" opacity="0.8" />
          <rect x="34" y="63" width="44" height="5" rx="2.5" fill="#94A3B8" />
          {/* Right page: structured diagram */}
          <circle cx="132" cy="38" r="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <path d="M 143 38 L 160 38" stroke="#4F46E5" strokeWidth="2" />
          <polygon points="159,34 166,38 159,42" fill="#4F46E5" />
          <rect x="168" y="29" width="18" height="18" rx="4" fill="#10B981" />
          <rect x="118" y="56" width="64" height="5" rx="2.5" fill="#CBD5E1" />
          <rect x="118" y="65" width="46" height="5" rx="2.5" fill="#CBD5E1" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#EEF2FF" />
          {/* Radial mind map nodes */}
          <path d="M 110 48 C 82 48, 72 26, 48 26" fill="none" stroke="#6366F1" strokeWidth="2.5" />
          <path d="M 110 48 C 82 48, 72 70, 48 70" fill="none" stroke="#10B981" strokeWidth="2.5" />
          <path d="M 110 48 C 138 48, 148 26, 172 26" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M 110 48 C 138 48, 148 70, 172 70" fill="none" stroke="#EC4899" strokeWidth="2.5" />
          <rect x="78" y="34" width="64" height="28" rx="14" fill="#312E81" />
          <rect x="92" y="46" width="36" height="4" rx="2" fill="#FFFFFF" />
          <rect x="18" y="16" width="42" height="20" rx="8" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
          <rect x="18" y="60" width="42" height="20" rx="8" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <rect x="160" y="16" width="42" height="20" rx="8" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <rect x="160" y="60" width="42" height="20" rx="8" fill="#FFFFFF" stroke="#EC4899" strokeWidth="2" />
          <circle cx="39" cy="26" r="4" fill="#6366F1" />
          <circle cx="39" cy="70" r="4" fill="#10B981" />
          <circle cx="181" cy="26" r="4" fill="#F59E0B" />
          <circle cx="181" cy="70" r="4" fill="#EC4899" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#ECFDF5" />
          {/* Interactive flask + sliders + live dial */}
          <path d="M 52 24 L 68 24 L 68 42 L 82 70 C 84 74, 81 78, 76 78 L 44 78 C 39 78, 36 74, 38 70 L 52 42 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
          <path d="M 43 62 L 77 62 L 81 71 C 82 74, 80 76, 76 76 L 44 76 C 40 76, 38 74, 39 71 Z" fill="#34D399" />
          <circle cx="56" cy="54" r="3" fill="#059669" />
          <circle cx="65" cy="48" r="2.2" fill="#10B981" />
          {/* Sliders */}
          <rect x="104" y="24" width="90" height="52" rx="10" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
          <line x1="116" y1="40" x2="182" y2="40" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <line x1="116" y1="40" x2="156" y2="40" stroke="#059669" strokeWidth="4" strokeLinecap="round" />
          <circle cx="156" cy="40" r="6" fill="#047857" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="116" y1="60" x2="182" y2="60" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          <line x1="116" y1="60" x2="138" y2="60" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
          <circle cx="138" cy="60" r="6" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#F0F9FF" />
          {/* Stacked flipping flashcards */}
          <rect x="52" y="14" width="120" height="60" rx="10" fill="#BAE6FD" opacity="0.55" transform="rotate(-4 112 44)" />
          <rect x="50" y="18" width="120" height="60" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <rect x="66" y="34" width="52" height="6" rx="3" fill="#0369A1" />
          <rect x="66" y="46" width="84" height="5" rx="2.5" fill="#94A3B8" />
          <rect x="66" y="56" width="66" height="5" rx="2.5" fill="#CBD5E1" />
          {/* Flip arrow badge */}
          <circle cx="154" cy="34" r="10" fill="#E0F2FE" />
          <path d="M 149 34 A 5 5 0 1 1 154 39" fill="none" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <polygon points="154,36 154,42 158,39" fill="#0284C7" />
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#FFFBEB" />
          {/* Guided stepping-stone path + lightbulb hint */}
          <path d="M 30 62 Q 70 30, 110 54 T 188 38" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <circle cx="34" cy="60" r="10" fill="#10B981" />
          <path d="M 30 60 L 33 63 L 39 57" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="86" cy="44" r="10" fill="#10B981" />
          <path d="M 82 44 L 85 47 L 91 41" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="136" cy="54" r="11" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="184" cy="38" r="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          {/* Mini lightbulb glow */}
          <circle cx="136" cy="22" r="7" fill="#FEF08A" stroke="#D97706" strokeWidth="1.5" />
          <line x1="136" y1="29" x2="136" y2="33" stroke="#D97706" strokeWidth="2" />
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 220 96" className="w-full h-24 rounded-xl block" aria-hidden="true">
          <rect width="220" height="96" rx="12" fill="#FFF1F2" />
          {/* Matching puzzle tiles + trophy star */}
          <rect x="26" y="22" width="50" height="22" rx="7" fill="#FFFFFF" stroke="#E11D48" strokeWidth="2" />
          <rect x="26" y="52" width="50" height="22" rx="7" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1.5" />
          <line x1="76" y1="33" x2="104" y2="63" stroke="#E11D48" strokeWidth="2.2" strokeDasharray="4 3" />
          <rect x="104" y="52" width="50" height="22" rx="7" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <rect x="104" y="22" width="50" height="22" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Star score medal */}
          <circle cx="182" cy="48" r="18" fill="#F59E0B" />
          <polygon points="182,36 185.5,44 194,45 187.5,51 189,59 182,55 175,59 176.5,51 170,45 178.5,44" fill="#FFFFFF" />
        </svg>
      );
  }
}

/* ============================================================
   2. WORKED EXAMPLE STEP-BY-STEP VISUAL FLOWCHART
   ============================================================ */
const FLOW_LABELS: Record<
  SubjectLanguage,
  { start: string; step: (n: number) => string; finish: string; aria: string }
> = {
  castellano: {
    start: 'Datos',
    step: (n) => `Paso ${n}`,
    finish: 'Solución ✓',
    aria: 'Diagrama de pasos del ejemplo resuelto',
  },
  euskera: {
    start: 'Datuak',
    step: (n) => `${n}. urratsa`,
    finish: 'Emaitza ✓',
    aria: 'Adibide ebatziaren urrats-eskema',
  },
  english: {
    start: 'Given',
    step: (n) => `Step ${n}`,
    finish: 'Result ✓',
    aria: 'Worked example step flowchart',
  },
  francais: {
    start: 'Données',
    step: (n) => `Étape ${n}`,
    finish: 'Résultat ✓',
    aria: 'Schéma des étapes de l’exemple résolu',
  },
};

export function WorkedExampleFlowGraphic({
  stepCount,
  accent,
  language,
}: {
  stepCount: number;
  accent: SubjectAccent;
  language: SubjectLanguage;
}) {
  const palette = ACCENT_HEX[accent];
  const labels = FLOW_LABELS[language];
  const nodes = [
    labels.start,
    ...Array.from({ length: Math.min(stepCount, 4) }, (_, i) => labels.step(i + 1)),
    labels.finish,
  ];
  const total = nodes.length;
  const viewW = 640;
  const boxW = Math.min(104, Math.floor((viewW - 32 - (total - 1) * 20) / total));
  const gap = total > 1 ? Math.floor((viewW - 32 - total * boxW) / (total - 1)) : 0;

  return (
    <div className="rounded-xl bg-white border border-slate-200 px-3 py-2.5 overflow-hidden">
      <svg
        viewBox={`0 0 ${viewW} 56`}
        role="img"
        aria-label={labels.aria}
        className="w-full h-auto max-h-14 block select-none"
      >
        {nodes.map((label, idx) => {
          const x = 16 + idx * (boxW + gap);
          const isStart = idx === 0;
          const isEnd = idx === total - 1;
          const fill = isEnd ? '#ECFDF5' : isStart ? '#F8FAFC' : palette.soft;
          const stroke = isEnd ? '#10B981' : isStart ? '#CBD5E1' : palette.border;
          const textFill = isEnd ? '#065F46' : isStart ? '#334155' : palette.main;

          return (
            <g key={label}>
              <rect
                x={x}
                y="10"
                width={boxW}
                height="36"
                rx="10"
                fill={fill}
                stroke={stroke}
                strokeWidth="1.8"
              />
              <text
                x={x + boxW / 2}
                y="32"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={textFill}
              >
                {label}
              </text>
              {idx < total - 1 && (
                <g>
                  <line
                    x1={x + boxW + 3}
                    y1="28"
                    x2={x + boxW + gap - 7}
                    y2="28"
                    stroke="#94A3B8"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${x + boxW + gap - 8},24 ${x + boxW + gap - 2},28 ${x + boxW + gap - 8},32`}
                    fill="#94A3B8"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ============================================================
   3. VISUAL EXAM TRAP vs. MASTER COMPARISON CARD
   ============================================================ */
const TRAP_LABELS: Record<
  SubjectLanguage,
  { heading: string; wrongTag: string; rightTag: string }
> = {
  castellano: {
    heading: 'Trampa de examen · Compara de un vistazo',
    wrongTag: 'Error frecuente',
    rightTag: 'Forma correcta',
  },
  euskera: {
    heading: 'Azterketako tranpa · Konparatu begirada batean',
    wrongTag: 'Ohiko akatsa',
    rightTag: 'Modu zuzena',
  },
  english: {
    heading: 'Exam trap · Compare at a glance',
    wrongTag: 'Common mistake',
    rightTag: 'Correct form',
  },
  francais: {
    heading: 'Piège d’examen · Compare en un coup d’œil',
    wrongTag: 'Erreur fréquente',
    rightTag: 'Forme correcte',
  },
};

export function ExamTrapVisualCard({
  wrong,
  right,
  why,
  language,
}: {
  wrong: string;
  right: string;
  why: string;
  language: SubjectLanguage;
}) {
  const t = TRAP_LABELS[language];

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-3">
      <div className="text-xs font-mono font-bold text-amber-800">{t.heading}</div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2.5">
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 space-y-0.5">
          <div className="text-[11px] font-mono font-bold text-rose-700">✗ {t.wrongTag}</div>
          <div className="text-sm font-semibold text-rose-900 line-through">{wrong}</div>
        </div>

        <svg
          viewBox="0 0 36 24"
          className="w-7 h-5 mx-auto rotate-90 sm:rotate-0 shrink-0"
          aria-hidden="true"
        >
          <line x1="2" y1="12" x2="26" y2="12" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="24,6 34,12 24,18" fill="#D97706" />
        </svg>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 space-y-0.5">
          <div className="text-[11px] font-mono font-bold text-emerald-700">✓ {t.rightTag}</div>
          <div className="text-sm font-bold text-emerald-950">{right}</div>
        </div>
      </div>

      <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{why}</p>
    </div>
  );
}

/* ============================================================
   4. GUIDED PRACTICE VISUAL STEPPING-STONE TRAIL
   ============================================================ */
export function PracticeTrailSvg({
  total,
  currentIndex,
  completedIndices,
  accent,
  onSelect,
}: {
  total: number;
  currentIndex: number;
  completedIndices: number[];
  accent: SubjectAccent;
  onSelect: (index: number) => void;
}) {
  const palette = ACCENT_HEX[accent];
  const compact = total > 10;
  const windowSize = compact ? 5 : total;
  const first = compact ? Math.max(0, Math.min(currentIndex - 2, total - windowSize)) : 0;

  return (
    <div className="rounded-2xl bg-slate-50/80 border border-slate-200 p-3.5 sm:p-4">
      {compact && (
        <label className="mb-3 flex flex-wrap items-center gap-2 text-sm text-slate-700">
          Aukeratu ariketa / Elige ejercicio
          <select
            className="rounded-lg border border-slate-300 bg-white px-2 py-1.5"
            value={currentIndex}
            onChange={(event) => onSelect(Number(event.target.value))}
          >
            {Array.from({ length: total }, (_, idx) => (
              <option key={idx} value={idx}>{idx + 1} / {total}{completedIndices.includes(idx) ? ' ✓' : ''}</option>
            ))}
          </select>
        </label>
      )}
      <div className="relative flex items-center justify-between gap-2">
        <div
          className="absolute left-5 right-5 top-1/2 -translate-y-1/2 h-1 bg-slate-200 rounded-full"
          aria-hidden="true"
        />
        <div
          className="absolute left-5 top-1/2 -translate-y-1/2 h-1 rounded-full transition-all duration-300"
          style={{
            backgroundColor: palette.main,
            width:
              total > 1
                ? `calc(${Math.round((completedIndices.length / total) * 100)}% - 20px)`
                : '0%',
          }}
          aria-hidden="true"
        />

        {Array.from({ length: windowSize }, (_, offset) => {
          const idx = first + offset;
          const isCurrent = idx === currentIndex;
          const isDone = completedIndices.includes(idx);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelect(idx)}
              aria-current={isCurrent ? 'step' : undefined}
              className={`relative z-10 w-10 h-10 rounded-full font-mono text-xs font-bold tabular-nums flex items-center justify-center border-2 transition-transform ${
                isCurrent
                  ? 'scale-110 text-white shadow-sm'
                  : isDone
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white border-slate-300 text-slate-600 hover:border-slate-500'
              }`}
              style={
                isCurrent
                  ? { backgroundColor: palette.main, borderColor: palette.main }
                  : undefined
              }
            >
              {isDone && !isCurrent ? '✓' : idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================
   5. FLASHCARD CIRCULAR MASTERY RING
   ============================================================ */
export function FlashcardMasteryRing({
  mastered,
  total,
  accent,
}: {
  mastered: number;
  total: number;
  accent: SubjectAccent;
}) {
  const palette = ACCENT_HEX[accent];
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const ratio = total > 0 ? Math.min(1, mastered / total) : 0;
  const offset = circumference * (1 - ratio);

  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 56 56" className="w-12 h-12 shrink-0" aria-hidden="true">
        <circle cx="28" cy="28" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="5" />
        <circle
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke={ratio === 1 ? '#059669' : palette.main}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 28 28)"
        />
        <text
          x="28"
          y="32"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#0F172A"
        >
          {Math.round(ratio * 100)}%
        </text>
      </svg>
    </div>
  );
}
