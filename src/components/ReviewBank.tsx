import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import type { MistakeRecord, UnitId } from '../types/course';

interface ReviewBankProps {
  mistakes: MistakeRecord[];
  masteredCount: number;
  onResolveMistake: (questionId: string) => void;
  onOpenExam: () => void;
  onOpenUnit: (unitId: UnitId) => void;
}

const UNIT_NAMES: Record<UnitId, string> = {
  u1: 'Unidad 1 · Categorías y léxico',
  u2: 'Unidad 2 · El verbo',
  u3: 'Unidad 3 · La oración y los sintagmas',
  u4: 'Unidad 4 · Acentuación y ortografía',
  u5: 'Unidad 5 · Lenguas de Euskadi y España',
  u6: 'Unidad 6 · Comunicación y noticias',
  u7: 'Unidad 7 · Literatura, métrica y figuras',
};

export function ReviewBank({
  mistakes,
  masteredCount,
  onResolveMistake,
  onOpenExam,
  onOpenUnit,
}: ReviewBankProps) {
  const [selectedByQuestion, setSelectedByQuestion] = useState<Record<string, number>>({});

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold text-blue-700">Repaso personalizado de fallos</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          Banco de repaso
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
          Cada pregunta que falles en un mini-test o en el examen final aparece aquí automáticamente.
          Cuando la respondas bien y entiendas el porqué, se marca como dominada.
        </p>
        <div className="pt-2 text-sm text-slate-600 tabular-nums">
          Pendientes ahora: <strong className="text-slate-900">{mistakes.length}</strong> · Preguntas superadas:{' '}
          <strong className="text-emerald-700">{masteredCount}</strong>
        </div>
      </header>

      {mistakes.length === 0 ? (
        <section className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center space-y-5">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              No tienes ningún fallo pendiente de repasar
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {masteredCount > 0
                ? `¡Genial! Ya has superado ${masteredCount} ${
                    masteredCount === 1 ? 'pregunta' : 'preguntas'
                  } que antes te costaban. Pon a prueba tu nivel en el Examen Final o practica cualquier unidad.`
                : 'A medida que hagas los mini-tests de las unidades o el Examen Final, cualquier error se guardará aquí para que puedas practicarlo sin buscarlo.'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenUnit('u1')}
              className="px-5 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50"
            >
              Ir a las unidades
            </button>
            <button
              type="button"
              onClick={onOpenExam}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
            >
              <span>Hacer Examen Final</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-5">
          {mistakes.map((item) => {
            const chosen = selectedByQuestion[item.questionId];
            const answered = chosen !== undefined;
            const isCorrect = chosen === item.correctIndex;

            return (
              <article
                key={item.questionId}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
                  <span className="font-semibold text-blue-700">{UNIT_NAMES[item.unitId]}</span>
                  <span className="tabular-nums">
                    Fallada {item.attempts} {item.attempts === 1 ? 'vez' : 'veces'}
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-slate-900 leading-snug">
                  {item.prompt}
                </h2>

                <div className="space-y-2">
                  {item.options.map((opt, idx) => {
                    const isPicked = chosen === idx;
                    const isRight = idx === item.correctIndex;
                    let cls =
                      'bg-white text-slate-800 border-slate-200 hover:border-blue-500 hover:bg-blue-50/40';
                    if (answered) {
                      if (isPicked && isRight) {
                        cls = 'bg-emerald-50 text-emerald-950 border-emerald-500 font-semibold';
                      } else if (isPicked && !isRight) {
                        cls = 'bg-rose-50 text-rose-950 border-rose-500';
                      } else if (isRight) {
                        cls = 'bg-emerald-50/60 text-emerald-900 border-emerald-300';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          setSelectedByQuestion((prev) => ({
                            ...prev,
                            [item.questionId]: idx,
                          }))
                        }
                        className={`w-full text-left px-4 py-3 rounded-xl border text-base transition-colors flex items-center justify-between gap-3 ${cls}`}
                      >
                        <span>{opt}</span>
                        {answered && isRight && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                        )}
                        {answered && isPicked && !isRight && (
                          <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answered && (
                  <div
                    role="status"
                    className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50 border-rose-200 text-rose-950'
                    }`}
                  >
                    <div className="font-bold">
                      {isCorrect
                        ? '¡Ahora sí! Has dominado esta pregunta (+15 pts).'
                        : 'Todavía no es esa. Lee la explicación y vuelve a elegir la opción correcta:'}
                    </div>
                    <p className="text-base leading-relaxed">{item.explanation}</p>
                    {isCorrect && (
                      <button
                        type="button"
                        onClick={() => onResolveMistake(item.questionId)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Marcar como dominada y quitar del banco</span>
                      </button>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
