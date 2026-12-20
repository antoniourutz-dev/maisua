import { useWorkshop } from './utils/useWorkshop';
import { FocusClock } from './components/FocusClock';
import { Component, type ReactNode, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import type {
  AppView,
  CourseProgress,
  ExamAttempt,
  QuizQuestion,
  UnitId,
  UnitTabId,
} from './types/course';
import type {
  NonLenguaSubjectId,
  PlatformSubjectsProgress,
  SubjectId,
  SubjectTabId,
} from './types/subjects';
import {
  createInitialProgress,
  loadProgress,
  recordMistake,
  resolveMistake,
  saveProgress,
  storeExamAttempt,
} from './utils/courseEngine';
import {
  createInitialSubjectsProgress,
  loadSubjectsProgress,
  saveSubjectsProgress,
} from './utils/subjectsEngine';
import {
  createInitialEngagementState,
  loadEngagementState,
  recordEngagementActivity,
  saveEngagementState,
  type DailyEngagementState,
  type DailyMissionItem,
} from './utils/engagementEngine';
import type { ArenaSubjectFilter } from './utils/multiGamesEngine';
import type { SearchDocument } from './utils/searchEngine';
import { TopNav } from './components/TopNav';
import { PlatformHub } from './components/PlatformHub';
const HomeDashboard = lazy(() =>
  import('./components/HomeDashboard').then((m) => ({ default: m.HomeDashboard })),
);
const UnitWorkspace = lazy(() =>
  import('./components/UnitWorkspace').then((m) => ({ default: m.UnitWorkspace })),
);
const SubjectWorkspace = lazy(() =>
  import('./components/SubjectWorkspace').then((m) => ({ default: m.SubjectWorkspace })),
);
import { LearningContext, Notebook, ReviewBank } from './components/Learning';
import { Projects } from './components/Projects';
import { masterySummary, recordMastery, type MasteryOutcome, type MasterySource } from './utils/masteryPoints';
import { bank, byKey, dueQuestions, learningKey, loadLearning, quickCheckKey, recordAnswer, recordQuickCheck } from './utils/learning';
import { getLocalDateKey, normalizeEngagementForToday } from './utils/engagementEngine';
const CourseSummary = lazy(() =>
  import('./components/CourseSummary').then((m) => ({ default: m.CourseSummary })),
);
const FinalExamView = lazy(() =>
  import('./components/FinalExamView').then((m) => ({ default: m.FinalExamView })),
);
const GamesArena = lazy(() =>
  import('./components/GamesArena').then((m) => ({ default: m.GamesArena })),
);
const CourseSearchModal = lazy(() =>
  import('./components/CourseSearchModal').then((m) => ({ default: m.CourseSearchModal })),
);

const StudyStudioWorkspace = lazy(() =>
  import('./components/StudyStudioWorkspace').then((m) => ({ default: m.StudyStudioWorkspace })),
);
import { loadStudioState, saveStudioState } from './utils/studioEngine';
import type { StudyStudioState } from './types/studio';
import type { GameId } from './utils/gamesEngine';

// A stale tab may request an old chunk after a release. Keep navigation and saved work available.
class ScreenBoundary extends Component<{ children: ReactNode; leave: () => void }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="page narrow">
        <h2>No se ha podido abrir este apartado</h2>
        <p>
          Comprueba la conexión. Si hay una nueva versión de Maisua, recarga la página para usarla.
          Guarda las tareas que tengas abiertas antes de recargar.
        </p>
        <div className="actions">
          <button onClick={this.props.leave}>Volver</button>
          <button className="primary" onClick={() => window.location.reload()}>
            Recargar Maisua
          </button>
        </div>
      </div>
    );
  }
}

// Ambiguous pre-fix question keys must never be treated as evidence of mastery.
const bankKeys = new Set<string>();
const ambiguousKeys = new Set(bank.filter((q) => {
  const duplicate = bankKeys.has(q.key);
  bankKeys.add(q.key);
  return duplicate;
}).map((q) => q.key));

