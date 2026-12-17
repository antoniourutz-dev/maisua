import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Gamepad2,
  Lock,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import type {
  AppView,
  CourseProgress,
  CurriculumBlockId,
  UnitId,
} from '../types/course';
import type { SubjectId } from '../types/subjects';
import { CURRICULUM_COVERAGE_BY_SUBJECT } from '../data/curriculumCoverage';
import { UNIT1_META } from '../data/unit1Morphology';
import { UNIT2_META } from '../data/unit2Verbs';
import { UNIT3_META } from '../data/unit3Syntax';
import { UNIT4_META } from '../data/unit4Accentuation';
import { UNIT5_META } from '../data/unit5LanguagesEuskadi';
import { UNIT6_META } from '../data/unit6Communication';
import { UNIT7_META } from '../data/unit7Literature';
import {
  calculateCourseCompletion,
  calculateTotalStars,
  calculateUnitStars,
  getStudentRank,
  MAX_COURSE_STARS,
} from '../utils/courseEngine';
import { getUnlockedAchievements } from '../utils/gamesEngine';
import { HeroDiagram } from './HeroDiagram';
import { SubjectSwitcherPopover } from './SubjectSwitcherPopover';

interface HomeDashboardProps {
  progress: CourseProgress;
  onOpenUnit: (unitId: UnitId) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onNavigate: (view: AppView) => void;
  onBackToHub: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onResetProgress: () => void;
}

const UNIT_THEME: Record<
  UnitId,
  {
    kicker: string;
    cardHover: string;
    topStrip: string;
    button: string;
    softBg: string;
  }
> = {
  u1: {
    kicker: 'text-violet-700',
    cardHover: 'hover:border-violet-300',
    topStrip: 'bg-violet-600',
    button: 'bg-violet-700 hover:bg-violet-800 focus-visible:ring-violet-600',
    softBg: 'bg-violet-50',
  },
  u2: {
    kicker: 'text-indigo-700',
    cardHover: 'hover:border-indigo-300',
    topStrip: 'bg-indigo-600',
    button: 'bg-indigo-700 hover:bg-indigo-800 focus-visible:ring-indigo-600',
    softBg: 'bg-indigo-50',
  },
  u3: {
    kicker: 'text-teal-700',
    cardHover: 'hover:border-teal-300',
    topStrip: 'bg-teal-600',
    button: 'bg-teal-700 hover:bg-teal-800 focus-visible:ring-teal-600',
    softBg: 'bg-teal-50',
  },
  u4: {
    kicker: 'text-amber-700',
    cardHover: 'hover:border-amber-300',
    topStrip: 'bg-amber-500',
    button: 'bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-600',
    softBg: 'bg-amber-50',
  },
  u5: {
    kicker: 'text-emerald-700',
    cardHover: 'hover:border-emerald-300',
    topStrip: 'bg-emerald-600',
    button: 'bg-emerald-700 hover:bg-emerald-800 focus-visible:ring-emerald-600',
    softBg: 'bg-emerald-50',
  },
  u6: {
    kicker: 'text-sky-700',
    cardHover: 'hover:border-sky-300',
    topStrip: 'bg-sky-600',
    button: 'bg-sky-700 hover:bg-sky-800 focus-visible:ring-sky-600',
    softBg: 'bg-sky-50',
  },
  u7: {
    kicker: 'text-fuchsia-700',
    cardHover: 'hover:border-fuchsia-300',
    topStrip: 'bg-fuchsia-600',
    button: 'bg-fuchsia-700 hover:bg-fuchsia-800 focus-visible:ring-fuchsia-600',
    softBg: 'bg-fuchsia-50',
  },
};

