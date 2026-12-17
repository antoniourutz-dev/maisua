import { useState } from 'react';
import { AlertTriangle, ChevronRight, Eye } from 'lucide-react';
import type { UnitId } from '../types/course';
import { UNIT1_GUIDED_EXAMPLES } from '../data/unit1Morphology';
import { UNIT2_GUIDED_VERBS } from '../data/unit2Verbs';
import { UNIT3_GUIDED_EXAMPLES } from '../data/unit3Syntax';
import { UNIT4_GUIDED_EXAMPLES } from '../data/unit4Accentuation';
import { UNIT5_GUIDED } from '../data/unit5LanguagesEuskadi';
import { UNIT6_GUIDED } from '../data/unit6Communication';
import { UNIT7_GUIDED } from '../data/unit7Literature';

interface GuidedWalkthroughProps {
  unitId: UnitId;
}

export function GuidedWalkthrough({ unitId }: GuidedWalkthroughProps) {
  if (unitId === 'u2') {
    return <Unit2GuidedVerbs />;
  }

  const examples =
    unitId === 'u1'
      ? UNIT1_GUIDED_EXAMPLES
      : unitId === 'u3'
      ? UNIT3_GUIDED_EXAMPLES
      : unitId === 'u4'
      ? UNIT4_GUIDED_EXAMPLES
      : unitId === 'u5'
      ? UNIT5_GUIDED
      : unitId === 'u6'
      ? UNIT6_GUIDED
      : UNIT7_GUIDED;

  return <StandardGuidedWalkthrough key={unitId} examples={examples} />;
}

function StandardGuidedWalkthrough({
  examples,
}: {
  examples: typeof UNIT1_GUIDED_EXAMPLES;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState(1);

  const current = examples[activeIndex] ?? examples[0];
  const allRevealed = visibleSteps >= current.steps.length;

  const selectExample = (idx: number) => {
    setActiveIndex(idx);
    setVisibleSteps(1);
  };

  return (
    <div className="space-y-6">
      {examples.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {examples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => selectExample(idx)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                idx === activeIndex
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Ejemplo {idx + 1}: {ex.prompt.length > 36 ? `${ex.prompt.slice(0, 36)}…` : ex.prompt}
            </button>
          ))}
        </div>
      )}

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-5">
          <p className="text-sm font-medium text-blue-700">{current.subtitle}</p>
          <h3 className="font-display text-2xl font-bold text-slate-900">{current.title}</h3>
          <div className="mt-3 rounded-xl bg-slate-900 text-white px-5 py-4 font-display text-xl sm:text-2xl tracking-tight">
            «{current.prompt}»
          </div>
        </div>

        <div className="space-y-4">
          {current.steps.slice(0, visibleSteps).map((step, idx) => (
            <div
              key={step.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-slate-900 text-base">{step.label}</span>
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  Paso {idx + 1} de {current.steps.length}
                </span>
              </div>
              <p className="text-base text-slate-600 leading-relaxed">{step.detail}</p>
              <p className="text-base font-semibold text-blue-800 pt-1">{step.result}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {!allRevealed ? (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleSteps((s) => Math.min(current.steps.length, s + 1))}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-blue-700 text-white hover:bg-blue-800 transition-colors"
              >
                <span>Ver siguiente paso ({visibleSteps + 1}/{current.steps.length})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setVisibleSteps(current.steps.length)}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Mostrar todos los pasos</span>
              </button>
            </div>
          ) : (
            <div className="w-full rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-1.5">
              <div className="text-sm font-bold text-emerald-900">Resumen del análisis completo</div>
              <p className="text-base text-emerald-950 leading-relaxed">{current.finalTakeaway}</p>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

function Unit2GuidedVerbs() {
  const [selectedId, setSelectedId] = useState(UNIT2_GUIDED_VERBS[0].id);
  const current =
    UNIT2_GUIDED_VERBS.find((v) => v.id === selectedId) ?? UNIT2_GUIDED_VERBS[0];

  const rows: [string, string][] = [
    ['1. Infinitivo', current.template.infinitivo],
    ['2. Conjugación', current.template.conjugacion],
    ['3. Persona', current.template.persona],
    ['4. Número', current.template.numero],
    ['5. Tiempo', current.template.tiempo],
    ['6. Modo', current.template.modo],
    ['7. Forma', current.template.forma],
    ['8. Voz', current.template.voz],
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Los 10 análisis verbales guiados de partida
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Selecciona cualquier verbo para ver su plantilla completa de 8 datos y cómo deducir cada casilla paso a paso.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {UNIT2_GUIDED_VERBS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg border transition-colors ${
                item.id === current.id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {item.verbForm}
            </button>
          ))}
        </div>
      </div>

      <article className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 pb-5 space-y-2">
          <div className="text-sm text-slate-500">Análisis paso a paso con la plantilla oficial</div>
          <h4 className="font-display text-3xl font-bold text-slate-900">{current.verbForm}</h4>
          {current.context && (
            <p className="text-base text-slate-600">
              Contexto: <span className="font-medium text-slate-900">{current.context}</span>
            </p>
          )}
        </div>

        {current.trapWarning && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base font-medium text-amber-950">{current.trapWarning}</p>
          </div>
        )}

        {/* 8-field template display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1"
            >
              <div className="text-xs font-mono text-slate-500">{label}</div>
              <div className="text-base font-bold text-slate-900">{value}</div>
            </div>
          ))}
        </div>

        {/* Step-by-step reasoning */}
        <div className="space-y-3">
          <h5 className="font-display text-lg font-bold text-slate-900">
            Cómo se deduce paso a paso
          </h5>
          <ol className="space-y-2.5">
            {current.steps.map((step, i) => (
              <li
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-4 text-base text-slate-700 leading-relaxed flex gap-3"
              >
                <span className="font-mono font-bold text-blue-700 shrink-0 tabular-nums">
                  {i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </article>
    </div>
  );
}
