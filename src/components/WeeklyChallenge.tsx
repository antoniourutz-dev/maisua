import { useId, useRef, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { readWeeklyAnswers, weeklyChallenge, type WeeklyAnswers } from '../utils/weeklyChallenge';

const labels = {
  es: {
    title: 'Reto de la semana', close: 'Cerrar reto', open: 'Abrir reto', start: 'Empezar reto',
    progress: 'respondidas', noBank: 'Esta semana no hay cinco ejercicios disponibles.',
    savedHere: 'La práctica se guarda solo en este navegador. No da puntos ni cambia tu racha.',
    storage: 'No se ha podido guardar el avance. Puedes seguir hasta que cierres esta página.',
    correct: 'Acertaste.', incorrect: 'La respuesta correcta es:', next: 'Siguiente ejercicio',
    finish: 'Ver resumen', first: 'Aciertos a la primera', retry: 'Volver a practicar los fallos',
    complete: 'Has practicado los cinco ejercicios.', good: 'Ya has acertado los cinco.',
  },
  eu: {
    title: 'Asteko erronka', close: 'Itxi erronka', open: 'Ireki erronka', start: 'Hasi erronka',
    progress: 'erantzunda', noBank: 'Aste honetan ez daude bost ariketa erabilgarri.',
    savedHere: 'Praktika arakatzaile honetan bakarrik gordetzen da. Ez du punturik ematen, ezta bolada aldatzen ere.',
    storage: 'Ezin izan da aurrerapena gorde. Orria itxi arte jarrai dezakezu.',
    correct: 'Asmatu duzu.', incorrect: 'Erantzun zuzena:', next: 'Hurrengo ariketa',
    finish: 'Ikusi laburpena', first: 'Lehen saiakeran asmatutakoak', retry: 'Akatsak berriro landu',
    complete: 'Bost ariketak landu dituzu.', good: 'Bostak asmatu dituzu.',
  },
};

export function WeeklyChallenge({ language }: { language: 'es' | 'eu' }) {
  // A visit keeps the same deck. Opening the dashboard again resolves the current Madrid week.
  const [plan] = useState(() => weeklyChallenge(new Date()));
  const storageKey = 'maisua.weekly.demo.v1.' + plan.monday;
  const [answers, setAnswers] = useState(() => {
    try { return readWeeklyAnswers(localStorage.getItem(storageKey), plan); }
    catch { return {}; }
  });
  const [storageFailed, setStorageFailed] = useState(false);
  const [current, setCurrent] = useState<(typeof plan.questions)[number]>();
  const [given, setGiven] = useState<number>();
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const focus = useRef<HTMLHeadingElement>(null);
  const t = labels[language];
  const remaining = plan.questions.filter((q) => !answers[q.id]);
  const missed = plan.questions.filter((q) => answers[q.id] && answers[q.id].latest !== q.correctIndex);
  const first = plan.questions.filter((q) => answers[q.id]?.first === q.correctIndex).length;

  function show(q: typeof current) {
    setCurrent(q);
    setGiven(undefined);
    requestAnimationFrame(() => focus.current?.focus());
  }
  function answer(option: number) {
    if (!current || given !== undefined) return;
    const updated: WeeklyAnswers = { ...answers,
      [current.id]: { first: answers[current.id]?.first ?? option, latest: option },
    };
    setGiven(option);
    setAnswers(updated);
    try { localStorage.setItem(storageKey, JSON.stringify(updated)); setStorageFailed(false); }
    catch { setStorageFailed(true); }
  }

  return (
    <section className="panel stack my-4" aria-labelledby={titleId} lang={language}>
      <div className="section-title flex-wrap">
        <div>
          <small className="inline-flex items-center gap-2"><CalendarDays size={16} aria-hidden /> {plan.monday}</small>
          <h2 id={titleId}>{t.title} · {plan.title}</h2>
          {plan.questions.length === 5 && <p>{5 - remaining.length}/5 {t.progress}</p>}
        </div>
        {plan.questions.length === 5 && (
          <button className="primary" aria-expanded={open} onClick={() => {
            if (open) { setOpen(false); return; }
            setOpen(true);
            show(remaining[0]);
          }}>{open ? t.close : remaining.length === 5 ? t.start : t.open}</button>
        )}
      </div>
      {plan.questions.length !== 5 && <p>{t.noBank}</p>}
      {open && <>
        <p>{t.savedHere}</p>
        {storageFailed && <p role="status">{t.storage}</p>}
        {current ? <>
          {current.context && <p lang="eu">{current.context}</p>}
          <h3 lang="eu" tabIndex={-1} ref={focus}>{current.prompt}</h3>
          <div className="grid gap-2 max-w-2xl" lang="eu">
            {current.order.map((option) => (
              <button key={option} disabled={given !== undefined} className="secondary text-left break-words"
                onClick={() => answer(option)}>{current.options[option]}</button>
            ))}
          </div>
          {given !== undefined && <>
            <div className="panel stack" role="status">
              <strong>{given === current.correctIndex ? t.correct : t.incorrect}{' '}
                {given !== current.correctIndex && <span lang="eu">{current.options[current.correctIndex]}</span>}
              </strong>
              <p lang="eu">{current.explanation}</p>
            </div>
            <button className="primary self-start" onClick={() => show(remaining[0])}>
              {remaining.length ? t.next : t.finish}
            </button>
          </>}
        </> : <>
          <h3 tabIndex={-1} ref={focus}>{t.complete}</h3>
          <p>{t.first}: {first}/5. {!missed.length && t.good}</p>
          {!!missed.length && <button className="secondary self-start" onClick={() => show(missed[0])}>{t.retry}</button>}
        </>}
      </>}
    </section>
  );
}
