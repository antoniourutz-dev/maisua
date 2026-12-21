import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { formatTimerSeconds } from '../utils/studioEngine';

interface Clock {
  minutes: number;
  remaining: number;
  end: number;
}
const reset = (minutes = 25): Clock => ({ minutes, remaining: minutes * 60, end: 0 });
function read(key: string, minutes: number) {
  try {
    const c: Clock = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (
      c &&
      [25, 15, 5].includes(c.minutes) &&
      Number.isFinite(c.end) &&
      Number.isFinite(c.remaining)
    )
      return c;
  } catch {}
  return reset(minutes);
}
export function FocusClock({
  studioOpen,
  onComplete,
  scope = '',
}: {
  studioOpen: boolean;
  onComplete: () => void;
  scope?: string;
}) {
  const key = 'maisua.timer.v1' + scope;
  const [clock, setClock] = useState(() => read(key, scope ? 15 : 25));
  const [now, setNow] = useState(Date.now);
  const callback = useRef(onComplete);
  callback.current = onComplete;
  const left = clock.end ? Math.max(0, Math.ceil((clock.end - now) / 1000)) : clock.remaining;
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(clock));
    } catch {}
    if (!clock.end) return;
    function tick() {
      const n = Date.now();
      setNow(n);
      if (n >= clock.end) {
        setClock({ ...clock, end: 0, remaining: 0 });
        if (clock.minutes !== 5) callback.current();
      }
    }
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [clock]);
  if (!studioOpen && left === clock.minutes * 60 && !clock.end) return null;
  return (
    <aside className="focus-bar no-print" aria-label="Reloj de estudio">
      <Timer size={17} />
      <span>{clock.minutes === 5 ? 'Descanso' : 'Concentración'}</span>
      {studioOpen && (
        <select
          aria-label="Tiempo de estudio"
          disabled={!!clock.end}
          value={clock.minutes}
          onChange={(e) => setClock(reset(+e.target.value))}
        >
          <option value="25">25 min</option>
          <option value="15">15 min</option>
          <option value="5">5 min · Pausa</option>
        </select>
      )}
      <b>{formatTimerSeconds(left)}</b>
      {!left && (
        <strong role="status">
          {clock.minutes === 5 ? 'Fin de la pausa' : '¡Sesión completada!'}
        </strong>
      )}
      <button
        aria-label={clock.end ? 'Pausar reloj' : 'Iniciar reloj'}
        onClick={() => {
          const n = Date.now();
          setNow(n);
          setClock(
            clock.end
              ? { ...clock, remaining: left, end: 0 }
              : { ...clock, end: n + (left || clock.minutes * 60) * 1000 },
          );
        }}
      >
        {clock.end ? <Pause size={15} /> : <Play size={15} />}
      </button>
      <button aria-label="Reiniciar reloj" onClick={() => setClock(reset(clock.minutes))}>
        <RotateCcw size={15} />
      </button>
    </aside>
  );
}