const ACHIEVEMENT_TONE: Record<string, { box: string; icon: string; title: string }> = {
  violet: {
    box: 'bg-violet-50/80 border-violet-200',
    icon: 'text-violet-700',
    title: 'text-violet-950',
  },
  indigo: {
    box: 'bg-indigo-50/80 border-indigo-200',
    icon: 'text-indigo-700',
    title: 'text-indigo-950',
  },
  teal: {
    box: 'bg-teal-50/80 border-teal-200',
    icon: 'text-teal-700',
    title: 'text-teal-950',
  },
  amber: {
    box: 'bg-amber-50/80 border-amber-200',
    icon: 'text-amber-700',
    title: 'text-amber-950',
  },
  emerald: {
    box: 'bg-emerald-50/80 border-emerald-200',
    icon: 'text-emerald-700',
    title: 'text-emerald-950',
  },
  sky: {
    box: 'bg-sky-50/80 border-sky-200',
    icon: 'text-sky-700',
    title: 'text-sky-950',
  },
  fuchsia: {
    box: 'bg-fuchsia-50/80 border-fuchsia-200',
    icon: 'text-fuchsia-700',
    title: 'text-fuchsia-950',
  },
  rose: {
    box: 'bg-rose-50/80 border-rose-200',
    icon: 'text-rose-600',
    title: 'text-rose-950',
  },
};

interface HomeUnitCardData {
  id: UnitId;
  number: string;
  blockId: CurriculumBlockId;
  blockLabel: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  topics: string;
  illustration?: string;
  illustrationAlt?: string;
}

const UNITS_LIST: HomeUnitCardData[] = [
  {
    ...UNIT1_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Determinantes · Sustantivos · Adjetivos · Pronombres · 23 preposiciones · Formación de palabras y semántica',
  },
  {
    ...UNIT2_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Amar, temer y partir · 10 tiempos de Indicativo · Subjuntivo · Imperativo · Voz pasiva · Plantilla de 8 datos',
  },
  {
    ...UNIT3_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'SN, SV, SAdj, SAdv, SPrep · Sujeto expreso, omitido e impersonal · PV y PN · Atributo, CD, CI, CC y CPvo',
  },
  {
    ...UNIT4_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Diptongo, hiato y triptongo · Agudas, llanas y esdrújulas · Tilde diacrítica · Ortografía b/v, g/j, h y puntuación',
  },
  {
    ...UNIT5_META,
    topics:
      'Bilingüismo en Euskadi · Origen del euskera · Euskaltzaindia · Lenguas cooficiales · Vasquismos y condicional vasco',
    illustrationAlt:
      'Ilustración pastel de las colinas verdes de Euskadi con un faro costero, ovejas latxas y libros abiertos',
  },
  {
    ...UNIT6_META,
    topics:
      '6 elementos de comunicación · Adecuación, coherencia y cohesión · Conectores · 5 modalidades · Noticias 6W y bulos',
    illustrationAlt:
      'Ilustración pastel de un micrófono de pódcast, aviones de papel, revista escolar y lupa para verificar noticias',
  },
  {
    ...UNIT7_META,
    topics:
      'Narrativa, lírica y teatro · Medir versos con sinalefa · Rima asonante y consonante · 7 figuras retóricas de 1º ESO',
    illustrationAlt:
      'Ilustración pastel de un libro de cuentos abierto con castillos mágicos, luna creciente, máscaras de teatro y pluma',
  },
];

const BLOCK_FILTERS: { id: 'all' | CurriculumBlockId; label: string }[] = [
  { id: 'all', label: 'Todas (7)' },
  { id: 'bloque4', label: 'Bloque 4 · Lengua (4)' },
  { id: 'bloque1', label: 'Bloque 1 · Euskadi' },
  { id: 'bloque2', label: 'Bloque 2 · Comunicación' },
  { id: 'bloque3', label: 'Bloque 3 · Literatura' },
];

const QUICK_TOPICS = ['hiato', 'euskera', 'metáfora', 'voz pasiva', 'sinalefa', 'bulos'];