export default function App() {
  const library = useWorkshop();
  const [progress, setProgress] = useState<CourseProgress>(() => loadProgress());
  const [subjectsProgress, setSubjectsProgress] = useState<PlatformSubjectsProgress>(() =>
    loadSubjectsProgress(),
  );
  const [dailyEngagement, setDailyEngagement] = useState<DailyEngagementState>(() =>
    loadEngagementState(),
  );
  const [studioState, setStudioState] = useState<StudyStudioState>(() => loadStudioState());
  const [today, setToday] = useState(() => getLocalDateKey());
  const [learning, setLearning] = useState(() => {
    let state = loadLearning();
    for (const m of progress.mistakes) {
      const key = 'lengua/' + m.questionId;
      if (!state.results[key]) state = recordAnswer(state, key, m.lastWrongIndex, today, true);
    }
    return state;
  });
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(learningKey, JSON.stringify(learning));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [learning]);
  useEffect(() => {
    const refresh = () => {
      const key = getLocalDateKey();
      setToday(key);
      setDailyEngagement((s) => normalizeEngagementForToday(s, key));
    };
    const timer = setInterval(refresh, 60000);
    window.addEventListener('focus', refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  const legacyPoints = progress.points + subjectsProgress.points;
  const mastery = masterySummary(learning.mastery);
  const masteryAttempt = useCallback((key: string, subject: SubjectId, source: MasterySource, outcome: MasteryOutcome) => {
    setLearning((s) => {
      const ledger = s.mastery ?? {};
      const next = recordMastery(ledger, key, subject, source, outcome);
      return next === ledger ? s : { ...s, mastery: next };
    });
  }, []);
  const questionMasteryKey = (q: NonNullable<ReturnType<typeof byKey.get>>) =>
    q.key.startsWith('check/') ? 'lesson-check/' + q.subject + '/' + q.id : 'question/' + q.key;
  const questionHelp = (key: string) => {
    const q = byKey.get(key);
    if (!q || ambiguousKeys.has(key)) return;
    masteryAttempt(questionMasteryKey(q), q.subject, view.type === 'review' ? 'review' : 'practice', 'hint-seen');
  };
  const answer = (key: string, picked: number, beforeOptionCorrection = false, options?: {
    assisted?: boolean;
    examPassed?: boolean;
    source?: MasterySource;
    fromLesson?: boolean;
  }) => {
    const q = byKey.get(key);
    if (!q) return;
    setLearning((s) => {
      const day = getLocalDateKey();
      // Both surfaces update the same question evidence; only the lesson locks its check.
      if (options?.fromLesson && s.quickChecks?.[key] !== undefined) return s;
      const next = options?.fromLesson
        ? recordQuickCheck(s, q.subject, q.id, picked, day)
        : recordAnswer(s, key, picked, day, beforeOptionCorrection);
      if (ambiguousKeys.has(key) || !Number.isInteger(picked) || q.options[picked] === undefined) return next;
      const ledger = s.mastery ?? {};
      const itemKey = questionMasteryKey(q);
      const source = options?.source ?? (view.type === 'review' ? 'review' : view.type === 'games' ? 'game' : 'practice');
      const outcome = beforeOptionCorrection || options?.examPassed === false || (s.results[key] && !ledger[itemKey])
        ? 'prior' : options?.assisted ? 'assisted' : picked === q.correctIndex ? 'first-correct' : 'first-miss';
      return { ...next, mastery: recordMastery(ledger, itemKey, q.subject, source, outcome) };
    });
    if (beforeOptionCorrection) return;
    if (q.unitId && view.type === 'review' && picked !== q.correctIndex) {
      handleRecordMistake({ ...q, unitId: q.unitId }, picked);
    }
    if (q.unitId && picked === q.correctIndex && progress.mistakes.some((m) => m.questionId === q.id)) {
      handleResolveMistake(q.id);
    }
  };
  const [view, setView] = useState<AppView>({ type: 'hub' });
  useEffect(() => {
    // Keep navigation local. Entries contain only course IDs, never student work.
    history.replaceState({ maisua: { type: 'hub' } }, '');
    const onBack = (event: PopStateEvent) => {
      if (event.state?.maisua) {
        setSearchOpen(false);
        setView(event.state.maisua);
      }
    };
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');

  useEffect(() => {
    if (!saveProgress(progress)) setStorageError(true);
  }, [progress]);

  useEffect(() => {
    if (!saveSubjectsProgress(subjectsProgress)) setStorageError(true);
  }, [subjectsProgress]);

  useEffect(() => {
    if (!saveEngagementState(dailyEngagement)) setStorageError(true);
  }, [dailyEngagement]);

  useEffect(() => {
    if (!saveStudioState(studioState)) setStorageError(true);
  }, [studioState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open]')) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') e.preventDefault();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchInitialQuery('');
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const markTabVisited = (unitId: UnitId, tab: UnitTabId) => {
    setProgress((prev) => {
      const unit = prev.units[unitId];
      if (unit.visitedTabs.includes(tab)) return prev;
      return {
        ...prev,
        units: {
          ...prev.units,
          [unitId]: {
            ...unit,
            visitedTabs: [...unit.visitedTabs, tab],
          },
        },
      };
    });
  };

  const markSubjectTabVisited = (subjectId: NonLenguaSubjectId, tab: SubjectTabId) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      if (rec.visitedTabs.includes(tab)) return prev;
      return {
        ...prev,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            visitedTabs: [...rec.visitedTabs, tab],
          },
        },
      };
    });
  };

  const openUnit = (unitId: UnitId, tab: UnitTabId = 'explicacion') => {
    navigate({ type: 'unit', unitId, tab });
  };

  const openSubject = (subjectId: SubjectId, tab: SubjectTabId = 'teoria') => {
    if (subjectId === 'lengua') navigate({ type: 'home' });
    else navigate({ type: 'subject', subjectId, tab });
  };

  const navigate = (next: AppView) => {
    if (
      next.type === 'subject' &&
      next.tab === 'teoria' &&
      !next.topic &&
      view.type === 'subject' &&
      view.subjectId === next.subjectId
    ) {
      next = {
        ...next,
        topic: learning.recent.find((id) => byKey.has(quickCheckKey(view.subjectId, id))),
      };
    }
    if (JSON.stringify(next) !== JSON.stringify(view)) {
      history.pushState({ maisua: next }, '');
    }
    setView(next);
    if (next.type === 'unit') {
      markTabVisited(next.unitId, next.tab);
    } else if (next.type === 'subject') {
      markSubjectTabVisited(next.subjectId, next.tab);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openSearch = (initialQuery = '') => {
    setSearchInitialQuery(initialQuery);
    setSearchOpen(true);
  };

  const handleSelectSearchResult = (doc: SearchDocument) => {
    if (doc.targetView === 'projects') {
      navigate({ type: 'projects', id: doc.anchor });
    } else if (doc.targetView === 'subject' && doc.targetSubjectId) {
      navigate({
        type: 'subject',
        subjectId: doc.targetSubjectId,
        tab: doc.targetSubjectTab ?? 'teoria',
        topic: doc.anchor,
      });
    } else if (doc.targetView === 'unit' && doc.unitId) {
      navigate({
        type: 'unit',
        unitId: doc.unitId,
        tab: doc.targetTab ?? 'explicacion',
        anchor: doc.anchor,
      });
    } else if (doc.targetView === 'games') {
      navigate({ type: 'games' });
    } else if (doc.targetView === 'summary') {
      navigate({ type: 'summary' });
    } else {
      navigate({ type: 'exam' });
    }
  };

  const handleCompletePractice = (unitId: UnitId, exerciseId: string) => {
    setProgress((prev) => {
      const unit = prev.units[unitId];
      if (unit.practiceCompletedIds.includes(exerciseId)) return prev;
      return {
        ...prev,
        units: {
          ...prev.units,
          [unitId]: {
            ...unit,
            practiceCompletedIds: [...unit.practiceCompletedIds, exerciseId],
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'practice'));
  };

  const handleRecordMistake = (question: QuizQuestion, wrongIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      mistakes: recordMistake(prev.mistakes, question, wrongIndex),
    }));
  };

  const handleFinishMiniTest = (unitId: UnitId, score: number, total: number) => {
    setProgress((prev) => {
      const unit = prev.units[unitId];
      const best = unit.bestTestScore === null || unit.bestTestBeforeOptionCorrection
        ? score : Math.max(unit.bestTestScore, score);
      return {
        ...prev,
        units: {
          ...prev.units,
          [unitId]: {
            ...unit,
            bestTestScore: best,
            bestTestBeforeOptionCorrection: false,
            testTotal: total,
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'practice'));
  };

  const handleFinishGame = (gameId: GameId, score: number, subjectFilter?: ArenaSubjectFilter) => {
    setProgress((prev) => ({
      ...prev,
      gameHighScores: {
        ...prev.gameHighScores,
        [gameId]: Math.max(prev.gameHighScores[gameId] ?? 0, score),
      },
    }));
    if (subjectFilter && subjectFilter !== 'mixto' && subjectFilter !== 'lengua') {
      setSubjectsProgress((prev) => {
        const rec = prev.subjects[subjectFilter];
        return {
          ...prev,
          subjects: {
            ...prev.subjects,
            [subjectFilter]: {
              ...rec,
              bestQuickScore: Math.max(rec.bestQuickScore, score),
            },
          },
        };
      });
    }
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'game'));
  };

  const handleResolveMistake = (questionId: string) => {
    setProgress((prev) => {
      const next = resolveMistake(prev.mistakes, prev.masteredMistakeIds, questionId);
      return {
        ...prev,
        mistakes: next.mistakes,
        masteredMistakeIds: next.masteredMistakeIds,
      };
    });
  };

  const handleCompleteExam = (
    attempt: ExamAttempt,
    missedQuestions: { question: QuizQuestion; wrongIndex: number }[],
  ) => {
    setProgress((prev) => {
      let nextMistakes = prev.mistakes;
      for (const item of missedQuestions) {
        nextMistakes = recordMistake(nextMistakes, item.question, item.wrongIndex);
      }
      const history = storeExamAttempt(prev, attempt);
      return attempt.beforeOptionCorrection
        ? history
        : { ...history, mistakes: nextMistakes };
    });
  };

  const handleMasterFlashcard = (subjectId: NonLenguaSubjectId, cardId: string) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      if (rec.masteredFlashcardIds.includes(cardId)) return prev;
      return {
        ...prev,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            masteredFlashcardIds: [...rec.masteredFlashcardIds, cardId],
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'flashcard'));
  };

  const handleCompleteSubjectPractice = (subjectId: NonLenguaSubjectId, practiceId: string) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      if (rec.completedPracticeIds.includes(practiceId)) return prev;
      return {
        ...prev,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            completedPracticeIds: [...rec.completedPracticeIds, practiceId],
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'practice'));
  };

  const handleFinishSubjectQuiz = (
    subjectId: NonLenguaSubjectId,
    gradeOver10: number,
  ) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      const best = rec.bestQuizGrade === null || rec.bestQuizBeforeOptionCorrection
        ? gradeOver10 : Math.max(rec.bestQuizGrade, gradeOver10);
      return {
        ...prev,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            bestQuizGrade: best,
            bestQuizBeforeOptionCorrection: false,
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'practice'));
  };

  const handleFinishSubjectQuick = (subjectId: NonLenguaSubjectId, score: number) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      return {
        ...prev,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            bestQuickScore: Math.max(rec.bestQuickScore, score),
          },
        },
      };
    });
    setDailyEngagement((prev) => recordEngagementActivity(prev, 'game'));
  };

  const handleClaimMission = (missionId: DailyMissionItem['id']) => {
    if (dailyEngagement.claimedMissionIds.includes(missionId)) return;
    setDailyEngagement((prev) => {
      if (prev.claimedMissionIds.includes(missionId)) return prev;
      return {
        ...prev,
        claimedMissionIds: [...prev.claimedMissionIds, missionId],
      };
    });
  };

  const handleResetProgress = () => {
    if (
      !window.confirm(
        '¿Reiniciar puntos, rachas, resultados y repasos de todas las materias? Se conservarán el cuaderno, los proyectos, los borradores y el taller.',
      )
    )
      return;
    setLearning((s) => ({ ...s, results: {}, quickChecks: {}, mastery: {}, recent: [] }));
    const freshLengua = createInitialProgress();
    const freshSubjects = createInitialSubjectsProgress();
    const freshEngagement = createInitialEngagementState();
    setProgress(freshLengua);
    setSubjectsProgress(freshSubjects);
    setDailyEngagement(freshEngagement);
    saveProgress(freshLengua);
    saveSubjectsProgress(freshSubjects);
    saveEngagementState(freshEngagement);
    navigate({ type: 'hub' });
  };

  return (
    <LearningContext.Provider
      value={{
        library,
        present: (deck) => {
          library.save(deck);
          navigate({ type: 'studio', tab: 'presentaciones', id: deck.id });
        },
        state: learning,
        storageError,
        update: setLearning,
        answer,
        answerQuickCheck: (subject, topic, picked) =>
          answer(quickCheckKey(subject, topic), picked, false, { source: 'practice', fromLesson: true }),
        questionHelp,
        masteryAttempt,
        legacyPoints,
        go: navigate,
        today,
        studio: studioState,
        updateStudio: setStudioState,
      }}
    >
      <div className="min-h-screen flex flex-col">
        <TopNav
          view={view}
          points={mastery.points}
          due={dueQuestions(learning.results, today).length}
          search={() => openSearch()}
        />
        <FocusClock
          studioOpen={view.type === 'studio'}
          onComplete={() => {
            setStudioState((s) => ({
              ...s,
              pomodoroSessionsCompleted: s.pomodoroSessionsCompleted + 1,
            }));
          }}
        />
        {library.failed && (
          <div role="alert" className="storage-warning">
            El navegador no ha podido acceder a todos tus archivos. Exporta el trabajo antes de salir.{' '}
            <button onClick={library.retry}>Reintentar guardado</button>
          </div>
        )}
        {storageError && (
          <p role="alert" className="sticky top-16 z-40 bg-amber-100 p-3 text-center">
            No se han podido guardar todos los cambios. Descarga tu cuaderno antes de salir y comprueba
            el espacio de este navegador.
          </p>
        )}
        <main className="flex-1 pb-24 lg:pb-0">
          <ScreenBoundary key={view.type} leave={() => navigate({ type: 'hub' })}>
            <Suspense
              fallback={
                <p role="status" className="page">
                  Cargando…
                </p>
              }
            >
              {view.type === 'notebook' && <Notebook />}
              {view.type === 'projects' && <Projects id={view.id} key={view.id} />}
              {(view.type === 'hub' || view.type === 'catalog' || view.type === 'achievements') && (
                <PlatformHub
                  key={view.type}
                  page={view.type}
                  studio={studioState}
                  search={() => openSearch()}
                  reset={handleResetProgress}
                  lenguaProgress={progress}
                  subjectsProgress={subjectsProgress}
                  dailyEngagement={dailyEngagement}
                  onClaimMission={handleClaimMission}
                  onOpenSubject={openSubject}
                />
              )}

              {view.type === 'home' && (
                <HomeDashboard
                  progress={progress}
                  onOpenUnit={(uid) => openUnit(uid)}
                  onOpenSubject={openSubject}
                  onNavigate={navigate}
                  onBackToHub={() => navigate({ type: 'catalog' })}
                  onOpenSearch={openSearch}
                  onResetProgress={handleResetProgress}
                />
              )}

              {view.type === 'subject' && (
                <SubjectWorkspace
                  key={view.subjectId}
                  topic={view.topic}
                  subjectId={view.subjectId}
                  activeTab={view.tab}
                  record={subjectsProgress.subjects[view.subjectId]}
                  onSelectSubject={(sid) => openSubject(sid)}
                  onSelectTab={(tab) => openSubject(view.subjectId, tab)}
                  onBackToHub={() => navigate({ type: 'catalog' })}
                  onOpenSearch={openSearch}
                  onMasterFlashcard={handleMasterFlashcard}
                  onCompletePractice={handleCompleteSubjectPractice}
                  onFinishQuiz={handleFinishSubjectQuiz}
                  onFinishQuickChallenge={handleFinishSubjectQuick}
                />
              )}

              {view.type === 'unit' && (
                <UnitWorkspace
                  key={view.unitId + (view.anchor ?? '')}
                  anchor={view.anchor}
                  unitId={view.unitId}
                  activeTab={view.tab}
                  progress={progress}
                  onSelectUnit={(uid) => openUnit(uid, 'explicacion')}
                  onSelectTab={(tab) => openUnit(view.unitId, tab)}
                  onBackHome={() => navigate({ type: 'home' })}
                  onOpenGames={() => navigate({ type: 'games', subject: 'lengua' })}
                  onOpenReview={() => navigate({ type: 'review', subject: 'lengua' })}
                  onOpenExam={() => navigate({ type: 'exam' })}
                  onOpenSearch={openSearch}
                  onCompletePractice={handleCompletePractice}
                  onAnswerWrong={handleRecordMistake}
                  onFinishMiniTest={handleFinishMiniTest}
                />
              )}

              {view.type === 'games' && (
                <GamesArena
                  key={view.subject}
                  initialSubject={view.subject}
                  highScores={progress.gameHighScores}
                  previousHighScores={progress.previousGameHighScores}
                  onFinishGame={handleFinishGame}
                />
              )}

              {view.type === 'studio' && (
                <StudyStudioWorkspace
                  tab={view.tab ?? 'inicio'}
                  id={view.id}
                  date={view.date}
                />
              )}

              {view.type === 'review' && (
                <ReviewBank
                  key={view.subject}
                  subject={view.subject}
                  onActivity={() => setDailyEngagement((s) => recordEngagementActivity(s, 'practice'))}
                />
              )}

              {view.type === 'summary' && (
                <CourseSummary
                  onOpenUnit={(uid) => openUnit(uid)}
                  onOpenExam={() => navigate({ type: 'exam' })}
                />
              )}

              {view.type === 'exam' && (
                <FinalExamView
                  bestExam={progress.bestExam}
                  previousAttempts={progress.previousExamAttempts}
                  onCompleteExam={handleCompleteExam}
                  onOpenReview={() => navigate({ type: 'review', subject: 'lengua' })}
                  onOpenUnit={(uid) => openUnit(uid)}
                />
              )}
            </Suspense>
          </ScreenBoundary>
        </main>
        <Suspense fallback={null}>
          {searchOpen && (
            <ScreenBoundary leave={() => setSearchOpen(false)}>
              <CourseSearchModal
                open={searchOpen}
                initialQuery={searchInitialQuery}
                onClose={() => setSearchOpen(false)}
                onSelectResult={handleSelectSearchResult}
              />
            </ScreenBoundary>
          )}
        </Suspense>
      </div>
    </LearningContext.Provider>
  );
}
