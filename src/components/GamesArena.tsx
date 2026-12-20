import { useOptionOrder } from '../utils/useOptionOrder';
import { Rocket, ListOrdered, Puzzle, Lightbulb, Search, Clock, Network } from 'lucide-react';
import { useLearning } from './Learning';
import { quizSet, shuffled } from '../utils/play';
import { dueQuestions, metaFor, type Question } from '../utils/learning';
import { uid } from '../utils/presentations';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Heart,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ACCENT_DUEL_ROUNDS,
  CAZAPALABRAS_ROUNDS,
  DETECTIVE_VERB_ROUNDS,
  SYNTAX_MISSION_ROUNDS,
} from '../data/gamesData';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectLanguage } from '../types/subjects';
import {
  calculateMemoryScore,
  calculateRoundPoints,
  getGameRank,
  getStreakMultiplier,
  type GameId,
} from '../utils/gamesEngine';
import {
  getMemoryDecksForFilter,
  type ArenaSubjectFilter,
  type MultiMemoryDeck,
} from '../utils/multiGamesEngine';
import { playGameSound } from '../utils/soundFx';
import { MeteorDefenseGame } from './MeteorDefenseGame';
import { SequenceBuilderGame } from './SequenceBuilderGame';
import { WordDecoderGame } from './WordDecoderGame';
import { ConfettiBurst } from './GameJuiceOverlay';

const GAMES_BANNER_IMG = '/src/assets/images/arcade_games_banner_1797485758800.jpg';
const TROPHY_IMG = '/src/assets/images/trophy_celebration_1797485760927.jpg';

interface GamesArenaProps {
  initialSubject?: Exclude<ArenaSubjectFilter, 'mixto'>;
  highScores: Record<GameId, number>;
  previousHighScores?: Partial<Record<GameId, number>>;
  onFinishGame: (gameId: GameId, score: number, subjectFilter?: ArenaSubjectFilter) => void;
}

interface GameCatalogItem {
  id: GameId;
  title: string;
  scope: 'all-subjects' | 'lengua-special';
  unitLabel: string;
  maxPoints: number;
}

const UNIVERSAL_GAMES: GameCatalogItem[] = [
  {
    id: 'lluvia-meteoritos',
    title: 'Lluvia de Meteoritos',
    scope: 'all-subjects',
    unitLabel: 'Arcade 2D en directo · 13 materias',
    maxPoints: 900,
  },
  {
    id: 'constructor-expres',
    title: 'Constructor Exprés',
    scope: 'all-subjects',
    unitLabel: 'Puzle táctil de fichas · 13 materias',
    maxPoints: 600,
  },
  {
    id: 'descifra-concepto',
    title: 'Descifra el Concepto',
    scope: 'all-subjects',
    unitLabel: 'Cohete de vocabulario · 13 materias',
    maxPoints: 650,
  },
  {
    id: 'trivial-global',
    title: 'Trivial Relámpago',
    scope: 'all-subjects',
    unitLabel: 'Las 13 asignaturas · Inmersión real',
    maxPoints: 500,
  },
  {
    id: 'parejas-relampago',
    title: 'Parejas relámpago',
    scope: 'all-subjects',
    unitLabel: '17 mazos · Cartas 3D giratorias',
    maxPoints: 300,
  },
  {
    id: 'verdadero-trampa',
    title: 'Verdadero o falso',
    scope: 'all-subjects',
    unitLabel: 'Las 13 asignaturas · Reflejos',
    maxPoints: 500,
  },
];

const LENGUA_SPECIAL_GAMES: GameCatalogItem[] = [
  {
    id: 'cazapalabras',
    title: 'Cazapalabras Relámpago',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 1 (Categorías)',
    maxPoints: 500,
  },
  {
    id: 'detective-verbos',
    title: 'Máquina del Tiempo Verbal',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 2 (El verbo)',
    maxPoints: 500,
  },
  {
    id: 'constructor-sintaxis',
    title: 'Cazador de Sintagmas',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 3 (La oración)',
    maxPoints: 400,
  },
  {
    id: 'duelo-tildes',
    title: 'Duelo de Vocales y Tildes',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 4 (Acentuación)',
    maxPoints: 500,
  },
];

const ALL_GAMES_CATALOG = [...UNIVERSAL_GAMES, ...LENGUA_SPECIAL_GAMES];

function getFilterLabel(filter: ArenaSubjectFilter): string {
  if (filter === 'mixto') return 'Partida mixta';
  const subj = ALL_SUBJECTS_CATALOG.find((s) => s.id === filter);
  return subj ? `${subj.shortTitle} · ${subj.languageLabel}` : '1º ESO';
}

function getFilterLanguage(filter: ArenaSubjectFilter): SubjectLanguage {
  if (filter === 'mixto') return 'castellano';
  const subj = ALL_SUBJECTS_CATALOG.find((s) => s.id === filter);
  return subj ? subj.language : 'castellano';
}

const GAME_UI_LOCALE: Record<
  SubjectLanguage,
  {
    backToArena: string;
    soundOn: string;
    soundOff: string;
    roundWord: string;
    streakWord: string;
    lifelineUsed: string;
    useLifeline: string;
    correctPraise: (pts: number) => string;
    wrongPraise: string;
    nextRound: string;
    seeFinalScore: string;
    playAgain: string;
    chooseAnother: string;
    scoreLabel: string;
    hitsLabel: string;
    bestStreakLabel: string;
    pairsLabel: string;
    movesLabel: string;
    shuffleAgain: string;
    pairFound: string;
    matchedTag: string;
    cardLeftTag: string;
    cardRightTag: string;
    completedTitle: string;
    gameOverTitle: string;
    newRecordText: string;
  }
