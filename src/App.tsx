import { useWorkshop } from './utils/useWorkshop';
import { FocusClock } from './components/FocusClock';
import { Component, type ReactNode, lazy, Suspense, useEffect, useState } from 'react';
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
import { HoyPrototype } from './components/HoyPrototype';
import { FaroRoutePrototype } from './components/FaroRoutePrototype';
import { routeContentFor } from './utils/faroContentAdapter';
import { FARO_ROUTE_KEY, FARO_WORK_ID, initialFaro, localFaro, type FaroState } from './utils/faroRoute';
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
import { byKey, dueQuestions, learningKey, loadLearning, recordAnswer } from './utils/learning';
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
      if (!state.results[key]) state = recordAnswer(state, key, m.lastWrongIndex, today);
    }
    return state;
  });
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      localStorage.setItem(learningKey, JSON.stringify(learning));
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
  const answer = (key: string, picked: number) => {
    const q = byKey.get(key);
    if (!q) return;
    setLearning((s) => recordAnswer(s, key, picked, getLocalDateKey()));
    if (q.unitId && view.type === 'review' && picked !== q.correctIndex) {
      handleRecordMistake({ ...q, unitId: q.unitId }, picked);
    }
    if (q.unitId && picked === q.correctIndex && progress.mistakes.some((m) => m.questionId === q.id)) {
      handleResolveMistake(q.id);
    }
  };
  const [view, setView] = useState<AppView>({ type: 'hub' });
  const faroPreview = new URLSearchParams(location.search).get('prototype') === 'faro';
  const [faro, setFaro] = useState<FaroState>(() => faroPreview ? localFaro() : initialFaro());
  const [faroActive, setFaroActive] = useState(false);
  const faroDraft = Boolean(learning.work[FARO_WORK_ID]?.text.trim());
  const saveFaro = (next: FaroState) => {
    setFaro(next);
    try { localStorage.setItem(FARO_ROUTE_KEY, JSON.stringify(next)); }
    catch { setStorageError(true); }
  };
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
        points: prev.points + 10,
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
        points: prev.points + 10,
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
        topic: learning.recent.find((id) => byKey.get('check/' + id)?.subject === view.subjectId),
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

  const handleCompletePractice = (unitId: UnitId, exerciseId: string, pointsEarned: number) => {
    setProgress((prev) => {
      const unit = prev.units[unitId];
      if (unit.practiceCompletedIds.includes(exerciseId)) return prev;
      return {
        ...prev,
        points: prev.points + pointsEarned,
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
      const best = unit.bestTestScore === null ? score : Math.max(unit.bestTestScore, score);
      return {
        ...prev,
        points: prev.points + score * 15,
        units: {
          ...prev.units,
          [unitId]: {
            ...unit,
            bestTestScore: best,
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
      points: prev.points + Math.round(score / 4),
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
        points: prev.points + 15,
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
      const nextBest =
        !prev.bestExam || attempt.gradeOver10 > prev.bestExam.gradeOver10 ? attempt : prev.bestExam;

      return {
        ...prev,
        points: prev.points + attempt.score * 20,
        mistakes: nextMistakes,
        lastExam: attempt,
        bestExam: nextBest,
      };
    });
  };

  const handleMasterFlashcard = (subjectId: NonLenguaSubjectId, cardId: string) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      if (rec.masteredFlashcardIds.includes(cardId)) return prev;
      return {
        ...prev,
        points: prev.points + 15,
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
        points: prev.points + 25,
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
    correctCount: number,
  ) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      const best = rec.bestQuizGrade === null ? gradeOver10 : Math.max(rec.bestQuizGrade, gradeOver10);
      return {
        ...prev,
        points: prev.points + correctCount * 15,
        subjects: {
          ...prev.subjects,
          [subjectId]: {
            ...rec,
            bestQuizGrade: best,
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
        points: prev.points + Math.round(score / 4),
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

  const handleClaimMission = (missionId: DailyMissionItem['id'], rewardPoints: number) => {
    if (dailyEngagement.claimedMissionIds.includes(missionId)) return;
    setDailyEngagement((prev) => {
      if (prev.claimedMissionIds.includes(missionId)) return prev;
      return {
        ...prev,
        claimedMissionIds: [...prev.claimedMissionIds, missionId],
      };
    });
    setSubjectsProgress((prev) => ({
      ...prev,
      points: prev.points + rewardPoints,
    }));
  };

  const handleResetProgress = () => {
    if (
      !window.confirm(
        '¿Reiniciar puntos, rachas, resultados y repasos de todas las materias? Se conservarán el cuaderno, los proyectos y el taller.',
      )
    )
      return;
    setLearning((s) => ({ ...s, results: {}, examDraft: {}, recent: [] }));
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

  const showFaroHome = () => {
    setFaroActive(false);
    navigate({ type: 'hub' });
  };
  const openFaroRoute = () => {
    setFaroActive(true);
    navigate({ type: 'hub' });
  };
  const resumeFaro = () => {
    if (faro.stage === 'project' && faro.projectEntered) {
      if (faro.deckId && (!library.ready || library.decks.some((d) => d.id === faro.deckId && d.source === 'project:' + FARO_WORK_ID))) {
        navigate({ type: 'studio', tab: 'presentaciones', id: faro.deckId });
      } else {
        navigate({ type: 'projects', id: 'costa' });
      }
    } else openFaroRoute();
  };
  return (
    <LearningContext.Provider
      value={{
        library,
        present: (deck) => {
          library.save(deck);
          if (faroPreview && deck.source === 'project:' + FARO_WORK_ID) {
            saveFaro({ ...faro, stage: 'project', started: true, projectEntered: true, deckId: deck.id });
          }
          navigate({ type: 'studio', tab: 'presentaciones', id: deck.id });
        },
        state: learning,
        update: setLearning,
        answer,
        go: navigate,
        today,
        studio: studioState,
        updateStudio: setStudioState,
      }}
    >
      <div className="min-h-screen flex flex-col">
        {faroPreview ? (
          view.type !== 'hub' && (
            <nav className="faro-frame faro-head" aria-label="Maqueta">
              <button className="faro-back" onClick={showFaroHome}>{learning.language === 'eu' ? 'Gaur' : 'Hoy'}</button>
              <button className="faro-back" onClick={openFaroRoute}>{learning.language === 'eu' ? 'Itzuli ibilbidera' : 'Volver a la ruta'}</button>
            </nav>
          )
        ) : <TopNav
          view={view}
          points={progress.points + subjectsProgress.points}
          due={dueQuestions(learning.results, today).length}
          search={() => openSearch()}
        />}
        {!faroPreview && <FocusClock
          studioOpen={view.type === 'studio'}
          onComplete={() => {
            setStudioState((s) => ({
              ...s,
              pomodoroSessionsCompleted: s.pomodoroSessionsCompleted + 1,
            }));
            setSubjectsProgress((s) => ({ ...s, points: s.points + 25 }));
          }}
        />}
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
              {view.type === 'projects' && <Projects id={view.id} key={view.id}
                workId={faroPreview && view.id === 'costa' ? FARO_WORK_ID : undefined} />}
              {faroPreview && view.type === 'hub' && (
                faroActive ? <FaroRoutePrototype
                  route={faro}
                  update={saveFaro}
                  content={routeContentFor(learning.language)}
                  day={today}
                  language={learning.language}
                  hasDraft={faroDraft}
                  onHome={showFaroHome}
                  onProject={() => {
                    saveFaro({ ...faro, projectEntered: true });
                    navigate({ type: 'projects', id: 'costa' });
                  }}
                /> : <HoyPrototype
                  onStart={resumeFaro}
                  step={faro.stage}
                  hasDraft={faroDraft}
                  returning={faro.started}
                  language={learning.language}
                />
              )}
              {((view.type === 'hub' && !faroPreview) || view.type === 'catalog' || view.type === 'achievements') && (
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
                  onFinishGame={handleFinishGame}
                />
              )}

              {view.type === 'studio' && (
                <StudyStudioWorkspace
                  tab={view.tab ?? 'inicio'}
                  id={view.id}
                  date={view.date}
                  onRewardPoints={(pts) =>
                    setSubjectsProgress((prev) => ({ ...prev, points: prev.points + pts }))
                  }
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
