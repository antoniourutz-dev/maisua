import { LessonTools } from './Learning';
import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  Lightbulb,
  Search,
  Star,
} from 'lucide-react';
import type {
  CourseProgress,
  ExamTrap,
  QuizQuestion,
  TheoryBlock,
  UnitId,
  UnitTabId,
} from '../types/course';
import {
  UNIT1_EXAM_TRAPS,
  UNIT1_META,
  UNIT1_MINITEST,
  UNIT1_THEORY,
} from '../data/unit1Morphology';
import {
  UNIT2_EXAM_TRAPS,
  UNIT2_META,
  UNIT2_MINITEST,
  UNIT2_THEORY,
} from '../data/unit2Verbs';
import {
  UNIT3_EXAM_TRAPS,
  UNIT3_META,
  UNIT3_MINITEST,
  UNIT3_THEORY,
} from '../data/unit3Syntax';
import {
  UNIT4_EXAM_TRAPS,
  UNIT4_META,
  UNIT4_MINITEST,
  UNIT4_THEORY,
} from '../data/unit4Accentuation';
import {
  UNIT5_EXAM_TRAPS,
  UNIT5_META,
  UNIT5_MINITEST,
  UNIT5_THEORY,
} from '../data/unit5LanguagesEuskadi';
import {
  UNIT6_EXAM_TRAPS,
  UNIT6_META,
  UNIT6_MINITEST,
  UNIT6_THEORY,
} from '../data/unit6Communication';
import {
  UNIT7_EXAM_TRAPS,
  UNIT7_META,
  UNIT7_MINITEST,
  UNIT7_THEORY,
} from '../data/unit7Literature';
import { calculateUnitStars } from '../utils/courseEngine';
import { UnitTables } from './UnitTables';
import { GuidedWalkthrough } from './GuidedWalkthrough';
import { UnitPractice } from './UnitPractice';
import { MiniTestRunner } from './MiniTestRunner';
import { VisualModeDiagrams } from './VisualModeDiagrams';

interface UnitWorkspaceProps {
  anchor?: string;
  unitId: UnitId;
  activeTab: UnitTabId;
  progress: CourseProgress;
  onSelectUnit: (unitId: UnitId) => void;
  onSelectTab: (tab: UnitTabId) => void;
  onBackHome: () => void;
  onOpenGames: () => void;
  onOpenReview: () => void;
  onOpenExam: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onCompletePractice: (unitId: UnitId, exerciseId: string, points: number) => void;
  onAnswerWrong: (question: QuizQuestion, wrongIndex: number) => void;
  onFinishMiniTest: (unitId: UnitId, score: number, total: number) => void;
}

interface UnitBundle {
  meta: {
    id: UnitId;
    number: string;
    blockLabel: string;
    title: string;
    subtitle: string;
    estimatedMinutes: number;
    illustration?: string;
    illustrationAlt?: string;
  };
  theory: TheoryBlock[];
  traps: ExamTrap[];
  test: QuizQuestion[];
}

const UNIT_DATA: Record<UnitId, UnitBundle> = {
  u1: {
    meta: { ...UNIT1_META, blockLabel: 'Bloque 4 · Reflexión sobre la lengua' },
    theory: UNIT1_THEORY,
    traps: UNIT1_EXAM_TRAPS,
    test: UNIT1_MINITEST,
  },
  u2: {
    meta: { ...UNIT2_META, blockLabel: 'Bloque 4 · Reflexión sobre la lengua' },
    theory: UNIT2_THEORY,
    traps: UNIT2_EXAM_TRAPS,
    test: UNIT2_MINITEST,
  },
  u3: {
    meta: { ...UNIT3_META, blockLabel: 'Bloque 4 · Reflexión sobre la lengua' },
    theory: UNIT3_THEORY,
    traps: UNIT3_EXAM_TRAPS,
    test: UNIT3_MINITEST,
  },
  u4: {
    meta: { ...UNIT4_META, blockLabel: 'Bloque 4 · Reflexión sobre la lengua' },
    theory: UNIT4_THEORY,
    traps: UNIT4_EXAM_TRAPS,
    test: UNIT4_MINITEST,
  },
  u5: {
    meta: {
      ...UNIT5_META,
      illustrationAlt: 'Colinas verdes de Euskadi con faro, ovejas y libros de lenguas',
    },
    theory: UNIT5_THEORY,
    traps: UNIT5_EXAM_TRAPS,
    test: UNIT5_MINITEST,
  },
  u6: {
    meta: {
      ...UNIT6_META,
      illustrationAlt: 'Micrófono de pódcast, aviones de papel, revista y lupa de verificación',
    },
    theory: UNIT6_THEORY,
    traps: UNIT6_EXAM_TRAPS,
    test: UNIT6_MINITEST,
  },
  u7: {
    meta: {
      ...UNIT7_META,
      illustrationAlt: 'Libro abierto con castillo mágico, luna, máscaras de teatro y pluma',
    },
    theory: UNIT7_THEORY,
    traps: UNIT7_EXAM_TRAPS,
    test: UNIT7_MINITEST,
  },
};

