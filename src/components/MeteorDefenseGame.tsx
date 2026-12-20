import { useLearning } from './Learning';
import { gameSet } from '../utils/play';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Flame, Pause, Play, Rocket, RotateCcw, Shield, Sparkles, Trophy, Zap } from 'lucide-react';
import type { SubjectLanguage } from '../types/subjects';
import type { ArenaSubjectFilter } from '../utils/multiGamesEngine';
import {
  buildMeteorLanes,
  getArcadeComboMultiplier,
  getMeteorWavesForFilter,
  scoreMeteorHit,
  stepMeteorFall,
  type ActiveMeteorLane,
  type ArcadeSpeedMode,
} from '../utils/arcadeGamesEngine';
import { playGameSound } from '../utils/soundFx';
import { ConfettiBurst, FloatingScorePop } from './GameJuiceOverlay';

type MeteorGameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface MeteorDefenseGameProps {
  filter: ArenaSubjectFilter;
  language: SubjectLanguage;
  filterLabel: string;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}

const LOCALE_COPY: Record<
  SubjectLanguage,
  {
    badge: string;
    title: string;
    subtitle: string;
    controlsHint: string;
    normalLabel: string;
    turboLabel: string;
    startBtn: string;
    waveLabel: string;
    scoreLabel: string;
    comboLabel: string;
    shieldLabel: string;
    pauseBtn: string;
    resumeBtn: string;
    pausedHeading: string;
    hitFeedback: (pts: number) => string;
    missFeedback: string;
    impactFeedback: string;
    victoryTitle: string;
    defeatTitle: string;
    playAgain: string;
    backHub: string;
    newRecord: string;
  }
