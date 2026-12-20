import { useLearning } from './Learning';
import { gameSet } from '../utils/play';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Lightbulb,
  Rocket,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { SubjectLanguage } from '../types/subjects';
import type { ArenaSubjectFilter } from '../utils/multiGamesEngine';
import {
  MAX_DECODER_MISTAKES,
  countWrongGuesses,
  getDecoderWordsForFilter,
  getNextHintLetter,
  isLetterInWord,
  isWordSolved,
  normalizeDecoderChar,
  scoreDecoderRound,
} from '../utils/wordDecoderEngine';
import { playGameSound } from '../utils/soundFx';
import { ConfettiBurst, FloatingScorePop } from './GameJuiceOverlay';

interface WordDecoderGameProps {
  filter: ArenaSubjectFilter;
  language: SubjectLanguage;
  filterLabel: string;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}

const KEYBOARD_ROWS_ES = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

const KEYBOARD_ROWS_INTL = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

const LOCALE_COPY: Record<
  SubjectLanguage,
  {
    kicker: string;
    roundLabel: (i: number, total: number) => string;
    energyLabel: string;
    clueLabel: string;
    hintBtn: string;
    hintUsed: string;
    solvedTitle: (pts: number) => string;
    failedTitle: (word: string) => string;
    nextBtn: string;
    finishBtn: string;
    resultHeading: string;
    newRecord: string;
    playAgain: string;
    backHub: string;
    keyboardTip: string;
  }
> = {
  castellano: {
    kicker: 'DESCIFRA EL CONCEPTO · COHETE 1º ESO',
    roundLabel: (i, total) => `Palabra ${i} de ${total}`,
    energyLabel: 'Energía del cohete',
    clueLabel: 'Pista del temario',
    hintBtn: 'Revelar 1 letra (−10 pts)',
    hintUsed: 'Comodín usado',
    solvedTitle: (pts) => `¡Concepto descifrado! +${pts} pts`,
    failedTitle: (word) => `Sin energía. La palabra era: ${word}`,
    nextBtn: 'Siguiente concepto',
    finishBtn: 'Ver puntuación final',
    resultHeading: '¡Misión de Vocabulario Completada!',
    newRecord: '¡Nuevo récord personal guardado!',
    playAgain: 'Jugar otra vez',
    backHub: 'Volver a la Sala de Juegos',
    keyboardTip: 'Pulsa las letras en pantalla o usa tu teclado físico.',
  },
  euskera: {
    kicker: 'KONTZEPTUA ASMATU · 1. DBH SUZIRIA',
    roundLabel: (i, total) => `${i}. hitza (${total}-tik)`,
    energyLabel: 'Suziriaren energia',
    clueLabel: 'Gai-zerrendako pista',
    hintBtn: 'Letra 1 erakutsi (−10 pt)',
    hintUsed: 'Laguntza erabilita',
    solvedTitle: (pts) => `Bikain asmatuta! +${pts} puntu`,
    failedTitle: (word) => `Energiarik gabe. Hitza hau zen: ${word}`,
    nextBtn: 'Hurrengo kontzeptua',
    finishBtn: 'Ikusi emaitza',
    resultHeading: 'Hiztegi Misioa Osatuta!',
    newRecord: 'Errekor pertsonal berria gordeta!',
    playAgain: 'Berriro jokatu',
    backHub: 'Itzuli Joko Gelara',
    keyboardTip: 'Sakatu pantailako letrak edo erabili zure teklatua.',
  },
  english: {
    kicker: 'CONCEPT DECODER · ROCKET CHALLENGE',
    roundLabel: (i, total) => `Word ${i} of ${total}`,
    energyLabel: 'Rocket Shield Energy',
    clueLabel: 'Curriculum Clue',
    hintBtn: 'Reveal 1 letter (−10 pts)',
    hintUsed: 'Hint used',
    solvedTitle: (pts) => `Concept decoded! +${pts} pts`,
    failedTitle: (word) => `Out of energy! The word was: ${word}`,
    nextBtn: 'Next concept',
    finishBtn: 'See final score',
    resultHeading: 'Vocabulary Mission Complete!',
    newRecord: 'New personal record saved!',
    playAgain: 'Play again',
    backHub: 'Back to Games Arena',
    keyboardTip: 'Tap the letters below or type on your keyboard.',
  },
  francais: {
    kicker: 'DÉCODEUR DE CONCEPTS · FUSÉE 1º ESO',
    roundLabel: (i, total) => `Mot ${i} sur ${total}`,
    energyLabel: 'Énergie de la fusée',
    clueLabel: 'Indice du programme',
    hintBtn: 'Révéler 1 lettre (−10 pts)',
    hintUsed: 'Indice utilisé',
    solvedTitle: (pts) => `Concept décodé ! +${pts} pts`,
    failedTitle: (word) => `Plus d’énergie ! Le mot était : ${word}`,
    nextBtn: 'Concept suivant',
    finishBtn: 'Voir le score final',
    resultHeading: 'Mission Vocabulaire Terminée !',
    newRecord: 'Nouveau record personnel enregistré !',
    playAgain: 'Rejouer',
    backHub: 'Retour à la Salle de Jeux',
    keyboardTip: 'Clique sur les lettres ou utilise ton clavier.',
  },
};

