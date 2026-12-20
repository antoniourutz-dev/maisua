import { useLearning } from './Learning';
import { gameSet } from '../utils/play';
import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  Puzzle,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { SubjectLanguage } from '../types/subjects';
import type { ArenaSubjectFilter } from '../utils/multiGamesEngine';
import {
  evaluateSequenceAttempt,
  getArcadeComboMultiplier,
  getSequencePuzzlesForFilter,
  shuffleTilesNonSolved,
} from '../utils/arcadeGamesEngine';
import { playGameSound } from '../utils/soundFx';
import { ConfettiBurst, FloatingScorePop } from './GameJuiceOverlay';

interface SequenceBuilderGameProps {
  filter: ArenaSubjectFilter;
  language: SubjectLanguage;
  filterLabel: string;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}

const SEQ_LOCALE: Record<
  SubjectLanguage,
  {
    badge: string;
    puzzleCounter: (i: number, total: number) => string;
    slotsHeading: string;
    bankHeading: string;
    slotEmpty: (n: number) => string;
    hintBtn: string;
    resetSlotsBtn: string;
    checkBtn: string;
    nextBtn: string;
    finishBtn: string;
    perfectFeedback: (pts: number) => string;
    retryFeedback: (matched: number, total: number) => string;
    completeTitle: string;
    playAgain: string;
    backHub: string;
    scoreLabel: string;
    comboLabel: string;
    solvedLabel: string;
    newRecord: string;
  }
> = {
  castellano: {
    badge: 'CONSTRUCTOR EXPRÉS · ENCAJA LAS FICHAS EN ORDEN',
    puzzleCounter: (i, t) => `Reto ${i} de ${t}`,
    slotsHeading: 'Tu secuencia (toca una ficha colocada para quitarla):',
    bankHeading: 'Fichas disponibles (toca para encajar en el siguiente hueco):',
    slotEmpty: (n) => `Paso ${n}`,
    hintBtn: 'Ver pista',
    resetSlotsBtn: 'Vaciar',
    checkBtn: 'Comprobar orden',
    nextBtn: 'Siguiente reto',
    finishBtn: 'Ver resultado',
    perfectFeedback: (pts) => `¡Encaje perfecto! +${pts} pts`,
    retryFeedback: (m, t) =>
      `Tienes ${m} de ${t} fichas en su sitio exacto. ¡Ajusta el orden y vuelve a probar!`,
    completeTitle: '¡Constructor maestro completado!',
    playAgain: 'Jugar otra vez',
    backHub: 'Volver a juegos',
    scoreLabel: 'Puntos',
    comboLabel: 'Mejor combo',
    solvedLabel: 'Retos resueltos',
    newRecord: '¡Nuevo récord personal guardado!',
  },
  euskera: {
    badge: 'ERAIKITZAILE AZKARRA · ORDENATU FITXAK',
    puzzleCounter: (i, t) => `${i}. erronka (${t}-tik)`,
    slotsHeading: 'Zure sekuentzia (sakatu jarritako fitxa kentzeko):',
    bankHeading: 'Fitxa erabilgarriak (sakatu ordenan jartzeko):',
    slotEmpty: (n) => `${n}. urratsa`,
    hintBtn: 'Ikusi pista',
    resetSlotsBtn: 'Hustu',
    checkBtn: 'Egiaztatu ordena',
    nextBtn: 'Hurrengo erronka',
    finishBtn: 'Ikusi emaitza',
    perfectFeedback: (pts) => `Primeran! +${pts} puntu`,
    retryFeedback: (m, t) => `${m}/${t} fitxa daude leku zuzenean. Doitu ordena eta saiatu berriro!`,
    completeTitle: 'Erronka guztiak eraikita!',
    playAgain: 'Jokatu berriro',
    backHub: 'Itzuli jokoetara',
    scoreLabel: 'Puntuak',
    comboLabel: 'Konbo onena',
    solvedLabel: 'Osatutakoak',
    newRecord: 'Errekor pertsonal berria gorde da!',
  },
  english: {
    badge: 'EXPRESS BUILDER · SNAP TILES IN ORDER',
    puzzleCounter: (i, t) => `Challenge ${i} of ${t}`,
    slotsHeading: 'Your sequence (tap a placed tile to remove it):',
    bankHeading: 'Available tiles (tap to snap into the next slot):',
    slotEmpty: (n) => `Step ${n}`,
    hintBtn: 'Show hint',
    resetSlotsBtn: 'Clear',
    checkBtn: 'Check Order',
    nextBtn: 'Next Challenge',
    finishBtn: 'See Final Score',
    perfectFeedback: (pts) => `Perfect snap! +${pts} pts`,
    retryFeedback: (m, t) => `${m} of ${t} tiles are in the right spot. Swap and try again!`,
    completeTitle: 'Master Builder Complete!',
    playAgain: 'Play Again',
    backHub: 'Back to Arena',
    scoreLabel: 'Score',
    comboLabel: 'Best Combo',
    solvedLabel: 'Solved',
    newRecord: 'New personal high score saved!',
  },
  francais: {
    badge: 'CONSTRUCTEUR EXPRESS · PLACE LES TUILES DANS L’ORDRE',
    puzzleCounter: (i, t) => `Défi ${i} sur ${t}`,
    slotsHeading: 'Ta séquence (clique sur une tuile placée pour la retirer) :',
    bankHeading: 'Tuiles disponibles (clique pour encastrer) :',
    slotEmpty: (n) => `Étape ${n}`,
    hintBtn: 'Voir l’indice',
    resetSlotsBtn: 'Effacer',
    checkBtn: 'Vérifier l’ordre',
    nextBtn: 'Défi suivant',
    finishBtn: 'Voir le score',
    perfectFeedback: (pts) => `Parfait ! +${pts} pts`,
    retryFeedback: (m, t) => `${m} tuile(s) sur ${t} sont bien placées. Ajuste l’ordre et réessaie !`,
    completeTitle: 'Défi Constructeur terminé !',
    playAgain: 'Rejouer',
    backHub: 'Retour aux jeux',
    scoreLabel: 'Score',
    comboLabel: 'Meilleur combo',
    solvedLabel: 'Réussis',
    newRecord: 'Nouveau record personnel enregistré !',
  },
};