> = {
  castellano: {
    badge: 'ARCADE 2D EN DIRECTO · DEFENSA ESPACIAL',
    title: 'Lluvia de Meteoritos 1º ESO',
    subtitle:
      '¡Protege la estación orbital! Dispara al meteorito con la respuesta correcta antes de que impacte contra tus escudos.',
    controlsHint: 'Toca un meteorito o pulsa las teclas 1, 2 o 3 para disparar el láser.',
    normalLabel: 'Velocidad Normal',
    turboLabel: 'Modo Turbo (+puntos)',
    startBtn: '¡Despegar y defender!',
    waveLabel: 'Oleada',
    scoreLabel: 'Puntos',
    comboLabel: 'Combo',
    shieldLabel: 'Escudos',
    pauseBtn: 'Pausa',
    resumeBtn: 'Seguir',
    pausedHeading: 'Misión en pausa',
    hitFeedback: (pts) => `¡Impacto directo! +${pts} pts`,
    missFeedback: '¡Láser desviado! Escudo dañado:',
    impactFeedback: '¡Impacto en el escudo! Respuesta correcta:',
    victoryTitle: '¡Estación salvada! Misión completada',
    defeatTitle: 'Escudos agotados — ¡Inténtalo otra vez!',
    playAgain: 'Jugar otra vez',
    backHub: 'Volver a juegos',
    newRecord: '¡Nuevo récord espacial guardado!',
  },
  euskera: {
    badge: 'ZUZENEKO 2D ARCADE · ESPAZIO-DEFENTSA',
    title: 'Meteorito-Euria 1. DBH',
    subtitle:
      'Babestu estazio orbitala! Tiro egin erantzun zuzena duen meteoritoari ezkutuak jo aurretik.',
    controlsHint: 'Sakatu meteoritoa edo erabili 1, 2, 3 teklak laserra jaurtitzeko.',
    normalLabel: 'Abiadura arrunta',
    turboLabel: 'Turbo modua (+puntu)',
    startBtn: 'Aireratu eta defendatu!',
    waveLabel: 'Olatua',
    scoreLabel: 'Puntuak',
    comboLabel: 'Konboa',
    shieldLabel: 'Ezkutuak',
    pauseBtn: 'Pausa',
    resumeBtn: 'Jarraitu',
    pausedHeading: 'Misioa pausatuta',
    hitFeedback: (pts) => `Bikain! +${pts} puntu`,
    missFeedback: 'Huts egin duzu! Ezkutu 1 galdu da:',
    impactFeedback: 'Meteoritoak ezkutua jo du! Erantzun zuzena:',
    victoryTitle: 'Estazioa salbatuta! Misioa osatuta',
    defeatTitle: 'Ezkuturik gabe — Saiatu berriro!',
    playAgain: 'Jokatu berriro',
    backHub: 'Itzuli jokoetara',
    newRecord: 'Errekor berria gorde da!',
  },
  english: {
    badge: 'LIVE 2D ARCADE · SPACE DEFENSE',
    title: 'Meteor Shower 1º ESO',
    subtitle:
      'Defend the orbital station! Blast the meteor carrying the correct answer before it hits your shields.',
    controlsHint: 'Tap any meteor or press keys 1, 2, or 3 to fire your plasma laser.',
    normalLabel: 'Normal Speed',
    turboLabel: 'Turbo Mode (+bonus)',
    startBtn: 'Launch Defense!',
    waveLabel: 'Wave',
    scoreLabel: 'Score',
    comboLabel: 'Combo',
    shieldLabel: 'Shields',
    pauseBtn: 'Pause',
    resumeBtn: 'Resume',
    pausedHeading: 'Mission Paused',
    hitFeedback: (pts) => `Direct hit! +${pts} pts`,
    missFeedback: 'Laser missed! Shield damaged:',
    impactFeedback: 'Shield impact! Correct answer:',
    victoryTitle: 'Station Saved! Mission Complete',
    defeatTitle: 'Shields depleted — Ready for a rematch?',
    playAgain: 'Play Again',
    backHub: 'Back to Arena',
    newRecord: 'New personal space record saved!',
  },
  francais: {
    badge: 'ARCADE 2D EN DIRECT · DÉFENSE SPATIALE',
    title: 'Pluie de Météorites 1º ESO',
    subtitle:
      'Protège la station orbitale ! Détruis la météorite avec la bonne réponse avant qu’elle ne touche tes boucliers.',
    controlsHint: 'Clique sur une météorite ou appuie sur 1, 2 ou 3 pour tirer au laser.',
    normalLabel: 'Vitesse normale',
    turboLabel: 'Mode Turbo (+points)',
    startBtn: 'Décoller et défendre !',
    waveLabel: 'Vague',
    scoreLabel: 'Score',
    comboLabel: 'Combo',
    shieldLabel: 'Boucliers',
    pauseBtn: 'Pause',
    resumeBtn: 'Reprendre',
    pausedHeading: 'Mission en pause',
    hitFeedback: (pts) => `Tir parfait ! +${pts} pts`,
    missFeedback: 'Raté ! Bouclier touché :',
    impactFeedback: 'Impact sur le bouclier ! Bonne réponse :',
    victoryTitle: 'Station sauvée ! Mission accomplie',
    defeatTitle: 'Boucliers épuisés — On recommence ?',
    playAgain: 'Rejouer',
    backHub: 'Retour aux jeux',
    newRecord: 'Nouveau record spatial enregistré !',
  },
};

const LANE_X_CENTERS = [17, 50, 83]; // percentages across the 2D arena

