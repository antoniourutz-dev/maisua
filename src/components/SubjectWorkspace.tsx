import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  Flame,
  Heart,
  HelpCircle,
  Languages,
  Layers,
  Puzzle,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import type {
  NonLenguaSubjectId,
  SubjectAccent,
  SubjectCourseContent,
  SubjectId,
  SubjectLanguage,
  SubjectProgressRecord,
  SubjectTabId,
  VisualMatchPair,
} from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { CURRICULUM_COVERAGE_BY_SUBJECT } from '../data/curriculumCoverage';
import { MATEMATICAS_CONTENT, SCIENCE_CONTENT } from '../data/subjectMathAndScience';
import { EUSKARA_CONTENT, NATUR_ZIENTZIAK_CONTENT } from '../data/subjectEuskaraAndNatur';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../data/subjectEnglishAndFrench';
import { GEOGRAFIA_HISTORIA_CONTENT, VALORES_ETICOS_CONTENT } from '../data/subjectGeografiaAndValores';
import { EDUCACION_FISICA_CONTENT, PLASTICA_CONTENT } from '../data/subjectEfAndPlastica';
import { MUSICA_CONTENT, TECNOLOGIA_CONTENT } from '../data/subjectMusicaAndTecnologia';
import { SUBJECT_VISUAL_BUNDLES } from '../data/subjectVisualExtras';
import { calculateSubjectStars } from '../utils/subjectsEngine';
import { calculateExamGrade } from '../utils/courseEngine';
import { calculateRoundPoints, getStreakMultiplier } from '../utils/gamesEngine';
import { getImmersionStrings, getLocalizedEuskadiGrade } from '../utils/i18nImmersion';
import { SubjectVisualLabs } from './SubjectVisualLabs';
import { SubjectMindMap } from './SubjectMindMap';
import { SubjectLessonReader } from './SubjectLessonReader';
import { SubjectSwitcherPopover } from './SubjectSwitcherPopover';
import { LessonSvgDiagram } from './LessonSvgDiagrams';
import { FlashcardMasteryRing, PracticeTrailSvg } from './TeachingStepGraphics';

interface SubjectWorkspaceProps {
  subjectId: NonLenguaSubjectId;
  activeTab: SubjectTabId;
  record: SubjectProgressRecord;
  onSelectSubject: (id: SubjectId) => void;
  onSelectTab: (tab: SubjectTabId) => void;
  onBackToHub: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onMasterFlashcard: (subjectId: NonLenguaSubjectId, cardId: string) => void;
  onCompletePractice: (subjectId: NonLenguaSubjectId, practiceId: string) => void;
  onFinishQuiz: (subjectId: NonLenguaSubjectId, gradeOver10: number, correctCount: number) => void;
  onFinishQuickChallenge: (subjectId: NonLenguaSubjectId, score: number) => void;
}

const CONTENT_BY_SUBJECT: Record<NonLenguaSubjectId, SubjectCourseContent> = {
  matematicas: MATEMATICAS_CONTENT,
  euskara: EUSKARA_CONTENT,
  'natur-zientziak': NATUR_ZIENTZIAK_CONTENT,
  science: SCIENCE_CONTENT,
  english: ENGLISH_CONTENT,
  francais: FRANCAIS_CONTENT,
  'geografia-historia': GEOGRAFIA_HISTORIA_CONTENT,
  'valores-eticos': VALORES_ETICOS_CONTENT,
  'educacion-fisica': EDUCACION_FISICA_CONTENT,
  plastica: PLASTICA_CONTENT,
  musica: MUSICA_CONTENT,
  tecnologia: TECNOLOGIA_CONTENT,
};

const ACCENT_STYLES: Record<
  SubjectAccent,
  {
    topStrip: string;
    text: string;
    activeTab: string;
    primaryBtn: string;
    softBg: string;
    tipBox: string;
    tipText: string;
  }