export function WordDecoderGame({
  filter,
  language,
  filterLabel,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: WordDecoderGameProps) {
  const { masteryAttempt } = useLearning();
  const draw = () => gameSet(filter, getDecoderWordsForFilter, 8);
  const [words, redeal] = useState(draw);
  const t = LOCALE_COPY[language];
  const rows =
    language === 'castellano' || language === 'euskera' ? KEYBOARD_ROWS_ES : KEYBOARD_ROWS_INTL;

  const [index, setIndex] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);
  const [usedHint, setUsedHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [roundPoints, setRoundPoints] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);
  const [pop, setPop] = useState<{ key: number; label: string | null }>({
    key: 0,
    label: null,
  });
  const [finished, setFinished] = useState(false);

  const reportedRef = useRef(false);
  const [previous, remember] = useState(bestScore);
  const current = words[index] ?? words[0];

  const wrongCount = countWrongGuesses(current.word, guessed);
  const solved = isWordSolved(current.word, guessed);
  const failed = !solved && wrongCount >= MAX_DECODER_MISTAKES;
  const roundEnded = solved || failed;
  const energyLeft = Math.max(0, MAX_DECODER_MISTAKES - wrongCount);

  const handleGuess = useCallback(
    (rawLetter: string, viaHint = false) => {
      if (roundEnded || finished) return;
      const letter = normalizeDecoderChar(rawLetter);
      if (!letter || guessed.includes(letter)) return;

      const nextGuessed = [...guessed, letter];
      setGuessed(nextGuessed);

      if (isLetterInWord(current.word, letter)) {
        if (isWordSolved(current.word, nextGuessed)) {
          masteryAttempt('game/word/' + current.id, current.subjectId, 'game',
            usedHint || viaHint ? 'assisted' : wrongCount === 0 ? 'first-correct' : 'first-miss');
          const nextStreak = streak + 1;
          const pts = scoreDecoderRound(wrongCount, nextStreak, usedHint);
          setScore((prev) => prev + pts);
          setStreak(nextStreak);
          setSolvedCount((c) => c + 1);
          setRoundPoints(pts);
          setPop({ key: Date.now(), label: `+${pts} PTS` });
          playGameSound(nextStreak >= 2 ? 'combo' : 'victory', soundEnabled);
        } else {
          playGameSound('snap', soundEnabled);
        }
      } else {
        const nextWrong = countWrongGuesses(current.word, nextGuessed);
        masteryAttempt('game/word/' + current.id, current.subjectId, 'game', 'first-miss');
        setShakeKey((k) => k + 1);
        playGameSound(nextWrong >= MAX_DECODER_MISTAKES ? 'shield' : 'wrong', soundEnabled);
        if (nextWrong >= MAX_DECODER_MISTAKES) {
          setStreak(0);
        }
      }
    },
    [current.id, current.subjectId, current.word, masteryAttempt, finished, guessed, roundEnded, soundEnabled, streak, usedHint, wrongCount],
  );

  // Physical keyboard support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]') || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key;
      if (/^[a-zA-ZñÑ]$/.test(key)) {
        e.preventDefault();
        handleGuess(key);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleGuess]);

  const handleUseHint = () => {
    if (usedHint || roundEnded) return;
    const nextLetter = getNextHintLetter(current.word, guessed);
    if (!nextLetter) return;
    setUsedHint(true);
    masteryAttempt('game/word/' + current.id, current.subjectId, 'game', 'hint-seen');
    handleGuess(nextLetter, true);
  };

  const handleNext = () => {
    if (index + 1 >= words.length) {
      setFinished(true);
      playGameSound('victory', soundEnabled);
      if (!reportedRef.current) {
        reportedRef.current = true;
        onFinish(score);
      }
      return;
    }
    setIndex((i) => i + 1);
    setGuessed([]);
    setUsedHint(false);
    setRoundPoints(0);
  };

  const handleRestart = () => {
    redeal(draw());
    remember(Math.max(previous, score));
    reportedRef.current = false;
    setIndex(0);
    setGuessed([]);
    setUsedHint(false);
    setScore(0);
    setStreak(0);
    setSolvedCount(0);
    setRoundPoints(0);
    setFinished(false);
    setPop({ key: 0, label: null });
  };

  if (finished) {
    const isNewRecord = score > previous && score > 0;
    return (
      <section className="bg-white rounded-3xl border border-sky-200 p-6 sm:p-8 space-y-6 relative overflow-hidden animate-pop-in">
        <ConfettiBurst active />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-sky-700">
            <Trophy className="w-4 h-4" />
            <span>{filterLabel}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {t.resultHeading}
          </h2>
          {isNewRecord && (
            <p className="text-sm font-semibold text-amber-700 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              {t.newRecord}
            </p>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
            <div className="text-xs font-mono text-sky-700">Score</div>
            <div className="font-display text-3xl font-bold text-sky-950 tabular-nums mt-1">
              {score} pts
            </div>
          </div>
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="text-xs font-mono text-emerald-700">Descifradas</div>
            <div className="font-display text-3xl font-bold text-emerald-950 tabular-nums mt-1">
              {solvedCount}/{words.length}
            </div>
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 col-span-2 sm:col-span-1">
            <div className="text-xs font-mono text-amber-700">Récord</div>
            <div className="font-display text-3xl font-bold text-amber-950 tabular-nums mt-1">
              {Math.max(bestScore, score)} pts
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.playAgain}</span>
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-semibold text-sm min-h-[44px]"
          >
            <span>{t.backHub}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      key={shakeKey > 0 ? `dec-shake-${shakeKey}` : 'dec-steady'}
      className={`bg-white rounded-3xl border border-sky-200 p-5 sm:p-8 space-y-6 relative overflow-hidden ${
        shakeKey > 0 && !solved ? 'animate-shake' : ''
      }`}
    >
      <ConfettiBurst active={solved} />
      <FloatingScorePop popKey={pop.key} label={pop.label} tone="emerald" />

      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-sky-700">
          <Rocket className="w-4 h-4" />
          <span>{t.kicker}</span>
        </div>
        <div className="flex items-center gap-4 text-xs sm:text-sm font-mono">
          <span className="text-slate-600 tabular-nums">{t.roundLabel(index + 1, words.length)}</span>
          <span className="font-bold text-sky-800 tabular-nums">{score} pts</span>
          <span className="inline-flex items-center gap-1 font-bold text-amber-600 tabular-nums">
            <Flame className="w-3.5 h-3.5" />x{streak >= 4 ? 2 : streak >= 2 ? 1.5 : 1}
          </span>
        </div>
      </div>

      {/* Visual Rocket Shield + Clue Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Rocket Energy Core Visual */}
        <div className="md:col-span-4 rounded-2xl bg-slate-950 text-white p-4 flex flex-col items-center justify-center gap-3">
          <svg
            viewBox="0 0 120 96"
            className={`w-28 h-22 transition-transform duration-300 ${
              solved ? '-translate-y-2 scale-105' : ''
            }`}
            aria-hidden="true"
          >
            {/* Stars */}
            <circle cx="18" cy="20" r="1.5" fill="#bae6fd" className="animate-twinkle" />
            <circle cx="100" cy="28" r="1.8" fill="#fef08a" className="animate-twinkle" />
            <circle cx="24" cy="70" r="1.3" fill="#e0e7ff" />
            {/* Flame */}
            {(energyLeft > 0 || solved) && (
              <polygon
                points="52,70 60,92 68,70"
                fill={solved ? '#34d399' : energyLeft <= 2 ? '#fb7185' : '#fbbf24'}
              />
            )}
            {/* Fins */}
            <polygon points="44,54 32,70 46,68" fill="#0284c7" />
            <polygon points="76,54 88,70 74,68" fill="#0284c7" />
            {/* Hull */}
            <path
              d="M60 12 C72 24 75 44 74 68 L46 68 C45 44 48 24 60 12 Z"
              fill={failed ? '#475569' : '#f8fafc'}
            />
            <path d="M60 12 C67 19 70 26 72 34 L48 34 C50 26 53 19 60 12 Z" fill="#38bdf8" />
            {/* Porthole */}
            <circle
              cx="60"
              cy="47"
              r="7"
              fill={solved ? '#10b981' : failed ? '#f43f5e' : '#0ea5e9'}
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </svg>

          <div className="w-full space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-sky-200">{t.energyLabel}</span>
              <span className="font-bold tabular-nums text-emerald-300">
                {energyLeft}/{MAX_DECODER_MISTAKES}
              </span>
            </div>
            <div className="grid grid-cols-6 gap-1">
              {Array.from({ length: MAX_DECODER_MISTAKES }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-colors ${
                    i < energyLeft
                      ? energyLeft <= 2
                        ? 'bg-rose-400'
                        : 'bg-emerald-400'
                      : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Clue + Letter Slots */}
        <div className="md:col-span-8 space-y-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-sky-700 uppercase">
              {current.subjectLabel} · {t.clueLabel}
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
              {current.clue}
            </p>
          </div>

          {/* Secret Word Letter Boxes */}
          <div aria-label="Palabra secreta" className="flex flex-wrap items-center gap-2 pt-1">
            {current.word.split('').map((ch, idx) => {
              const norm = normalizeDecoderChar(ch);
              const isRevealed = !norm || guessed.includes(norm) || failed;
              return (
                <div
                  key={idx}
                  data-testid="decoder-slot"
                  className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-2 flex items-center justify-center font-display text-xl sm:text-2xl font-bold transition-all ${
                    solved
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-900 animate-pop-in'
                      : failed && !guessed.includes(norm)
                        ? 'bg-rose-50 border-rose-300 text-rose-800'
                        : isRevealed
                          ? 'bg-sky-50 border-sky-400 text-sky-950 animate-pop-in'
                          : 'bg-slate-50 border-slate-300 text-transparent'
                  }`}
                >
                  {isRevealed ? ch : '_'}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Round Result Banner */}
      {roundEnded && (
        <div
          className={`rounded-2xl border p-4 space-y-1 text-sm animate-pop-in ${
            solved
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : 'bg-rose-50 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex items-center gap-2 font-bold">
            {solved ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
            )}
            <span>{solved ? t.solvedTitle(roundPoints) : t.failedTitle(current.word)}</span>
          </div>
          <p className="leading-relaxed">{current.explanation}</p>
        </div>
      )}

      {/* Interactive Virtual Keyboard */}
      {!roundEnded && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">{t.keyboardTip}</span>
            <button
              type="button"
              disabled={usedHint}
              onClick={handleUseHint}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-amber-200 bg-amber-50 hover:bg-amber-100 disabled:opacity-45 text-xs font-bold text-amber-900 min-h-[38px]"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>{usedHint ? t.hintUsed : t.hintBtn}</span>
            </button>
          </div>

          <div className="space-y-2">
            {rows.map((row, rIdx) => (
              <div key={rIdx} className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                {row.map((letter) => {
                  const alreadyGuessed = guessed.includes(letter);
                  const hit = alreadyGuessed && isLetterInWord(current.word, letter);
                  return (
                    <button
                      key={letter}
                      type="button"
                      disabled={alreadyGuessed}
                      onClick={() => handleGuess(letter)}
                      className={`min-w-[34px] sm:min-w-[44px] h-11 sm:h-12 px-2 rounded-xl border-2 font-display font-bold text-sm sm:text-base transition-all ${
                        hit
                          ? 'bg-emerald-600 border-emerald-700 text-white'
                          : alreadyGuessed
                            ? 'bg-slate-100 border-slate-200 text-slate-400 line-through'
                            : 'bg-white border-slate-200 hover:border-sky-500 hover:bg-sky-50 text-slate-900 shadow-[0_2px_0_0_#CBD5E1] active:translate-y-0.5 active:shadow-none'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Round Button */}
      {roundEnded && (
        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold min-h-[44px]"
          >
            <span>{index + 1 >= words.length ? t.finishBtn : t.nextBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