export function HomeDashboard({
  progress,
  onOpenUnit,
  onOpenSubject,
  onNavigate,
  onBackToHub,
  onOpenSearch,
  onResetProgress,
}: HomeDashboardProps) {
  const [quickQuery, setQuickQuery] = useState('');
  const [activeBlock, setActiveBlock] = useState<'all' | CurriculumBlockId>('all');
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const [showCurriculum, setShowCurriculum] = useState(false);

  const lenguaCoverage = CURRICULUM_COVERAGE_BY_SUBJECT.lengua;

  const totalStars = calculateTotalStars(progress);
  const completionPct = calculateCourseCompletion(progress);
  const studentRank = getStudentRank(totalStars, progress.points);
  const achievements = getUnlockedAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const recommendedUnit =
    UNITS_LIST.find((u) => calculateUnitStars(progress.units[u.id]) < 3)?.id ?? 'u1';

  const visibleUnits =
    activeBlock === 'all'
      ? UNITS_LIST
      : UNITS_LIST.filter((u) => u.blockId === activeBlock);

  const handleQuickSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onOpenSearch(quickQuery.trim());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10 sm:space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHub}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-violet-700 transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Todas las asignaturas (13)</span>
        </button>

        <SubjectSwitcherPopover
          currentSubjectId="lengua"
          language="castellano"
          onSelectSubject={onOpenSubject}
        />
      </div>

      {/* Framed Luminous Editorial Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-50/90 via-white to-rose-50/75 border border-violet-200/80 p-6 sm:p-9 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-violet-700">
              Currículo oficial de 1º de ESO · Euskadi (Decreto 77/2023) · 7 unidades completas
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              Domina toda la Lengua de 1º ESO con laboratorios visuales y juegos
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Todo el curso adaptado al currículo vasco: gramática, verbo, sintaxis y tildes,
              bilingüismo en Euskadi, comunicación y bulos, literatura, 6 juegos y examen final.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenUnit(recommendedUnit)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold rounded-xl bg-violet-700 text-white hover:bg-violet-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>
                  {totalStars === 0
                    ? 'Empezar Unidad 1'
                    : `Continuar Unidad ${recommendedUnit.slice(1)}`}
                </span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'games' })}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 text-sm sm:text-base font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Aprender jugando</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'summary' })}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-3 text-sm sm:text-base font-semibold rounded-xl bg-white text-slate-800 border border-violet-200 hover:bg-violet-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-violet-700" />
                <span>Resumen visual</span>
              </button>
              <button
                type="button"
                aria-expanded={showCurriculum}
                onClick={() => setShowCurriculum((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl border border-emerald-300 bg-emerald-50/90 text-emerald-900 hover:bg-emerald-100/80 transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>
                  {showCurriculum
                    ? 'Ocultar saberes oficiales'
                    : 'Saberes oficiales (Decreto 77/2023)'}
                </span>
                {showCurriculum ? (
                  <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-emerald-700 shrink-0" />
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroDiagram />
          </div>
        </div>

        {showCurriculum && (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display font-bold text-base text-emerald-950">
                {lenguaCoverage.blocksTitle}
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-800">
                {lenguaCoverage.decreeRef}
              </span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {lenguaCoverage.blocks.map((block, i) => (
                <li
                  key={i}
                  className="rounded-xl bg-white border border-emerald-200/80 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{block}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs font-medium text-emerald-900">{lenguaCoverage.verifiedNote}</p>
          </div>
        )}
      </section>

      {/* Instant Course Search Bar */}
      <section
        aria-label="Buscador rápido del temario"
        className="bg-white rounded-2xl border border-violet-200/80 p-5 sm:p-6 shadow-xs space-y-3.5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-violet-700 shrink-0" />
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              Buscador rápido del temario
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Encuentra cualquier regla, tabla, trampa de examen o juego al instante (Ctrl+K)
          </span>
        </div>

        <form onSubmit={handleQuickSearchSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <label htmlFor="home-quick-search" className="sr-only">
            Escribe un tema de Lengua 1º ESO para buscar
          </label>
          <input
            id="home-quick-search"
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Escribe cualquier duda: hiato, metáfora, euskera, condicional vasco, sujeto omitido..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-violet-700 text-white text-sm sm:text-base font-semibold hover:bg-violet-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
          >
            <Search className="w-4 h-4" />
            <span>Buscar en el curso</span>
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <span className="text-xs font-medium text-slate-500">Temas más buscados:</span>
          {QUICK_TOPICS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onOpenSearch(term)}
              className="px-3 py-1 rounded-lg bg-violet-50/80 border border-violet-200/80 text-xs font-semibold text-violet-800 hover:bg-violet-100 transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {/* 4-Column Progress & Student Rank Strip */}
      <section
        aria-label="Tu progreso y nivel guardado en este dispositivo"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-gradient-to-br from-violet-700 to-indigo-700 text-white rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-violet-200">
              <span>Nivel {studentRank.level} de 5</span>
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            </div>
            <div className="mt-1 font-display text-xl font-bold leading-snug">
              {studentRank.title}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/15 space-y-1">
            <div className="font-mono text-sm font-bold text-amber-300 tabular-nums whitespace-nowrap">
              {progress.points} pts acumulados
            </div>
            <p className="text-[11px] text-violet-100 leading-snug">{studentRank.nextMilestone}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Estrellas conseguidas</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {totalStars}
            </span>
            <span className="text-sm text-slate-500 tabular-nums">
              / {MAX_COURSE_STARS} estrellas
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full bg-violet-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Banco de repaso</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {progress.mistakes.length}
            </span>
            <span className="text-sm text-slate-500">
              {progress.mistakes.length === 1 ? 'fallo pendiente' : 'fallos pendientes'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'review' })}
            className="mt-2.5 text-xs font-semibold text-violet-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {progress.mistakes.length > 0 ? 'Repasar ahora →' : 'Abrir banco de repaso →'}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Mejor nota examen final</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {progress.bestExam ? progress.bestExam.gradeOver10.toFixed(1) : '—'}
            </span>
            <span className="text-sm text-slate-500">/ 10</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'exam' })}
            className="mt-2.5 text-xs font-semibold text-violet-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {progress.bestExam ? 'Repetir examen (28 preg.) →' : 'Hacer examen (28 preg.) →'}
          </button>
        </div>
      </section>

      {/* 7 Course Units Grid with Euskadi Bloque Filter */}
      <section aria-labelledby="unidades-heading" className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-violet-100 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2
                id="unidades-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
              >
                Temario completo de 1º de ESO · Euskadi (7 unidades)
              </h2>
              <p className="text-base text-slate-600 mt-1">
                Cubre los 4 bloques oficiales del Decreto 77/2023. Cada unidad trae laboratorio
                visual, tablas, ejemplo guiado, práctica, trampas y mini-test.
              </p>
            </div>
            <span className="text-sm font-medium text-slate-500 tabular-nums shrink-0">
              Progreso global: {completionPct}%
            </span>
          </div>

          {/* Curriculum Block Filter Bar (Zero Horizontal Scroll) */}
          <div
            role="group"
            aria-label="Filtrar unidades por bloque del currículo de Euskadi"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-violet-100/70 rounded-xl self-start"
          >
            {BLOCK_FILTERS.map((blk) => (
              <button
                key={blk.id}
                type="button"
                onClick={() => setActiveBlock(blk.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors min-h-[38px] ${
                  activeBlock === blk.id
                    ? 'bg-white text-violet-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {blk.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleUnits.map((unit) => {
            const unitProg = progress.units[unit.id];
            const stars = calculateUnitStars(unitProg);
            const theme = UNIT_THEME[unit.id];
            const testSummary =
              unitProg.bestTestScore !== null
                ? `Mini-test: ${unitProg.bestTestScore}/${unitProg.testTotal}`
                : 'Mini-test pendiente';

            return (
              <article
                key={unit.id}
                className={`bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 ${theme.cardHover}`}
              >
                <div className={`h-1.5 w-full ${theme.topStrip}`} aria-hidden="true" />

                {unit.illustration && !failedThumbs[unit.id] && (
                  <div className={`w-full h-44 ${theme.softBg} overflow-hidden border-b border-slate-100`}>
                    <img
                      src={unit.illustration}
                      alt={unit.illustrationAlt ?? unit.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedThumbs((prev) => ({ ...prev, [unit.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                        <span className={`font-bold ${theme.kicker}`}>{unit.number}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-600">{unit.blockLabel}</span>
                      </div>

                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        aria-label={`${stars} de 3 estrellas en ${unit.number}`}
                      >
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`w-4 h-4 ${
                              n <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                      {unit.title}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">{unit.subtitle}</p>
                    <p className="text-sm text-slate-500 pt-0.5 leading-relaxed">{unit.topics}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5 tabular-nums">
                      {stars === 3 ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium text-emerald-700">Unidad dominada</span>
                        </>
                      ) : (
                        <span>
                          {unit.estimatedMinutes} min · {testSummary}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenUnit(unit.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 ${theme.button}`}
                    >
                      <span>Estudiar unidad</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Balanced 8th Companion Card when showing all 7 units */}
          {activeBlock === 'all' && (
            <article className="bg-white rounded-2xl border border-rose-200 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:border-rose-300">
              <div className="h-1.5 w-full bg-rose-500" aria-hidden="true" />
              {!failedThumbs['games-card'] && (
                <div className="w-full h-44 bg-rose-50 overflow-hidden border-b border-rose-100">
                  <img
                    src="/src/assets/images/arcade_games_banner_1797485758800.jpg"
                    alt="Ilustración pastel de fichas de puzzle, lupa y estrellas doradas de la Sala de Juegos"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedThumbs((prev) => ({ ...prev, 'games-card': true }))
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                      <span className="font-bold text-rose-600">Extra interactivo</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-600">Todos los bloques</span>
                    </div>
                    <Gamepad2 className="w-4 h-4 text-rose-500 shrink-0" />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                    Sala de Juegos de Lengua (6 juegos)
                  </h3>
                  <p className="text-base text-slate-600 leading-relaxed">
                    Entrena reflejos con Parejas Relámpago (5 mazos con Euskadi y Literatura),
                    Verdadero o Trampa, Cazador de Sintagmas y Duelo de Vocales.
                  </p>
                  <p className="text-sm text-slate-500 pt-0.5 leading-relaxed">
                    Rachas x2 y x3 · Comodín 50/50 · Récords guardados · Suma puntos de nivel
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">6 minijuegos listos para jugar</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'games' })}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <span>Entrar a jugar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Álbum de Logros (9 Unlockable Medals - 3x3 Grid) */}
      <section aria-labelledby="logros-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-violet-100 pb-4">
          <div>
            <h2
              id="logros-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
            >
              Tu álbum de logros
            </h2>
            <p className="text-base text-slate-600 mt-1">
              Desbloquea las 9 medallas dominando las 7 unidades de Euskadi y superando partidas en
              la sala de juegos.
            </p>
          </div>
          <span className="text-sm font-semibold text-violet-700 tabular-nums shrink-0">
            {unlockedCount} / {achievements.length} medallas conseguidas
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((badge) => {
            const style = ACHIEVEMENT_TONE[badge.tone] ?? ACHIEVEMENT_TONE.violet;
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 flex items-start gap-3.5 transition-colors ${
                  badge.unlocked
                    ? style.box
                    : 'bg-white border-slate-200/90 opacity-85'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    badge.unlocked ? 'bg-white shadow-xs' : 'bg-slate-100'
                  }`}
                >
                  {badge.unlocked ? (
                    <Award className={`w-5 h-5 ${style.icon}`} />
                  ) : (
                    <Lock className="w-4 h-4 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-display font-bold text-base leading-snug ${
                      badge.unlocked ? style.title : 'text-slate-700'
                    }`}
                  >
                    {badge.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                    {badge.requirement}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing Exam & Review Callout Section */}
      <section className="bg-white rounded-2xl border border-violet-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-violet-700">Cierre y preparación de examen</p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            ¿Te atreves con el examen oficial de las 7 unidades mezcladas?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Consulta el resumen visual del curso, limpia las dudas de tu banco de repaso y haz el
            Examen Final de 28 preguntas (4 de cada unidad) con nota sobre 10.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'review' })}
            className="px-4 py-3 text-sm font-semibold rounded-xl border border-violet-200 text-slate-800 hover:bg-violet-50 transition-colors whitespace-nowrap"
          >
            Banco de repaso ({progress.mistakes.length})
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'exam' })}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl bg-violet-700 text-white hover:bg-violet-800 transition-colors whitespace-nowrap"
          >
            <span>Iniciar Examen Final</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Quiet Footer with Reset Option */}
      <footer className="pt-4 border-t border-violet-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-slate-500">
        <span>
          Curso interactivo de Lengua Castellana · 1º de ESO Euskadi (Decreto 77/2023) · Progreso
          guardado en este dispositivo
        </span>
        {totalStars > 0 || progress.points > 0 ? (
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-rose-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reiniciar progreso guardado</span>
          </button>
        ) : null}
      </footer>
    </div>
  );
}