const UNIT_ACCENT: Record<
  UnitId,
  {
    text: string;
    activeTab: string;
    activePill: string;
    tipBox: string;
    tipIcon: string;
    tipText: string;
    topStrip: string;
    primaryBtn: string;
    softBg: string;
  }
> = {
  u1: {
    text: 'text-violet-700',
    activeTab: 'bg-violet-700 text-white',
    activePill: 'bg-white text-violet-700 shadow-sm',
    tipBox: 'bg-violet-50/80 border-violet-200',
    tipIcon: 'text-violet-700',
    tipText: 'text-violet-950',
    topStrip: 'bg-violet-600',
    primaryBtn: 'bg-violet-700 hover:bg-violet-800',
    softBg: 'bg-violet-50',
  },
  u2: {
    text: 'text-indigo-700',
    activeTab: 'bg-indigo-700 text-white',
    activePill: 'bg-white text-indigo-700 shadow-sm',
    tipBox: 'bg-indigo-50/80 border-indigo-200',
    tipIcon: 'text-indigo-700',
    tipText: 'text-indigo-950',
    topStrip: 'bg-indigo-600',
    primaryBtn: 'bg-indigo-700 hover:bg-indigo-800',
    softBg: 'bg-indigo-50',
  },
  u3: {
    text: 'text-teal-700',
    activeTab: 'bg-teal-700 text-white',
    activePill: 'bg-white text-teal-700 shadow-sm',
    tipBox: 'bg-teal-50/80 border-teal-200',
    tipIcon: 'text-teal-700',
    tipText: 'text-teal-950',
    topStrip: 'bg-teal-600',
    primaryBtn: 'bg-teal-700 hover:bg-teal-800',
    softBg: 'bg-teal-50',
  },
  u4: {
    text: 'text-amber-700',
    activeTab: 'bg-amber-600 text-white',
    activePill: 'bg-white text-amber-700 shadow-sm',
    tipBox: 'bg-amber-50/80 border-amber-200',
    tipIcon: 'text-amber-700',
    tipText: 'text-amber-950',
    topStrip: 'bg-amber-500',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700',
    softBg: 'bg-amber-50',
  },
  u5: {
    text: 'text-emerald-700',
    activeTab: 'bg-emerald-700 text-white',
    activePill: 'bg-white text-emerald-700 shadow-sm',
    tipBox: 'bg-emerald-50/80 border-emerald-200',
    tipIcon: 'text-emerald-700',
    tipText: 'text-emerald-950',
    topStrip: 'bg-emerald-600',
    primaryBtn: 'bg-emerald-700 hover:bg-emerald-800',
    softBg: 'bg-emerald-50',
  },
  u6: {
    text: 'text-sky-700',
    activeTab: 'bg-sky-700 text-white',
    activePill: 'bg-white text-sky-700 shadow-sm',
    tipBox: 'bg-sky-50/80 border-sky-200',
    tipIcon: 'text-sky-700',
    tipText: 'text-sky-950',
    topStrip: 'bg-sky-600',
    primaryBtn: 'bg-sky-700 hover:bg-sky-800',
    softBg: 'bg-sky-50',
  },
  u7: {
    text: 'text-fuchsia-700',
    activeTab: 'bg-fuchsia-700 text-white',
    activePill: 'bg-white text-fuchsia-700 shadow-sm',
    tipBox: 'bg-fuchsia-50/80 border-fuchsia-200',
    tipIcon: 'text-fuchsia-700',
    tipText: 'text-fuchsia-950',
    topStrip: 'bg-fuchsia-600',
    primaryBtn: 'bg-fuchsia-700 hover:bg-fuchsia-800',
    softBg: 'bg-fuchsia-50',
  },
};

const TABS: { id: UnitTabId; label: string; shortLabel: string }[] = [
  { id: 'explicacion', label: '1. Explicación', shortLabel: '1. Teoría' },
  { id: 'tablas', label: '2. Tablas y esquemas', shortLabel: '2. Tablas' },
  { id: 'guiado', label: '3. Ejemplo guiado', shortLabel: '3. Guiado' },
  { id: 'practica', label: '4. Práctica', shortLabel: '4. Práctica' },
  { id: 'errores', label: '5. Errores de examen', shortLabel: '5. Trampas' },
  { id: 'test', label: '6. Mini-test', shortLabel: '6. Mini-test' },
];

