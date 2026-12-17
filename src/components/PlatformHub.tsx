import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Flame,
  Gamepad2,
  Globe,
  HelpCircle,
  Layers,
  Lock,
  Network,
  PenTool,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { TeachingStepThumb } from './TeachingStepGraphics';
import type { AppView, CourseProgress } from '../types/course';
import type {
  PlatformSubjectsProgress,
  SubjectAccent,
  SubjectAreaId,
  SubjectId,
  SubjectLanguage,
  SubjectTabId,
} from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { CURRICULUM_COVERAGE_BY_SUBJECT } from '../data/curriculumCoverage';
import {
  calculateCourseCompletion,
  calculateTotalStars,
  getStudentRank,
  MAX_COURSE_STARS,
} from '../utils/courseEngine';
import {
  getDailyMissions,
  getGlobalAchievements,
  type DailyEngagementState,
  type DailyMissionItem,
} from '../utils/engagementEngine';
import {
  calculateAllOtherSubjectsStars,
  calculateSubjectStars,
  NON_LENGUA_SUBJECTS,
} from '../utils/subjectsEngine';

interface PlatformHubProps {
  lenguaProgress: CourseProgress;
  subjectsProgress: PlatformSubjectsProgress;
  dailyEngagement: DailyEngagementState;
  onClaimMission: (missionId: DailyMissionItem['id'], rewardPoints: number) => void;
  onOpenSubject: (id: SubjectId, tab?: SubjectTabId) => void;
  onNavigate: (view: AppView) => void;
  onOpenSearch: (initialQuery?: string) => void;
  onResetAllProgress: () => void;
}

const ACCENT_THEME: Record<
  SubjectAccent,
  {
    topStrip: string;
    kicker: string;
    cardHover: string;
    button: string;
    softBg: string;
  }
> = {
  violet: {
    topStrip: 'bg-violet-600',
    kicker: 'text-violet-700',
    cardHover: 'hover:border-violet-300',
    button: 'bg-violet-700 hover:bg-violet-800 focus-visible:ring-violet-600',
    softBg: 'bg-violet-50',
  },
  indigo: {
    topStrip: 'bg-indigo-600',
    kicker: 'text-indigo-700',
    cardHover: 'hover:border-indigo-300',
    button: 'bg-indigo-700 hover:bg-indigo-800 focus-visible:ring-indigo-600',
    softBg: 'bg-indigo-50',
  },
  emerald: {
    topStrip: 'bg-emerald-600',
    kicker: 'text-emerald-700',
    cardHover: 'hover:border-emerald-300',
    button: 'bg-emerald-700 hover:bg-emerald-800 focus-visible:ring-emerald-600',
    softBg: 'bg-emerald-50',
  },
  teal: {
    topStrip: 'bg-teal-600',
    kicker: 'text-teal-700',
    cardHover: 'hover:border-teal-300',
    button: 'bg-teal-700 hover:bg-teal-800 focus-visible:ring-teal-600',
    softBg: 'bg-teal-50',
  },
  sky: {
    topStrip: 'bg-sky-600',
    kicker: 'text-sky-700',
    cardHover: 'hover:border-sky-300',
    button: 'bg-sky-700 hover:bg-sky-800 focus-visible:ring-sky-600',
    softBg: 'bg-sky-50',
  },
  rose: {
    topStrip: 'bg-rose-600',
    kicker: 'text-rose-700',
    cardHover: 'hover:border-rose-300',
    button: 'bg-rose-600 hover:bg-rose-700 focus-visible:ring-rose-500',
    softBg: 'bg-rose-50',
  },
  amber: {
    topStrip: 'bg-amber-500',
    kicker: 'text-amber-700',
    cardHover: 'hover:border-amber-300',
    button: 'bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-600',
    softBg: 'bg-amber-50',
  },
};

type HubFilterId =
  | 'all'
  | `area:${SubjectAreaId}`
  | `lang:${SubjectLanguage}`;

