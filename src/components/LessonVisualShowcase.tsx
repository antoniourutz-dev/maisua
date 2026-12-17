import { useState } from 'react';
import { Columns2, Eye, Image as ImageIcon, Layers } from 'lucide-react';
import type { SubjectAccent, SubjectLanguage } from '../types/subjects';
import { getLessonVisualMeta } from '../data/lessonVisualsCatalog';
import { LessonSvgDiagram } from './LessonSvgDiagrams';

interface LessonVisualShowcaseProps {
  topicId: string;
  language: SubjectLanguage;
  accent: SubjectAccent;
}

type VisualViewMode = 'both' | 'diagram' | 'illustration';

interface VisualUiStrings {
  kicker: string;
  modeBoth: string;
  modeDiagram: string;
  modeIllustration: string;
  illustrationCaption: string;
  diagramCaption: string;
  observeLabel: string;
  keyTakeawaysLabel: string;
  viewModeAria: string;
}

const VISUAL_UI: Record<SubjectLanguage, VisualUiStrings> = {
  castellano: {
    kicker: 'Guía visual de la lección · Ilustración + Esquema',
    modeBoth: 'Vista doble',
    modeDiagram: 'Esquema',
    modeIllustration: 'Ilustración',
    illustrationCaption: 'Ilustración de referencia',
    diagramCaption: 'Esquema explicativo clave',
    observeLabel: 'Fíjate en la imagen:',
    keyTakeawaysLabel: '3 claves que ves en un vistazo',
    viewModeAria: 'Cambiar vista visual de la lección',
  },
  euskera: {
    kicker: 'Ikasgaiko gida bisuala · Irudia + Eskema',
    modeBoth: 'Ikuspegi bikoitza',
    modeDiagram: 'Eskema',
    modeIllustration: 'Irudia',
    illustrationCaption: 'Erreferentziazko ilustrazioa',
    diagramCaption: 'Azalpen-eskema gakoa',
    observeLabel: 'Begiratu irudiari:',
    keyTakeawaysLabel: 'Begirada batean ikusten diren 3 gako',
    viewModeAria: 'Aldatu ikasgaiko ikuspegi bisuala',
  },
  english: {
    kicker: 'Lesson Visual Guide · Illustration + Diagram',
    modeBoth: 'Split view',
    modeDiagram: 'Diagram',
    modeIllustration: 'Illustration',
    illustrationCaption: 'Reference illustration',
    diagramCaption: 'Key explanatory diagram',
    observeLabel: 'Look closely:',
    keyTakeawaysLabel: '3 visual takeaways at a glance',
    viewModeAria: 'Switch lesson visual layout',
  },
  francais: {
    kicker: 'Guide visuel de la leçon · Illustration + Schéma',
    modeBoth: 'Vue double',
    modeDiagram: 'Schéma',
    modeIllustration: 'Illustration',
    illustrationCaption: 'Illustration de référence',
    diagramCaption: 'Schéma explicatif clé',
    observeLabel: 'Observe bien :',
    keyTakeawaysLabel: '3 clés visuelles en un coup d’œil',
    viewModeAria: 'Changer la vue visuelle de la leçon',
  },
};

const ACCENT_MAP: Record<
  SubjectAccent,
  {
    text: string;
    activeBtn: string;
    softBg: string;
    softBorder: string;
    numBadge: string;
  }
> = {
  violet: {
    text: 'text-violet-700',
    activeBtn: 'bg-violet-700 text-white',
    softBg: 'bg-violet-50/70',
    softBorder: 'border-violet-200',
    numBadge: 'bg-violet-700 text-white',
  },
  indigo: {
    text: 'text-indigo-700',
    activeBtn: 'bg-indigo-700 text-white',
    softBg: 'bg-indigo-50/70',
    softBorder: 'border-indigo-200',
    numBadge: 'bg-indigo-700 text-white',
  },
  emerald: {
    text: 'text-emerald-700',
    activeBtn: 'bg-emerald-700 text-white',
    softBg: 'bg-emerald-50/70',
    softBorder: 'border-emerald-200',
    numBadge: 'bg-emerald-700 text-white',
  },
  teal: {
    text: 'text-teal-700',
    activeBtn: 'bg-teal-700 text-white',
    softBg: 'bg-teal-50/70',
    softBorder: 'border-teal-200',
    numBadge: 'bg-teal-700 text-white',
  },
  sky: {
    text: 'text-sky-700',
    activeBtn: 'bg-sky-700 text-white',
    softBg: 'bg-sky-50/70',
    softBorder: 'border-sky-200',
    numBadge: 'bg-sky-700 text-white',
  },
  rose: {
    text: 'text-rose-700',
    activeBtn: 'bg-rose-600 text-white',
    softBg: 'bg-rose-50/70',
    softBorder: 'border-rose-200',
    numBadge: 'bg-rose-600 text-white',
  },
  amber: {
    text: 'text-amber-700',
    activeBtn: 'bg-amber-600 text-white',
    softBg: 'bg-amber-50/70',
    softBorder: 'border-amber-200',
    numBadge: 'bg-amber-600 text-white',
  },
};