> = {
  violet: {
    topStrip: 'bg-violet-600',
    text: 'text-violet-700',
    activeTab: 'bg-violet-700 text-white',
    primaryBtn: 'bg-violet-700 hover:bg-violet-800',
    softBg: 'bg-violet-50',
    tipBox: 'bg-violet-50/80 border-violet-200',
    tipText: 'text-violet-950',
  },
  indigo: {
    topStrip: 'bg-indigo-600',
    text: 'text-indigo-700',
    activeTab: 'bg-indigo-700 text-white',
    primaryBtn: 'bg-indigo-700 hover:bg-indigo-800',
    softBg: 'bg-indigo-50',
    tipBox: 'bg-indigo-50/80 border-indigo-200',
    tipText: 'text-indigo-950',
  },
  emerald: {
    topStrip: 'bg-emerald-600',
    text: 'text-emerald-700',
    activeTab: 'bg-emerald-700 text-white',
    primaryBtn: 'bg-emerald-700 hover:bg-emerald-800',
    softBg: 'bg-emerald-50',
    tipBox: 'bg-emerald-50/80 border-emerald-200',
    tipText: 'text-emerald-950',
  },
  teal: {
    topStrip: 'bg-teal-600',
    text: 'text-teal-700',
    activeTab: 'bg-teal-700 text-white',
    primaryBtn: 'bg-teal-700 hover:bg-teal-800',
    softBg: 'bg-teal-50',
    tipBox: 'bg-teal-50/80 border-teal-200',
    tipText: 'text-teal-950',
  },
  sky: {
    topStrip: 'bg-sky-600',
    text: 'text-sky-700',
    activeTab: 'bg-sky-700 text-white',
    primaryBtn: 'bg-sky-700 hover:bg-sky-800',
    softBg: 'bg-sky-50',
    tipBox: 'bg-sky-50/80 border-sky-200',
    tipText: 'text-sky-950',
  },
  rose: {
    topStrip: 'bg-rose-600',
    text: 'text-rose-700',
    activeTab: 'bg-rose-600 text-white',
    primaryBtn: 'bg-rose-600 hover:bg-rose-700',
    softBg: 'bg-rose-50',
    tipBox: 'bg-rose-50/80 border-rose-200',
    tipText: 'text-rose-950',
  },
  amber: {
    topStrip: 'bg-amber-500',
    text: 'text-amber-700',
    activeTab: 'bg-amber-600 text-white',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700',
    softBg: 'bg-amber-50',
    tipBox: 'bg-amber-50/80 border-amber-200',
    tipText: 'text-amber-950',
  },
};

const TAB_ORDER: SubjectTabId[] = [
  'teoria',
  'mapa-mental',
  'laboratorio',
  'flashcards',
  'practica',
  'reto',
];

