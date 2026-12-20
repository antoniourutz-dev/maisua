import { useOptionOrder } from '../utils/useOptionOrder';
import { useLearning } from './Learning';
import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { ExamAttempt, QuizQuestion, UnitId } from '../types/course';
import { FINAL_EXAM_QUESTIONS } from '../data/finalExam';
import { buildExamAttempt, getSpanishGradeLabel } from '../utils/courseEngine';

interface FinalExamViewProps {
  bestExam: ExamAttempt | null;
  previousAttempts?: ExamAttempt[];
  onCompleteExam: (
    attempt: ExamAttempt,
    missedQuestions: { question: QuizQuestion; wrongIndex: number }[],
  ) => void;
  onOpenReview: () => void;
  onOpenUnit: (unitId: UnitId) => void;
}

const UNIT_SHORT: Record<UnitId, string> = {
  u1: 'U1 · Categorías y léxico',
  u2: 'U2 · El verbo',
  u3: 'U3 · Sintaxis',
  u4: 'U4 · Acentuación',
  u5: 'U5 · Lenguas (Euskadi)',
  u6: 'U6 · Comunicación',
  u7: 'U7 · Literatura',
};

export function FinalExamView({
  bestExam,
  previousAttempts = [],
  onCompleteExam,
  onOpenReview,
  onOpenUnit,
}: FinalExamViewProps) {
  const { answer, state, update } = useLearning();
  const [answers, setAnswers] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      FINAL_EXAM_QUESTIONS.flatMap((q) => {
        const n = state.examDraft?.[q.id];
        return typeof n === 'number' && q.options[n] !== undefined ? [[q.id, n]] : [];
      }),
    ),
  );
  const examOptions = useOptionOrder(FINAL_EXAM_QUESTIONS, state.examOptionSeed);
  const [result, setResult] = useState<ExamAttempt | null>(null);
  const draftKeptFromPreviousVersion = Boolean(state.examDraft && Object.keys(state.examDraft).length && state.examOptionSeed === undefined);
  const [validationError, setValidationError] = useState<string | null>(null);

  const total = FINAL_EXAM_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;

  const handleSelect = (questionId: string, optIdx: number) => {
    if (result) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optIdx }));
    update((s) => ({
      ...s,
      examDraft: { ...s.examDraft, [questionId]: optIdx },
      examOptionSeed: examOptions.seed,
      legacyExamDraft: draftKeptFromPreviousVersion || s.legacyExamDraft,
    }));
    setValidationError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answeredCount < total) {
      const first = FINAL_EXAM_QUESTIONS.find((q) => answers[q.id] === undefined);
      if (first) document.getElementById('question-' + first.id)?.focus();

      setValidationError(
        `Te faltan ${total - answeredCount} preguntas por responder antes de entregar el examen.`,
      );
      return;
    }

    const legacy = draftKeptFromPreviousVersion || state.legacyExamDraft;
    const attempt = { ...buildExamAttempt(FINAL_EXAM_QUESTIONS, answers), ...(legacy && { beforeOptionCorrection: true }) };
    const missed: { question: QuizQuestion; wrongIndex: number }[] = [];
    for (const q of FINAL_EXAM_QUESTIONS) {
      answer('lengua/' + q.id, answers[q.id], legacy, { source: 'exam', examPassed: attempt.score * 2 >= total });
      if (answers[q.id] !== q.correctIndex) {
        missed.push({ question: q, wrongIndex: answers[q.id] });
      }
    }

    update((s) => ({ ...s, examDraft: {}, examOptionSeed: undefined, legacyExamDraft: undefined }));
    setResult(attempt);
    onCompleteExam(attempt, missed);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleRestart = () => {
    update((s) => ({ ...s, examDraft: {}, examOptionSeed: undefined, legacyExamDraft: undefined }));
    examOptions.reshuffle();
    setAnswers({});
    setResult(null);
    setValidationError(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const descriptor = result ? getSpanishGradeLabel(result.gradeOver10) : null;

  return (
    <div className="course-space">
      <header className="space-y-2 border-b border-violet-100 pb-6">
        <p className="text-sm font-semibold text-violet-700">
          Simulacro · 1.º ESO · Euskadi · {total} preguntas (4 por unidad)
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          Lengua Castellana y Literatura
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
          Prueba de práctica sobre 10. Al entregarlo recibirás tu nota, el desglose por las 7 unidades
          del currículo de Euskadi y la corrección explicada de cada pregunta.
        </p>
        {bestExam && !result && (
          <p className="text-sm text-slate-500 pt-1 tabular-nums">
            Tu mejor nota guardada hasta ahora:{' '}
            <strong className="text-slate-900">{bestExam.gradeOver10.toFixed(2)} / 10</strong>
          </p>
        )}
      </header>

      {previousAttempts.length > 0 && (
        <details className="sheet">
          <summary>Intentos anteriores a la corrección ({previousAttempts.length})</summary>
          <p>Conservamos estas notas, pero no se comparan con los intentos del simulacro actualizado.</p>
          <ul>
            {previousAttempts.map((attempt, i) => (
              <li key={attempt.completedAt + ':' + i}>
                {new Date(attempt.completedAt).toLocaleDateString('es-ES')} · {attempt.score}/{attempt.total} · {attempt.gradeOver10.toFixed(2)}/10
              </li>
            ))}
          </ul>
        </details>
      )}

      {!result && (draftKeptFromPreviousVersion || state.legacyExamDraft) && (
        <p className="sheet">Borrador anterior a la corrección. Tus respuestas se han conservado; si lo entregas, contará como intento anterior a la corrección.</p>
      )}
      <div className="sheet exam-nav">
        <div className="section-title">
          <strong>
            {result ? 'Corrección por pregunta' : 'Respuestas guardadas en este navegador'}
          </strong>
          {!result && answeredCount > 0 && (
            <button
              className="link"
              onClick={() => {
                if (confirm('¿Borrar las respuestas de este intento?')) handleRestart();
              }}
            >
              Borrar borrador
            </button>
          )}
        </div>
        <div>
          {FINAL_EXAM_QUESTIONS.map((q, i) => {
            const value = answers[q.id];
            const status = result
              ? value === q.correctIndex
                ? 'Correcta'
                : 'Revisar'
              : value === undefined
                ? 'Pendiente'
                : 'Respondida';
            return (
              <button
                key={q.id}
                data-status={status}
                aria-label={'Pregunta ' + (i + 1) + ' · ' + status}
                onClick={() => document.getElementById('question-' + q.id)?.focus()}
              >
                {i + 1}
                {result && (status === 'Revisar' ? ' ×' : ' ✓')}
              </button>
            );
          })}
        </div>
      </div>
      {/* Graded Result Summary */}
      {result && descriptor && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-blue-700">Resultado del simulacro
                {result.beforeOptionCorrection && ' · anterior a la corrección'}
              </p>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-5xl sm:text-6xl font-bold text-slate-900 tabular-nums">
                  {result.gradeOver10.toFixed(1)}
                </span>
                <span className="text-2xl text-slate-400 font-display">/ 10</span>
                <span
                  className={`text-xl font-bold ml-1 ${
                    descriptor.tone === 'emerald'
                      ? 'text-emerald-700'
                      : descriptor.tone === 'blue'
                        ? 'text-blue-700'
                        : descriptor.tone === 'amber'
                          ? 'text-amber-700'
                          : 'text-rose-700'
                  }`}
                >
                  {descriptor.label}
                </span>
              </div>
              <p className="text-base text-slate-700 max-w-xl leading-relaxed">
                Has acertado <strong className="tabular-nums">{result.score}</strong> de{' '}
                <strong className="tabular-nums">{result.total}</strong> preguntas. {descriptor.message}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Repetir examen</span>
              </button>
              {!result.beforeOptionCorrection && result.score < result.total && (
                <button
                  type="button"
                  onClick={onOpenReview}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-700 text-white text-sm font-semibold hover:bg-blue-800"
                >
                  <span>Repasar fallos en Banco de Repaso</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Per-unit mastery breakdown (all 7 Euskadi units) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {(['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7'] as const).map((uid) => {
              const stat = result.byUnit[uid] ?? { correct: 0, total: 4 };
              const ok = stat.correct >= 3;
              return (
                <div
                  key={uid}
                  className="rounded-xl border border-violet-100 bg-violet-50/40 p-4 space-y-2"
                >
                  <div className="text-xs font-semibold text-slate-600">{UNIT_SHORT[uid]}</div>
                  <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                    {stat.correct} / {stat.total}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenUnit(uid)}
                    className={`text-xs font-semibold hover:underline ${
                      ok ? 'text-emerald-700' : 'text-violet-700'
                    }`}
                  >
                    {ok ? 'Buen dominio · Ver unidad →' : 'Reforzar esta unidad →'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Exam Form & Explained Solutions */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {!result && (
          <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-sm text-slate-700 tabular-nums">
              Respondidas: <strong className="text-slate-900">{answeredCount}</strong> de{' '}
              <strong>{total}</strong> preguntas
            </div>
            <div className="w-full sm:w-56 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 rounded-full transition-all duration-300"
                style={{ width: `${(answeredCount / total) * 100}%` }}
              />
            </div>
          </div>
        )}

        {FINAL_EXAM_QUESTIONS.map((q, idx) => {
          const picked = answers[q.id];
          const isGraded = result !== null;
          const isRight = picked === q.correctIndex;

          return (
            <article
              key={q.id}
              data-testid="exam-question"
              tabIndex={-1}
              id={'question-' + q.id}
              aria-labelledby={`exam-q-${q.id}`}
              className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                <span className="font-semibold text-blue-700">{UNIT_SHORT[q.unitId]}</span>
                <span className="font-mono tabular-nums">
                  Pregunta {idx + 1} / {total}
                </span>
              </div>

              <h3
                id={`exam-q-${q.id}`}
                className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug"
              >
                {idx + 1}. {q.prompt}
              </h3>

              {q.context && <p>{q.context}</p>}
              <div role="group" aria-labelledby={`exam-q-${q.id}`} className="space-y-2 pt-1">
                {examOptions.options[idx].map(({ text: opt, originalIndex: optIdx }) => {
                  const selected = picked === optIdx;
                  const correctOption = optIdx === q.correctIndex;
                  let style =
                    'bg-white text-slate-800 border-slate-200 hover:border-blue-400 hover:bg-blue-50/30';

                  if (isGraded) {
                    if (correctOption) {
                      style = 'bg-emerald-50 text-emerald-950 border-emerald-500 font-semibold';
                    } else if (selected && !correctOption) {
                      style = 'bg-rose-50 text-rose-950 border-rose-500';
                    } else {
                      style = 'bg-slate-50 text-slate-400 border-slate-200';
                    }
                  } else if (selected) {
                    style = 'bg-blue-50 text-blue-950 border-blue-600 font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      aria-pressed={selected}
                      disabled={isGraded}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-base transition-colors flex items-center justify-between gap-3 ${style}`}
                    >
                      <span>{opt}</span>
                      {isGraded && correctOption && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                      )}
                      {isGraded && selected && !correctOption && (
                        <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isGraded && (
                <div
                  className={`rounded-xl border p-4 text-sm sm:text-base leading-relaxed ${
                    isRight
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-rose-50 border-rose-200 text-rose-950'
                  }`}
                >
                  <strong>
                    {result?.beforeOptionCorrection
                      ? isRight ? 'Correcta:' : 'Incorrecta:'
                      : isRight ? 'Correcta (+0,5 pts):' : 'Incorrecta (guardada en Repaso):'}
                  </strong>{' '}
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}

        {!result && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            {validationError && (
              <p role="alert" className="text-sm sm:text-base font-semibold text-rose-700">
                {validationError}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                Revisa tus respuestas antes de entregar. Recibirás tu nota sobre 10 y todas las
                explicaciones al instante.
              </p>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-violet-700 text-white text-base font-semibold hover:bg-violet-800 transition-colors whitespace-nowrap"
              >
                Entregar examen y ver mi nota
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