> = {
  castellano: {
    backToArena: 'Volver a la Sala de Juegos',
    soundOn: 'Sonido activado',
    soundOff: 'Sonido silenciado',
    roundWord: 'Ronda',
    streakWord: 'Racha',
    lifelineUsed: 'Comodín 50/50 usado',
    useLifeline: 'Usar comodín 50/50 (1 uso)',
    correctPraise: (pts) => `¡Genial! +${pts} puntos`,
    wrongPraise: '¡Casi! Pierdes 1 vida, fíjate en la explicación:',
    nextRound: 'Siguiente ronda',
    seeFinalScore: 'Ver resultado final',
    playAgain: 'Jugar otra vez',
    chooseAnother: 'Elegir otro juego',
    scoreLabel: 'Puntuación',
    hitsLabel: 'Aciertos',
    bestStreakLabel: 'Mejor racha',
    pairsLabel: 'Parejas',
    movesLabel: 'Movimientos',
    shuffleAgain: 'Barajar de nuevo',
    pairFound: '¡Pareja encontrada!',
    matchedTag: '✓ Pareja',
    cardLeftTag: 'Concepto',
    cardRightTag: 'Relación',
    completedTitle: '¡Partida completada!',
    gameOverTitle: 'Fin de la partida',
    newRecordText: '¡Nuevo récord personal guardado en este dispositivo!',
  },
  euskera: {
    backToArena: 'Itzuli Joko Gelara',
    soundOn: 'Soinua piztuta',
    soundOff: 'Soinua itzalita',
    roundWord: 'Txanda',
    streakWord: 'Bolada',
    lifelineUsed: '50/50 laguntza erabilita',
    useLifeline: 'Erabili 50/50 laguntza (1)',
    correctPraise: (pts) => `Bikain! +${pts} puntu`,
    wrongPraise: 'Ia-ia! Bizitza 1 galdu duzu, begiratu azalpena:',
    nextRound: 'Hurrengo txanda',
    seeFinalScore: 'Ikusi azken emaitza',
    playAgain: 'Jokatu berriro',
    chooseAnother: 'Aukeratu beste joko bat',
    scoreLabel: 'Puntuazioa',
    hitsLabel: 'Asmatutakoak',
    bestStreakLabel: 'Bolada onena',
    pairsLabel: 'Bikoteak',
    movesLabel: 'Mugimenduak',
    shuffleAgain: 'Nahastu berriro',
    pairFound: 'Bikotea aurkituta!',
    matchedTag: '✓ Bikotea',
    cardLeftTag: 'Kontzeptua',
    cardRightTag: 'Lotura',
    completedTitle: 'Partida osatuta!',
    gameOverTitle: 'Partidaren amaiera',
    newRecordText: 'Errekor pertsonal berria gorde da!',
  },
  english: {
    backToArena: 'Back to Games Arena',
    soundOn: 'Sound on',
    soundOff: 'Sound muted',
    roundWord: 'Round',
    streakWord: 'Streak',
    lifelineUsed: '50/50 lifeline used',
    useLifeline: 'Use 50/50 lifeline (1 use)',
    correctPraise: (pts) => `Awesome! +${pts} points`,
    wrongPraise: 'Close! You lost 1 life — check the explanation:',
    nextRound: 'Next round',
    seeFinalScore: 'See final score',
    playAgain: 'Play again',
    chooseAnother: 'Pick another game',
    scoreLabel: 'Score',
    hitsLabel: 'Correct',
    bestStreakLabel: 'Best streak',
    pairsLabel: 'Pairs',
    movesLabel: 'Moves',
    shuffleAgain: 'Shuffle again',
    pairFound: 'Pair matched!',
    matchedTag: '✓ Matched',
    cardLeftTag: 'Concept',
    cardRightTag: 'Match',
    completedTitle: 'Round completed!',
    gameOverTitle: 'Game over',
    newRecordText: 'New personal high score saved on this device!',
  },
  francais: {
    backToArena: 'Retour à la Salle de Jeux',
    soundOn: 'Son activé',
    soundOff: 'Son coupé',
    roundWord: 'Manche',
    streakWord: 'Série',
    lifelineUsed: 'Joker 50/50 utilisé',
    useLifeline: 'Utiliser le joker 50/50 (1)',
    correctPraise: (pts) => `Bravo ! +${pts} points`,
    wrongPraise: 'Presque ! Tu perds 1 vie, regarde l’explication :',
    nextRound: 'Manche suivante',
    seeFinalScore: 'Voir le score final',
    playAgain: 'Rejouer',
    chooseAnother: 'Choisir un autre jeu',
    scoreLabel: 'Score',
    hitsLabel: 'Réussites',
    bestStreakLabel: 'Meilleure série',
    pairsLabel: 'Paires',
    movesLabel: 'Coups',
    shuffleAgain: 'Mélanger',
    pairFound: 'Paire trouvée !',
    matchedTag: '✓ Paire',
    cardLeftTag: 'Notion',
    cardRightTag: 'Lien',
    completedTitle: 'Partie terminée !',
    gameOverTitle: 'Fin de partie',
    newRecordText: 'Nouveau record personnel enregistré !',
  },
};

