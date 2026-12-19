import { useEffect, useRef, useState } from 'react';
import { MessageCircle, Timer } from 'lucide-react';

const demos = {
  en: {
    title: 'At the library',
    steps: [
      { prompt: 'Hello! Can I help you?', choices: ['Yes, I’m looking for a book about space.', 'No, I’d like the bill, please.'], answer: 0 },
      { prompt: 'The books about space are upstairs. Do you need anything else?', choices: ['Could I have two tickets?', 'No, thank you for your help.'], answer: 1 },
    ],
  },
  fr: {
    title: 'À la boulangerie',
    steps: [
      { prompt: 'Bonjour ! Qu’est-ce que vous désirez ?', choices: ['Il est huit heures.', 'Une baguette, s’il vous plaît.'], answer: 1 },
      { prompt: 'Voilà votre baguette. Ce sera tout ?', choices: ['Oui, merci. Bonne journée !', 'J’habite près du parc.'], answer: 0 },
    ],
  },
} as const;

const duration = 240_000;
const failures = {
  offline: 'Se ha simulado un fallo de conexión. Puedes iniciar otro diálogo.',
  expired: 'Se ha simulado una sesión caducada. Puedes iniciar otro diálogo.',
  used: 'Se ha simulado una sesión ya utilizada. Puedes iniciar otro diálogo.',
  limit: 'Se ha simulado el límite diario. No se ha consumido ninguna cuota.',
} as const;

export function ConversationDemo({ language }: { language: 'en' | 'fr' }) {
  const demo = demos[language];
  const [session, setSession] = useState<number | null>(null);
  const [seconds, setSeconds] = useState(240);
  const [step, setStep] = useState(0);
  const [captions, setCaptions] = useState(true);
  const [feedback, setFeedback] = useState('');
  const [result, setResult] = useState('');
  const focusHeading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);

  useEffect(() => {
    if (shouldFocus.current) focusHeading.current?.focus();
  }, [session, step]);

  useEffect(() => {
    if (session === null) return;
    function tick() {
      const remaining = Math.max(0, Math.ceil(((session ?? 0) - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) {
        setResult('Se han cumplido los cuatro minutos. Puedes volver a empezar.');
        setSession(null);
      }
    }
    const timer = window.setInterval(tick, 250);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [session]);

  const current = demo.steps[step];
  function finish(message: string) {
    setSession(null);
    setResult(message);
  }
  function answer(index: number) {
    if (session === null) return;
    if (Date.now() >= session) {
      finish('Se han cumplido los cuatro minutos. Puedes volver a empezar.');
    } else if (index !== current.answer) {
      setFeedback('Fíjate en lo que acaba de preguntar tu interlocutor y prueba otra respuesta.');
      setCaptions(true);
    } else if (step === demo.steps.length - 1) {
      finish('Diálogo completado. Has respondido de forma adecuada a las dos preguntas.');
    } else {
      setFeedback('');
      setStep(step + 1);
    }
  }

  return (
    <section aria-labelledby="conversation-title" className="rounded-2xl border border-sky-200 bg-sky-50 p-4 sm:p-6 space-y-4">
      <header className="space-y-2">
        <p className="flex items-center gap-2 text-sm font-bold text-sky-900"><MessageCircle size={18} aria-hidden /> Vista previa · Simulación</p>
        <h2 id="conversation-title" className="font-display text-xl font-bold text-slate-950">Conversar</h2>
        <p className="text-sm text-slate-700">Practica una situación cotidiana con un diálogo de ejemplo. No se abre el micrófono, no se envía ni se guarda nada.</p>
      </header>
      {session !== null ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 ref={focusHeading} tabIndex={-1} className="font-bold">Turno {step + 1} de {demo.steps.length}</h3>
            <span className="flex items-center gap-1 font-mono text-sm" role="timer" aria-label="Tiempo restante">
              <Timer size={16} aria-hidden />{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
            </span>
          </div>
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={captions} onChange={(e) => setCaptions(e.target.checked)} />
            Mostrar subtítulos
          </label>
          {captions ? <p lang={language} className="rounded-xl bg-white p-3 font-semibold">{current.prompt}</p>
            : <p className="text-sm text-slate-600">Subtítulos ocultos. Puedes volver a mostrarlos para leer la pregunta.</p>}
          <div className="grid gap-2" aria-label="Elige tu respuesta">
            {current.choices.map((choice, index) => (
              <button key={choice} lang={language} disabled={!captions} type="button" className="rounded-xl border border-sky-200 bg-white p-3 text-left font-semibold hover:border-sky-700 disabled:opacity-50" onClick={() => answer(index)}>{choice}</button>
            ))}
          </div>
          {feedback && <p role="status" className="text-sm text-slate-700">{feedback}</p>}
          <button type="button" className="p-2 font-semibold text-sky-900 underline" onClick={() => finish('Has salido del diálogo. Puedes volver a empezar.')}>Salir del diálogo</button>
          <details className="text-sm text-slate-700">
            <summary className="cursor-pointer">Casos de prueba simulados</summary>
            <div className="flex flex-wrap gap-2 pt-2">
              {([['offline', 'Fallo de conexión'], ['expired', 'Sesión caducada'], ['used', 'Sesión ya usada'], ['limit', 'Límite diario']] as const).map(([reason, name]) =>
                <button key={reason} type="button" className="rounded border border-sky-300 bg-white p-2" onClick={() => finish(failures[reason])}>{name}</button>
              )}
            </div>
          </details>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 ref={focusHeading} tabIndex={-1} lang={language} className="font-bold">{demo.title}</h3>
          {result && <p role="status" className="text-sm text-slate-700">{result}</p>}
          <button type="button" className="rounded-xl bg-sky-900 px-4 py-3 font-semibold text-white" onClick={() => {
            shouldFocus.current = true;
            setStep(0);
            setSeconds(240);
            setFeedback('');
            setCaptions(true);
            setSession(Date.now() + duration);
          }}>{result ? 'Volver a empezar' : 'Empezar diálogo'}</button>
        </div>
      )}
    </section>
  );
}
