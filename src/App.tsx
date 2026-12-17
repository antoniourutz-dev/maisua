import { useEffect, useState } from 'react';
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
import { HomeDashboard } from './components/HomeDashboard';
import { UnitWorkspace } from './components/UnitWorkspace';
import { SubjectWorkspace } from './components/SubjectWorkspace';
import { ReviewBank } from './components/ReviewBank';
import { CourseSummary } from './components/CourseSummary';
import { FinalExamView } from './components/FinalExamView';
import { GamesArena } from './components/GamesArena';
import { CourseSearchModal } from './components/CourseSearchModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { StudyStudioWorkspace } from './components/StudyStudioWorkspace';
import { loadStudioState, saveStudioState } from './utils/studioEngine';
import type { StudyStudioState } from './types/studio';
import type { GameId } from './utils/gamesEngine';

export default function App() {
  const [progress, setProgress] = useState<CourseProgress>(() => loadProgress());
  const [subjectsProgress, setSubjectsProgress] = useState<PlatformSubjectsProgress>(() =>
    loadSubjectsProgress()
  );
  const [dailyEngagement, setDailyEngagement] = useState<DailyEngagementState>(() =>
    loadEngagementState()
  );
  const [studioState, setStudioState] = useState<StudyStudioState>(() => loadStudioState());
  const [view, setView] = useState<AppView>({ type: 'hub' });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveSubjectsProgress(subjectsProgress);
  }, [subjectsProgress]);

  useEffect(() => {
    saveEngagementState(dailyEngagement);
  }, [dailyEngagement]);

  useEffect(() => {
    saveStudioState(studioState);
  }, [studioState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
    setView({ type: 'unit', unitId, tab });
    markTabVisited(unitId, tab);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openSubject = (subjectId: SubjectId, tab: SubjectTabId = 'teoria') => {
    if (subjectId === 'lengua') {
      setView({ type: 'home' });
    } else {
      setView({ type: 'subject', subjectId, tab });
      markSubjectTabVisited(subjectId, tab);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigate = (next: AppView) => {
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
    if (doc.targetView === 'subject' && doc.targetSubjectId) {
      openSubject(doc.targetSubjectId, doc.targetSubjectTab ?? 'teoria');
    } else if (doc.targetView === 'unit' && doc.unitId) {
      openUnit(doc.unitId, doc.targetTab ?? 'explicacion');
    } else if (doc.targetView === 'games') {
      navigate({ type: 'games' });
    } else if (doc.targetView === 'summary') {
      navigate({ type: 'summary' });
    } else {
      navigate({ type: 'exam' });
    }
  };

  const handleCompletePractice = (
    unitId: UnitId,
    exerciseId: string,
    pointsEarned: number
  ) => {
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
      const best =
        unit.bestTestScore === null ? score : Math.max(unit.bestTestScore, score);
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

  const handleFinishGame = (
    gameId: GameId,
    score: number,
    subjectFilter?: ArenaSubjectFilter
  ) => {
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
      const next = resolveMistake(
        prev.mistakes,
        prev.masteredMistakeIds,
        questionId
      );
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
    missedQuestions: { question: QuizQuestion; wrongIndex: number }[]
  ) => {
    setProgress((prev) => {
      let nextMistakes = prev.mistakes;
      for (const item of missedQuestions) {
        nextMistakes = recordMistake(nextMistakes, item.question, item.wrongIndex);
      }
      const nextBest =
        !prev.bestExam || attempt.gradeOver10 > prev.bestExam.gradeOver10
          ? attempt
          : prev.bestExam;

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

  const handleCompleteSubjectPractice = (
    subjectId: NonLenguaSubjectId,
    practiceId: string
  ) => {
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
    correctCount: number
  ) => {
    setSubjectsProgress((prev) => {
      const rec = prev.subjects[subjectId];
      const best =
        rec.bestQuizGrade === null ? gradeOver10 : Math.max(rec.bestQuizGrade, gradeOver10);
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
    const freshLengua = createInitialProgress();
    const freshSubjects = createInitialSubjectsProgress();
    const freshEngagement = createInitialEngagementState();
    setProgress(freshLengua);
    setSubjectsProgress(freshSubjects);
    setDailyEngagement(freshEngagement);
    saveProgress(freshLengua);
    saveSubjectsProgress(freshSubjects);
    saveEngagementState(freshEngagement);
    setView({ type: 'hub' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8FF] text-slate-900 flex flex-col">
      <TopNav
        view={view}
        mistakesCount={progress.mistakes.length}
        onNavigate={navigate}
        onOpenSubject={(sid) => openSubject(sid)}
        onOpenSearch={() => openSearch()}
      />

      <main className="flex-1 pb-20 md:pb-0">
        {view.type === 'hub' && (
          <PlatformHub
            lenguaProgress={progress}
            subjectsProgress={subjectsProgress}
            dailyEngagement={dailyEngagement}
            onClaimMission={handleClaimMission}
            onOpenSubject={openSubject}
            onNavigate={navigate}
            onOpenSearch={openSearch}
            onResetAllProgress={handleResetProgress}
          />
        )}

        {view.type === 'home' && (
          <HomeDashboard
            progress={progress}
            onOpenUnit={(uid) => openUnit(uid)}
            onOpenSubject={openSubject}
            onNavigate={navigate}
            onBackToHub={() => navigate({ type: 'hub' })}
            onOpenSearch={openSearch}
            onResetProgress={handleResetProgress}
          />
        )}

        {view.type === 'subject' && (
          <SubjectWorkspace
            key={view.subjectId}
            subjectId={view.subjectId}
            activeTab={view.tab}
            record={subjectsProgress.subjects[view.subjectId]}
            onSelectSubject={(sid) => openSubject(sid)}
            onSelectTab={(tab) => openSubject(view.subjectId, tab)}
            onBackToHub={() => navigate({ type: 'hub' })}
            onOpenSearch={openSearch}
            onMasterFlashcard={handleMasterFlashcard}
            onCompletePractice={handleCompleteSubjectPractice}
            onFinishQuiz={handleFinishSubjectQuiz}
            onFinishQuickChallenge={handleFinishSubjectQuick}
          />
        )}

        {view.type === 'unit' && (
          <UnitWorkspace
            unitId={view.unitId}
            activeTab={view.tab}
            progress={progress}
            onSelectUnit={(uid) => openUnit(uid, 'explicacion')}
            onSelectTab={(tab) => openUnit(view.unitId, tab)}
            onBackHome={() => navigate({ type: 'home' })}
            onOpenGames={() => navigate({ type: 'games' })}
            onOpenReview={() => navigate({ type: 'review' })}
            onOpenExam={() => navigate({ type: 'exam' })}
            onOpenSearch={openSearch}
            onCompletePractice={handleCompletePractice}
            onAnswerWrong={handleRecordMistake}
            onFinishMiniTest={handleFinishMiniTest}
          />
        )}

        {view.type === 'games' && (
          <GamesArena
            highScores={progress.gameHighScores}
            onFinishGame={handleFinishGame}
          />
        )}

        {view.type === 'studio' && (
          <StudyStudioWorkspace
            initialTab={view.tab ?? 'calendario'}
            studio={studioState}
            onUpdateStudio={(updater) => setStudioState((prev) => updater(prev))}
            onRewardPoints={(pts) =>
              setSubjectsProgress((prev) => ({ ...prev, points: prev.points + pts }))
            }
          />
        )}

        {view.type === 'review' && (
          <ReviewBank
            mistakes={progress.mistakes}
            masteredCount={progress.masteredMistakeIds.length}
            onResolveMistake={handleResolveMistake}
            onOpenExam={() => navigate({ type: 'exam' })}
            onOpenUnit={(uid) => openUnit(uid)}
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
            onOpenReview={() => navigate({ type: 'review' })}
            onOpenUnit={(uid) => openUnit(uid)}
          />
        )}
      </main>

      <MobileBottomNav
        view={view}
        mistakesCount={progress.mistakes.length}
        onNavigate={navigate}
      />

      <CourseSearchModal
        open={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />
    </div>
  );
}