const STAR_FIELD = [
  { x: 6, y: 10, r: 1.8, delay: '0s', tint: 'bg-sky-100' },
  { x: 14, y: 38, r: 1.2, delay: '0.5s', tint: 'bg-indigo-200' },
  { x: 22, y: 24, r: 1.5, delay: '0.8s', tint: 'bg-sky-100' },
  { x: 31, y: 74, r: 1.9, delay: '1.3s', tint: 'bg-amber-100' },
  { x: 37, y: 14, r: 2.1, delay: '1.1s', tint: 'bg-white' },
  { x: 44, y: 48, r: 1.3, delay: '0.3s', tint: 'bg-sky-200' },
  { x: 53, y: 22, r: 1.6, delay: '1.6s', tint: 'bg-indigo-100' },
  { x: 61, y: 11, r: 1.5, delay: '0.4s', tint: 'bg-white' },
  { x: 67, y: 66, r: 1.9, delay: '1.7s', tint: 'bg-sky-100' },
  { x: 74, y: 35, r: 1.2, delay: '0.9s', tint: 'bg-amber-100' },
  { x: 79, y: 20, r: 2.0, delay: '1.5s', tint: 'bg-white' },
  { x: 86, y: 56, r: 1.5, delay: '0.6s', tint: 'bg-sky-200' },
  { x: 92, y: 15, r: 1.4, delay: '0.9s', tint: 'bg-indigo-200' },
  { x: 11, y: 64, r: 1.7, delay: '1.1s', tint: 'bg-white' },
  { x: 26, y: 52, r: 1.1, delay: '1.4s', tint: 'bg-sky-200' },
  { x: 58, y: 78, r: 1.4, delay: '0.2s', tint: 'bg-amber-100' },
  { x: 82, y: 76, r: 1.8, delay: '1.2s', tint: 'bg-sky-100' },
  { x: 95, y: 42, r: 1.3, delay: '0.7s', tint: 'bg-white' },
  { x: 4, y: 80, r: 1.2, delay: '1.8s', tint: 'bg-indigo-200' },
  { x: 49, y: 68, r: 1.6, delay: '0.5s', tint: 'bg-sky-100' },
];

