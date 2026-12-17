import { ArrowRight, Printer } from 'lucide-react';
import type { UnitId } from '../types/course';
import { COURSE_SUMMARY_CARDS } from '../data/finalExam';
import { ALL_23_PREPOSITIONS } from '../data/unit1Morphology';

interface CourseSummaryProps {
  onOpenUnit: (unitId: UnitId) => void;
  onOpenExam: () => void;
}

export function CourseSummary({ onOpenUnit, onOpenExam }: CourseSummaryProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-violet-100 pb-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-violet-700">
            Chuleta maestra · Currículo 1º ESO Euskadi (Decreto 77/2023)
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
            Resumen visual de todo el curso
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl">
            Las reglas esenciales de las 7 unidades (Lengua, Euskadi, Comunicación y Literatura) en
            un solo vistazo para repasar antes del examen.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-violet-200 bg-white text-slate-800 text-sm font-semibold hover:bg-violet-50 self-start sm:self-auto whitespace-nowrap"
        >
          <Printer className="w-4 h-4 text-violet-700" />
          <span>Imprimir resumen</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSE_SUMMARY_CARDS.map((card) => (
          <section
            key={card.unitId}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-blue-700">{card.number}</p>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                  {card.title}
                </h2>
              </div>

              <ul className="space-y-3 text-base text-slate-700 leading-relaxed">
                {card.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono font-bold text-blue-700 shrink-0">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="no-print pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => onOpenUnit(card.unitId)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900"
              >
                <span>Abrir {card.number} completa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        ))}
      </div>

      {/* Quick Memory Strip */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-2xl font-bold">
          Fórmulas exprés para memorizar antes de entrar al aula
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5 space-y-2">
            <div className="text-xs font-mono text-sky-300">Las 23 preposiciones</div>
            <p className="text-sm text-slate-100 leading-relaxed">
              {ALL_23_PREPOSITIONS.join(', ')}.
            </p>
          </div>

          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5 space-y-2">
            <div className="text-xs font-mono text-amber-300">Plantilla de 8 datos del verbo</div>
            <p className="text-sm font-mono text-slate-100 leading-relaxed">
              Infinitivo &gt; Conjugación &gt; Persona &gt; Número &gt; Tiempo &gt; Modo &gt; Forma &gt; Voz
            </p>
          </div>

          <div className="rounded-xl bg-slate-800 border border-slate-700 p-5 space-y-2">
            <div className="text-xs font-mono text-emerald-300">Pruebas rápidas de sintaxis</div>
            <p className="text-sm text-slate-100 leading-relaxed">
              Sujeto = concordancia · Atributo = LO (con ser/estar/parecer) · CD = lo/la/los/las · CI = le/les · CPvo = adjetivo que concuerda con verbo no copulativo.
            </p>
          </div>
        </div>

        <div className="no-print pt-2">
          <button
            type="button"
            onClick={onOpenExam}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 transition-colors"
          >
            <span>Demostrar lo que sabes en el Examen Final</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
