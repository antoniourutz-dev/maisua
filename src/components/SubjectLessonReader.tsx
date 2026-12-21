import { useOptionOrder } from '../utils/useOptionOrder';
import { OralPractice, ReadLine } from '../oral/OralPractice';
import { useVoice } from '../oral/useVoice';
import { topicFor } from '../oral/course';
import { TrailLink } from '../expedition/Entry';
import { lessons as trailLessons, skills } from '../expedition/path';
import { LessonTools, useLearning } from './Learning';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Lightbulb,
  ListChecks,
  Sparkles,
  Table2,
  Target,
  XCircle,
} from 'lucide-react';
import type { SubjectAccent, SubjectLanguage, SubjectTopic } from '../types/subjects';
import { lessonById } from '../utils/learning';
import { getLessonEnrichment } from '../data/subjectLessonsIndex';
import { getImmersionStrings } from '../utils/i18nImmersion';
import { NaturEcosystemExperiment } from './NaturEcosystemExperiment';
import { LessonVisualShowcase } from './LessonVisualShowcase';
import { LessonInteractiveSimulator } from './LessonInteractiveSimulator';
import { ExamTrapVisualCard, WorkedExampleFlowGraphic } from './TeachingStepGraphics';

interface SubjectLessonReaderProps {
  initialTopic?: string;
  topics: SubjectTopic[];
  language: SubjectLanguage;
  accent: SubjectAccent;
  showSpanishHelper: boolean;
  onGoToMindMap: () => void;
  onGoToPractice: () => void;
}

const ACCENT_CLASSES: Record<
  SubjectAccent,
  {
    activeBtn: string;
    text: string;
    softBg: string;
    softBorder: string;
    tableHead: string;
    stepBadge: string;
    primaryBtn: string;
  }
> = {
  violet: {
    activeBtn: 'bg-violet-700 text-white border-violet-700',
    text: 'text-violet-700',
    softBg: 'bg-violet-50/75',
    softBorder: 'border-violet-200',
    tableHead: 'bg-violet-50 text-violet-950',
    stepBadge: 'bg-violet-700 text-white',
    primaryBtn: 'bg-violet-700 hover:bg-violet-800',
  },
  indigo: {
    activeBtn: 'bg-indigo-700 text-white border-indigo-700',
    text: 'text-indigo-700',
    softBg: 'bg-indigo-50/75',
    softBorder: 'border-indigo-200',
    tableHead: 'bg-indigo-50 text-indigo-950',
    stepBadge: 'bg-indigo-700 text-white',
    primaryBtn: 'bg-indigo-700 hover:bg-indigo-800',
  },
  emerald: {
    activeBtn: 'bg-emerald-700 text-white border-emerald-700',
    text: 'text-emerald-700',
    softBg: 'bg-emerald-50/75',
    softBorder: 'border-emerald-200',
    tableHead: 'bg-emerald-50 text-emerald-950',
    stepBadge: 'bg-emerald-700 text-white',
    primaryBtn: 'bg-emerald-700 hover:bg-emerald-800',
  },
  teal: {
    activeBtn: 'bg-teal-700 text-white border-teal-700',
    text: 'text-teal-700',
    softBg: 'bg-teal-50/75',
    softBorder: 'border-teal-200',
    tableHead: 'bg-teal-50 text-teal-950',
    stepBadge: 'bg-teal-700 text-white',
    primaryBtn: 'bg-teal-700 hover:bg-teal-800',
  },
  sky: {
    activeBtn: 'bg-sky-700 text-white border-sky-700',
    text: 'text-sky-700',
    softBg: 'bg-sky-50/75',
    softBorder: 'border-sky-200',
    tableHead: 'bg-sky-50 text-sky-950',
    stepBadge: 'bg-sky-700 text-white',
    primaryBtn: 'bg-sky-700 hover:bg-sky-800',
  },
  rose: {
    activeBtn: 'bg-rose-600 text-white border-rose-600',
    text: 'text-rose-700',
    softBg: 'bg-rose-50/75',
    softBorder: 'border-rose-200',
    tableHead: 'bg-rose-50 text-rose-950',
    stepBadge: 'bg-rose-600 text-white',
    primaryBtn: 'bg-rose-600 hover:bg-rose-700',
  },
  amber: {
    activeBtn: 'bg-amber-600 text-white border-amber-600',
    text: 'text-amber-700',
    softBg: 'bg-amber-50/75',
    softBorder: 'border-amber-200',
    tableHead: 'bg-amber-50 text-amber-950',
    stepBadge: 'bg-amber-600 text-white',
    primaryBtn: 'bg-amber-600 hover:bg-amber-700',
  },
};