export function LessonVisualShowcase({
  topicId,
  language,
  accent,
}: LessonVisualShowcaseProps) {
  const [viewMode, setViewMode] = useState<VisualViewMode>('both');
  const [imgError, setImgError] = useState(false);

  const meta = getLessonVisualMeta(topicId);
  if (!meta) return null;

  const ui = VISUAL_UI[language];
  const style = ACCENT_MAP[accent];

  const effectiveMode: VisualViewMode =
    imgError && viewMode !== 'diagram' ? 'diagram' : viewMode;

  return (
    <section
      aria-label={meta.figureTitle}
      className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-6 space-y-4"
    >
      {/* Header + View Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div className={`text-xs font-mono font-bold ${style.text}`}>
            {ui.kicker}
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {meta.figureTitle}
          </h3>
        </div>

        {!imgError && (
          <div
            role="group"
            aria-label={ui.viewModeAria}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-xl self-start sm:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setViewMode('both')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                effectiveMode === 'both'
                  ? style.activeBtn
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>{ui.modeBoth}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('diagram')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                effectiveMode === 'diagram'
                  ? style.activeBtn
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{ui.modeDiagram}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('illustration')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                effectiveMode === 'illustration'
                  ? style.activeBtn
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{ui.modeIllustration}</span>
            </button>
          </div>
        )}
      </div>

      {/* Dual-Coding Visual Stage */}
      <div
        className={`grid grid-cols-1 gap-4 ${
          effectiveMode === 'both' ? 'lg:grid-cols-12 items-stretch' : ''
        }`}
      >
        {(effectiveMode === 'both' || effectiveMode === 'illustration') && !imgError && (
          <figure
            className={`rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col ${
              effectiveMode === 'both' ? 'lg:col-span-5' : 'max-w-3xl mx-auto w-full'
            }`}
          >
            <div className="relative flex-1 min-h-[210px] sm:min-h-[240px] bg-slate-100 overflow-hidden">
              <img
                src={meta.image}
                alt={meta.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-3.5 py-2 text-xs font-medium text-slate-500 border-t border-slate-100 bg-white">
              {ui.illustrationCaption}
            </figcaption>
          </figure>
        )}

        {(effectiveMode === 'both' || effectiveMode === 'diagram') && (
          <figure
            className={`rounded-2xl overflow-hidden border border-slate-200 bg-white flex flex-col justify-between ${
              effectiveMode === 'both' ? 'lg:col-span-7' : 'max-w-4xl mx-auto w-full'
            }`}
          >
            <div className="p-2.5 sm:p-3.5 flex-1 flex items-center justify-center bg-slate-50/40">
              <LessonSvgDiagram topicId={topicId} />
            </div>
            <figcaption className="px-3.5 py-2 text-xs font-medium text-slate-500 border-t border-slate-100 bg-white">
              {ui.diagramCaption}
            </figcaption>
          </figure>
        )}
      </div>

      {/* Observation Guide */}
      <div
        className={`rounded-xl border p-3.5 sm:p-4 flex items-start gap-3 ${style.softBg} ${style.softBorder}`}
      >
        <Eye className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 ${style.text}`} />
        <p className="text-sm text-slate-800 leading-relaxed">
          <strong className="text-slate-900">{ui.observeLabel}</strong>{' '}
          {meta.observationPrompt}
        </p>
      </div>

      {/* 3 Scannable Visual Takeaways (Clean Top-Ruled Layout, No Box Clutter) */}
      <div className="space-y-2">
        <div className="text-xs font-mono font-bold text-slate-500">
          {ui.keyTakeawaysLabel}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {meta.visualPoints.map((pt, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 pt-2.5 border-t border-slate-200 text-xs sm:text-sm text-slate-800 leading-snug"
            >
              <span
                className={`w-5 h-5 rounded-md font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5 ${style.numBadge}`}
              >
                {idx + 1}
              </span>
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
