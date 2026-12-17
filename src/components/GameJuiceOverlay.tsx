import type { CSSProperties } from 'react';

const CONFETTI_PIECES = [
  { left: '8%', color: '#f59e0b', dx: '-18px', dur: '1050ms', delay: '0ms' },
  { left: '16%', color: '#10b981', dx: '22px', dur: '1150ms', delay: '60ms' },
  { left: '25%', color: '#8b5cf6', dx: '-12px', dur: '980ms', delay: '110ms' },
  { left: '34%', color: '#f43f5e', dx: '26px', dur: '1220ms', delay: '30ms' },
  { left: '43%', color: '#0ea5e9', dx: '-24px', dur: '1080ms', delay: '90ms' },
  { left: '52%', color: '#facc15', dx: '14px', dur: '1000ms', delay: '20ms' },
  { left: '61%', color: '#ec4899', dx: '-20px', dur: '1160ms', delay: '70ms' },
  { left: '70%', color: '#22c55e', dx: '20px', dur: '1040ms', delay: '120ms' },
  { left: '79%', color: '#6366f1', dx: '-16px', dur: '1120ms', delay: '40ms' },
  { left: '88%', color: '#fb923c', dx: '18px', dur: '1060ms', delay: '80ms' },
  { left: '22%', color: '#14b8a6', dx: '16px', dur: '1200ms', delay: '150ms' },
  { left: '74%', color: '#a855f7', dx: '-22px', dur: '1140ms', delay: '140ms' },
];

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden z-20"
    >
      {CONFETTI_PIECES.map((piece, idx) => (
        <span
          key={idx}
          className="animate-confetti absolute top-1 w-2.5 h-2.5 rounded-xs"
          style={
            {
              left: piece.left,
              backgroundColor: piece.color,
              animationDelay: piece.delay,
              '--confetti-dx': piece.dx,
              '--confetti-dur': piece.dur,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function FloatingScorePop({
  popKey,
  label,
  tone = 'emerald',
}: {
  popKey: number;
  label: string | null;
  tone?: 'emerald' | 'amber' | 'rose';
}) {
  if (!label || popKey === 0) return null;
  const colorCls =
    tone === 'amber'
      ? 'bg-amber-400 text-slate-950 border-amber-200'
      : tone === 'rose'
      ? 'bg-rose-600 text-white border-rose-300'
      : 'bg-emerald-500 text-slate-950 border-emerald-200';

  return (
    <div
      key={popKey}
      aria-live="polite"
      className={`pointer-events-none animate-float-pts absolute left-1/2 top-16 z-30 px-3.5 py-1.5 rounded-full border font-mono text-xs sm:text-sm font-extrabold shadow-lg whitespace-nowrap ${colorCls}`}
    >
      {label}
    </div>
  );
}