const HUB_FILTERS: { id: HubFilterId; label: string }[] = [
  { id: 'all', label: 'Todas (13)' },
  { id: 'area:lenguas', label: 'Lenguas (4)' },
  { id: 'area:ciencias', label: 'Ciencias y Tech (4)' },
  { id: 'area:sociales', label: 'Sociales y Valores (2)' },
  { id: 'area:artes', label: 'Artes y Deporte (3)' },
  { id: 'lang:euskera', label: 'Euskaraz (2)' },
  { id: 'lang:english', label: 'In English (2)' },
  { id: 'lang:francais', label: 'En Français (1)' },
];

const POPULAR_SEARCHES = [
  'txalaparta',
  'ley de ohm',
  'circulo cromatico',
  'pas 112',
  'santimamine',
  'huella ecologica',
  'ecuaciones',
  'zelula',
  'density',
  'nor-nork',
];

const LEARNING_MODES = [
  {
    icon: BookOpen,
    title: '1. Lecciones Completas paso a paso',
    desc: 'Temario entero explicado desde cero con tablas de referencia, ejemplos resueltos, vocabulario y autocomprobación.',
    tone: 'text-violet-700 bg-violet-50 border-violet-200',
  },
  {
    icon: Network,
    title: '2. Mapas Mentales Visuales',
    desc: 'Ramas conectadas con fórmulas clave, ejemplos cotidianos y trucos para repasar todo el bloque de un vistazo.',
    tone: 'text-indigo-700 bg-indigo-50 border-indigo-200',
  },
  {
    icon: Eye,
    title: '3. 12 Laboratorios Interactivos',
    desc: 'Mapa de Euskadi, piano Web Audio, circuito Ley de Ohm, mezclador CMY, célula, balanza y pulso PAS 112.',
    tone: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    icon: Layers,
    title: '4. Flashcards Giratorias',
    desc: 'Tarjetas de memoria activa para fijar fórmulas, fechas, verbos irregulares y conceptos clave.',
    tone: 'text-sky-700 bg-sky-50 border-sky-200',
  },
  {
    icon: HelpCircle,
    title: '5. Práctica Guiada con Pistas',
    desc: 'Ejercicios paso a paso con pista sin spoiler antes de responder y explicación inmediata.',
    tone: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    icon: Trophy,
    title: '6. Juegos Visuales y Tests /10',
    desc: 'Parejas temáticas + Reto Relámpago con vidas y Mini-Exámenes con calificación oficial Euskadi (IN-SB).',
    tone: 'text-rose-700 bg-rose-50 border-rose-200',
  },
];