export function MeteorDefenseGame({
  filter,
  language,
  filterLabel,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: MeteorDefenseGameProps) {
  const { masteryAttempt } = useLearning();
  const draw = () => gameSet(filter, getMeteorWavesForFilter, 10);
  const [waves, redeal] = useState(draw);
  const t = LOCALE_COPY[language];

  const [gameState, setGameState] = useState<MeteorGameState>('TITLE_MENU');
  const [speedMode, setSpeedMode] = useState<ArcadeSpeedMode>('normal');
  const [waveIdx, setWaveIdx] = useState(0);
  const [lanes, setLanes] = useState<ActiveMeteorLane[]>(() => buildMeteorLanes(waves[0], 1));
  const [meteorY, setMeteorY] = useState(6);
  const [shields, setShields] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [shipLane, setShipLane] = useState<0 | 1 | 2>(1);
  const [laserShot, setLaserShot] = useState<{
    key: number;
    lane: 0 | 1 | 2;
    targetY: number;
    hit: boolean;
  } | null>(null);
  const [banner, setBanner] = useState<{
    tone: 'emerald' | 'rose';
    title: string;
    detail: string;
  } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [scorePop, setScorePop] = useState<{
    key: number;
    label: string | null;
    tone: 'emerald' | 'amber' | 'rose';
  }>({ key: 0, label: null, tone: 'emerald' });
  const [isWaveTransition, setIsWaveTransition] = useState(false);

  const reportedRef = useRef(false);
  const [previous, remember] = useState(bestScore);
  const transitionTimerRef = useRef<number | null>(null);
  const meteorYRef = useRef(6);
  const shieldsRef = useRef(3);
  const scoreRef = useRef(0);

  useEffect(() => {
    meteorYRef.current = meteorY;
  }, [meteorY]);
  useEffect(() => {
    shieldsRef.current = shields;
  }, [shields]);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  const clearPendingTimer = () => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearPendingTimer();
  }, []);

  const finishGame = useCallback(
    (finalScore: number, won: boolean) => {
      clearPendingTimer();
      setGameState('GAME_OVER');
      playGameSound(won ? 'victory' : 'shield', soundEnabled);
      if (!reportedRef.current) {
        reportedRef.current = true;
        onFinish(finalScore);
      }
    },
    [onFinish, soundEnabled],
  );

  const advanceToNextWave = useCallback(
    (nextWaveIndex: number, nextShields: number, latestScore: number) => {
      if (nextShields <= 0) {
        finishGame(latestScore, false);
        return;
      }
      if (nextWaveIndex >= waves.length) {
        finishGame(latestScore, true);
        return;
      }
      setWaveIdx(nextWaveIndex);
      setLanes(buildMeteorLanes(waves[nextWaveIndex], nextWaveIndex * 3 + 2));
      setMeteorY(6);
      meteorYRef.current = 6;
      setBanner(null);
      setIsWaveTransition(false);
    },
    [finishGame, waves],
  );

  const startGame = (modeOverride?: ArcadeSpeedMode) => {
    clearPendingTimer();
    const chosenMode = modeOverride ?? speedMode;
    setSpeedMode(chosenMode);
    remember(Math.max(previous, score));
    reportedRef.current = false;
    setWaveIdx(0);
    const next = draw();
    redeal(next);
    setLanes(buildMeteorLanes(next[0], Math.floor(Math.random() * 12) + 1));
    setMeteorY(6);
    meteorYRef.current = 6;
    setShields(3);
    shieldsRef.current = 3;
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setBestStreak(0);
    setHits(0);
    setShipLane(1);
    setLaserShot(null);
    setBanner(null);
    setIsWaveTransition(false);
    setScorePop({ key: 0, label: null, tone: 'emerald' });
    setGameState('PLAYING');
    playGameSound('flip', soundEnabled);
  };

  const fireAtLane = useCallback(
    (laneIndex: 0 | 1 | 2) => {
      if (gameState !== 'PLAYING' || isWaveTransition) return;
      const currentWave = waves[waveIdx];
      const target = lanes.find((l) => l.lane === laneIndex);
      if (!currentWave || !target) return;

      setShipLane(laneIndex);
      setIsWaveTransition(true);
      const hitY = meteorYRef.current;
      setLaserShot({
        key: Date.now(),
        lane: laneIndex,
        targetY: hitY,
        hit: target.isCorrect,
      });

      masteryAttempt('game/meteor/' + currentWave.id, currentWave.subjectId, 'game',
        target.isCorrect ? 'first-correct' : 'first-miss');
      if (target.isCorrect) {
        const nextStreak = streak + 1;
        const { points, multiplier } = scoreMeteorHit(hitY, nextStreak, speedMode);
        const nextScore = scoreRef.current + points;
        scoreRef.current = nextScore;
        setScore(nextScore);
        setStreak(nextStreak);
        setBestStreak((prev) => Math.max(prev, nextStreak));
        setHits((h) => h + 1);
        playGameSound(multiplier >= 2 ? 'combo' : 'explode', soundEnabled);
        setScorePop({
          key: Date.now(),
          label: multiplier > 1 ? `+${points} PTS · COMBO x${multiplier}!` : `+${points} PTS`,
          tone: multiplier > 1 ? 'amber' : 'emerald',
        });
        setBanner({
          tone: 'emerald',
          title: t.hitFeedback(points),
          detail: currentWave.explanation,
        });
        transitionTimerRef.current = window.setTimeout(() => {
          advanceToNextWave(waveIdx + 1, shieldsRef.current, nextScore);
        }, 1050);
      } else {
        const nextShields = shieldsRef.current - 1;
        shieldsRef.current = nextShields;
        setShields(nextShields);
        setStreak(0);
        setShakeKey((k) => k + 1);
        playGameSound('shield', soundEnabled);
        setScorePop({
          key: Date.now(),
          label: '−1 ESCUDO',
          tone: 'rose',
        });
        setBanner({
          tone: 'rose',
          title: `${t.missFeedback} ${currentWave.correctOption}`,
          detail: currentWave.explanation,
        });
        transitionTimerRef.current = window.setTimeout(() => {
          advanceToNextWave(waveIdx + 1, nextShields, scoreRef.current);
        }, 1550);
      }
    },
    [
      advanceToNextWave,
      gameState,
      isWaveTransition,
      lanes,
      masteryAttempt,
      soundEnabled,
      speedMode,
      streak,
      t,
      waveIdx,
      waves,
    ],
  );

  // Real-time rAF delta-time falling loop
  useEffect(() => {
    if (gameState !== 'PLAYING' || isWaveTransition) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtSec = (now - lastTime) / 1000;
      lastTime = now;

      const nextY = stepMeteorFall(meteorYRef.current, dtSec, speedMode, waveIdx);
      meteorYRef.current = nextY;
      setMeteorY(nextY);

      if (nextY >= 82) {
        setIsWaveTransition(true);
        const currentWave = waves[waveIdx];
        masteryAttempt('game/meteor/' + currentWave.id, currentWave.subjectId, 'game', 'first-miss');
        const nextShields = shieldsRef.current - 1;
        shieldsRef.current = nextShields;
        setShields(nextShields);
        setStreak(0);
        setShakeKey((k) => k + 1);
        playGameSound('shield', soundEnabled);
        setBanner({
          tone: 'rose',
          title: `${t.impactFeedback} ${currentWave.correctOption}`,
          detail: currentWave.explanation,
        });
        transitionTimerRef.current = window.setTimeout(() => {
          advanceToNextWave(waveIdx + 1, nextShields, scoreRef.current);
        }, 1600);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [advanceToNextWave, gameState, isWaveTransition, masteryAttempt, soundEnabled, speedMode, t, waveIdx, waves]);

  useEffect(() => {
    const pause = () => setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev));
    const visibility = () => {
      if (document.hidden) pause();
    };
    const observe = new MutationObserver(() => {
      if (document.querySelector('[role="dialog"]')) pause();
    });
    observe.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('blur', pause);
    return () => {
      observe.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('blur', pause);
    };
  }, []);
  // Keyboard shortcuts: 1, 2, 3 to fire & P/Escape to pause
  useEffect(() => {
    if (gameState !== 'PLAYING' && gameState !== 'PAUSED') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('[role="dialog"]') || e.ctrlKey || e.metaKey || e.repeat) return;
      if (e.key === '1') fireAtLane(0);
      else if (e.key === '2') fireAtLane(1);
      else if (e.key === '3') fireAtLane(2);
      else if (e.key === 'p' || e.key === 'P') {
        setGameState((prev) => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fireAtLane, gameState]);

  const currentWave = waves[waveIdx] ?? waves[0];
  const comboMultiplier = getArcadeComboMultiplier(streak);
  const wonMission = shields > 0 && hits > 0;
  const isNewRecord = score > previous && score > 0;

  if (gameState === 'TITLE_MENU') {
    return (
      <section className="rounded-3xl bg-[#0A192F] text-white border border-sky-500/30 p-6 sm:p-8 space-y-6 shadow-xl relative overflow-hidden">
        {/* Decorative starfield */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60">
          {STAR_FIELD.map((st, idx) => (
            <span
              key={idx}
              className="animate-twinkle absolute rounded-full bg-sky-200"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.r * 2}px`,
                height: `${st.r * 2}px`,
                animationDelay: st.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
            <Rocket className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">{t.title}</h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.subtitle}</p>
          <div className="text-xs font-mono text-sky-300">
            {filterLabel} · {waves.length} {t.waveLabel.toLowerCase()}s · {t.controlsHint}
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3">
          {(['normal', 'turbo'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSpeedMode(mode)}
              className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors min-h-[44px] ${
                speedMode === mode
                  ? 'bg-amber-400 text-slate-950 border-amber-300'
                  : 'bg-slate-800/80 text-slate-200 border-slate-600 hover:border-sky-400'
              }`}
            >
              {mode === 'normal' ? t.normalLabel : t.turboLabel}
            </button>
          ))}
        </div>

        <div className="relative z-10 pt-2">
          <button
            type="button"
            onClick={() => startGame()}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-bold text-base shadow-lg transition-transform active:scale-95 min-h-[48px]"
          >
            <Zap className="w-5 h-5" />
            <span>{t.startBtn}</span>
          </button>
        </div>
      </section>
    );
  }

  if (gameState === 'GAME_OVER') {
    return (
      <section className="rounded-3xl bg-[#0A192F] text-white border border-sky-500/30 p-6 sm:p-8 space-y-6 relative overflow-hidden animate-pop-in">
        <ConfettiBurst active={wonMission} />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
              <Trophy className="w-4 h-4" />
              <span>{filterLabel}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              {wonMission ? t.victoryTitle : t.defeatTitle}
            </h2>
            {isNewRecord && (
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
                <Sparkles className="w-4 h-4" />
                <span>{t.newRecord}</span>
              </div>
            )}
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-4 text-center">
            <div className="text-xs font-mono text-slate-400">{t.scoreLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-amber-300 tabular-nums mt-1">
              {score}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-4 text-center">
            <div className="text-xs font-mono text-slate-400">{t.waveLabel}s</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-300 tabular-nums mt-1">
              {hits}/{waves.length}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/90 border border-slate-700 p-4 text-center">
            <div className="text-xs font-mono text-slate-400">{t.comboLabel}</div>
            <div className="text-2xl sm:text-3xl font-display font-bold text-sky-300 tabular-nums mt-1">
              x{getArcadeComboMultiplier(bestStreak)}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => startGame()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm min-h-[44px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.playAgain}</span>
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-semibold text-sm min-h-[44px]"
          >
            <span>{t.backHub}</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      key={shakeKey > 0 ? `shake-${shakeKey}` : 'arena-steady'}
      className={`rounded-3xl bg-[#0A192F] text-white border border-sky-500/35 overflow-hidden shadow-xl relative ${
        shakeKey > 0 ? 'animate-shake' : ''
      }`}
    >
      <FloatingScorePop popKey={scorePop.key} label={scorePop.label} tone={scorePop.tone} />

      {/* Top Arcade HUD (unobtrusive, non-hue-only affordances) */}
      <div className="px-4 sm:px-6 py-3.5 bg-slate-900/90 border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono">
          <span className="font-bold text-sky-300 tabular-nums">
            {t.waveLabel} {waveIdx + 1}/{waves.length}
          </span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span className="font-bold text-amber-300 tabular-nums">
            {t.scoreLabel}: {score}
          </span>
          <span className="text-slate-600" aria-hidden="true">
            ·
          </span>
          <span
            className={`inline-flex items-center gap-1 font-bold tabular-nums ${
              comboMultiplier > 1 ? 'text-emerald-300' : 'text-slate-300'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            {t.comboLabel} x{comboMultiplier}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-300"
            aria-label={`${t.shieldLabel}: ${shields} / 3`}
          >
            {[0, 1, 2].map((idx) => (
              <Shield
                key={idx}
                className={`w-4 h-4 ${
                  idx < shields ? 'fill-emerald-400 text-emerald-300' : 'text-slate-600'
                }`}
              />
            ))}
            <span className="tabular-nums">{shields}/3</span>
          </div>

          <button
            type="button"
            onClick={() => setGameState((s) => (s === 'PLAYING' ? 'PAUSED' : 'PLAYING'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold min-h-[36px]"
          >
            {gameState === 'PAUSED' ? (
              <Play className="w-3.5 h-3.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
            <span>{gameState === 'PAUSED' ? t.resumeBtn : t.pauseBtn}</span>
          </button>
        </div>
      </div>

      {/* Mission Prompt Radar Bar */}
      <div className="px-4 sm:px-6 py-4 bg-slate-900/55 border-b border-slate-800 text-center space-y-1">
        <div className="text-[11px] font-mono font-bold text-sky-300 uppercase tracking-wider">
          {currentWave.subjectLabel}
        </div>
        <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
          {currentWave.prompt}
        </h3>
      </div>

      {/* Live 2D Space Defense Arena */}
      <div className="relative h-[340px] sm:h-[380px] overflow-hidden select-none bg-[radial-gradient(ellipse_at_25%_20%,rgba(56,189,248,0.16),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(129,140,248,0.16),transparent_52%),linear-gradient(to_bottom,#050d1d,#0b1930,#112240)]">
        {/* Starfield */}
        {STAR_FIELD.map((st, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className={`animate-twinkle absolute rounded-full ${st.tint}`}
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              width: `${st.r * 2}px`,
              height: `${st.r * 2}px`,
              animationDelay: st.delay,
            }}
          />
        ))}

        {/* 3 Radar Lane Guidelines */}
        <div aria-hidden="true" className="absolute inset-0 grid grid-cols-3 pointer-events-none">
          <div className="border-r border-sky-400/12" />
          <div className="border-r border-sky-400/12" />
          <div />
        </div>

        {/* SVG Laser Beam & Explosion Shockwave Layer */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
        >
          {laserShot && (
            <g key={laserShot.key}>
              <line
                x1={LANE_X_CENTERS[laserShot.lane]}
                y1={86}
                x2={LANE_X_CENTERS[laserShot.lane]}
                y2={Math.max(10, laserShot.targetY + 5)}
                stroke={laserShot.hit ? '#34d399' : '#fb7185'}
                strokeLinecap="round"
                className="animate-laser-fade"
              />
              <circle
                cx={LANE_X_CENTERS[laserShot.lane]}
                cy={Math.max(10, laserShot.targetY + 5)}
                r="6"
                fill="none"
                stroke={laserShot.hit ? '#fbbf24' : '#f43f5e'}
                strokeWidth="1.8"
                className="animate-ring-burst"
              />
            </g>
          )}
        </svg>

        {/* Falling Interactive Meteor Capsules */}
        {lanes.map((item) => {
          const isShotHere = laserShot && laserShot.lane === item.lane && isWaveTransition;
          const xCenter = LANE_X_CENTERS[item.lane];
          const isDangerZone = meteorY >= 56 && !isWaveTransition;
          return (
            <button
              key={`${waveIdx}-${item.lane}`}
              type="button"
              disabled={gameState !== 'PLAYING' || isWaveTransition}
              onClick={() => fireAtLane(item.lane)}
              style={{
                left: `${xCenter}%`,
                top: `${meteorY}%`,
                transform: 'translate(-50%, 0)',
              }}
              className={`group absolute z-10 w-[30%] max-w-[192px] min-w-[96px] rounded-2xl border-2 px-2.5 py-2.5 sm:px-3.5 sm:py-3 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                isShotHere && item.isCorrect
                  ? 'bg-emerald-500 border-emerald-200 text-slate-950 scale-105 shadow-[0_0_24px_rgba(52,211,153,0.65)]'
                  : isShotHere && !item.isCorrect
                    ? 'bg-rose-600 border-rose-200 text-white shadow-[0_0_20px_rgba(244,63,94,0.6)]'
                    : isDangerZone
                      ? 'bg-slate-900/95 border-rose-400 text-white shadow-[0_0_22px_rgba(251,113,133,0.45)] cursor-pointer'
                      : 'bg-slate-800/95 border-amber-400/85 hover:border-emerald-300 hover:bg-slate-700 text-white shadow-[0_8px_20px_rgba(245,158,11,0.22)] cursor-pointer'
              }`}
            >
              {/* Atmospheric reentry plasma comet tail */}
              <svg
                aria-hidden="true"
                viewBox="0 0 80 34"
                className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 w-20 h-8 overflow-visible"
              >
                <defs>
                  <linearGradient id={`flame-${item.lane}`} x1="0" y1="1" x2="0" y2="0">
                    <stop
                      offset="0%"
                      stopColor={isDangerZone ? '#fb7185' : '#fbbf24'}
                      stopOpacity="0.95"
                    />
                    <stop
                      offset="55%"
                      stopColor={isDangerZone ? '#f43f5e' : '#f97316'}
                      stopOpacity="0.45"
                    />
                    <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points="18,34 40,2 62,34" fill={`url(#flame-${item.lane})`} />
                <polygon points="29,34 40,12 51,34" fill="#fef3c7" opacity="0.7" />
              </svg>
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-bold text-amber-300 mb-0.5">
                <span className="px-1.5 py-0.5 rounded bg-slate-950/70 border border-amber-400/40">
                  {item.lane + 1}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-display font-bold leading-tight break-words">
                {item.text}
              </div>
            </button>
          );
        })}

        {/* Bottom Orbital Shield Energy Line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-14 h-1.5 transition-colors ${
            meteorY >= 56
              ? 'bg-gradient-to-r from-rose-500/40 via-rose-400 to-rose-500/40 shadow-[0_0_14px_rgba(251,113,133,0.7)]'
              : 'bg-gradient-to-r from-sky-500/30 via-emerald-400/90 to-sky-500/30 shadow-[0_0_12px_rgba(52,211,153,0.5)]'
          }`}
        />

        {/* Animated Twin-Thruster Starfighter Turret */}
        <div
          aria-hidden="true"
          style={{
            left: `${LANE_X_CENTERS[shipLane]}%`,
            transform: 'translateX(-50%)',
          }}
          className="absolute bottom-2 z-20 transition-all duration-150"
        >
          <svg viewBox="0 0 80 50" className="w-16 h-11 drop-shadow-[0_0_10px_rgba(56,189,248,0.55)]">
            {/* Twin thruster flames */}
            <polygon points="26,40 30,49 34,40" fill="#fbbf24" />
            <polygon points="46,40 50,49 54,40" fill="#fbbf24" />
            {/* Wings */}
            <polygon points="8,38 28,18 32,38" fill="#0284c7" />
            <polygon points="72,38 52,18 48,38" fill="#0284c7" />
            {/* Central hull & laser nose */}
            <polygon points="40,2 50,24 30,24" fill="#38bdf8" />
            <rect x="28" y="20" width="24" height="19" rx="6" fill="#f8fafc" />
            {/* Energy cockpit */}
            <circle cx="40" cy="28" r="5" fill="#10b981" />
            <circle cx="38.5" cy="26.5" r="1.6" fill="#ecfdf5" />
          </svg>
        </div>

        {/* Pause Overlay */}
        {gameState === 'PAUSED' && (
          <div className="absolute inset-0 z-30 bg-slate-950/80 backdrop-blur-xs flex flex-col items-center justify-center gap-4 p-4">
            <div className="font-display text-2xl font-bold">{t.pausedHeading}</div>
            <button
              type="button"
              onClick={() => setGameState('PLAYING')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm min-h-[44px]"
            >
              <Play className="w-4 h-4" />
              <span>{t.resumeBtn}</span>
            </button>
          </div>
        )}
      </div>

      {/* Live Feedback Strip */}
      <div className="px-4 sm:px-6 py-3.5 bg-slate-900 border-t border-slate-800 min-h-[68px] flex items-center justify-between gap-3">
        {banner ? (
          <div
            className={`w-full rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm animate-pop-in ${
              banner.tone === 'emerald'
                ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-100'
                : 'bg-rose-950/80 border-rose-500/60 text-rose-100'
            }`}
          >
            <div className="font-bold">{banner.title}</div>
            <div className="opacity-90 mt-0.5">{banner.detail}</div>
          </div>
        ) : (
          <div className="text-xs font-mono text-slate-400 w-full text-center">{t.controlsHint}</div>
        )}
      </div>
    </section>
  );
}
