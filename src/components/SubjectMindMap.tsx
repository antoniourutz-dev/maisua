import { useState } from 'react';
import { ArrowRight, CheckCircle2, Lightbulb, Network, Sparkles } from 'lucide-react';
import type { MindMapBranch, SubjectLanguage, SubjectVisualBundle } from '../types/subjects';
import { getImmersionStrings } from '../utils/i18nImmersion';
import { LessonSvgDiagram } from './LessonSvgDiagrams';

interface SubjectMindMapProps {
  bundle: SubjectVisualBundle;
  language: SubjectLanguage;
  topicIds?: string[];
  onGoToLab: () => void;
  onGoToGames: () => void;
}

const BRANCH_TONE_STYLES: Record<
  MindMapBranch['tone'],
  {
    activeCard: string;
    idleCard: string;
    codeBg: string;
    formulaBg: string;
    stroke: string;
  }
> = {
  violet: {
    activeCard: 'bg-violet-700 text-white border-violet-700 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-violet-200 hover:border-violet-400',
    codeBg: 'bg-violet-100 text-violet-800',
    formulaBg: 'bg-violet-50 border-violet-200 text-violet-950',
    stroke: '#7c3aed',
  },
  indigo: {
    activeCard: 'bg-indigo-700 text-white border-indigo-700 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-indigo-200 hover:border-indigo-400',
    codeBg: 'bg-indigo-100 text-indigo-800',
    formulaBg: 'bg-indigo-50 border-indigo-200 text-indigo-950',
    stroke: '#4f46e5',
  },
  emerald: {
    activeCard: 'bg-emerald-700 text-white border-emerald-700 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-emerald-200 hover:border-emerald-400',
    codeBg: 'bg-emerald-100 text-emerald-800',
    formulaBg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
    stroke: '#059669',
  },
  teal: {
    activeCard: 'bg-teal-700 text-white border-teal-700 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-teal-200 hover:border-teal-400',
    codeBg: 'bg-teal-100 text-teal-800',
    formulaBg: 'bg-teal-50 border-teal-200 text-teal-950',
    stroke: '#0d9488',
  },
  sky: {
    activeCard: 'bg-sky-700 text-white border-sky-700 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-sky-200 hover:border-sky-400',
    codeBg: 'bg-sky-100 text-sky-800',
    formulaBg: 'bg-sky-50 border-sky-200 text-sky-950',
    stroke: '#0284c7',
  },
  rose: {
    activeCard: 'bg-rose-600 text-white border-rose-600 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-rose-200 hover:border-rose-400',
    codeBg: 'bg-rose-100 text-rose-800',
    formulaBg: 'bg-rose-50 border-rose-200 text-rose-950',
    stroke: '#e11d48',
  },
  amber: {
    activeCard: 'bg-amber-600 text-white border-amber-600 shadow-sm',
    idleCard: 'bg-white text-slate-900 border-amber-200 hover:border-amber-400',
    codeBg: 'bg-amber-100 text-amber-900',
    formulaBg: 'bg-amber-50 border-amber-200 text-amber-950',
    stroke: '#d97706',
  },
};

export function SubjectMindMap({
  bundle,
  language,
  topicIds,
  onGoToLab,
  onGoToGames,
}: SubjectMindMapProps) {
  const [selectedId, setSelectedId] = useState(bundle.branches[0]?.id ?? '');
  const selectedIndex = Math.max(
    0,
    bundle.branches.findIndex((branch) => branch.id === selectedId)
  );
  const selected = bundle.branches[selectedIndex] ?? bundle.branches[0];
  const t = getImmersionStrings(language);

  if (!selected) return null;
  const activeTone = BRANCH_TONE_STYLES[selected.tone];
  const matchedTopicId = topicIds?.[selectedIndex] ?? topicIds?.[0];

  return (
    <div className="space-y-6">
      {/* Visual Interactive Mind Map Hub + 4 Branches */}
      <section className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
              <Network className="w-4 h-4" />
              <span>{t.mindMapKicker}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              {bundle.mindMapCenter}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">{bundle.mindMapSubtitle}</p>
          </div>
          <div className="font-mono text-xs font-semibold text-slate-500">
            {t.branchCounter(selected.code, bundle.branches.length)}
          </div>
        </div>

        {/* Visual Radial SVG Diagram on Tablet/Desktop + Clean Responsive Grid */}
        <div className="relative rounded-2xl bg-gradient-to-br from-slate-50 via-white to-violet-50/40 border border-slate-200/80 p-4 sm:p-6">
          <svg
            viewBox="0 0 800 120"
            className="hidden md:block w-full h-24 mb-2"
            aria-hidden="true"
          >
            <rect x="260" y="8" width="280" height="44" rx="14" fill="#1e1b4b" />
            <text
              x="400"
              y="35"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="15"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {bundle.mindMapCenter}
            </text>

            {bundle.branches.map((branch, idx) => {
              const targetX = 100 + idx * 200;
              const isSelected = branch.id === selected.id;
              const strokeColor = isSelected ? BRANCH_TONE_STYLES[branch.tone].stroke : '#cbd5e1';
              return (
                <g key={branch.id}>
                  <path
                    d={`M 400 52 C 400 84, ${targetX} 68, ${targetX} 112`}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 4 : 2}
                    strokeDasharray={isSelected ? undefined : '5 5'}
                  />
                  <circle cx={targetX} cy={112} r={isSelected ? 6 : 4} fill={strokeColor} />
                </g>
              );
            })}
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {bundle.branches.map((branch) => {
              const isSelected = branch.id === selected.id;
              const tone = BRANCH_TONE_STYLES[branch.tone];
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedId(branch.id)}
                  className={`rounded-2xl border p-4 text-left transition-all cursor-pointer min-h-[108px] flex flex-col justify-between ${
                    isSelected ? tone.activeCard : tone.idleCard
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md ${
                        isSelected ? 'bg-white/20 text-white' : tone.codeBg
                      }`}
                    >
                      {t.branchPrefix} {branch.code}
                    </span>
                    <Sparkles
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-white/90' : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <div className="mt-2.5">
                    <div className="font-display text-base font-bold leading-snug">
                      {branch.label}
                    </div>
                    <div
                      className={`text-xs mt-1 leading-snug ${
                        isSelected ? 'text-white/90' : 'text-slate-500'
                      }`}
                    >
                      {branch.shortHook}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded Visual Detail Panel + Live Custom SVG Diagram */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1.5">
                <div className="font-mono text-xs font-bold text-slate-500">
                  {t.branchSchemaTag(selected.code)}
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  {selected.label}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {selected.explanation}
                </p>
              </div>

              <div className={`rounded-2xl border p-4 sm:p-5 ${activeTone.formulaBg}`}>
                <div className="text-xs font-mono font-bold opacity-80">{t.visualKeyTitle}</div>
                <div className="font-mono text-base sm:text-lg font-bold mt-1 break-words">
                  {selected.visualFormula}
                </div>
              </div>
            </div>

            {matchedTopicId && (
              <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-xs">
                <LessonSvgDiagram topicId={matchedTopicId} />
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-mono font-bold text-slate-500">{t.examplesTitle}</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {selected.examples.map((example, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-800 leading-relaxed">{example}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-sm text-amber-950">
              <strong>{t.memoryTipLabel}</strong> {selected.memoryTip}
            </p>
          </div>
        </div>
      </section>

      {/* Next-step bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">{t.mindMapNextPrompt}</p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGoToLab}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <span>{t.openVisualLab}</span>
          </button>
          <button
            type="button"
            onClick={onGoToGames}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800"
          >
            <span>{t.playAndTest}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