export function GamesArena({ initialSubject, highScores, previousHighScores, onFinishGame }: GamesArenaProps) {
  const [selectedFilter, setSelectedFilter] = useState<ArenaSubjectFilter>(initialSubject ?? 'mixto');
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const { state, today, go } = useLearning();
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return localStorage.getItem('maisua.sound') === 'on';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem('maisua.sound', soundEnabled ? 'on' : 'off');
    } catch {}
  }, [soundEnabled]);
  const [free, freePlay] = useState(false);
  const [startScore, start] = useState(0);
  function launch(id: GameId, practice: boolean) {
    start(highScores[id] || 0);
    freePlay(practice);
    setActiveGame(id);
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeGame]);
  const activeLanguage = getFilterLanguage(selectedFilter);
  const uiLocale = GAME_UI_LOCALE[activeLanguage];

  if (activeGame) {
    const meta = ALL_GAMES_CATALOG.find((g) => g.id === activeGame)!;

    if (activeGame === 'lluvia-meteoritos') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <MeteorDefenseGame
            key={`meteor-${selectedFilter}`}
            filter={selectedFilter}
            language={activeLanguage}
            filterLabel={getFilterLabel(selectedFilter)}
            bestScore={startScore}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('lluvia-meteoritos', score, selectedFilter)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    if (activeGame === 'constructor-expres') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <SequenceBuilderGame
            key={`seq-${selectedFilter}`}
            filter={selectedFilter}
            language={activeLanguage}
            filterLabel={getFilterLabel(selectedFilter)}
            bestScore={startScore}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('constructor-expres', score, selectedFilter)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    if (activeGame === 'descifra-concepto') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <WordDecoderGame
            key={`decoder-${selectedFilter}`}
            filter={selectedFilter}
            language={activeLanguage}
            filterLabel={getFilterLabel(selectedFilter)}
            bestScore={startScore}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('descifra-concepto', score, selectedFilter)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    if (activeGame === 'trivial-global' || activeGame === 'verdadero-trampa')
      return (
        <div className="page narrow">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled(!soundEnabled)}
            onBack={() => setActiveGame(null)}
          />
          <QuizMatch
            filter={selectedFilter}
            tf={activeGame === 'verdadero-trampa'}
            free={free}
            bestScore={startScore}
            sound={soundEnabled}
            onFinish={(n) => onFinishGame(activeGame, n, selectedFilter)}
            back={() => setActiveGame(null)}
          />
        </div>
      );
    if (activeGame === 'parejas-relampago') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <MemoryGameRunner
            key={`memory-${selectedFilter}`}
            filter={selectedFilter}
            bestScore={startScore}
            soundEnabled={soundEnabled}
            onFinish={(score, deckSubject) => onFinishGame('parejas-relampago', score, deckSubject)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <GameTopControls
          language="castellano"
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onBack={() => setActiveGame(null)}
        />

        <ActiveGameRunner
          key={activeGame}
          gameId={activeGame}
          title={meta.title}
          unitLabel={meta.unitLabel}
          maxPoints={meta.maxPoints}
          bestScore={startScore}
          soundEnabled={soundEnabled}
          onFinish={(score) => onFinishGame(activeGame, score, 'lengua')}
          onBackToHub={() => setActiveGame(null)}
        />
      </div>
    );
  }

  const subject = selectedFilter === 'mixto' ? undefined : selectedFilter;
  const games = ALL_GAMES_CATALOG.filter(
    (g) => g.scope !== 'lengua-special' || !subject || subject === 'lengua',
  );
  const due = dueQuestions(state.results, today, subject);
  const icons = [
    Rocket,
    ListOrdered,
    Puzzle,
    Lightbulb,
    Layers,
    CheckCircle2,
    Search,
    Clock,
    Network,
    Zap,
  ];
  const goals = [
    'Decide bajo presión. Elige la respuesta que protege la estación.',
    'Ordena las piezas para reconstruir una secuencia.',
    'Deduce el concepto a partir de pistas y letras.',
    'Elige la respuesta y comprueba por qué.',
    'Relaciona cada concepto con su explicación.',
    'Distingue una afirmación verdadera de una trampa.',
    'Reconoce la categoría de una palabra en contexto.',
    'Distingue tiempos y formas verbales.',
    'Identifica grupos de palabras en una oración.',
    'Practica cómo separar y acentuar palabras.',
  ];
  return (
    <section className="page arena">
      <div className="section-title">
        <h1>Juegos</h1>
        <div className="actions">
          <select
            className="compact"
            aria-label="Materia de los juegos"
            value={selectedFilter}
            onChange={(e) => setSelectedFilter(e.target.value as ArenaSubjectFilter)}
          >
            <option value="mixto">Todas las materias</option>
            {ALL_SUBJECTS_CATALOG.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortTitle}
              </option>
            ))}
          </select>
          <button onClick={() => setSoundEnabled(!soundEnabled)}>
            {soundEnabled ? <Volume2 /> : <VolumeX />}
            {soundEnabled ? uiLocale.soundOn : uiLocale.soundOff}
          </button>
        </div>
      </div>
      <div className="play-banner">
        <div>
          <small>{subject ? metaFor(subject).shortTitle : 'Partidas mixtas'}</small>
          <h2>{due.length ? 'Entrena lo que te cuesta' : '¿Cuánto recuerdas?'}</h2>
          <p>
            En Trivial y Verdadero o falso, los fallos vuelven en el repaso. Elige práctica libre o un
            desafío con tres vidas.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => launch('trivial-global', true)}>
              Practicar sin límite <ArrowRight />
            </button>
            <button onClick={() => go({ type: 'review', subject })}>
              Repasar {due.length ? '· ' + due.length : ''}
            </button>
          </div>
        </div>
        <img src={GAMES_BANNER_IMG} alt="" />
      </div>
      <div className="section-title">
        <h2>Elige tu reto</h2>
        <p>{games.length} juegos</p>
      </div>
      <div className="game-grid">
        {games.map((g, i) => {
          const Icon = icons[i];
          const quiz = g.id === 'trivial-global' || g.id === 'verdadero-trampa';
          return (
            <article className="sheet" key={g.id}>
              <div className="section-title">
                <span>
                  <Icon />
                </span>
                <small>
                  {i >= 6 ? 'Lengua' : subject ? metaFor(subject).shortTitle : 'Mixto'} · <Trophy />
                  {highScores[g.id] || 0}
                </small>
              </div>
              <h3>{g.title}</h3>
              <p>{goals[i]}</p>
              {!!previousHighScores?.[g.id] && (
                <small>{previousHighScores[g.id]} pts · récord anterior a la corrección</small>
              )}
              <div className="actions">
                <button className="primary" onClick={() => launch(g.id, false)}>
                  {quiz ? 'Desafío' : 'Jugar'}
                  <ArrowRight />
                </button>
                {quiz && <button onClick={() => launch(g.id, true)}>Práctica</button>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function QuizMatch({
  filter,
  tf,
  free,
  bestScore,
  sound,
  onFinish,
  back,
}: {
  filter: ArenaSubjectFilter;
  tf: boolean;
  free: boolean;
  bestScore: number;
  sound: boolean;
  onFinish: (score: number) => void;
  back: () => void;
}) {
  const { answer, questionHelp, state, today, go, studio, updateStudio } = useLearning();
  const draw = () => quizSet(filter, tf, state.results, today);
  const [rounds, setRounds] = useState(draw);
  const quizOrder = useOptionOrder(rounds);
  const [i, advance] = useState(0);
  const [misses, miss] = useState<Question[]>([]);
  const [practice, train] = useState(free);
  const [picked, pick] = useState<number>();
  const [points, score] = useState(0);
  const [combo, streak] = useState(0);
  const [hidden, hide] = useState<number[]>([]);
  const [used, useJoker] = useState(false);
  const [done, finish] = useState(false);
  const [best, record] = useState(bestScore);
  const [newBest, celebrate] = useState(false);
  const q = rounds[i];
  const lang = getFilterLanguage(filter),
    loc = GAME_UI_LOCALE[lang];
  const ui = GAME_UI_LOCALE[metaFor(q.subject).language];
  const last = i === rounds.length - 1 || (!practice && misses.length >= 3);
  function restart(retry = false) {
    setRounds(retry ? shuffled(misses) : draw());
    quizOrder.reshuffle();
    advance(0);
    miss([]);
    train(retry || free);
    pick(undefined);
    score(0);
    streak(0);
    hide([]);
    useJoker(false);
    finish(false);
    celebrate(false);
  }
  function choose(opt: number) {
    if (picked !== undefined || hidden.includes(opt)) return;
    answer(q.key, opt, false, { assisted: hidden.length > 0, source: 'game' });
    pick(opt);
    const ok = opt === q.correctIndex;
    playGameSound(ok ? 'correct' : 'wrong', sound);
    if (!ok) {
      miss([...misses, q]);
      streak(0);
    } else {
      streak(combo + 1);
      score(points + calculateRoundPoints(25, combo + 1));
    }
  }
  function next() {
    if (!last) {
      pick(undefined);
      advance(i + 1);
      hide([]);
      return;
    }
    finish(true);
    if (!practice) {
      onFinish(points);
      celebrate(points > best);
      record(Math.max(points, best));
    }
  }
  const front = [q.context, q.prompt].filter(Boolean).join('\n');
  const saved = studio.flashcards.some((c) => c.subjectId === q.subject && c.front === front);
  const right = picked === q.correctIndex;
  return (
    <section className="sheet drill quiz-match">
      {done ? (
        <>
          <h2>{!practice && misses.length >= 3 ? loc.gameOverTitle : loc.completedTitle}</h2>
          <strong>
            {loc.hitsLabel} · {i + 1 - misses.length} / {i + 1} {practice ? '' : ' · ' + points + ' pts'}
          </strong>
          {newBest && <p>{loc.newRecordText}</p>}
          {misses.map((m) => (
            <details key={m.key}>
              <summary>{m.prompt}</summary>
              {m.options[m.correctIndex]} · {m.explanation}
            </details>
          ))}
          <div className="actions">
            {misses.length > 0 && (
              <button className="primary" onClick={() => restart(true)}>
                <RotateCcw />
                Reintentar fallos · {misses.length}
              </button>
            )}
            <button onClick={() => restart()}>{loc.playAgain}</button>
            <button
              onClick={() => go({ type: 'review', subject: filter === 'mixto' ? undefined : filter })}
            >
              Repaso
            </button>
            <button onClick={back}>{loc.chooseAnother}</button>
          </div>
        </>
      ) : (
        <>
          <div className="section-title">
            <small>{metaFor(q.subject).shortTitle}</small>
            <strong>{practice ? 'Práctica' : 3 - misses.length + ' ♥ · ' + points + ' pts'}</strong>
          </div>
          <div>
            <p>
              {loc.roundWord} {i + 1} / {rounds.length} · {loc.streakWord} {combo}
            </p>
            <progress value={i + Number(picked !== undefined)} max={rounds.length} />
          </div>
          {q.context && <p>{q.context}</p>}
          <h2>{q.prompt}</h2>
          <div className="answers">
            {quizOrder.options[i].map(({ text: o, originalIndex: n }) => (
              <button
                key={n}
                disabled={picked !== undefined || hidden.includes(n)}
                hidden={hidden.includes(n)}
                data-result={
                  picked === undefined ? '' : n === q.correctIndex ? 'ok' : n === picked ? 'miss' : ''
                }
                onClick={() => choose(n)}
              >
                <span>
                  {picked !== undefined && n === q.correctIndex
                    ? '✓'
                    : n === picked
                      ? '×'
                      : String.fromCharCode(65 + n)}
                </span>
                {o}
              </button>
            ))}
          </div>
          {picked === undefined && q.options.length > 2 && (
            <button
              className="link"
              disabled={used}
              onClick={() => {
                questionHelp(q.key);
                hide(shuffled(q.options.map((_, n) => n).filter((n) => n !== q.correctIndex)).slice(1));
                useJoker(true);
              }}
            >
              {used ? loc.lifelineUsed : loc.useLifeline}
            </button>
          )}
          {picked !== undefined && (
            <div className="answer-show" role="status">
              <strong>
                {right
                  ? practice
                    ? '✓ ' + q.options[picked]
                    : ui.correctPraise(calculateRoundPoints(25, combo))
                  : '→ ' + q.options[q.correctIndex]}
              </strong>
              <p>{q.explanation}</p>
              <div className="actions">
                <button className="primary" onClick={next}>
                  {last ? loc.seeFinalScore : loc.nextRound}
                  <ArrowRight />
                </button>
                <button
                  disabled={saved}
                  onClick={() =>
                    updateStudio((s) => ({
                      ...s,
                      flashcards: [
                        {
                          id: uid(),
                          box: 1 as const,
                          createdAt: Date.now(),
                          subjectId: q.subject,
                          front,
                          back: q.options[q.correctIndex] + '\n' + q.explanation,
                        },
                        ...s.flashcards,
                      ],
                    }))
                  }
                >
                  <Layers />
                  {saved ? 'En mis tarjetas' : 'Crear tarjeta'}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

function GameTopControls({
  language,
  soundEnabled,
  onToggleSound,
  onBack,
}: {
  language: SubjectLanguage;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
}) {
  const loc = GAME_UI_LOCALE[language];
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-violet-800 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{loc.backToArena}</span>
      </button>

      <button
        type="button"
        onClick={onToggleSound}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-violet-50/50"
      >
        {soundEnabled ? (
          <Volume2 className="w-4 h-4 text-violet-700" />
        ) : (
          <VolumeX className="w-4 h-4 text-slate-400" />
        )}
        <span>{soundEnabled ? loc.soundOn : loc.soundOff}</span>
      </button>
    </div>
  );
}

interface MemoryCardTile {
  uid: string;
  pairId: string;
  side: 'left' | 'right';
  text: string;
  tip: string;
}

function buildShuffledCards(deck: MultiMemoryDeck): MemoryCardTile[] {
  const tiles: MemoryCardTile[] = [];
  deck.pairs.forEach((p) => {
    tiles.push({ uid: `${p.id}-L`, pairId: p.id, side: 'left', text: p.a, tip: p.tip });
    tiles.push({ uid: `${p.id}-R`, pairId: p.id, side: 'right', text: p.b, tip: p.tip });
  });
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

function MemoryGameRunner({
  filter,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: {
  filter: ArenaSubjectFilter;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number, deckSubject: ArenaSubjectFilter) => void;
  onBackToHub: () => void;
}) {
  const { masteryAttempt } = useLearning();
  const [decks] = useState(() => shuffled(getMemoryDecksForFilter(filter)));
  const [record, keepScore] = useState(bestScore);
  const [deckIdx, setDeckIdx] = useState(0);
  const deck = decks[deckIdx] ?? decks[0];
  const loc = GAME_UI_LOCALE[deck.language];

  const [cards, setCards] = useState<MemoryCardTile[]>(() => buildShuffledCards(deck));
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [lastTip, setLastTip] = useState<string | null>(null);
  const [mismatching, setMismatching] = useState(false);
  const [finishedScore, setFinishedScore] = useState<number | null>(null);

  const resetWithDeck = (nextDeckIdx: number) => {
    const nextDeck = decks[nextDeckIdx] ?? decks[0];
    setDeckIdx(nextDeckIdx);
    setCards(buildShuffledCards(nextDeck));
    setFlippedIds([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLastTip(null);
    setMismatching(false);
    keepScore(Math.max(record, finishedScore ?? 0));
    setFinishedScore(null);
  };

  useEffect(() => {
    if (!mismatching) return;
    const timer = window.setTimeout(() => {
      setFlippedIds([]);
      setMismatching(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [mismatching]);

  const handleFlip = (tile: MemoryCardTile) => {
    if (mismatching || finishedScore !== null) return;
    if (matchedPairIds.includes(tile.pairId) || flippedIds.includes(tile.uid)) return;

    const nextFlipped = [...flippedIds, tile.uid];
    setFlippedIds(nextFlipped);
    if (nextFlipped.length === 1) {
      playGameSound('flip', soundEnabled);
    }

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = tile;

      if (first.pairId === second.pairId && first.side !== second.side) {
        masteryAttempt('game/pair/' + deck.id + '/' + first.pairId, deck.subjectId, 'game', 'first-correct');
        const nextMatched = [...matchedPairIds, first.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIds([]);
        setLastTip(first.tip);

        if (nextMatched.length === deck.pairs.length) {
          const finalScore = calculateMemoryScore(deck.pairs.length, nextMoves);
          setFinishedScore(finalScore);
          playGameSound('victory', soundEnabled);
          onFinish(finalScore, deck.subjectId);
        } else {
          playGameSound('correct', soundEnabled);
        }
      } else {
        playGameSound('wrong', soundEnabled);
        masteryAttempt('game/pair/' + deck.id + '/' + first.pairId, deck.subjectId, 'game', 'first-miss');
        masteryAttempt('game/pair/' + deck.id + '/' + second.pairId, deck.subjectId, 'game', 'first-miss');
        setMismatching(true);
      }
    }
  };

  if (finishedScore !== null) {
    const rank = getGameRank(finishedScore, 300);
    const isNewRecord = finishedScore > record;
    return (
      <VictoryCard
        language={deck.language}
        title={loc.completedTitle}
        subtitle={`${deck.subjectTitle} · ${deck.title}`}
        score={finishedScore}
        stat2Label={loc.pairsLabel}
        stat2Value={`${deck.pairs.length}/${deck.pairs.length}`}
        stat3Label={loc.movesLabel}
        stat3Value={`${moves}`}
        rank={rank}
        isNewRecord={isNewRecord}
        onReplay={() => resetWithDeck(deckIdx)}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <section className="bg-white rounded-3xl border border-rose-200/80 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-violet-950 to-rose-950 text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono text-rose-200">
            Memory · {deck.subjectTitle} ({deck.languageLabel})
          </div>
          <h2 className="font-display text-xl font-bold">{deck.title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums">
          <span>
            {loc.pairsLabel} <strong className="text-white">{matchedPairIds.length}</strong>/
            {deck.pairs.length}
          </span>
          <span className="text-amber-300">
            {loc.movesLabel}: {moves}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {decks.length > 1 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <Layers className="w-4 h-4 text-rose-600 shrink-0 mr-1" />
              {decks.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => resetWithDeck(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                    i === deckIdx
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-rose-50'
                  }`}
                >
                  {d.subjectId === 'lengua' ? `Lengua: ${d.title}` : d.subjectTitle}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-sm font-medium text-slate-600">{deck.subtitle}</p>
          )}

          <button
            type="button"
            onClick={() => resetWithDeck(deckIdx)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-rose-700 self-start sm:self-auto shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{loc.shuffleAgain}</span>
          </button>
        </div>

        {decks.length > 1 && <p className="text-sm text-slate-600">{deck.subtitle}</p>}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {cards.map((tile, index) => {
            const isMatched = matchedPairIds.includes(tile.pairId);
            const isRevealed = isMatched || flippedIds.includes(tile.uid);

            return (
              <button
                key={tile.uid}
                type="button"
                onClick={() => handleFlip(tile)}
                aria-label={isRevealed ? tile.text : `Card ${index + 1}`}
                className="card-3d-scene min-h-[104px] sm:min-h-[118px] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <div className={`card-3d-inner ${isRevealed ? 'is-flipped' : ''}`}>
                  {/* Hidden Face */}
                  <div className="card-3d-face rounded-2xl border-2 bg-gradient-to-br from-violet-700 to-indigo-800 border-violet-900 text-white hover:from-violet-600 hover:to-indigo-700 flex flex-col items-center justify-center p-3 shadow-sm">
                    <span className="font-display text-2xl font-bold opacity-95">?</span>
                    <span className="text-[10px] font-mono opacity-65 mt-0.5">#{index + 1}</span>
                  </div>

                  {/* Revealed 3D Back Face */}
                  <div
                    className={`card-3d-face card-3d-back rounded-2xl border-2 p-3 flex flex-col items-center justify-center text-center shadow-sm ${
                      isMatched
                        ? 'bg-teal-50 border-teal-500 text-teal-950'
                        : tile.side === 'left'
                          ? 'bg-violet-50 border-violet-500 text-violet-950'
                          : 'bg-amber-50 border-amber-500 text-amber-950'
                    }`}
                  >
                    <span className="text-[11px] font-mono opacity-75 mb-1">
                      {isMatched
                        ? loc.matchedTag
                        : tile.side === 'left'
                          ? loc.cardLeftTag
                          : loc.cardRightTag}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold leading-snug">
                      {tile.text}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {lastTip && (
          <div
            role="status"
            className="rounded-xl bg-teal-50 border border-teal-200 p-4 flex items-start gap-2.5 text-sm sm:text-base text-teal-950"
          >
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
            <div>
              <strong>{loc.pairFound}</strong> {lastTip}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface ActiveGameRunnerProps {
  gameId: Exclude<
    GameId,
    | 'lluvia-meteoritos'
    | 'constructor-expres'
    | 'descifra-concepto'
    | 'trivial-global'
    | 'parejas-relampago'
    | 'verdadero-trampa'
  >;
  title: string;
  unitLabel: string;
  maxPoints: number;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}

function ActiveGameRunner({
  gameId,
  title,
  unitLabel,
  maxPoints,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: ActiveGameRunnerProps) {
  const { masteryAttempt } = useLearning();
  const totalRounds =
    gameId === 'cazapalabras'
      ? CAZAPALABRAS_ROUNDS.length
      : gameId === 'detective-verbos'
        ? DETECTIVE_VERB_ROUNDS.length
        : gameId === 'constructor-sintaxis'
          ? SYNTAX_MISSION_ROUNDS.length
          : ACCENT_DUEL_ROUNDS.length;

  const [roundIdx, setRoundIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [comodinUsed, setComodinUsed] = useState(false);
  const [eliminatedKeys, setEliminatedKeys] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    pointsAdded: number;
    explanation: string;
    chosenKey: string;
  } | null>(null);
  const [finished, setFinished] = useState(false);

  const [record, keepScore] = useState(bestScore);
  const drawOrder = () => shuffled(Array.from({ length: totalRounds }, (_, i) => i));
  const [order, reorder] = useState(drawOrder);
  const gameOptions = useOptionOrder(order.map((i) => {
    if (gameId === 'cazapalabras') {
      const r = CAZAPALABRAS_ROUNDS[i];
      return { options: r.options, correctIndex: r.options.indexOf(r.correctCategory) };
    }
    if (gameId === 'detective-verbos') return DETECTIVE_VERB_ROUNDS[i];
    if (gameId === 'duelo-tildes') {
      const r = ACCENT_DUEL_ROUNDS[i];
      return { options: r.options, correctIndex: r.options.indexOf(r.correctAnswer) };
    }
    // A sentence/constituent selection is not a choice list: its order is meaningful.
    return { options: [], correctIndex: -1 };
  }));
  const supportsComodin = gameId === 'cazapalabras' || gameId === 'detective-verbos';

  const handleRestart = () => {
    keepScore(Math.max(score, record));
    reorder(drawOrder());
    gameOptions.reshuffle();
    setRoundIdx(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHits(0);
    setComodinUsed(false);
    setEliminatedKeys([]);
    setFeedback(null);
    setFinished(false);
  };

  const handleUseComodin = () => {
    if (comodinUsed || feedback) return;
    if (supportsComodin) masteryAttempt('game/' + gameId + '/' + order[roundIdx], 'lengua', 'game', 'hint-seen');
    if (gameId === 'cazapalabras') {
      const r = CAZAPALABRAS_ROUNDS[order[roundIdx]];
      const wrongOpts = r.options.filter((o) => o !== r.correctCategory);
      setEliminatedKeys(shuffled(wrongOpts).slice(1));
      setComodinUsed(true);
    } else if (gameId === 'detective-verbos') {
      const r = DETECTIVE_VERB_ROUNDS[order[roundIdx]];
      const wrongIndices = r.options
        .map((_, i) => String(i))
        .filter((k) => Number(k) !== r.correctIndex);
      setEliminatedKeys(shuffled(wrongIndices).slice(1));
      setComodinUsed(true);
    }
  };

  const submitAnswer = (isCorrect: boolean, explanation: string, chosenKey: string) => {
    if (feedback) return;
    masteryAttempt('game/' + gameId + '/' + order[roundIdx], 'lengua', 'game',
      eliminatedKeys.length ? 'assisted' : isCorrect ? 'first-correct' : 'first-miss');

    if (isCorrect) {
      const nextStreak = streak + 1;
      const pts = calculateRoundPoints(20, nextStreak);
      setScore((s) => s + pts);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setHits((h) => h + 1);
      setFeedback({ correct: true, pointsAdded: pts, explanation, chosenKey });
      playGameSound('correct', soundEnabled);
    } else {
      setLives((l) => Math.max(0, l - 1));
      setStreak(0);
      setFeedback({ correct: false, pointsAdded: 0, explanation, chosenKey });
      playGameSound('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    if (lives <= 0 || roundIdx + 1 >= totalRounds) {
      setFinished(true);
      playGameSound('victory', soundEnabled);
      onFinish(score);
    } else {
      setRoundIdx((i) => i + 1);
      setFeedback(null);
      setEliminatedKeys([]);
    }
  };

  if (finished) {
    const rank = getGameRank(score, maxPoints);
    return (
      <VictoryCard
        language="castellano"
        title={lives > 0 ? '¡Partida completada!' : 'Fin de la partida'}
        subtitle={title}
        score={score}
        stat2Label="Aciertos"
        stat2Value={`${hits}/${totalRounds}`}
        stat3Label="Mejor racha"
        stat3Value={`x${getStreakMultiplier(bestStreak)} (${bestStreak})`}
        rank={rank}
        isNewRecord={score > record && score > 0}
        onReplay={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <section className="bg-white rounded-3xl border border-violet-200/80 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-violet-950 to-indigo-950 text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-violet-200">{unitLabel}</div>
          <h2 className="font-display text-xl font-bold">{title}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums">
          <span>
            Ronda <strong className="text-white">{roundIdx + 1}</strong>/{totalRounds}
          </span>
          <span className="inline-flex items-center gap-1" aria-label={`${lives} vidas restantes`}>
            {[1, 2, 3].map((n) => (
              <Heart
                key={n}
                className={`w-4 h-4 ${n <= lives ? 'fill-rose-400 text-rose-400' : 'text-white/25'}`}
              />
            ))}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Flame className="w-4 h-4" />
            Racha {streak} (x{getStreakMultiplier(streak)})
          </span>
          <span className="text-teal-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-violet-600 transition-all duration-300"
          style={{ width: `${((roundIdx + (feedback ? 1 : 0)) / totalRounds) * 100}%` }}
        />
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {supportsComodin && (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={comodinUsed || feedback !== null}
              onClick={handleUseComodin}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                comodinUsed
                  ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                  : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
              }`}
            >
              <Zap className="w-4 h-4 text-amber-600" />
              <span>{comodinUsed ? 'Comodín 50/50 usado' : 'Usar comodín 50/50 (1 uso)'}</span>
            </button>
          </div>
        )}

        {gameId === 'cazapalabras' &&
          (() => {
            const r = CAZAPALABRAS_ROUNDS[order[roundIdx]];
            return (
              <div className="space-y-6">
                <p className="text-sm font-semibold text-violet-700">
                  ¿Qué categoría gramatical es la palabra resaltada?
                </p>
                <div className="rounded-2xl bg-violet-50/50 border border-violet-200 p-6 text-xl sm:text-2xl font-medium text-slate-900 leading-relaxed">
                  {r.sentenceBefore}
                  <span className="mx-1 px-3 py-1 rounded-xl bg-violet-700 text-white font-display font-bold inline-block">
                    {r.targetWord}
                  </span>
                  {r.sentenceAfter}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {gameOptions.options[roundIdx].map(({ text: opt }) => {
                    const eliminated = eliminatedKeys.includes(opt);
                    const chosen = feedback?.chosenKey === opt;
                    const isAnswer = opt === r.correctCategory;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={feedback !== null || eliminated}
                        onClick={() => submitAnswer(isAnswer, r.explanation, opt)}
                        className={`p-4 rounded-xl border-2 text-left text-base sm:text-lg font-bold transition-colors ${
                          eliminated
                            ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                            : feedback
                              ? isAnswer
                                ? 'bg-teal-600 text-white border-teal-600'
                                : chosen
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-slate-50 text-slate-400 border-slate-200'
                              : 'bg-white text-slate-900 border-slate-200 hover:border-violet-500 hover:bg-violet-50/50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

        {gameId === 'detective-verbos' &&
          (() => {
            const r = DETECTIVE_VERB_ROUNDS[order[roundIdx]];
            return (
              <div className="space-y-6">
                <div className="rounded-2xl bg-indigo-50/60 border border-indigo-200 p-6 space-y-2">
                  <div className="text-xs font-mono font-bold text-indigo-700">
                    {r.eraTag} · {r.clue}
                  </div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
                    «{r.verb}»
                  </div>
                  <p className="text-base font-semibold text-indigo-900 pt-1">{r.question}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {gameOptions.options[roundIdx].map(({ text: opt, originalIndex: idx }) => {
                    const key = String(idx);
                    const eliminated = eliminatedKeys.includes(key);
                    const chosen = feedback?.chosenKey === key;
                    const isAnswer = idx === r.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={feedback !== null || eliminated}
                        onClick={() => submitAnswer(isAnswer, r.explanation, key)}
                        className={`p-4 rounded-xl border-2 text-left text-sm sm:text-base font-semibold transition-colors ${
                          eliminated
                            ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                            : feedback
                              ? isAnswer
                                ? 'bg-teal-600 text-white border-teal-600'
                                : chosen
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-slate-50 text-slate-400 border-slate-200'
                              : 'bg-white text-slate-900 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

        {gameId === 'constructor-sintaxis' &&
          (() => {
            const r = SYNTAX_MISSION_ROUNDS[order[roundIdx]];
            return (
              <div className="space-y-6">
                <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-5 space-y-1">
                  <div className="font-display text-2xl font-bold text-slate-900">{r.mission}</div>
                  <p className="text-sm sm:text-base text-slate-600">Pista: {r.hint}</p>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-slate-500">
                    Pulsa el bloque correcto dentro de la oración:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {r.chunks.map((chunk, idx) => {
                      const key = String(idx);
                      const isAnswer = r.correctTarget === idx;
                      const chosen = feedback?.chosenKey === key;
                      return (
                        <button
                          key={`${r.id}-${idx}`}
                          type="button"
                          disabled={feedback !== null}
                          onClick={() => submitAnswer(isAnswer, r.explanation, key)}
                          className={`px-5 py-4 rounded-2xl border-2 font-display text-xl font-bold transition-transform ${
                            feedback
                              ? isAnswer
                                ? 'bg-teal-600 text-white border-teal-600'
                                : chosen
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-slate-50 text-slate-400 border-slate-200'
                              : 'bg-white text-slate-900 border-slate-300 hover:border-teal-600 hover:-translate-y-0.5 hover:bg-teal-50/40'
                          }`}
                        >
                          {chunk}
                        </button>
                      );
                    })}
                  </div>

                  {r.showSpecialCards && (
                    <div className="pt-2 flex flex-wrap gap-3">
                      {(['OMITIDO', 'IMPERSONAL'] as const).map((special) => {
                        const isAnswer = r.correctTarget === special;
                        const chosen = feedback?.chosenKey === special;
                        return (
                          <button
                            key={special}
                            type="button"
                            disabled={feedback !== null}
                            onClick={() => submitAnswer(isAnswer, r.explanation, special)}
                            className={`px-4 py-3 rounded-xl border-2 text-sm font-bold transition-colors ${
                              feedback
                                ? isAnswer
                                  ? 'bg-teal-600 text-white border-teal-600'
                                  : chosen
                                    ? 'bg-rose-600 text-white border-rose-600'
                                    : 'bg-slate-50 text-slate-400 border-slate-200'
                                : 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100'
                            }`}
                          >
                            {special === 'OMITIDO'
                              ? 'Sujeto OMITIDO (no está escrito)'
                              : 'Oración IMPERSONAL (no existe sujeto)'}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

        {gameId === 'duelo-tildes' &&
          (() => {
            const r = ACCENT_DUEL_ROUNDS[order[roundIdx]];
            return (
              <div className="space-y-6 text-center">
                <p className="text-sm font-semibold text-amber-700">
                  {r.mode === 'fenomeno'
                    ? '¿Qué fenómeno vocálico tiene esta palabra?'
                    : '¿Debe llevar tilde esta palabra según la RAE?'}
                </p>

                <div className="rounded-2xl bg-amber-50/60 border border-amber-200 py-8 px-4 space-y-2">
                  <div className="font-display text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
                    {r.word}
                  </div>
                  {feedback && (
                    <div className="font-mono text-lg font-bold text-violet-700 pt-1">
                      Separación correcta: {r.syllables}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {gameOptions.options[roundIdx].map(({ text: opt }) => {
                    const isAnswer = opt === r.correctAnswer;
                    const chosen = feedback?.chosenKey === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={feedback !== null}
                        onClick={() => submitAnswer(isAnswer, r.explanation, opt)}
                        className={`min-w-[155px] px-6 py-4 rounded-2xl border-2 font-display text-lg font-bold transition-colors ${
                          feedback
                            ? isAnswer
                              ? 'bg-teal-600 text-white border-teal-600'
                              : chosen
                                ? 'bg-rose-600 text-white border-rose-600'
                                : 'bg-slate-50 text-slate-400 border-slate-200'
                            : 'bg-white text-slate-900 border-slate-300 hover:border-amber-500 hover:bg-amber-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

        {feedback && (
          <RoundFeedbackBox
            language="castellano"
            correct={feedback.correct}
            pointsAdded={feedback.pointsAdded}
            explanation={feedback.explanation}
            isLast={lives <= 0 || roundIdx + 1 >= totalRounds}
            onNext={handleNext}
          />
        )}
      </div>
    </section>
  );
}

/* ==================== SHARED GAME FEEDBACK & VICTORY CARD ==================== */
function RoundFeedbackBox({
  language,
  correct,
  pointsAdded,
  explanation,
  isLast,
  onNext,
}: {
  language: SubjectLanguage;
  correct: boolean;
  pointsAdded: number;
  explanation: string;
  isLast: boolean;
  onNext: () => void;
}) {
  const loc = GAME_UI_LOCALE[language];
  return (
    <div
      role="status"
      className={`rounded-2xl border p-5 space-y-3 ${
        correct ? 'bg-teal-50 border-teal-200 text-teal-950' : 'bg-rose-50 border-rose-200 text-rose-950'
      }`}
    >
      <div className="flex items-center gap-2 font-bold text-base">
        {correct ? (
          <>
            <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0" />
            <span>{loc.correctPraise(pointsAdded)}</span>
          </>
        ) : (
          <>
            <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
            <span>{loc.wrongPraise}</span>
          </>
        )}
      </div>
      <p className="text-sm sm:text-base leading-relaxed">{explanation}</p>
      <button
        type="button"
        onClick={onNext}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-violet-700 transition-colors"
      >
        <span>{isLast ? loc.seeFinalScore : loc.nextRound}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

function VictoryCard({
  language,
  title,
  subtitle,
  score,
  stat2Label,
  stat2Value,
  stat3Label,
  stat3Value,
  rank,
  isNewRecord,
  onReplay,
  onBackToHub,
}: {
  language: SubjectLanguage;
  title: string;
  subtitle: string;
  score: number;
  stat2Label: string;
  stat2Value: string;
  stat3Label: string;
  stat3Value: string;
  rank: { title: string; message: string };
  isNewRecord: boolean;
  onReplay: () => void;
  onBackToHub: () => void;
}) {
  const loc = GAME_UI_LOCALE[language];
  return (
    <section className="bg-white rounded-3xl border border-violet-200 p-7 sm:p-10 text-center space-y-6 relative overflow-hidden animate-pop-in">
      <ConfettiBurst active={score > 0} />
      <div className="w-28 h-28 mx-auto rounded-3xl overflow-hidden border-2 border-amber-200 bg-amber-50">
        <img
          src={TROPHY_IMG}
          alt="Trofeo dorado con estrellas y búho sonriente"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-1.5">
        <p className="text-sm font-semibold text-violet-700">
          {subtitle} · {title}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">{rank.title}</h2>
        <p className="text-base text-slate-600 max-w-md mx-auto">{rank.message}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
        <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-4">
          <div className="text-xs text-slate-500">{loc.scoreLabel}</div>
          <div className="font-display text-3xl font-bold text-violet-800 tabular-nums">{score}</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-xs text-slate-500">{stat2Label}</div>
          <div className="font-display text-3xl font-bold text-slate-900 tabular-nums">{stat2Value}</div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-xs text-slate-500">{stat3Label}</div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-amber-600 tabular-nums">
            {stat3Value}
          </div>
        </div>
      </div>

      {isNewRecord && (
        <p className="text-sm font-bold text-teal-700 inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          <span>{loc.newRecordText}</span>
        </p>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{loc.playAgain}</span>
        </button>
        <button
          type="button"
          onClick={onBackToHub}
          className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-violet-50/50 transition-colors"
        >
          {loc.chooseAnother}
        </button>
      </div>
    </section>
  );
}