export function SubjectLessonReader({
  initialTopic,
  topics,
  language,
  accent,
  showSpanishHelper,
  onGoToMindMap,
  onGoToPractice,
}: SubjectLessonReaderProps) {
  useEffect(() => {
    if (initialTopic) document.getElementById('lesson-tools')?.scrollIntoView();
  }, [initialTopic]);
  const { answer, state, go } = useLearning();
  const selectedIdx = Math.max(
    0,
    topics.findIndex((t) => t.id === initialTopic),
  );
  const quickAnswers = Object.fromEntries(
    topics.map((t) => [t.id, state.results['check/' + t.id]?.picked]),
  );
  const checkOrder = useOptionOrder(topics.map((topic) => getLessonEnrichment(topic.id)?.quickCheck ?? { options: [], correctIndex: -1 }));
  const t = getImmersionStrings(language);
  const palette = ACCENT_CLASSES[accent];

  const safeIdx = Math.min(selectedIdx, Math.max(0, topics.length - 1));
  const topic = topics[safeIdx];
  const enrichment = getLessonEnrichment(topic.id);
  const oral = topicFor(topic.id);
  const voice = useVoice(topic.id, state.language, oral?.locale);
  const [retry, again] = useState(false);
  const [steps, show] = useState(0);
  useEffect(() => {
    again(false);
    show(0);
  }, [topic.id]);
  const pickedOption = retry ? undefined : quickAnswers[topic.id];
  const hasAnsweredCheck = pickedOption !== undefined;
  const checkCorrect =
    enrichment !== undefined && pickedOption === enrichment.quickCheck.correctIndex;

  const switchLesson = (nextIdx: number) => {
    const next = lessonById.get(topics[nextIdx]?.id);
    if (next && nextIdx !== selectedIdx) go(next.view);
  };

  return (
    <div className="space-y-6">
      <LessonTools key={topic.id} id={topic.id} />
      <nav
        aria-label={t.lessonSelectAria}
        data-count={topics.length}
        className="bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-4 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500">
          <span className={`font-bold ${palette.text}`}>
            {t.lessonCounterLabel(safeIdx + 1, topics.length)}
          </span>
          <span className="tabular-nums">
            {
              topics.filter((tp) => {
                const en = getLessonEnrichment(tp.id);
                return en && quickAnswers[tp.id] === en.quickCheck.correctIndex;
              }).length
            }
            /{topics.length} ✓
          </span>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-2 ${
            topics.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          }`}
        >
          {topics.map((item, idx) => {
            const active = idx === safeIdx;
            const itemEnrich = getLessonEnrichment(item.id);
            const itemDone =
              itemEnrich !== undefined &&
              quickAnswers[item.id] === itemEnrich.quickCheck.correctIndex;

            return (
              <button
                key={item.id}
                title={item.title}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => switchLesson(idx)}
                className={`text-left rounded-xl border px-3.5 py-2.5 transition-colors flex items-start justify-between gap-2 min-h-[56px] ${
                  active
                    ? palette.activeBtn
                    : 'bg-slate-50/80 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`text-[11px] font-mono font-bold ${
                      active ? 'text-white/85' : palette.text
                    }`}
                  >
                    {item.number}
                  </div>
                  <div className="topic-name text-xs sm:text-sm font-semibold leading-snug line-clamp-2 mt-0.5">
                    {item.title}
                  </div>
                </div>
                {itemDone && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${active ? 'text-white' : 'text-emerald-600'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {oral && (
        <OralPractice
          key={'oral-' + topic.id}
          voice={voice}
          topicId={topic.id}
          helper={showSpanishHelper}
        />
      )}
      {/* Active Full Textbook Lesson */}
      <article className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 space-y-8">
        {/* Lesson Title & Overview */}
        <header className="space-y-3 border-b border-slate-100 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold">
            <span className={palette.text}>{topic.number}</span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500">
              {t.lessonCounterLabel(safeIdx + 1, topics.length)}
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
            {topic.title}
          </h2>

          {showSpanishHelper && topic.spanishTitle && (
            <p className="text-sm sm:text-base font-medium text-violet-700">
              ({topic.spanishTitle})
            </p>
          )}

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-4xl">
            {oral && (
              <ReadLine
                voice={voice}
                id={topic.id + '-summary'}
                name={state.language === 'eu' ? 'laburpena' : 'el resumen'}
                text={topic.summary}
              />
            )}
            {topic.summary}
          </p>

          {showSpanishHelper && topic.spanishSummary && (
            <p className="text-sm text-slate-500 italic">{topic.spanishSummary}</p>
          )}
        </header>

        {/* Learning Objectives */}
        {enrichment && enrichment.objectives.length > 0 && (
          <section
            className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${palette.softBg} ${palette.softBorder}`}
          >
            <div className="flex items-center gap-2 font-display font-bold text-base sm:text-lg text-slate-900">
              <Target className={`w-5 h-5 shrink-0 ${palette.text}`} />
              <h3>{t.objectivesHeading}</h3>
            </div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-800">
              {enrichment.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-1 ${palette.text}`} />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {topic.id.startsWith('mat-') && <TopicTrail topicId={topic.id} />}

        {/* Dual-Coding Visual Guide: Illustration + Custom Labeled SVG Diagram */}
        <LessonVisualShowcase
          key={'visual-' + topic.id}
          topicId={topic.id}
          language={language}
          accent={accent}
        />

        {/* Complete Step-by-Step Textbook Sections */}
        {enrichment && (
          <div className="space-y-7">
            {enrichment.sections.map((section, idx) => (
              <section key={idx} className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <BookOpen className={`w-5 h-5 shrink-0 ${palette.text}`} />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    {section.heading}
                  </h3>
                </div>

                <div className="space-y-3.5 text-base sm:text-[17px] text-slate-700 leading-relaxed max-w-4xl">
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className={
                        voice.playing === topic.id + '-p-' + idx + '-' + pIdx
                          ? 'readingNow'
                          : undefined
                      }
                    >
                      {oral && (
                        <ReadLine
                          voice={voice}
                          id={topic.id + '-p-' + idx + '-' + pIdx}
                          name={
                            state.language === 'eu'
                              ? idx + 1 + '. ataleko ' + (pIdx + 1) + '. paragrafoa'
                              : 'el párrafo ' + (pIdx + 1) + ' de la sección ' + (idx + 1)
                          }
                          text={para}
                        />
                      )}
                      {para}
                    </p>
                  ))}
                </div>

                {section.callout && (
                  <div
                    className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-3 ${palette.softBg} ${palette.softBorder}`}
                  >
                    <Sparkles className={`w-5 h-5 shrink-0 mt-0.5 ${palette.text}`} />
                    <div className="space-y-1 text-sm sm:text-base text-slate-900">
                      <div className={`font-display font-bold ${palette.text}`}>
                        {section.callout.label}
                      </div>
                      <p className="leading-relaxed">{section.callout.text}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* Live Hands-On Interactive Simulator & Teen Curiosity Challenge */}
        <LessonInteractiveSimulator
          key={`sim-${topic.id}`}
          topicId={topic.id}
          language={language}
          accent={accent}
        />

        {topic.id === 'nat-t4' && <NaturEcosystemExperiment key={topic.id} />}

        {/* Complete Reference Table */}
        {enrichment && enrichment.referenceTable && (
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Table2 className={`w-5 h-5 shrink-0 ${palette.text}`} />
              <div>
                <div className="text-xs font-mono font-bold text-slate-500">
                  {t.referenceTableHeading}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {enrichment.referenceTable.title}
                </h3>
              </div>
            </div>

            {enrichment.referenceTable.caption && (
              <p className="text-sm text-slate-600">{enrichment.referenceTable.caption}</p>
            )}

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className={`border-b border-slate-200 ${palette.tableHead}`}>
                    {enrichment.referenceTable.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        scope="col"
                        className="px-4 py-3 text-xs sm:text-sm font-bold tracking-tight"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {enrichment.referenceTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 align-top leading-relaxed ${
                            cIdx === 0 ? 'font-semibold text-slate-900' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Step-by-Step Worked Example */}
        {enrichment && enrichment.workedExample && (
          <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ClipboardList className={`w-5 h-5 shrink-0 ${palette.text}`} />
              <div>
                <div className="text-xs font-mono font-bold text-slate-500">
                  {t.workedExampleHeading}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {enrichment.workedExample.title}
                </h3>
              </div>
            </div>

            <WorkedExampleFlowGraphic
              stepCount={enrichment.workedExample.steps.length}
              accent={accent}
              language={language}
            />

            <div className="rounded-xl bg-white border border-slate-200 p-4 text-sm sm:text-base text-slate-800 leading-relaxed">
              <strong className="text-slate-900">{t.workedProblemLabel}</strong>{' '}
              {enrichment.workedExample.problem}
            </div>

            <ol className="space-y-3">
              {enrichment.workedExample.steps.slice(0, steps).map((step, sIdx) => (
                <li
                  key={sIdx}
                  className="rounded-xl bg-white border border-slate-200 p-4 flex items-start gap-3.5"
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5 ${palette.stepBadge}`}
                  >
                    {sIdx + 1}
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <div className="font-display font-bold text-sm sm:text-base text-slate-900">
                      {step.label}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{step.explanation}</p>
                    {step.result && (
                      <div className="inline-block rounded-lg bg-slate-100 border border-slate-200 px-3 py-1 font-mono text-xs sm:text-sm font-semibold text-slate-900">
                        {step.result}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="actions">
              {steps < enrichment.workedExample.steps.length && (
                <button className="primary" onClick={() => show((n) => n + 1)}>
                  {t.next} · {steps + 1} / {enrichment.workedExample.steps.length}
                  <ArrowRight />
                </button>
              )}
              {steps > 0 && (
                <button onClick={() => show(0)}>
                  {
                    {
                      castellano: 'Volver al enunciado',
                      english: 'Start over',
                      euskera: 'Hasi berriro',
                      francais: 'Recommencer',
                    }[language]
                  }
                </button>
              )}
              {steps < enrichment.workedExample.steps.length && (
                <button onClick={() => show(enrichment.workedExample.steps.length)}>
                  {t.finalResultLabel}
                </button>
              )}
            </div>
            {steps >= enrichment.workedExample.steps.length && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm sm:text-base text-emerald-950">
                <strong className="text-emerald-900">{t.finalResultLabel}</strong>{' '}
                {enrichment.workedExample.finalAnswer}
              </div>
            )}
          </section>
        )}

        {/* Applied Examples & Essential Takeaways */}
        <section className="space-y-4">
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <ListChecks className={`w-5 h-5 shrink-0 ${palette.text}`} />
            <span>{t.examplesSectionHeading}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topic.examples.map((ex, i) => (
              <div
                key={i}
                className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-1"
              >
                <div className={`text-xs font-mono font-semibold ${palette.text}`}>
                  {ex.highlight}
                </div>
                <div className="text-base font-semibold text-slate-900">{ex.content}</div>
                <p className="text-sm text-slate-600 leading-relaxed">{ex.note}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-2.5">
            <div className="text-xs font-mono font-bold text-slate-500">{t.keyPointsHeading}</div>
            <ul className="space-y-2 text-sm sm:text-base text-slate-700 leading-relaxed">
              {topic.keyPoints.map((pt, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className={`font-mono font-bold shrink-0 ${palette.text}`}>•</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pro Tip + Visual Exam Trap Comparison */}
          <div className="space-y-3.5">
            <div
              className={`rounded-xl border p-4 flex items-start gap-3 ${palette.softBg} ${palette.softBorder}`}
            >
              <Lightbulb className={`w-5 h-5 shrink-0 mt-0.5 ${palette.text}`} />
              <div className="text-sm sm:text-base text-slate-900 leading-relaxed">
                <strong>{t.keyTrickLabel}</strong> {topic.trick}
              </div>
            </div>

            <ExamTrapVisualCard
              wrong={topic.examTrap.wrong}
              right={topic.examTrap.right}
              why={topic.examTrap.why}
              language={language}
            />
          </div>
        </section>

        {/* Key Vocabulary / Glossary */}
        {enrichment && enrichment.glossary.length > 0 && (
          <section className="space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
              {t.glossaryHeading}
            </h3>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {enrichment.glossary.map((item, gIdx) => (
                <div
                  key={gIdx}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-1"
                >
                  <dt className={`font-display font-bold text-sm sm:text-base ${palette.text}`}>
                    {item.term}
                  </dt>
                  <dd className="text-sm text-slate-700 leading-relaxed">{item.definition}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Quick 1-Question Self Check */}
        {enrichment && (
          <section className="rounded-2xl border-2 border-slate-200 bg-slate-50/50 p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <div className={`text-xs font-mono font-bold ${palette.text}`}>
                {t.quickCheckHeading}
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                {enrichment.quickCheck.question}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {checkOrder.options[safeIdx].map(({ text: opt, originalIndex: optIdx }) => {
                let btnCls = 'border-slate-200 bg-white text-slate-900 hover:border-slate-400';
                if (hasAnsweredCheck) {
                  if (optIdx === enrichment.quickCheck.correctIndex) {
                    btnCls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  } else if (optIdx === pickedOption) {
                    btnCls = 'border-rose-500 bg-rose-50 text-rose-950';
                  } else {
                    btnCls = 'border-slate-200 bg-white/70 text-slate-400';
                  }
                }
                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasAnsweredCheck}
                    onClick={() => {
                      answer('check/' + topic.id, optIdx);
                      again(false);
                    }}
                    className={`text-left rounded-xl border-2 p-3.5 text-sm sm:text-base font-semibold transition-colors min-h-[50px] ${btnCls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {hasAnsweredCheck && (
              <div
                className={`rounded-xl border p-4 space-y-1 text-sm sm:text-base ${
                  checkCorrect
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 font-bold">
                  {checkCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span>{t.quickCheckCorrect}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-amber-600 shrink-0" />
                      <span>{t.quickCheckWrong}</span>
                    </>
                  )}
                </div>
                <p className="leading-relaxed">{enrichment.quickCheck.explanation}</p>
                <button className="link" onClick={() => { checkOrder.reshuffle(); again(true); }}>
                  {
                    {
                      castellano: 'Intentar de nuevo',
                      english: 'Try again',
                      euskera: 'Saiatu berriro',
                      francais: 'Réessayer',
                    }[language]
                  }
                </button>
              </div>
            )}
          </section>
        )}

        {/* Lesson Footer Navigation */}
        <footer className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {safeIdx > 0 && (
              <button
                type="button"
                onClick={() => switchLesson(safeIdx - 1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.prevLessonBtn}</span>
              </button>
            )}
            {safeIdx < topics.length - 1 && (
              <button
                type="button"
                onClick={() => switchLesson(safeIdx + 1)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors min-h-[44px] ${palette.primaryBtn}`}
              >
                <span>{t.nextLessonBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onGoToMindMap}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 min-h-[44px]"
            >
              <Compass className="w-4 h-4" />
              <span>{t.goToMindMapBtn}</span>
            </button>
            <button
              type="button"
              onClick={onGoToPractice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 min-h-[44px]"
            >
              <span>{t.goToPracticeBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}

function TopicTrail({ topicId }: { topicId: string }) {
  const { state, today, go } = useLearning();
  return skills.filter((skill) => trailLessons(7, skill).includes(topicId)).map((skill) => (
    <TrailLink key={skill} grade={7} lang={state.language} j={state.expedition} today={today}
      focus={skill} open={() => go({ type: 'expedition', skill })} />
  ));
}