const UNIT_ORDER: UnitId[] = ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7'];

export function UnitWorkspace({
  anchor,
  unitId,
  activeTab,
  progress,
  onSelectUnit,
  onSelectTab,
  onBackHome,
  onOpenGames,
  onOpenReview,
  onOpenExam,
  onOpenSearch,
  onCompletePractice,
  onAnswerWrong,
  onFinishMiniTest,
}: UnitWorkspaceProps) {
  const [studyMode, setStudyMode] = useState<'visual' | 'completo'>(anchor ? 'completo' : 'visual');
  const [failedHeroImg, setFailedHeroImg] = useState<Record<string, boolean>>({});
  useEffect(()=>{
    if(anchor) document.getElementById(anchor)?.scrollIntoView();
  },[anchor]);
  const data = UNIT_DATA[unitId];
  const accent = UNIT_ACCENT[unitId];
  const unitProg = progress.units[unitId];
  const stars = calculateUnitStars(unitProg);

  const currentTabIdx = TABS.findIndex((t) => t.id === activeTab);
  const nextTab = currentTabIdx < TABS.length - 1 ? TABS[currentTabIdx + 1] : null;
  const currentUnitIdx = UNIT_ORDER.indexOf(unitId);
  const nextUnit = currentUnitIdx < UNIT_ORDER.length - 1 ? UNIT_ORDER[currentUnitIdx + 1] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Unit Switcher Strip + Quick Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center justify-between sm:justify-start gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSearch()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-violet-200 bg-white text-xs font-semibold text-violet-700 hover:bg-violet-50 transition-colors whitespace-nowrap"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Buscar duda</span>
          </button>
        </div>

        <div
          role="group"
          aria-label="Cambiar de unidad"
          className="flex flex-wrap items-center gap-1 p-1 bg-violet-100/70 rounded-xl"
        >
          {UNIT_ORDER.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => onSelectUnit(id)}
              className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors min-h-[36px] ${
                id === unitId
                  ? UNIT_ACCENT[id].activePill
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              U{i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Unit Header (with Custom Gouache Illustration on Euskadi Units 5–7) */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className={`h-1.5 w-full ${accent.topStrip}`} aria-hidden="true" />
        <div className="p-6 sm:p-8 space-y-5">
          <div
            className={
              data.meta.illustration && !failedHeroImg[unitId]
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center'
                : 'flex flex-col sm:flex-row sm:items-start justify-between gap-4'
            }
          >
            <div className={data.meta.illustration && !failedHeroImg[unitId] ? 'lg:col-span-8 space-y-2.5' : 'space-y-2'}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <span className={`font-bold ${accent.text}`}>{data.meta.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-600">{data.meta.blockLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{data.meta.estimatedMinutes} min</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{unitProg.visitedTabs.length}/6 apartados</span>
                </div>

                {data.meta.illustration && !failedHeroImg[unitId] && (
                  <div
                    className="flex items-center gap-1 shrink-0"
                    aria-label={`${stars} de 3 estrellas en ${data.meta.number}`}
                  >
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-5 h-5 ${
                          n <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                {data.meta.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
                {data.meta.subtitle}
              </p>
            </div>

            {data.meta.illustration && !failedHeroImg[unitId] ? (
              <div className={`lg:col-span-4 rounded-2xl overflow-hidden border border-slate-200/80 aspect-[4/3] ${accent.softBg}`}>
                <img
                  src={data.meta.illustration}
                  alt={data.meta.illustrationAlt ?? data.meta.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedHeroImg((prev) => ({ ...prev, [unitId]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div
                className="flex items-center gap-1 shrink-0 pt-1"
                aria-label={`${stars} de 3 estrellas en ${data.meta.number}`}
              >
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    className={`w-5 h-5 ${
                      n <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 6-Tab Unit Navigation (Zero-Scroll Responsive Grid) */}
          <div
            role="tablist"
            aria-label={`Apartados de ${data.meta.number}`}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-3 border-t border-slate-100"
          >
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              const visited = unitProg.visitedTabs.includes(tab.id);
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 text-center leading-tight min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                    active
                      ? accent.activeTab
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span className="hidden xl:inline">{tab.label}</span>
                  <span className="xl:hidden">{tab.shortLabel}</span>
                  {visited && !active && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <LessonTools id={unitId} />
      <div role="tabpanel">
        {activeTab === 'explicacion' && (
          <div className="space-y-6">
            {/* Visual Mode vs Complete Reading Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Elegir modo de aprendizaje"
                className="inline-flex flex-wrap p-1 bg-violet-100/70 rounded-xl gap-1 self-start"
              >
                <button
                  type="button"
                  onClick={() => setStudyMode('visual')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    studyMode === 'visual'
                      ? accent.activePill
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Modo Visual (interactivo)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudyMode('completo')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    studyMode === 'completo'
                      ? accent.activePill
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Explicación completa</span>
                </button>
              </div>
              <p className="text-sm text-slate-500">
                {studyMode === 'visual'
                  ? 'Entiende el tema de un vistazo tocando los bloques y simuladores.'
                  : 'Temario completo desarrollado paso a paso a nivel de examen.'}
              </p>
            </div>

            {studyMode === 'visual' ? (
              <VisualModeDiagrams
                unitId={unitId}
                onSwitchToFullTheory={() => setStudyMode('completo')}
                onOpenGames={onOpenGames}
              />
            ) : (
              data.theory.map((block) => (
                <article
                  key={block.id} id={block.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      {block.title}
                    </h2>
                    <p className="text-base sm:text-[17px] text-slate-700 leading-relaxed">
                      {block.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 text-base text-slate-700 leading-relaxed">
                    {block.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className={`font-mono font-bold shrink-0 mt-0.5 ${accent.text}`}>
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {block.examples.length > 0 && (
                    <div className="space-y-3 pt-1">
                      {block.examples.map((ex, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-1.5"
                        >
                          <div className={`text-xs font-mono font-semibold ${accent.text}`}>
                            Ejemplo · {ex.highlight}
                          </div>
                          <div className="text-lg font-semibold text-slate-900">{ex.sentence}</div>
                          <p className="text-sm sm:text-base text-slate-600">{ex.note}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.tip && (
                    <div
                      className={`rounded-xl border p-4 flex items-start gap-3 ${accent.tipBox}`}
                    >
                      <Lightbulb className={`w-5 h-5 shrink-0 mt-0.5 ${accent.tipIcon}`} />
                      <p className={`text-sm sm:text-base font-medium ${accent.tipText}`}>
                        {block.tip}
                      </p>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === 'tablas' && <UnitTables unitId={unitId} />}

        {activeTab === 'guiado' && <GuidedWalkthrough unitId={unitId} />}

        {activeTab === 'practica' && (
          <UnitPractice
            key={unitId}
            unitId={unitId}
            completedIds={unitProg.practiceCompletedIds}
            onCompleteExercise={onCompletePractice}
          />
        )}

        {activeTab === 'errores' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Errores típicos de examen en la {data.meta.number}
              </h2>
              <p className="text-base text-slate-600 mt-1">
                Estas son las trampas donde suele caer la mayoría de la clase. Si las conoces antes
                del examen, no caerás en ninguna.
              </p>
            </div>

            {data.traps.map((trap, idx) => (
              <article
                key={trap.id} id={trap.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-1" />
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Trampa {idx + 1}: {trap.title}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-4 space-y-1">
                    <div className="text-xs font-bold text-rose-800">Error frecuente</div>
                    <p className="text-sm sm:text-base text-rose-950">{trap.wrongExample}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
                    <div className="text-xs font-bold text-emerald-800">Forma correcta</div>
                    <p className="text-sm sm:text-base text-emerald-950">{trap.rightExample}</p>
                  </div>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">{trap.explanation}</p>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base text-slate-800">
                  <strong className={accent.text}>Truco para no fallar:</strong> {trap.trick}
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === 'test' && (
          <MiniTestRunner
            key={unitId}
            unitId={unitId}
            questions={data.test}
            bestScore={unitProg.bestTestScore}
            onAnswerWrong={onAnswerWrong}
            onFinishTest={onFinishMiniTest}
            onOpenReview={onOpenReview}
          />
        )}
      </div>

      {/* Bottom Stepper CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-violet-100">
        <button
          type="button"
          onClick={
            currentTabIdx > 0
              ? () => onSelectTab(TABS[currentTabIdx - 1].id)
              : onBackHome
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{currentTabIdx > 0 ? TABS[currentTabIdx - 1].label : 'Inicio'}</span>
        </button>

        {nextTab ? (
          <button
            type="button"
            onClick={() => onSelectTab(nextTab.id)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-colors ${accent.primaryBtn}`}
          >
            <span>Siguiente: {nextTab.label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : nextUnit ? (
          <button
            type="button"
            onClick={() => onSelectUnit(nextUnit)}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-colors ${UNIT_ACCENT[nextUnit].primaryBtn}`}
          >
            <span>Pasar a la Unidad {currentUnitIdx + 2}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenExam}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 transition-colors"
          >
            <span>Ir al Examen Final (nota sobre 10)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