export function SubjectWorkspace({
  subjectId,
  activeTab,
  record,
  onSelectSubject,
  onSelectTab,
  onBackToHub,
  onOpenSearch,
  onMasterFlashcard,
  onCompletePractice,
  onFinishQuiz,
  onFinishQuickChallenge,
}: SubjectWorkspaceProps) {
  // Default false for true full-language immersion in Euskera, English, and Français!
  const [showSpanishHelper, setShowSpanishHelper] = useState(false);
  const [showCurriculum, setShowCurriculum] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const meta = ALL_SUBJECTS_CATALOG.find((s) => s.id === subjectId)!;
  const content = CONTENT_BY_SUBJECT[subjectId];
  const visualBundle = SUBJECT_VISUAL_BUNDLES[subjectId];
  const coverage = CURRICULUM_COVERAGE_BY_SUBJECT[subjectId];
  const style = ACCENT_STYLES[meta.accent];
  const stars = calculateSubjectStars(record);
  const t = getImmersionStrings(content.language);

  const tabIdx = TAB_ORDER.indexOf(activeTab);
  const nextTabId = tabIdx < TAB_ORDER.length - 1 ? TAB_ORDER[tabIdx + 1] : null;
  const prevTabId = tabIdx > 0 ? TAB_ORDER[tabIdx - 1] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-9 space-y-6 sm:space-y-8">
      {/* Top Switcher Bar (Zero Horizontal Scroll) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap min-h-[40px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.allSubjectsShort}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenSearch()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-200 bg-white text-xs font-semibold text-violet-700 hover:bg-violet-50 whitespace-nowrap min-h-[40px]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{t.searchTopic}</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-500 hidden lg:inline">
            {t.decreeRibbon}
          </span>
          <SubjectSwitcherPopover
            currentSubjectId={subjectId}
            language={content.language}
            onSelectSubject={(id) => {
              setImgFailed(false);
              onSelectSubject(id);
            }}
          />
        </div>
      </div>

      {/* Illustrated Subject Header */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className={`h-1.5 w-full ${style.topStrip}`} aria-hidden="true" />
        <div className="p-5 sm:p-8 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center">
            <div className="lg:col-span-8 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
                  <span className={`font-bold ${style.text}`}>{meta.languageLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.curriculumTag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {record.bestQuizGrade !== null
                      ? `${t.bestTestPrefix}: ${record.bestQuizGrade.toFixed(1)}/10`
                      : t.testPending}
                  </span>
                </div>

                <div
                  className="flex items-center gap-1 shrink-0"
                  aria-label={t.starsAria(stars, meta.title)}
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
              </div>

              <div>
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
                  {meta.title}
                </h1>
                {content.language === 'castellano' &&
                  meta.basqueName.toLowerCase() !== meta.title.toLowerCase() && (
                    <p className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">
                      {t.officialBasqueNameLabel}{' '}
                      <strong className="text-slate-700">{meta.basqueName}</strong>
                    </p>
                  )}
              </div>

              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
                {meta.subtitle}
              </p>

              {/* Immersion Support + Official Decree Coverage Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {content.supportsSpanishHelper && (
                  <button
                    type="button"
                    onClick={() => setShowSpanishHelper((v) => !v)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                      showSpanishHelper
                        ? 'bg-violet-50 border-violet-200 text-violet-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Languages className="w-4 h-4 shrink-0" />
                    <span>
                      {content.helperToggleLabel ?? t.helperToggleDefault}:{' '}
                      {showSpanishHelper ? t.helperOn : t.helperOff}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  aria-expanded={showCurriculum}
                  onClick={() => setShowCurriculum((v) => !v)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-emerald-300 bg-emerald-50/90 text-xs sm:text-sm font-bold text-emerald-900 hover:bg-emerald-100/80 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{showCurriculum ? t.curriculumBtnHide : t.curriculumBtnShow}</span>
                  {showCurriculum ? (
                    <ChevronUp className="w-4 h-4 text-emerald-700 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-emerald-700 shrink-0" />
                  )}
                </button>
              </div>
            </div>

            {!imgFailed && (
              <div
                className={`lg:col-span-4 rounded-2xl overflow-hidden border border-slate-200/80 aspect-[16/9] lg:aspect-[4/3] ${style.softBg}`}
              >
                <img
                  src={meta.illustration}
                  alt={meta.illustrationAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Collapsible Official Decree 77/2023 Verification Panel */}
          {showCurriculum && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-display font-bold text-base text-emerald-950">
                  {coverage.blocksTitle}
                </div>
                <span className="font-mono text-xs font-semibold text-emerald-800">
                  {coverage.decreeRef}
                </span>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-emerald-950">
                {coverage.blocks.map((block, i) => (
                  <li key={i} className="flex items-start gap-2 bg-white/80 rounded-xl p-3 border border-emerald-200/70">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{block}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs font-medium text-emerald-900">{coverage.verifiedNote}</p>
            </div>
          )}

          {/* 6 Learning Modes Tabs (Zero-Scroll Responsive Grid) */}
          <div
            role="tablist"
            aria-label={t.tabsAria(meta.title)}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-3 border-t border-slate-100"
          >
            {TAB_ORDER.map((tabId) => {
              const tabCopy = t.tabs[tabId];
              const active = tabId === activeTab;
              const visited = record.visitedTabs.includes(tabId);
              return (
                <button
                  key={tabId}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => onSelectTab(tabId)}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-1.5 text-center leading-tight min-h-[44px] ${
                    active
                      ? style.activeTab
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span className="hidden xl:inline">{tabCopy.label}</span>
                  <span className="xl:hidden">{tabCopy.shortLabel}</span>
                  {visited && !active && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Mode Content */}
      <div role="tabpanel">
        {activeTab === 'mapa-mental' && (
          <SubjectMindMap
            key={subjectId}
            bundle={visualBundle}
            language={content.language}
            topicIds={content.topics.map((tp) => tp.id)}
            onGoToLab={() => onSelectTab('laboratorio')}
            onGoToGames={() => onSelectTab('reto')}
          />
        )}

        {activeTab === 'laboratorio' && (
          <SubjectVisualLabs
            subjectId={subjectId}
            language={content.language}
            showSpanishHelper={showSpanishHelper}
            onGoToTheory={() => onSelectTab('teoria')}
            onGoToPractice={() => onSelectTab('practica')}
          />
        )}

        {activeTab === 'teoria' && (
          <SubjectLessonReader
            key={subjectId}
            topics={content.topics}
            language={content.language}
            accent={meta.accent}
            showSpanishHelper={showSpanishHelper}
            onGoToMindMap={() => onSelectTab('mapa-mental')}
            onGoToPractice={() => onSelectTab('practica')}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsDeck
            key={subjectId}
            subjectId={subjectId}
            language={content.language}
            accent={meta.accent}
            topicIds={content.topics.map((tp) => tp.id)}
            cards={content.flashcards}
            masteredIds={record.masteredFlashcardIds}
            accentBtn={style.primaryBtn}
            accentText={style.text}
            onMaster={onMasterFlashcard}
          />
        )}

        {activeTab === 'practica' && (
          <GuidedPracticeRunner
            key={subjectId}
            subjectId={subjectId}
            language={content.language}
            accent={meta.accent}
            topicIds={content.topics.map((tp) => tp.id)}
            questions={content.practices}
            completedIds={record.completedPracticeIds}
            accentBtn={style.primaryBtn}
            accentText={style.text}
            onComplete={onCompletePractice}
          />
        )}

        {activeTab === 'reto' && (
          <SubjectChallengeAndQuiz
            key={subjectId}
            subjectId={subjectId}
            subjectTitle={meta.title}
            language={content.language}
            quickRounds={content.quickRounds}
            quizQuestions={content.quiz}
            matchTitle={visualBundle.matchGameTitle}
            matchSubtitle={visualBundle.matchGameSubtitle}
            matchPairs={visualBundle.matchPairs}
            bestQuizGrade={record.bestQuizGrade}
            bestQuickScore={record.bestQuickScore}
            accentBtn={style.primaryBtn}
            accentText={style.text}
            onFinishQuiz={onFinishQuiz}
            onFinishQuick={onFinishQuickChallenge}
          />
        )}
      </div>

      {/* Bottom Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-violet-100">
        <button
          type="button"
          onClick={prevTabId ? () => onSelectTab(prevTabId) : onBackToHub}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{prevTabId ? t.tabs[prevTabId].shortLabel : t.allSubjectsLong}</span>
        </button>

        {nextTabId ? (
          <button
            type="button"
            onClick={() => onSelectTab(nextTabId)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors min-h-[44px] ${style.primaryBtn}`}
          >
            <span>
              {t.nextPrefix} {t.tabs[nextTabId].label}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 min-h-[44px]"
          >
            <span>{t.backToAllSubjects}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

const VISUAL_HELP_BTN: Record<SubjectLanguage, { show: string; hide: string }> = {
  castellano: { show: 'Ver esquema visual de apoyo', hide: 'Ocultar esquema visual' },
  euskera: { show: 'Ikusi laguntza-eskema bisuala', hide: 'Ezkutatu eskema bisuala' },
  english: { show: 'Show visual diagram helper', hide: 'Hide visual diagram' },
  francais: { show: 'Voir le schéma visuel d’aide', hide: 'Masquer le schéma visuel' },
};

/* ============================================================
   FLASHCARDS ACTIVE-RECALL DECK
   ============================================================ */
function FlashcardsDeck({
  subjectId,
  language,
  accent,
  topicIds,
  cards,
  masteredIds,
  accentBtn,
  accentText,
  onMaster,
}: {
  subjectId: NonLenguaSubjectId;
  language: SubjectLanguage;
  accent: SubjectAccent;
  topicIds: string[];
  cards: SubjectCourseContent['flashcards'];
  masteredIds: string[];
  accentBtn: string;
  accentText: string;
  onMaster: (subjectId: NonLenguaSubjectId, cardId: string) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showDiagram, setShowDiagram] = useState(false);
  const t = getImmersionStrings(language);
  const vBtn = VISUAL_HELP_BTN[language];

  const card = cards[idx];
  const isMastered = masteredIds.includes(card.id);
  const helperTopicId = topicIds[idx % Math.max(1, topicIds.length)];

  const goTo = (nextIdx: number) => {
    setIdx((nextIdx + cards.length) % cards.length);
    setFlipped(false);
    setShowHint(false);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${accentText}`}>
            <Layers className="w-4 h-4" />
            <span>{t.flashcardsKicker}</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            {t.flashcardsHeading}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <FlashcardMasteryRing
            mastered={masteredIds.length}
            total={cards.length}
            accent={accent}
          />
          <span className="text-sm font-semibold text-slate-600 tabular-nums">
            {t.masteredLabel} {masteredIds.length}/{cards.length}
          </span>
        </div>
      </div>

      {/* Card Stage */}
      <div className="rounded-3xl border-2 border-violet-200 bg-gradient-to-br from-violet-50/60 via-white to-slate-50 p-6 sm:p-10 text-center space-y-5 min-h-[240px] flex flex-col items-center justify-center">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-slate-500">
          <span>{t.cardCounter(idx + 1, cards.length)}</span>
          <span aria-hidden="true">·</span>
          <span className={`font-semibold ${accentText}`}>{card.category}</span>
          {isMastered && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold">{t.masteredBadge}</span>
            </>
          )}
        </div>

        <p className="font-display text-xl sm:text-3xl font-bold text-slate-900 max-w-2xl leading-snug">
          {card.front}
        </p>

        {showHint && !flipped && (
          <p className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
            {t.hintPrefix} {card.hint}
          </p>
        )}

        {flipped ? (
          <div className="w-full max-w-2xl rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-left space-y-1">
            <div className="text-xs font-bold text-emerald-800">{t.correctAnswerLabel}</div>
            <p className="text-base sm:text-lg font-semibold text-emerald-950">{card.back}</p>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{showHint ? t.hideHint : t.showHint}</span>
            </button>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold min-h-[44px] ${accentBtn}`}
            >
              <Eye className="w-4 h-4" />
              <span>{t.flipCard}</span>
            </button>
          </div>
        )}
      </div>

      {/* Optional Visual Diagram Helper for Active Recall */}
      {helperTopicId && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowDiagram((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-violet-700 hover:text-violet-900"
          >
            <Layers className="w-4 h-4" />
            <span>{showDiagram ? vBtn.hide : vBtn.show}</span>
          </button>
          {showDiagram && (
            <div className="max-w-2xl rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
              <LessonSvgDiagram topicId={helperTopicId} />
            </div>
          )}
        </div>
      )}

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(idx - 1)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.previous}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {flipped && (
            <button
              type="button"
              onClick={() => {
                onMaster(subjectId, card.id);
                goTo(idx + 1);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 min-h-[44px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.iKnowItBtn}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => goTo(idx + 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]"
          >
            <span>{t.next}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   GUIDED PRACTICE RUNNER
   ============================================================ */
function GuidedPracticeRunner({
  subjectId,
  language,
  accent,
  topicIds,
  questions,
  completedIds,
  accentBtn,
  accentText,
  onComplete,
}: {
  subjectId: NonLenguaSubjectId;
  language: SubjectLanguage;
  accent: SubjectAccent;
  topicIds: string[];
  questions: SubjectCourseContent['practices'];
  completedIds: string[];
  accentBtn: string;
  accentText: string;
  onComplete: (subjectId: NonLenguaSubjectId, practiceId: string) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showVisualHelp, setShowVisualHelp] = useState(false);
  const t = getImmersionStrings(language);
  const vBtn = VISUAL_HELP_BTN[language];

  const q = questions[idx];
  const isCorrect = selected === q.correctIndex;
  const completedIndices = questions
    .map((item, i) => (completedIds.includes(item.id) ? i : -1))
    .filter((i) => i >= 0);
  const helperTopicId = topicIds[idx % Math.max(1, topicIds.length)];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      onComplete(subjectId, q.id);
    }
  };

  const handleSwitch = (nextIdx: number) => {
    setIdx(nextIdx);
    setSelected(null);
    setShowHint(false);
    setShowVisualHelp(false);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6">
      <PracticeTrailSvg
        total={questions.length}
        currentIndex={idx}
        completedIndices={completedIndices}
        accent={accent}
        onSelect={handleSwitch}
      />

      <div>
        <div className={`text-xs font-mono font-bold ${accentText}`}>
          {t.practiceCounter(idx + 1, questions.length, q.topicTitle)}
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
          {q.prompt}
        </h2>
      </div>

      {selected === null && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-800 hover:underline"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{showHint ? t.hideHint : t.needHintBtn}</span>
            </button>
            {helperTopicId && (
              <button
                type="button"
                onClick={() => setShowVisualHelp((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-violet-700 hover:underline"
              >
                <Layers className="w-4 h-4" />
                <span>{showVisualHelp ? vBtn.hide : vBtn.show}</span>
              </button>
            )}
          </div>
          {showHint && (
            <p className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-sm text-amber-950">
              {q.hint}
            </p>
          )}
          {showVisualHelp && helperTopicId && (
            <div className="max-w-2xl rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
              <LessonSvgDiagram topicId={helperTopicId} />
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map((opt, optIdx) => {
          let cls =
            'border-slate-200 bg-slate-50/70 text-slate-900 hover:border-violet-300 hover:bg-violet-50/50';
          if (selected !== null) {
            if (optIdx === q.correctIndex) {
              cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
            } else if (optIdx === selected) {
              cls = 'border-rose-500 bg-rose-50 text-rose-950';
            } else {
              cls = 'border-slate-200 bg-slate-50 text-slate-400';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleSelect(optIdx)}
              className={`text-left p-4 rounded-xl border-2 text-sm sm:text-base font-semibold transition-colors min-h-[52px] ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div
          className={`rounded-2xl border p-5 space-y-2 ${
            isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>{t.practiceCorrect}</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-rose-600" />
                <span>{t.practiceWrong}</span>
              </>
            )}
          </div>
          <p className="text-sm sm:text-base">{q.explanation}</p>
          <div className="pt-2 flex flex-wrap gap-2">
            {!isCorrect && (
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-rose-300 text-sm font-semibold text-rose-800 hover:bg-rose-100"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.retryBtn}</span>
              </button>
            )}
            {idx < questions.length - 1 && (
              <button
                type="button"
                onClick={() => handleSwitch(idx + 1)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold ${accentBtn}`}
              >
                <span>{t.nextExerciseBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================================================
   MODE 6: VISUAL MATCH PAIRS + LIGHTNING CHALLENGE + MINI-QUIZ /10
   ============================================================ */
function SubjectChallengeAndQuiz({
  subjectId,
  subjectTitle,
  language,
  quickRounds,
  quizQuestions,
  matchTitle,
  matchSubtitle,
  matchPairs,
  bestQuizGrade,
  bestQuickScore,
  accentBtn,
  accentText,
  onFinishQuiz,
  onFinishQuick,
}: {
  subjectId: NonLenguaSubjectId;
  subjectTitle: string;
  language: SubjectLanguage;
  quickRounds: SubjectCourseContent['quickRounds'];
  quizQuestions: SubjectCourseContent['quiz'];
  matchTitle: string;
  matchSubtitle: string;
  matchPairs: VisualMatchPair[];
  bestQuizGrade: number | null;
  bestQuickScore: number;
  accentBtn: string;
  accentText: string;
  onFinishQuiz: (subjectId: NonLenguaSubjectId, gradeOver10: number, correctCount: number) => void;
  onFinishQuick: (subjectId: NonLenguaSubjectId, score: number) => void;
}) {
  const [mode, setMode] = useState<'parejas' | 'reto' | 'test'>('parejas');
  const t = getImmersionStrings(language);

  // Visual Match-Pairs Game state
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchScore, setMatchScore] = useState(0);
  const [matchFeedback, setMatchFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const rightOrder = useMemo(() => {
    const copy = [...matchPairs];
    return copy.sort((a, b) => a.rightMatch.localeCompare(b.rightMatch));
  }, [matchPairs]);

  // Lightning Challenge state
  const [rIdx, setRIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [rFeedback, setRFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [rDone, setRDone] = useState(false);

  // Test /10 state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const handlePickRight = (rightPair: VisualMatchPair) => {
    if (!selectedLeftId || matchedIds.includes(rightPair.id)) return;
    if (selectedLeftId === rightPair.id) {
      const nextMatched = [...matchedIds, rightPair.id];
      const nextScore = matchScore + 30;
      setMatchedIds(nextMatched);
      setMatchScore(nextScore);
      setSelectedLeftId(null);
      setMatchFeedback({
        ok: true,
        text: t.pairCorrectFeedback(rightPair.explanation),
      });
      if (nextMatched.length === matchPairs.length) {
        onFinishQuick(subjectId, nextScore);
      }
    } else {
      setMatchFeedback({
        ok: false,
        text: t.pairWrongFeedback,
      });
    }
  };

  const resetMatchGame = () => {
    setSelectedLeftId(null);
    setMatchedIds([]);
    setMatchScore(0);
    setMatchFeedback(null);
  };

  const currentRound = quickRounds[rIdx];

  const handleQuickAnswer = (pickedTrue: boolean) => {
    if (rFeedback) return;
    const ok = pickedTrue === currentRound.isTrue;
    if (ok) {
      const nextStreak = streak + 1;
      const pts = calculateRoundPoints(25, nextStreak);
      setStreak(nextStreak);
      setScore((s) => s + pts);
      setRFeedback({ ok: true, text: `+${pts} pts · ${currentRound.explanation}` });
    } else {
      setLives((l) => Math.max(0, l - 1));
      setStreak(0);
      setRFeedback({ ok: false, text: currentRound.explanation });
    }
  };

  const handleQuickNext = () => {
    if (lives <= 0 || rIdx + 1 >= quickRounds.length) {
      setRDone(true);
      onFinishQuick(subjectId, score);
    } else {
      setRIdx((i) => i + 1);
      setRFeedback(null);
    }
  };

  const restartQuick = () => {
    setRIdx(0);
    setLives(3);
    setStreak(0);
    setScore(0);
    setRFeedback(null);
    setRDone(false);
  };

  const answeredCount = Object.keys(answers).length;
  const correctQuizCount = quizQuestions.filter((q) => answers[q.id] === q.correctIndex).length;
  const gradeOver10 = calculateExamGrade(correctQuizCount, quizQuestions.length);
  const localizedGrade = getLocalizedEuskadiGrade(language, gradeOver10);

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    onFinishQuiz(subjectId, gradeOver10, correctQuizCount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap p-1 bg-violet-100/70 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => setMode('parejas')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === 'parejas' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.modePairs}
          </button>
          <button
            type="button"
            onClick={() => setMode('reto')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === 'reto' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.modeLightning}
          </button>
          <button
            type="button"
            onClick={() => setMode('test')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === 'test' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            {t.modeExam}
          </button>
        </div>

        <div className="text-xs sm:text-sm text-slate-500 tabular-nums">
          {t.gamesRecordLabel} <strong>{bestQuickScore} pts</strong> · {t.bestGradeLabel}{' '}
          <strong>{bestQuizGrade !== null ? `${bestQuizGrade.toFixed(1)}/10` : '—'}</strong>
        </div>
      </div>

      {mode === 'parejas' && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${accentText}`}>
                <Puzzle className="w-4 h-4" />
                <span>{t.pairsKicker}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">{matchTitle}</h2>
              <p className="text-sm text-slate-600">{matchSubtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-bold text-slate-800 tabular-nums">
                {matchedIds.length}/{matchPairs.length} {t.pairsCountLabel} · {matchScore} pts
              </span>
              <button
                type="button"
                onClick={resetMatchGame}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.restartBtn}</span>
              </button>
            </div>
          </div>

          {matchedIds.length === matchPairs.length ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
              <Sparkles className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="font-display text-2xl font-bold text-emerald-950">
                {t.pairsCompleteTitle(matchScore)}
              </h3>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={resetMatchGame}
                  className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  {t.playAgainBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('reto')}
                  className={`px-4 py-2.5 rounded-xl text-white text-sm font-semibold ${accentBtn}`}
                >
                  {t.goToLightningBtn}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2.5">
                <div className="font-mono text-xs font-bold text-slate-500">{t.pairsStep1}</div>
                {matchPairs.map((pair) => {
                  const matched = matchedIds.includes(pair.id);
                  const active = selectedLeftId === pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={matched}
                      onClick={() => setSelectedLeftId(pair.id)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all min-h-[54px] flex items-center justify-between gap-2 ${
                        matched
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-75'
                          : active
                          ? 'bg-violet-700 border-violet-700 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-900 hover:border-violet-300'
                      }`}
                    >
                      <span className="font-semibold text-sm sm:text-base">{pair.leftTitle}</span>
                      {pair.leftBadge && (
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded-md shrink-0 ${
                            active
                              ? 'bg-white/20 text-white'
                              : matched
                              ? 'bg-emerald-200/70 text-emerald-900'
                              : 'bg-white text-slate-500 border border-slate-200'
                          }`}
                        >
                          {pair.leftBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <div className="font-mono text-xs font-bold text-slate-500">{t.pairsStep2}</div>
                {rightOrder.map((pair) => {
                  const matched = matchedIds.includes(pair.id);
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={matched || !selectedLeftId}
                      onClick={() => handlePickRight(pair)}
                      className={`w-full text-left p-3.5 rounded-xl border-2 transition-all min-h-[54px] flex items-center justify-between gap-2 ${
                        matched
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : selectedLeftId
                          ? 'bg-white border-violet-300 text-slate-900 hover:bg-violet-50 cursor-pointer'
                          : 'bg-white border-slate-200 text-slate-500'
                      }`}
                    >
                      <span className="font-semibold text-sm sm:text-base">{pair.rightMatch}</span>
                      {matched && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {matchFeedback && (
            <div
              className={`rounded-xl border p-3.5 text-sm font-medium ${
                matchFeedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              {matchFeedback.text}
            </div>
          )}
        </section>
      )}

      {mode === 'reto' &&
        (rDone ? (
          <section className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
            <Trophy className="w-12 h-12 text-amber-500 mx-auto" />
            <h2 className="font-display text-3xl font-bold text-slate-900">
              {t.lightningDoneTitle(subjectTitle)}
            </h2>
            <p className="font-mono text-2xl font-bold text-violet-700 tabular-nums">
              {t.pointsEarnedLabel(score)}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={restartQuick}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold ${accentBtn}`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.playAgainBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('test')}
                className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                {t.takeMiniExamBtn}
              </button>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <span className={`font-mono text-sm font-bold ${accentText} tabular-nums`}>
                  {t.roundLabel(rIdx + 1, quickRounds.length)}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-600 tabular-nums">
                  <Flame className="w-4 h-4" />x{getStreakMultiplier(streak)}
                </span>
                <span className="font-mono text-sm font-bold text-slate-800 tabular-nums">
                  {score} pts
                </span>
              </div>
              <div className="flex items-center gap-1" aria-label={t.livesAria(lives)}>
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}
                    className={`w-5 h-5 ${
                      h <= lives ? 'fill-rose-500 text-rose-500' : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center">
              <p className="font-display text-xl sm:text-3xl font-bold text-slate-900 leading-snug">
                «{currentRound.statement}»
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                disabled={rFeedback !== null}
                onClick={() => handleQuickAnswer(true)}
                className="py-4 px-5 rounded-xl bg-emerald-600 text-white font-display text-lg font-bold hover:bg-emerald-700 disabled:opacity-60 transition-colors"
              >
                {t.trueBtn}
              </button>
              <button
                type="button"
                disabled={rFeedback !== null}
                onClick={() => handleQuickAnswer(false)}
                className="py-4 px-5 rounded-xl bg-rose-600 text-white font-display text-lg font-bold hover:bg-rose-700 disabled:opacity-60 transition-colors"
              >
                {t.trapBtn}
              </button>
            </div>

            {rFeedback && (
              <div
                className={`rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  rFeedback.ok
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                <p className="text-sm sm:text-base font-medium">{rFeedback.text}</p>
                <button
                  type="button"
                  onClick={handleQuickNext}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-sm font-semibold shrink-0 ${accentBtn}`}
                >
                  <span>
                    {rIdx + 1 >= quickRounds.length || lives <= 0 ? t.seeScoreBtn : t.next}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        ))}

      {mode === 'test' && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                {t.miniExamTitle(subjectTitle, quizQuestions.length)}
              </h2>
              <p className="text-sm text-slate-600 mt-0.5">{t.miniExamSubtitle}</p>
            </div>
            <span className="font-mono text-sm font-semibold text-slate-600 tabular-nums">
              {t.answeredCount(answeredCount, quizQuestions.length)}
            </span>
          </div>

          {submitted && (
            <div className="rounded-2xl bg-violet-50 border border-violet-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono font-bold text-violet-700">
                  {t.officialGradePrefix} {localizedGrade.label}
                </div>
                <div className="font-display text-3xl font-bold text-slate-900 tabular-nums mt-0.5">
                  {t.gradeLine(gradeOver10.toFixed(1), correctQuizCount, quizQuestions.length)}
                </div>
                <p className="text-sm text-slate-700 mt-1">{localizedGrade.message}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-violet-200 text-sm font-semibold text-violet-800 hover:bg-violet-100 shrink-0"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.repeatTestBtn}</span>
              </button>
            </div>
          )}

          <div className="space-y-5">
            {quizQuestions.map((q, qIdx) => {
              const picked = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 p-4 sm:p-5 space-y-3 bg-slate-50/40"
                >
                  <div className="font-semibold text-base text-slate-900">
                    {qIdx + 1}. {q.prompt}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      let cls = 'bg-white border-slate-200 text-slate-800 hover:border-violet-300';
                      if (!submitted && picked === optIdx) {
                        cls = 'bg-violet-50 border-violet-600 text-violet-950';
                      } else if (submitted) {
                        if (optIdx === q.correctIndex) {
                          cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                        } else if (picked === optIdx) {
                          cls = 'bg-rose-50 border-rose-500 text-rose-950';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`text-left px-4 py-3 rounded-xl border-2 text-sm font-medium transition-colors min-h-[48px] ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs sm:text-sm text-slate-600 pt-1">{q.explanation}</p>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={answeredCount < quizQuestions.length}
                onClick={handleSubmitQuiz}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-50 transition-colors min-h-[46px] ${accentBtn}`}
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.submitExamBtn}</span>
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