export function PlatformHub({
  lenguaProgress,
  subjectsProgress,
  dailyEngagement,
  onClaimMission,
  onOpenSubject,
  onNavigate,
  onOpenSearch,
  onResetAllProgress,
}: PlatformHubProps) {
  const [activeFilter, setActiveFilter] = useState<HubFilterId>('all');
  const [quickQuery, setQuickQuery] = useState('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showDecreeMenu, setShowDecreeMenu] = useState(false);
  const [inspectedSubjectId, setInspectedSubjectId] = useState<SubjectId>('lengua');

  const inspectedSpec = CURRICULUM_COVERAGE_BY_SUBJECT[inspectedSubjectId];

  const dailyMissions = getDailyMissions(dailyEngagement);
  const globalAchievements = getGlobalAchievements(lenguaProgress, subjectsProgress);
  const unlockedAchievementsCount = globalAchievements.filter((a) => a.unlocked).length;

  const lenguaStars = calculateTotalStars(lenguaProgress);
  const lenguaPct = calculateCourseCompletion(lenguaProgress);
  const otherStars = calculateAllOtherSubjectsStars(subjectsProgress);
  const totalGlobalStars = lenguaStars + otherStars;
  const maxGlobalStars = MAX_COURSE_STARS + NON_LENGUA_SUBJECTS.length * 3;
  const globalStarsPct = Math.round((totalGlobalStars / maxGlobalStars) * 100);
  const totalGlobalPoints = lenguaProgress.points + subjectsProgress.points;
  const globalRank = getStudentRank(totalGlobalStars, totalGlobalPoints);

  const startedOtherCount = NON_LENGUA_SUBJECTS.filter((id) => {
    const rec = subjectsProgress.subjects[id];
    return (
      rec.visitedTabs.length > 0 ||
      rec.completedPracticeIds.length > 0 ||
      rec.masteredFlashcardIds.length > 0 ||
      rec.bestQuizGrade !== null ||
      rec.bestQuickScore > 0
    );
  }).length;
  const lenguaStarted = lenguaStars > 0 || lenguaProgress.points > 0 ? 1 : 0;
  const startedSubjectsCount = lenguaStarted + startedOtherCount;

  const visibleSubjects = ALL_SUBJECTS_CATALOG.filter((s) => {
    if (activeFilter === 'all') return true;
    if (activeFilter.startsWith('area:')) {
      return s.area === activeFilter.slice(5);
    }
    return s.language === activeFilter.slice(5);
  });

  const handleQuickSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onOpenSearch(quickQuery.trim());
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 space-y-8 sm:space-y-11">
      {/* Luminous Editorial Discovery Hero with Full-Bleed Basque Study Desk Illustration */}
      <section className="rounded-3xl bg-gradient-to-br from-violet-50/90 via-white to-emerald-50/70 border border-violet-200/80 p-5 sm:p-8 shadow-xs space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-violet-700">
              Currículo Oficial 1º ESO · Euskadi (Decreto 77/2023) · 13 materias en 4 idiomas
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.1] text-balance">
              Aprende todo 1º de ESO viendo, tocando y jugando
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Tu estudio visual completo en Castellano, Euskera, English y Français: lecciones con
              ilustraciones y esquemas, mapas mentales, 12 laboratorios interactivos y juegos para
              disfrutar investigando.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  const grid = document.getElementById('asignaturas-grid');
                  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>Explorar las 13 materias</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'games' })}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-violet-200 bg-white hover:bg-violet-50 text-violet-900 text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px]"
              >
                <Gamepad2 className="w-4 h-4 text-violet-700" />
                <span>Sala de Juegos</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'studio', tab: 'calendario' })}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-rose-50 hover:from-amber-100 hover:to-rose-100 text-rose-950 text-sm font-bold transition-colors whitespace-nowrap min-h-[44px]"
              >
                <CalendarDays className="w-4 h-4 text-rose-600" />
                <span>Mi Taller · Stickers y Pizarra</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const unstarted = ALL_SUBJECTS_CATALOG.find(
                    (s) =>
                      s.id !== 'lengua' &&
                      subjectsProgress.subjects[s.id].visitedTabs.length === 0
                  );
                  const target =
                    unstarted ??
                    ALL_SUBJECTS_CATALOG[
                      Math.floor(Math.random() * ALL_SUBJECTS_CATALOG.length)
                    ];
                  onOpenSubject(target.id);
                }}
                className="inline-flex items-center gap-1.5 pl-1 pr-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-violet-800 hover:bg-violet-100/60 transition-colors whitespace-nowrap min-h-[40px]"
              >
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>Descubrir un tema al azar</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Acceso rápido a Mi Taller:</span>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studio', tab: 'pizarra' })}
                className="inline-flex items-center gap-1 hover:text-violet-700 font-medium underline-offset-4 hover:underline"
              >
                <PenTool className="w-3.5 h-3.5 text-violet-600" />
                <span>Pizarra</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studio', tab: 'esquemas' })}
                className="inline-flex items-center gap-1 hover:text-violet-700 font-medium underline-offset-4 hover:underline"
              >
                <Network className="w-3.5 h-3.5 text-emerald-600" />
                <span>Creador de esquemas</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studio', tab: 'tarjetas' })}
                className="inline-flex items-center gap-1 hover:text-violet-700 font-medium underline-offset-4 hover:underline"
              >
                <Layers className="w-3.5 h-3.5 text-amber-600" />
                <span>Mis tarjetas 3D</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-violet-200/80 bg-violet-50 min-h-[230px] sm:min-h-[280px] shadow-xs">
            {!failedImages['heroAtelier'] ? (
              <img
                src="/src/assets/images/hero_discovery_atelier_1797502600415.jpg"
                alt="Escritorio luminoso de estudio con vistas a la costa verde de Euskadi, globo terráqueo, prisma arcoíris, cuaderno científico ilustrado, escuadra y acuarelas"
                referrerPolicy="no-referrer"
                onError={() => setFailedImages((prev) => ({ ...prev, heroAtelier: true }))}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-100 to-emerald-100 p-8">
                <Globe className="w-16 h-16 text-violet-700" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-4 sm:px-5 pt-10 pb-3.5">
              <p className="text-xs sm:text-sm font-medium text-white/95 truncate">
                4 idiomas · 49 lecciones ilustradas · 12 laboratorios · Juegos y Tests
              </p>
            </div>
          </div>
        </div>

        {/* Inline Multi-Subject Search Strip */}
        <form
          onSubmit={handleQuickSearchSubmit}
          className="pt-4 border-t border-violet-200/60 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center"
        >
          <label htmlFor="hub-quick-search" className="sr-only">
            Busca cualquier tema de las 13 asignaturas oficiales de 1º ESO Euskadi
          </label>
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-violet-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="hub-quick-search"
              type="text"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Busca en las 13 asignaturas: txalaparta, ley de ohm, círculo cromático, PAS 112, Santimamiñe, ecuaciones..."
              className="w-full rounded-xl border border-violet-200 bg-white pl-10 pr-4 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200 min-h-[44px]"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <Search className="w-4 h-4" />
            <span>Buscar</span>
          </button>
        </form>

        {/* Collapsible Official Decreto 77/2023 Curriculum Inspector (All 13 Subjects) */}
        <div className="pt-1 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              aria-expanded={showDecreeMenu}
              onClick={() => setShowDecreeMenu((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/90 text-xs sm:text-sm font-bold text-emerald-900 hover:bg-emerald-100/80 transition-colors min-h-[42px]"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                {showDecreeMenu
                  ? 'Ocultar saberes oficiales (Decreto 77/2023)'
                  : 'Consultar saberes oficiales del Decreto 77/2023 (13/13 asignaturas)'}
              </span>
              {showDecreeMenu ? (
                <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-emerald-700 shrink-0" />
              )}
            </button>
            <span className="text-xs font-mono text-emerald-800">
              BOPV · Currículo oficial 1º ESO Euskadi verificado
            </span>
          </div>

          {showDecreeMenu && (
            <div className="rounded-2xl border border-emerald-200 bg-white/95 p-4 sm:p-5 space-y-4 shadow-xs">
              <div
                role="tablist"
                aria-label="Seleccionar asignatura para consultar saberes oficiales"
                className="flex flex-wrap gap-1.5"
              >
                {ALL_SUBJECTS_CATALOG.map((subj) => {
                  const active = subj.id === inspectedSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setInspectedSubjectId(subj.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-emerald-50/50 text-emerald-950 border-emerald-200/80 hover:bg-emerald-100/70'
                      }`}
                    >
                      {subj.shortTitle}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-emerald-50/50 border border-emerald-200/80 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-base sm:text-lg text-emerald-950">
                      {inspectedSpec.officialNameEs} · {inspectedSpec.officialNameEu}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-emerald-800 mt-0.5">
                      {inspectedSpec.blocksTitle}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-800">
                    {inspectedSpec.decreeRef}
                  </span>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {inspectedSpec.blocks.map((block, i) => (
                    <li
                      key={i}
                      className="rounded-xl bg-white border border-emerald-200/80 p-3 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{block}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-emerald-900">
                    {inspectedSpec.verifiedNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenSubject(inspectedSubjectId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Ir a estudiar {inspectedSpec.officialNameEs}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* IMMEDIATELY ABOVE THE FOLD: All 13 Official Subjects + Sala de Juegos (7x2 Balanced Grid) */}
      <section id="asignaturas-grid" aria-labelledby="asignaturas-heading" className="space-y-5">
        <div className="flex flex-col gap-3.5 border-b border-violet-100 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2
                id="asignaturas-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
              >
                Currículo Oficial de 1º ESO · Euskadi (13 asignaturas)
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Todas las materias obligatorias y optativas del Decreto 77/2023 adaptadas para móvil,
                tablet y ordenador.
              </p>
            </div>
            <span className="text-xs sm:text-sm font-mono font-semibold text-violet-700 tabular-nums shrink-0">
              Mostrando {visibleSubjects.length} de {ALL_SUBJECTS_CATALOG.length}
            </span>
          </div>

          <div
            role="group"
            aria-label="Filtrar asignaturas por área o idioma"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-violet-100/70 rounded-xl"
          >
            {HUB_FILTERS.map((flt) => (
              <button
                key={flt.id}
                type="button"
                onClick={() => setActiveFilter(flt.id)}
                className={`px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors min-h-[38px] ${
                  activeFilter === flt.id
                    ? 'bg-white text-violet-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {flt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {visibleSubjects.map((subject) => {
            const theme = ACCENT_THEME[subject.accent];
            const isLengua = subject.id === 'lengua';
            const otherRec =
              subject.id !== 'lengua' ? subjectsProgress.subjects[subject.id] : null;
            const stars = otherRec ? calculateSubjectStars(otherRec) : 0;

            let footerStatus = '';
            if (isLengua) {
              footerStatus = `${lenguaStars}/${MAX_COURSE_STARS} estrellas · ${lenguaPct}% completado`;
            } else if (otherRec) {
              if (otherRec.bestQuizGrade !== null) {
                footerStatus = `Mejor test: ${otherRec.bestQuizGrade.toFixed(1)}/10 · ${otherRec.completedPracticeIds.length} prácticas`;
              } else if (
                otherRec.completedPracticeIds.length > 0 ||
                otherRec.masteredFlashcardIds.length > 0
              ) {
                footerStatus = `${otherRec.completedPracticeIds.length} prácticas · ${otherRec.masteredFlashcardIds.length} flashcards`;
              } else {
                footerStatus = '6 modos: Lecciones completas, Mapa mental, Lab visual, Tarjetas, Práctica y Test';
              }
            }

            return (
              <article
                key={subject.id}
                className={`bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 ${theme.cardHover}`}
              >
                <div className={`h-1.5 w-full ${theme.topStrip}`} aria-hidden="true" />

                {!failedImages[subject.id] && (
                  <div
                    className={`w-full h-40 sm:h-44 ${theme.softBg} overflow-hidden border-b border-slate-100`}
                  >
                    <img
                      src={subject.illustration}
                      alt={subject.illustrationAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [subject.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
                        <span className={`font-bold ${theme.kicker}`}>
                          {subject.languageLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-slate-600">{subject.curriculumTag}</span>
                      </div>

                      {isLengua ? (
                        <span className="text-xs font-bold text-violet-700 tabular-nums shrink-0">
                          {lenguaStars}/{MAX_COURSE_STARS} ★
                        </span>
                      ) : (
                        <div
                          className="flex items-center gap-0.5 shrink-0"
                          aria-label={`${stars} de 3 estrellas en ${subject.title}`}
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
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                        {subject.title}
                      </h3>
                      {subject.basqueName.toLowerCase() !== subject.title.toLowerCase() && (
                        <p className="text-xs font-medium text-slate-500 mt-0.5">
                          {subject.basqueName}
                        </p>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {subject.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-500 pt-0.5 leading-relaxed">
                      {subject.topicsSummary}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5 tabular-nums min-w-0">
                      {!isLengua && stars === 3 ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium text-emerald-700">Asignatura dominada</span>
                        </>
                      ) : (
                        <span className="line-clamp-2">{footerStatus}</span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenSubject(subject.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg text-white transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 ${theme.button}`}
                    >
                      <span>Estudiar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* 14th Companion Card when showing all 13 subjects -> Balanced 7x2 Grid */}
          {activeFilter === 'all' && (
            <article className="bg-white rounded-2xl border border-rose-200 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:border-rose-300">
              <div className="h-1.5 w-full bg-rose-500" aria-hidden="true" />
              {!failedImages['games-card'] && (
                <div className="w-full h-40 sm:h-44 bg-rose-50 overflow-hidden border-b border-rose-100">
                  <img
                    src="/src/assets/images/arcade_games_banner_1797485758800.jpg"
                    alt="Ilustración pastel de fichas de puzzle, lupa y estrellas doradas de la Sala de Juegos"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, 'games-card': true }))
                    }
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between gap-4 sm:gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
                      <span className="font-bold text-rose-600">4 idiomas · 13 materias</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-slate-600">Modo Mixto o por asignatura</span>
                    </div>
                    <Gamepad2 className="w-4 h-4 text-rose-500 shrink-0" />
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    Sala de Juegos · 13 Asignaturas
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Juega a Lluvia de Meteoritos 2D, Constructor Exprés, Descifra el Concepto,
                    Trivial Relámpago, Parejas Memory 3D y Verdadero o Trampa en los 4 idiomas,
                    más 4 arcades de Lengua.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 pt-0.5 leading-relaxed">
                    Cada partida suma puntos, mantiene tu racha diaria y desbloquea medallas del curso.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    Combos x4 · Cartas 3D · Sonido arcade
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'games' })}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 text-white transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
                  >
                    <span>Jugar ahora</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}
        </div>

        {/* Popular Multi-Subject Quick Search Shortcuts */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-medium text-slate-500">Temas rápidos en las 13 materias:</span>
          {POPULAR_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => onOpenSearch(term)}
              className="px-3 py-1.5 rounded-lg bg-white border border-violet-200/80 text-xs font-semibold text-violet-800 hover:bg-violet-50 transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </section>

      {/* 4-Column Global Progress Strip */}
      <section
        aria-label="Tu progreso global en 1º de ESO"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="bg-gradient-to-br from-violet-700 to-indigo-700 text-white rounded-2xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-violet-200">
              <span>Nivel Global · {globalRank.level}/5</span>
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            </div>
            <div className="mt-1 font-display text-xl font-bold leading-snug">
              {globalRank.title}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/15 space-y-1">
            <div className="font-mono text-sm font-bold text-amber-300 tabular-nums whitespace-nowrap">
              {totalGlobalPoints} pts acumulados
            </div>
            <p className="text-[11px] text-violet-100 leading-snug">{globalRank.nextMilestone}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Estrellas totales</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {totalGlobalStars}
            </span>
            <span className="text-sm text-slate-500 tabular-nums">
              / {maxGlobalStars} estrellas
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full bg-violet-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-300"
              style={{ width: `${globalStarsPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Asignaturas activas</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {startedSubjectsCount}
            </span>
            <span className="text-sm text-slate-500">/ 13 materias iniciadas</span>
          </div>
          <p className="mt-2.5 text-xs text-slate-500">
            Progreso guardado automáticamente en este dispositivo.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-violet-100 p-5">
          <div className="text-sm text-slate-500">Banco de repaso</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
              {lenguaProgress.mistakes.length}
            </span>
            <span className="text-sm text-slate-500">
              {lenguaProgress.mistakes.length === 1 ? 'fallo pendiente' : 'fallos pendientes'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'review' })}
            className="mt-2.5 text-xs font-semibold text-violet-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            {lenguaProgress.mistakes.length > 0
              ? 'Repasar fallos ahora →'
              : 'Abrir banco de repaso →'}
          </button>
        </div>
      </section>

      {/* Daily Missions & Study Streak + Global 12-Medal Album */}
      <section
        aria-labelledby="misiones-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start"
      >
        {/* Daily Missions + Streak */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-amber-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono font-bold text-amber-700">
                TU RETO DE HOY
              </p>
              <h2
                id="misiones-heading"
                className="font-display text-xl sm:text-2xl font-bold text-slate-900"
              >
                Misiones Diarias y Racha
              </h2>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-center shrink-0">
              <div className="inline-flex items-center gap-1 text-amber-700 font-display text-lg font-bold tabular-nums">
                <Flame className="w-4 h-4 text-amber-600" />
                <span>{dailyEngagement.streakDays}</span>
              </div>
              <div className="text-[11px] font-medium text-amber-900">
                {dailyEngagement.streakDays === 1 ? 'día seguido' : 'días seguidos'}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {dailyMissions.map((m) => {
              const pct = Math.min(100, Math.round((m.current / m.target) * 100));
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 leading-snug">
                      {m.title}
                    </span>
                    <span className="font-mono text-xs font-bold text-violet-700 tabular-nums shrink-0">
                      {m.current}/{m.target}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        m.completed ? 'bg-emerald-500' : 'bg-violet-600'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className="text-xs text-slate-500">
                      Recompensa: +{m.rewardPoints} pts
                    </span>
                    {m.claimed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Reclamada</span>
                      </span>
                    ) : m.completed ? (
                      <button
                        type="button"
                        onClick={() => onClaimMission(m.id, m.rewardPoints)}
                        className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        Reclamar +{m.rewardPoints} pts
                      </button>
                    ) : (
                      <span className="text-xs font-medium text-slate-400">En marcha</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-1 flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <strong>13/13 asignaturas verificadas</strong> con el Decreto 77/2023 (BOPV Euskadi).
            </span>
          </div>
        </div>

        {/* 12 Global 1º ESO Achievements Album */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-violet-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-mono font-bold text-violet-700">
                ÁLBUM GLOBAL DE 1º ESO
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                12 Medallas de Todas las Asignaturas
              </h2>
            </div>
            <span className="font-mono text-xs sm:text-sm font-bold text-violet-800 tabular-nums">
              {unlockedAchievementsCount}/{globalAchievements.length} desbloqueadas
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {globalAchievements.map((medal) => (
              <div
                key={medal.id}
                className={`rounded-2xl border p-3 flex flex-col justify-between gap-1.5 transition-colors ${
                  medal.unlocked
                    ? 'bg-violet-50/70 border-violet-300'
                    : 'bg-slate-50/70 border-slate-200 opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      medal.unlocked ? 'text-violet-700' : 'text-slate-500'
                    }`}
                  >
                    {medal.category}
                  </span>
                  {medal.unlocked ? (
                    <Award className="w-4 h-4 text-amber-500 shrink-0" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                </div>
                <div className="font-display text-sm font-bold text-slate-900 leading-snug">
                  {medal.title}
                </div>
                <p className="text-xs text-slate-600 leading-snug">{medal.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Ways to Learn Methodology Strip (3x2 Balanced Grid) */}
      <section aria-labelledby="metodos-heading" className="space-y-5">
        <div className="border-b border-violet-100 pb-3">
          <h2
            id="metodos-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-slate-900"
          >
            Aprende cada asignatura de 6 formas visuales y prácticas
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Una imagen y un experimento explican mejor que un bloque de texto: alterna entre mapas
            mentales, laboratorios, tarjetas, juegos y tests oficiales.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {LEARNING_MODES.map((mode, idx) => {
            const stepNum = (idx + 1) as 1 | 2 | 3 | 4 | 5 | 6;
            return (
              <div
                key={mode.title}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-3"
              >
                <TeachingStepThumb step={stepNum} />
                <div className="font-display font-bold text-base text-slate-900 leading-snug">
                  {mode.title}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{mode.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="pt-4 border-t border-violet-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-slate-500">
        <span>
          Plataforma Oficial 1º ESO · Euskadi (Decreto 77/2023) · 13 materias · Progreso local
        </span>
        {totalGlobalStars > 0 || totalGlobalPoints > 0 ? (
          <button
            type="button"
            onClick={onResetAllProgress}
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
