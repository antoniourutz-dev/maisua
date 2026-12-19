import { useOptionOrder } from '../utils/useOptionOrder';
import { useLearning } from './Learning';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion, UnitId } from '../types/course';

interface MiniTestRunnerProps {
  unitId: UnitId;
  questions: QuizQuestion[];
  bestScore: number | null;
  previousBest?: { score: number; total: number };
  bestBeforeCorrection?: boolean;
  onAnswerWrong: (question: QuizQuestion, wrongIndex: number) => void;
  onFinishTest: (unitId: UnitId, score: number, total: number) => void;
  onOpenReview: () => void;
}

export function MiniTestRunner({
  unitId,
  questions,
  bestScore,
  previousBest,
  bestBeforeCorrection,
  onAnswerWrong,
  onFinishTest,
  onOpenReview,
}: MiniTestRunnerProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const ordering = useOptionOrder(questions);
  const current = questions[currentIdx];

  const { answer } = useLearning();
  const handleSelect = (optIdx: number) => {
    if (selectedOption !== null) return;
    answer('lengua/' + current.id, optIdx);
    setSelectedOption(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    } else {
      setWrongCount((w) => w + 1);
      onAnswerWrong(current, optIdx);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onFinishTest(unitId, score, questions.length);
    }
  };

  const handleRestart = () => {
    ordering.reshuffle();
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setWrongCount(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-blue-700">Mini-test completado</p>
          <h3 className="font-display text-3xl font-bold text-slate-900 tabular-nums">
            Has acertado {score} de {questions.length} preguntas ({pct}%)
          </h3>
          <p className="text-base text-slate-600 leading-relaxed">
            {score >= 6
              ? '¡Muy buen dominio del bloque! Ya estás preparado para la siguiente unidad o el Examen Final.'
              : 'Buen intento: tus fallos se han guardado automáticamente en el Banco de Repaso para que puedas dominarlos.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Repetir mini-test</span>
          </button>
          {wrongCount > 0 && (
            <button
              type="button"
              onClick={onOpenReview}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
            >
              <span>Repasar los {wrongCount} fallos ahora</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    );
  }

  const isCorrect = selectedOption === current.correctIndex;

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
        <div className="text-sm text-slate-600 tabular-nums">
          Pregunta <strong className="text-slate-900">{currentIdx + 1}</strong> de{' '}
          {questions.length}
          {bestScore !== null && !bestBeforeCorrection && (
            <>
              {' '}
              · Mejor marca: <strong className="text-slate-900">{bestScore}/{questions.length}</strong>
            </>
          )}
        </div>
        <div className="text-sm font-semibold text-blue-700 tabular-nums">
          Aciertos actuales: {score}
        </div>
      </div>

      {previousBest && (
        <div className="text-sm text-slate-600">Mejor nota anterior a la corrección: {previousBest.score}/{previousBest.total}</div>
      )}

      {/* Progress bar */}
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-700 rounded-full transition-all duration-300"
          style={{ width: `${((currentIdx + (selectedOption !== null ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {current.prompt}
        </h3>

        <div className="space-y-2.5">
          {ordering.options[currentIdx].map(({ text: opt, originalIndex: optIdx }) => {
            const picked = selectedOption === optIdx;
            const isAnswer = optIdx === current.correctIndex;
            let style =
              'bg-white text-slate-800 border-slate-200 hover:border-blue-500 hover:bg-blue-50/40';

            if (selectedOption !== null) {
              if (isAnswer) {
                style = 'bg-emerald-50 text-emerald-950 border-emerald-500 font-semibold';
              } else if (picked && !isAnswer) {
                style = 'bg-rose-50 text-rose-950 border-rose-500';
              } else {
                style = 'bg-slate-50 text-slate-400 border-slate-200';
              }
            }

            return (
              <button
                key={optIdx}
                type="button"
                disabled={selectedOption !== null}
                onClick={() => handleSelect(optIdx)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border text-base transition-colors flex items-center justify-between gap-3 ${style}`}
              >
                <span>{opt}</span>
                {selectedOption !== null && isAnswer && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                )}
                {selectedOption !== null && picked && !isAnswer && (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedOption !== null && (
        <div
          role="status"
          className={`rounded-xl border p-5 space-y-3 ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}
        >
          <div className="font-bold text-base">
            {isCorrect
              ? '¡Acierto! Así se razona:'
              : 'No pasa nada, se ha añadido a tu Banco de Repaso. Fíjate en la explicación:'}
          </div>
          <p className="text-base leading-relaxed">{current.explanation}</p>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            <span>
              {currentIdx + 1 < questions.length
                ? 'Siguiente pregunta'
                : 'Ver resultado del mini-test'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