export function SequenceBuilderGame({
  filter,
  language,
  filterLabel,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: SequenceBuilderGameProps) {
  const { masteryAttempt } = useLearning();
  const draw = () => gameSet(filter, getSequencePuzzlesForFilter, 8);
  const [puzzles, redeal] = useState(draw);
  const t = SEQ_LOCALE[language];

  const [index, setIndex] = useState(0);
  const [pool, setPool] = useState<string[]>(() => shuffleTilesNonSolved(puzzles[0].orderedTiles, 3));
  const [placed, setPlaced] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'emerald' | 'amber';
    text: string;
    detail?: string;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [pop, setPop] = useState<{ key: number; label: string | null }>({
    key: 0,
    label: null,
  });
  const reportedRef = useRef(false);
  const [previous, remember] = useState(bestScore);

  const puzzle = puzzles[index] ?? puzzles[0];

  const loadPuzzle = (nextIdx: number, items = puzzles) => {
    const nextP = items[nextIdx];
    setIndex(nextIdx);
    setPool(shuffleTilesNonSolved(nextP.orderedTiles, nextIdx * 7 + 5));
    setPlaced([]);
    setShowHint(false);
    setSolvedCurrent(false);
    setFeedback(null);
  };

  const restartAll = () => {
    remember(Math.max(previous, score));
    reportedRef.current = false;
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
    setPop({ key: 0, label: null });
    const next = draw();
    redeal(next);
    loadPuzzle(0, next);
  };

  const handlePickFromPool = (poolIdx: number) => {
    if (solvedCurrent) return;
    const tile = pool[poolIdx];
    setPool((prev) => prev.filter((_, i) => i !== poolIdx));
    setPlaced((prev) => [...prev, tile]);
    setFeedback(null);
    playGameSound('snap', soundEnabled);
  };

  const handleRemoveFromSlot = (slotIdx: number) => {
    if (solvedCurrent) return;
    const tile = placed[slotIdx];
    setPlaced((prev) => prev.filter((_, i) => i !== slotIdx));
    setPool((prev) => [...prev, tile]);
    setFeedback(null);
    playGameSound('flip', soundEnabled);
  };

  const handleResetCurrent = () => {
    if (solvedCurrent) return;
    setPool(shuffleTilesNonSolved(puzzle.orderedTiles, index * 11 + 9));
    setPlaced([]);
    setFeedback(null);
  };

  const handleCheck = () => {
    if (placed.length !== puzzle.orderedTiles.length || solvedCurrent) return;
    const nextStreak = streak + 1;
    const res = evaluateSequenceAttempt(placed, puzzle.orderedTiles, nextStreak);
    masteryAttempt('game/sequence/' + puzzle.id, puzzle.subjectId, 'game',
      res.isCorrect ? 'first-correct' : 'first-miss');
    if (res.isCorrect) {
      const nextScore = score + res.pointsAwarded;
      setScore(nextScore);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setSolvedCurrent(true);
      const mult = getArcadeComboMultiplier(nextStreak);
      playGameSound(mult >= 2 ? 'combo' : 'correct', soundEnabled);
      setPop({
        key: Date.now(),
        label: mult > 1 ? `+${res.pointsAwarded} PTS · x${mult}!` : `+${res.pointsAwarded} PTS`,
      });
      setFeedback({
        tone: 'emerald',
        text: t.perfectFeedback(res.pointsAwarded),
        detail: puzzle.explanation,
      });
    } else {
      setStreak(0);
      setShakeKey((k) => k + 1);
      playGameSound('wrong', soundEnabled);
      setFeedback({
        tone: 'amber',
        text: t.retryFeedback(res.matchedCount, puzzle.orderedTiles.length),
      });
    }
  };

  const handleNext = () => {
    if (index + 1 >= puzzles.length) {
      setFinished(true);
      playGameSound('victory', soundEnabled);
      if (!reportedRef.current) {
        reportedRef.current = true;
        onFinish(score);
      }
      return;
    }
    loadPuzzle(index + 1);
  };

  if (finished) {
    const isNewRecord = score > previous && score > 0;
    return (
      <section className="bg-white rounded-3xl border border-indigo-200 p-6 sm:p-8 space-y-6 relative overflow-hidden animate-pop-in">
        <ConfettiBurst active />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-indigo-700">
            <Trophy className="w-4 h-4" />
            <span>{filterLabel}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {t.completeTitle}
          </h2>
          {isNewRecord && (
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
              <Sparkles className="w-4 h-4" />
              <span>{t.newRecord}</span>
            </p>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-indigo-50 border border-indigo-200 p-4 text-center">
            <div className="text-xs font-mono text-indigo-700">{t.scoreLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums mt-1">
              {score}
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center">
            <div className="text-xs font-mono text-emerald-700">{t.solvedLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums mt-1">
              {puzzles.length}/{puzzles.length}
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-center">
            <div className="text-xs font-mono text-amber-800">{t.comboLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tabular-nums mt-1">
              x{getArcadeComboMultiplier(bestStreak)}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={restartAll}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold text-sm min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.playAgain}</span>
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm min-h-[44px]"
          >
            <span>{t.backHub}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      key={shakeKey > 0 ? `seq-shake-${shakeKey}` : 'seq-steady'}
      className={`bg-white rounded-3xl border border-indigo-200 p-5 sm:p-7 space-y-5 relative overflow-hidden shadow-xs ${
        shakeKey > 0 ? 'animate-shake' : ''
      }`}
    >
      <FloatingScorePop popKey={pop.key} label={pop.label} tone="amber" />

      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-indigo-700">
          <Puzzle className="w-4 h-4" />
          <span>{t.badge}</span>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm font-mono font-bold tabular-nums">
          <span className="text-slate-600">{t.puzzleCounter(index + 1, puzzles.length)}</span>
          <span className="text-indigo-700">{score} pts</span>
          <span className="inline-flex items-center gap-1 text-amber-600">
            <Flame className="w-4 h-4" />x{getArcadeComboMultiplier(streak)}
          </span>
        </div>
      </div>

      {/* Mission Prompt */}
      <div className="space-y-1.5">
        <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
          {puzzle.subjectLabel}
        </span>
        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
          {puzzle.mission}
        </h3>
      </div>

      {/* Target Sequence Slots */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-500">{t.slotsHeading}</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {puzzle.orderedTiles.map((_, slotIdx) => {
            const tile = placed[slotIdx];
            const isExactMatch = solvedCurrent && tile === puzzle.orderedTiles[slotIdx];
            return (
              <button
                key={slotIdx}
                type="button"
                disabled={!tile || solvedCurrent}
                onClick={() => handleRemoveFromSlot(slotIdx)}
                className={`min-h-[60px] rounded-2xl border-2 px-3.5 py-3 flex items-center justify-between gap-2 text-left transition-all ${
                  isExactMatch
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950 animate-pop-in'
                    : tile
                      ? 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 animate-pop-in cursor-pointer'
                      : 'bg-slate-50 border-dashed border-slate-300 text-slate-400 cursor-default'
                }`}
              >
                <span className="text-xs font-mono font-bold opacity-75 shrink-0">{slotIdx + 1}.</span>
                <span className="font-display font-bold text-sm sm:text-base flex-1 truncate">
                  {tile ?? t.slotEmpty(slotIdx + 1)}
                </span>
                {isExactMatch && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tile Bank */}
      {!solvedCurrent && (
        <div className="space-y-2 pt-1">
          <div className="text-xs font-semibold text-slate-500">{t.bankHeading}</div>
          <div className="flex flex-wrap gap-2.5 min-h-[52px]">
            {pool.map((tile, poolIdx) => (
              <button
                key={`${tile}-${poolIdx}`}
                type="button"
                data-testid="sequence-bank-tile"
                onClick={() => handlePickFromPool(poolIdx)}
                className="px-4 py-2.5 rounded-xl border-2 border-indigo-200 bg-white hover:border-indigo-500 hover:bg-indigo-50 hover:-translate-y-0.5 active:translate-y-0.5 text-sm sm:text-base font-display font-bold text-slate-900 shadow-[0_3px_0_0_#C7D2FE] active:shadow-none transition-all min-h-[46px]"
              >
                {tile}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hint Drawer */}
      {showHint && !solvedCurrent && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs sm:text-sm text-amber-950 flex items-start gap-2 animate-pop-in">
          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{puzzle.hint}</span>
        </div>
      )}

      {/* Feedback Box */}
      {feedback && (
        <div
          className={`rounded-2xl border p-4 space-y-1 text-sm animate-pop-in ${
            feedback.tone === 'emerald'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {feedback.tone === 'emerald' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-amber-600 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
          {feedback.detail && <p className="leading-relaxed">{feedback.detail}</p>}
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
        {!solvedCurrent ? (
          <>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!showHint) masteryAttempt('game/sequence/' + puzzle.id, puzzle.subjectId, 'game', 'hint-seen');
                  setShowHint(!showHint);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50 text-xs sm:text-sm font-semibold text-slate-700 min-h-[44px]"
              >
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>{t.hintBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleResetCurrent}
                disabled={placed.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs sm:text-sm font-semibold text-slate-700 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t.resetSlotsBtn}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={placed.length !== puzzle.orderedTiles.length}
              onClick={handleCheck}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-40 text-white text-sm font-bold min-h-[44px] transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.checkBtn}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold min-h-[44px]"
          >
            <span>{index + 1 >= puzzles.length ? t.finishBtn : t.nextBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );
}
