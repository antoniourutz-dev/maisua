import { useLearning } from './Learning';
import { useOptionOrder } from '../utils/useOptionOrder';
import { useState } from 'react';
import { CheckCircle2, Lightbulb, RotateCcw, XCircle } from 'lucide-react';
import type { ConceptChoiceExercise } from '../types/course';

interface EuskadiUnitPracticeProps {
  title: string;
  subtitle: string;
  accentTone: 'emerald' | 'sky' | 'fuchsia';
  exercises: ConceptChoiceExercise[];
  completedIds: string[];
  onComplete: (exerciseId: string, points: number) => void;
}

const TONE_MAP = {
  emerald: {
    kicker: 'text-emerald-700',
    activePill: 'bg-emerald-700 text-white border-emerald-700',
    hoverOpt: 'hover:border-emerald-400 hover:bg-emerald-50/50',
    hintBox: 'bg-emerald-50 border-emerald-200 text-emerald-950',
  },
  sky: {
    kicker: 'text-sky-700',
    activePill: 'bg-sky-700 text-white border-sky-700',
    hoverOpt: 'hover:border-sky-400 hover:bg-sky-50/50',
    hintBox: 'bg-sky-50 border-sky-200 text-sky-950',
  },
  fuchsia: {
    kicker: 'text-fuchsia-700',
    activePill: 'bg-fuchsia-700 text-white border-fuchsia-700',
    hoverOpt: 'hover:border-fuchsia-400 hover:bg-fuchsia-50/50',
    hintBox: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-950',
  },
};

export function EuskadiUnitPractice({
  title,
  subtitle,
  accentTone,
  exercises,
  completedIds,
  onComplete,
}: EuskadiUnitPracticeProps) {
  const { masteryAttempt } = useLearning();
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const ordering = useOptionOrder(exercises);
  const current = exercises[activeIdx] ?? exercises[0];
  const masteryKey = 'unit/' + accentTone + '/' + current.id;
  const style = TONE_MAP[accentTone];
  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === current.correctIndex;

  const selectExercise = (idx: number) => {
    setActiveIdx(idx);
    setSelectedIdx(null);
    setShowHint(false);
  };

  const handleChoose = (optIdx: number) => {
    masteryAttempt(masteryKey, 'lengua', 'practice', completedIds.includes(current.id) ? 'prior' :
      optIdx === current.correctIndex ? 'first-correct' : 'first-miss');
    setSelectedIdx(optIdx);
    if (optIdx === current.correctIndex) {
      onComplete(current.id, 25);
    }
  };

  return (
    <div className="space-y-6">
      {/* Selector Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
            <p className="text-sm sm:text-base text-slate-600 mt-0.5">{subtitle}</p>
          </div>
          <span className="text-sm font-semibold text-slate-600 tabular-nums shrink-0">
            Completados: {completedIds.filter((id) => exercises.some((e) => e.id === id)).length} /{' '}
            {exercises.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {exercises.map((ex, idx) => {
            const done = completedIds.includes(ex.id);
            const active = idx === activeIdx;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(idx)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? style.activePill
                    : done
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>Reto {idx + 1}</span>
                {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Interactive Challenge */}
      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <span className={`font-bold ${style.kicker}`}>
            {current.tag} · Nivel {current.level}
          </span>
          <span className="font-mono tabular-nums">
            Ejercicio {activeIdx + 1} de {exercises.length}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {current.prompt}
        </h3>

        {current.excerpt && (
          <blockquote className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
            {current.excerpt}
          </blockquote>
        )}

        <div className="space-y-2.5">
          {(ordering.options[activeIdx] ?? ordering.options[0]).map(({ text: opt, originalIndex: idx }) => {
            const picked = selectedIdx === idx;
            const right = idx === current.correctIndex;
            let cls = `bg-white text-slate-800 border-slate-200 ${style.hoverOpt}`;

            if (isAnswered) {
              if (picked && right) {
                cls = 'bg-emerald-50 text-emerald-950 border-emerald-500 font-semibold';
              } else if (picked && !right) {
                cls = 'bg-rose-50 text-rose-950 border-rose-500';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(idx)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border text-base transition-colors flex items-center justify-between gap-3 ${cls}`}
              >
                <span>{opt}</span>
                {isAnswered && picked && right && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                )}
                {isAnswered && picked && !right && (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Non-spoiler Hint & Instant Feedback */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {!isCorrect && (
            <button
              type="button"
              onClick={() => {
                if (!showHint) masteryAttempt(masteryKey, 'lengua', 'practice', 'hint-seen');
                setShowHint(!showHint);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>{showHint ? 'Ocultar pista' : 'Ver una pista'}</span>
            </button>
          )}
          {isAnswered && !isCorrect && (
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Intentar de nuevo</span>
            </button>
          )}
        </div>

        {showHint && !isCorrect && (
          <div className={`rounded-xl border p-4 text-sm sm:text-base ${style.hintBox}`}>
            <strong>Pista:</strong> {current.hint}
          </div>
        )}

        {isAnswered && (
          <div
            role="status"
            className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold text-base">
              {isCorrect ? '¡Genial! Respuesta correcta (+25 pts)' : '¡Casi! Prueba otra opción con ayuda de la pista.'}
            </div>
            {isCorrect && <p className="text-sm sm:text-base leading-relaxed">{current.explanation}</p>}
            {isCorrect && activeIdx < exercises.length - 1 && (
              <button
                type="button"
                onClick={() => selectExercise(activeIdx + 1)}
                className="mt-1 inline-flex items-center px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
              >
                Pasar al Reto {activeIdx + 2} →
              </button>
            )}
          </div>
        )}
      </article>
    </div>
  );
}
