import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Gamepad2,
  Globe,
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
import { getImmersionStrings } from '../utils/i18nImmersion';
import {
  getMemoryDecksForFilter,
  getTrivialRoundsForFilter,
  getTrueFalseRoundsForFilter,
  type ArenaSubjectFilter,
  type MultiMemoryDeck,
} from '../utils/multiGamesEngine';
import { playGameSound } from '../utils/soundFx';
import {
  getMeteorWavesForFilter,
  getSequencePuzzlesForFilter,
} from '../utils/arcadeGamesEngine';
import { MeteorDefenseGame } from './MeteorDefenseGame';
import { SequenceBuilderGame } from './SequenceBuilderGame';
import { WordDecoderGame } from './WordDecoderGame';
import { getDecoderWordsForFilter } from '../utils/wordDecoderEngine';
import { ConfettiBurst } from './GameJuiceOverlay';

const GAMES_BANNER_IMG = '/src/assets/images/arcade_games_banner_1797485758800.jpg';
const TROPHY_IMG = '/src/assets/images/trophy_celebration_1797485760927.jpg';

interface GamesArenaProps {
  highScores: Record<GameId, number>;
  onFinishGame: (gameId: GameId, score: number, subjectFilter?: ArenaSubjectFilter) => void;
}

interface GameCatalogItem {
  id: GameId;
  title: string;
  scope: 'all-subjects' | 'lengua-special';
  unitLabel: string;
  description: string;
  howToPlay: string;
  maxPoints: number;
  accentText: string;
  accentBorder: string;
  accentBtn: string;
}

const UNIVERSAL_GAMES: GameCatalogItem[] = [
  {
    id: 'lluvia-meteoritos',
    title: 'Lluvia de Meteoritos 1º ESO',
    scope: 'all-subjects',
    unitLabel: 'Arcade 2D en directo · 13 materias',
    description:
      'Defiende tu estación espacial con láser y escudos: destruye el meteorito con la respuesta correcta antes de que impacte. Controles táctiles o teclas 1, 2 y 3.',
    howToPlay: 'Arcade 2D en tiempo real · 3 escudos · Combos x4 · Modo Turbo',
    maxPoints: 900,
    accentText: 'text-sky-700',
    accentBorder: 'hover:border-sky-400',
    accentBtn: 'bg-sky-700 hover:bg-sky-800',
  },
  {
    id: 'constructor-expres',
    title: 'Constructor Exprés 1º ESO',
    scope: 'all-subjects',
    unitLabel: 'Puzle táctil de fichas · 13 materias',
    description:
      'Encaja piezas en el orden exacto: frases en euskera, inglés y francés, pasos de ecuaciones, método científico, etapas históricas y protocolo PAS 112.',
    howToPlay: 'Fichas magnéticas · Pista sin spoiler · Combos x4',
    maxPoints: 600,
    accentText: 'text-indigo-700',
    accentBorder: 'hover:border-indigo-400',
    accentBtn: 'bg-indigo-700 hover:bg-indigo-800',
  },
  {
    id: 'descifra-concepto',
    title: 'Descifra el Concepto 1º ESO',
    scope: 'all-subjects',
    unitLabel: 'Cohete de vocabulario · 13 materias',
    description:
      'Descubre términos clave de cada asignatura letra a letra antes de quedarte sin energía en el cohete. Teclado táctil o físico, pistas y 4 idiomas.',
    howToPlay: '39 términos oficiales · Escudo 6 celdas · Comodín letra',
    maxPoints: 650,
    accentText: 'text-cyan-700',
    accentBorder: 'hover:border-cyan-400',
    accentBtn: 'bg-cyan-700 hover:bg-cyan-800',
  },
  {
    id: 'trivial-global',
    title: 'Trivial Relámpago 1º ESO',
    scope: 'all-subjects',
    unitLabel: 'Las 13 asignaturas · Inmersión real',
    description:
      'Responde preguntas oficiales de la materia que elijas o en Modo Mixto Global. Las materias en euskera, inglés o francés se juegan 100% en su idioma.',
    howToPlay: '8-13 rondas · 3 vidas · Rachas x3 · Comodín 50/50',
    maxPoints: 500,
    accentText: 'text-violet-700',
    accentBorder: 'hover:border-violet-400',
    accentBtn: 'bg-violet-700 hover:bg-violet-800',
  },
  {
    id: 'parejas-relampago',
    title: 'Parejas Relámpago 3D (Memory)',
    scope: 'all-subjects',
    unitLabel: '17 mazos · Cartas 3D giratorias',
    description:
      'Tablero 3D de 12 cartas giratorias para emparejar fórmulas, verbos en euskera, ciencias, música, arte, tecnología, inglés y francés.',
    howToPlay: '17 mazos oficiales · Giro 3D · Pista al acertar',
    maxPoints: 300,
    accentText: 'text-rose-700',
    accentBorder: 'hover:border-rose-400',
    accentBtn: 'bg-rose-600 hover:bg-rose-700',
  },
  {
    id: 'verdadero-trampa',
    title: '¡Alerta Profe! Verdadero o Trampa',
    scope: 'all-subjects',
    unitLabel: 'Las 13 asignaturas · Reflejos',
    description:
      'Detecta afirmaciones verdaderas y trampas reales de examen en todas las asignaturas de 1º de ESO de Euskadi.',
    howToPlay: 'Modo Mixto o por materia · 3 vidas · Rachas x2 y x3',
    maxPoints: 500,
    accentText: 'text-fuchsia-700',
    accentBorder: 'hover:border-fuchsia-400',
    accentBtn: 'bg-fuchsia-700 hover:bg-fuchsia-800',
  },
];

const LENGUA_SPECIAL_GAMES: GameCatalogItem[] = [
  {
    id: 'cazapalabras',
    title: 'Cazapalabras Relámpago',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 1 (Categorías)',
    description:
      'Atrapa la categoría gramatical de la palabra destacada, encadena combos x3 y usa tu comodín 50/50.',
    howToPlay: '12 rondas · 3 vidas · Comodín 50/50',
    maxPoints: 500,
    accentText: 'text-violet-700',
    accentBorder: 'hover:border-violet-400',
    accentBtn: 'bg-violet-700 hover:bg-violet-800',
  },
  {
    id: 'detective-verbos',
    title: 'Máquina del Tiempo Verbal',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 2 (El verbo)',
    description:
      'Resuelve casos verbales reales: tiempos compuestos, voz pasiva, subjuntivo, formas no personales y trampas.',
    howToPlay: '12 casos · 3 vidas · Comodín 50/50',
    maxPoints: 500,
    accentText: 'text-indigo-700',
    accentBorder: 'hover:border-indigo-400',
    accentBtn: 'bg-indigo-600 hover:bg-indigo-700',
  },
  {
    id: 'constructor-sintaxis',
    title: 'Cazador de Sintagmas',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 3 (La oración)',
    description:
      'Toca directamente el bloque de la oración que cumple cada misión (Sujeto, Atributo, CD, CI, CC o Predicativo).',
    howToPlay: '10 misiones · Incluye Sujeto omitido e Impersonal',
    maxPoints: 400,
    accentText: 'text-teal-700',
    accentBorder: 'hover:border-teal-400',
    accentBtn: 'bg-teal-600 hover:bg-teal-700',
  },
  {
    id: 'duelo-tildes',
    title: 'Duelo de Vocales y Tildes',
    scope: 'lengua-special',
    unitLabel: 'Lengua · Unidad 4 (Acentuación)',
    description:
      'Clasifica palabras al vuelo en diptongo, hiato o triptongo y decide si llevan tilde con separación silábica en directo.',
    howToPlay: '12 rondas · 3 vidas · Incluye decía, leed y agua',
    maxPoints: 500,
    accentText: 'text-amber-700',
    accentBorder: 'hover:border-amber-400',
    accentBtn: 'bg-amber-600 hover:bg-amber-700',
  },
];

const ALL_GAMES_CATALOG = [...UNIVERSAL_GAMES, ...LENGUA_SPECIAL_GAMES];

function getFilterLabel(filter: ArenaSubjectFilter): string {
  if (filter === 'mixto') return 'Mixto Global · 13 asignaturas';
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

export function GamesArena({ highScores, onFinishGame }: GamesArenaProps) {
  const [selectedFilter, setSelectedFilter] = useState<ArenaSubjectFilter>('mixto');
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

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
            bestScore={highScores['lluvia-meteoritos'] ?? 0}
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
            bestScore={highScores['constructor-expres'] ?? 0}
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
            bestScore={highScores['descifra-concepto'] ?? 0}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('descifra-concepto', score, selectedFilter)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    if (activeGame === 'trivial-global') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <TrivialGameRunner
            key={`trivial-${selectedFilter}`}
            filter={selectedFilter}
            bestScore={highScores['trivial-global'] ?? 0}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('trivial-global', score, selectedFilter)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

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
            bestScore={highScores['parejas-relampago'] ?? 0}
            soundEnabled={soundEnabled}
            onFinish={(score, deckSubject) => onFinishGame('parejas-relampago', score, deckSubject)}
            onBackToHub={() => setActiveGame(null)}
          />
        </div>
      );
    }

    if (activeGame === 'verdadero-trampa') {
      return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <GameTopControls
            language={activeLanguage}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onBack={() => setActiveGame(null)}
          />
          <TrueFalseGameRunner
            key={`tf-${selectedFilter}`}
            filter={selectedFilter}
            maxPoints={meta.maxPoints}
            bestScore={highScores['verdadero-trampa'] ?? 0}
            soundEnabled={soundEnabled}
            onFinish={(score) => onFinishGame('verdadero-trampa', score, selectedFilter)}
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
          bestScore={highScores[activeGame] ?? 0}
          soundEnabled={soundEnabled}
          onFinish={(score) => onFinishGame(activeGame, score, 'lengua')}
          onBackToHub={() => setActiveGame(null)}
        />
      </div>
    );
  }

  const showLenguaSpecials = selectedFilter === 'mixto' || selectedFilter === 'lengua';
  const currentFilterLabel = getFilterLabel(selectedFilter);
  const currentDecksCount = getMemoryDecksForFilter(selectedFilter).length;
  const currentTrivialCount = getTrivialRoundsForFilter(selectedFilter).length;
  const currentTfCount = getTrueFalseRoundsForFilter(selectedFilter).length;
  const currentMeteorCount = getMeteorWavesForFilter(selectedFilter).length;
  const currentSequenceCount = getSequencePuzzlesForFilter(selectedFilter).length;
  const currentDecoderCount = getDecoderWordsForFilter(selectedFilter).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-11 space-y-8">
      {/* Playful Illustrated Header Banner */}
      <section className="bg-white rounded-3xl border border-violet-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xs">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="text-sm font-semibold text-rose-600">
            Aprende jugando · Las 13 asignaturas de 1º ESO Euskadi en 4 idiomas
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
            Sala de Juegos de 1º ESO · Todas las Asignaturas
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Elige una asignatura concreta o juega en <strong>Modo Mixto Global (13 materias)</strong>:
            6 juegos interactivos (Meteoritos 2D, Constructor Exprés, Descifra el Concepto, Trivial,
            Memory 3D y Verdadero o Trampa) en inmersión real.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-violet-200 bg-violet-50/60 text-sm font-semibold text-violet-900 hover:bg-violet-100/70 transition-colors whitespace-nowrap"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-violet-700" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
              <span>Efectos de sonido: {soundEnabled ? 'Activados' : 'Desactivados'}</span>
            </button>
            <span className="text-xs font-mono font-semibold text-slate-600">
              Filtro activo: {currentFilterLabel}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[190px] bg-violet-50">
          <img
            src={GAMES_BANNER_IMG}
            alt="Ilustración colorida de fichas de puzzle, lupa y estrellas doradas para jugar aprendiendo 1º de ESO"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 13-Subject + Mixto Selector Ribbon */}
      <section aria-label="Elegir asignatura para jugar" className="bg-white rounded-2xl border border-violet-200/80 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900">
            <Globe className="w-4 h-4 text-violet-700 shrink-0" />
            <span>¿De qué asignatura quieres jugar hoy?</span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            {currentMeteorCount} Meteoritos · {currentSequenceCount} Constructor ·{' '}
            {currentDecoderCount} Descifra · {currentTrivialCount} Trivial · {currentDecksCount}{' '}
            Memory 3D · {currentTfCount} V/F
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedFilter('mixto')}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors min-h-[40px] ${
              selectedFilter === 'mixto'
                ? 'bg-violet-700 text-white border-violet-700'
                : 'bg-violet-50/70 text-violet-900 border-violet-200 hover:bg-violet-100'
            }`}
          >
            Mixto 1º ESO (13 materias)
          </button>

          {ALL_SUBJECTS_CATALOG.map((subj) => {
            const active = selectedFilter === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedFilter(subj.id)}
                className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-violet-300 hover:bg-violet-50/50'
                }`}
              >
                {subj.shortTitle}
                {subj.language !== 'castellano' && (
                  <span
                    className={`ml-1.5 text-[10px] font-mono ${
                      active ? 'text-amber-300' : 'text-violet-700'
                    }`}
                  >
                    ({subj.languageLabel})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 6 Universal Multi-Subject Games */}
      <section aria-labelledby="juegos-universales-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="juegos-universales-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              6 Juegos Interactivos para {selectedFilter === 'mixto' ? 'las 13 Asignaturas' : currentFilterLabel}
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Arcade 2D espacial, constructor de fichas, cohete descifra-conceptos, trivial, memory 3D y reflejos.
            </p>
          </div>
          {activeLanguage !== 'castellano' && (
            <span className="text-xs font-mono font-bold text-emerald-700">
              Inmersión activa · {uiLocale.roundWord} / {uiLocale.scoreLabel}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {UNIVERSAL_GAMES.map((game, idx) => {
            const record = highScores[game.id] ?? 0;
            const dynamicHowTo =
              game.id === 'lluvia-meteoritos'
                ? `${currentMeteorCount} oleadas 2D · 3 escudos · Teclas 1/2/3 o táctil`
                : game.id === 'constructor-expres'
                ? `${currentSequenceCount} retos de orden · Fichas táctiles · Combos x4`
                : game.id === 'descifra-concepto'
                ? `${currentDecoderCount} términos oficiales · Escudo 6 celdas · Comodín letra`
                : game.id === 'trivial-global'
                ? `${currentTrivialCount} rondas · 3 vidas · Comodín 50/50`
                : game.id === 'parejas-relampago'
                ? `${currentDecksCount} ${currentDecksCount === 1 ? 'mazo temático' : 'mazos temáticos'} · Giro 3D`
                : `${currentTfCount} afirmaciones · 3 vidas · Rachas x3`;

            return (
              <article
                key={game.id}
                className={`bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5 ${game.accentBorder}`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3 text-xs sm:text-sm text-slate-500">
                    <span className={`font-semibold leading-snug ${game.accentText}`}>
                      Juego {idx + 1} · {selectedFilter === 'mixto' ? '13 materias' : currentFilterLabel}
                    </span>
                    <span className="font-mono text-xs text-slate-600 tabular-nums inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                      <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      {record} pts
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                    {game.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {game.description}
                  </p>
                  <p className="text-xs font-mono text-slate-500 pt-1">{dynamicHowTo}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 leading-snug">
                    Suma puntos y misiones hoy
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveGame(game.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${game.accentBtn}`}
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>Jugar ahora</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4 Specialized Lengua Arcades */}
      {showLenguaSpecials && (
        <section aria-labelledby="juegos-lengua-heading" className="space-y-4 pt-2">
          <div className="border-t border-violet-100 pt-6">
            <h2
              id="juegos-lengua-heading"
              className="font-display text-2xl font-bold text-slate-900"
            >
              4 Arcades Especiales de Lengua Castellana
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Entrenamientos específicos de categorías gramaticales, verbos, sintagmas y acentuación.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {LENGUA_SPECIAL_GAMES.map((game) => {
              const record = highScores[game.id] ?? 0;
              return (
                <article
                  key={game.id}
                  className={`bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5 ${game.accentBorder}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3 text-xs sm:text-sm text-slate-500">
                      <span className={`font-semibold leading-snug ${game.accentText}`}>
                        {game.unitLabel}
                      </span>
                      <span className="font-mono text-xs text-slate-600 tabular-nums inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <Trophy className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        {record} pts
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                      {game.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {game.description}
                    </p>
                    <p className="text-xs font-mono text-slate-500 pt-1">{game.howToPlay}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500 leading-snug">
                      Explicación en cada jugada
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveGame(game.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] ${game.accentBtn}`}
                    >
                      <Gamepad2 className="w-4 h-4" />
                      <span>Jugar ahora</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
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

/* ==================== UNIVERSAL GAME 1: TRIVIAL RELÁMPAGO 1º ESO ==================== */
function TrivialGameRunner({
  filter,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: {
  filter: ArenaSubjectFilter;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}) {
  const rounds = getTrivialRoundsForFilter(filter);
  const totalRounds = rounds.length;
  const language = getFilterLanguage(filter);
  const loc = GAME_UI_LOCALE[language];
  const filterTitle = getFilterLabel(filter);

  const [roundIdx, setRoundIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [comodinUsed, setComodinUsed] = useState(false);
  const [eliminatedIndices, setEliminatedIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    pointsAdded: number;
    explanation: string;
    chosenIndex: number;
  } | null>(null);
  const [finished, setFinished] = useState(false);

  const round = rounds[roundIdx];
  const roundLoc = GAME_UI_LOCALE[round?.language ?? language];

  const handleRestart = () => {
    setRoundIdx(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHits(0);
    setComodinUsed(false);
    setEliminatedIndices([]);
    setFeedback(null);
    setFinished(false);
  };

  const handleUseComodin = () => {
    if (comodinUsed || feedback || !round) return;
    const wrongIndices = round.options
      .map((_, i) => i)
      .filter((i) => i !== round.correctIndex);
    setEliminatedIndices(wrongIndices.slice(0, 2));
    setComodinUsed(true);
  };

  const handleAnswer = (chosenIndex: number) => {
    if (feedback || !round) return;
    const isCorrect = chosenIndex === round.correctIndex;
    if (isCorrect) {
      const nextStreak = streak + 1;
      const pts = calculateRoundPoints(25, nextStreak);
      setScore((s) => s + pts);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setHits((h) => h + 1);
      setFeedback({
        correct: true,
        pointsAdded: pts,
        explanation: round.explanation,
        chosenIndex,
      });
      playGameSound('correct', soundEnabled);
    } else {
      setLives((l) => Math.max(0, l - 1));
      setStreak(0);
      setFeedback({
        correct: false,
        pointsAdded: 0,
        explanation: round.explanation,
        chosenIndex,
      });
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
      setEliminatedIndices([]);
    }
  };

  if (finished || !round) {
    const rank = getGameRank(score, 500);
    return (
      <VictoryCard
        language={language}
        title={lives > 0 ? loc.completedTitle : loc.gameOverTitle}
        subtitle={`Trivial · ${filterTitle}`}
        score={score}
        stat2Label={loc.hitsLabel}
        stat2Value={`${hits}/${totalRounds}`}
        stat3Label={loc.bestStreakLabel}
        stat3Value={`x${getStreakMultiplier(bestStreak)} (${bestStreak})`}
        rank={rank}
        isNewRecord={score > bestScore && score > 0}
        onReplay={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <section className="bg-white rounded-3xl border border-violet-200/80 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-violet-950 to-indigo-950 text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-violet-200">{filterTitle}</div>
          <h2 className="font-display text-xl font-bold">Trivial Relámpago 1º ESO</h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums">
          <span>
            {roundLoc.roundWord} <strong className="text-white">{roundIdx + 1}</strong>/{totalRounds}
          </span>
          <span className="inline-flex items-center gap-1" aria-label={`${lives} vidas`}>
            {[1, 2, 3].map((n) => (
              <Heart
                key={n}
                className={`w-4 h-4 ${n <= lives ? 'fill-rose-400 text-rose-400' : 'text-white/25'}`}
              />
            ))}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Flame className="w-4 h-4" />
            {roundLoc.streakWord} {streak} (x{getStreakMultiplier(streak)})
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono font-bold text-violet-700">{round.tag}</span>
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
            <span>{comodinUsed ? roundLoc.lifelineUsed : roundLoc.useLifeline}</span>
          </button>
        </div>

        <div className="rounded-2xl bg-violet-50/60 border border-violet-200 p-6">
          <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {round.prompt}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {round.options.map((opt, idx) => {
            const eliminated = eliminatedIndices.includes(idx);
            const isAnswer = idx === round.correctIndex;
            const chosen = feedback?.chosenIndex === idx;
            return (
              <button
                key={`${round.id}-${idx}`}
                type="button"
                disabled={feedback !== null || eliminated}
                onClick={() => handleAnswer(idx)}
                className={`p-4 rounded-xl border-2 text-left text-sm sm:text-base font-semibold transition-colors min-h-[56px] ${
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

        {feedback && (
          <RoundFeedbackBox
            language={round.language}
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

/* ==================== UNIVERSAL GAME 2: PAREJAS RELÁMPAGO (17 DECKS / 13 SUBJECTS) ==================== */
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
  const decks = getMemoryDecksForFilter(filter);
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
        setMismatching(true);
      }
    }
  };

  if (finishedScore !== null) {
    const rank = getGameRank(finishedScore, 300);
    const isNewRecord = finishedScore > bestScore;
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
            {loc.pairsLabel} <strong className="text-white">{matchedPairIds.length}</strong>/{deck.pairs.length}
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
                      {isMatched ? loc.matchedTag : tile.side === 'left' ? loc.cardLeftTag : loc.cardRightTag}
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

/* ==================== UNIVERSAL GAME 3: ¡ALERTA PROFE! VERDADERO O TRAMPA ==================== */
function TrueFalseGameRunner({
  filter,
  maxPoints,
  bestScore,
  soundEnabled,
  onFinish,
  onBackToHub,
}: {
  filter: ArenaSubjectFilter;
  maxPoints: number;
  bestScore: number;
  soundEnabled: boolean;
  onFinish: (score: number) => void;
  onBackToHub: () => void;
}) {
  const rounds = getTrueFalseRoundsForFilter(filter);
  const totalRounds = rounds.length;
  const language = getFilterLanguage(filter);
  const loc = GAME_UI_LOCALE[language];
  const filterTitle = getFilterLabel(filter);

  const [roundIdx, setRoundIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [hits, setHits] = useState(0);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    pointsAdded: number;
    explanation: string;
  } | null>(null);
  const [finished, setFinished] = useState(false);

  const round = rounds[roundIdx];
  const roundImmersion = getImmersionStrings(round?.language ?? language);
  const roundLoc = GAME_UI_LOCALE[round?.language ?? language];

  const handleRestart = () => {
    setRoundIdx(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setHits(0);
    setFeedback(null);
    setFinished(false);
  };

  const handleVote = (choice: boolean) => {
    if (feedback || !round) return;
    const isCorrect = choice === round.isTrue;

    if (isCorrect) {
      const nextStreak = streak + 1;
      const pts = calculateRoundPoints(25, nextStreak);
      setScore((s) => s + pts);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      setHits((h) => h + 1);
      setFeedback({ correct: true, pointsAdded: pts, explanation: round.explanation });
      playGameSound('correct', soundEnabled);
    } else {
      setLives((l) => Math.max(0, l - 1));
      setStreak(0);
      setFeedback({ correct: false, pointsAdded: 0, explanation: round.explanation });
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
    }
  };

  if (finished || !round) {
    const rank = getGameRank(score, maxPoints);
    return (
      <VictoryCard
        language={language}
        title={lives > 0 ? loc.completedTitle : loc.gameOverTitle}
        subtitle={filterTitle}
        score={score}
        stat2Label={loc.hitsLabel}
        stat2Value={`${hits}/${totalRounds}`}
        stat3Label={loc.bestStreakLabel}
        stat3Value={`x${getStreakMultiplier(bestStreak)} (${bestStreak})`}
        rank={rank}
        isNewRecord={score > bestScore && score > 0}
        onReplay={handleRestart}
        onBackToHub={onBackToHub}
      />
    );
  }

  return (
    <section className="bg-white rounded-3xl border border-fuchsia-200/80 overflow-hidden shadow-sm">
      <div className="bg-gradient-to-r from-violet-950 to-fuchsia-950 text-white px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-fuchsia-200">{filterTitle}</div>
          <h2 className="font-display text-xl font-bold">
            {roundImmersion.trueBtn} / {roundImmersion.trapBtn}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-mono tabular-nums">
          <span>
            {roundLoc.roundWord} <strong className="text-white">{roundIdx + 1}</strong>/{totalRounds}
          </span>
          <span className="inline-flex items-center gap-1" aria-label={`${lives} vidas`}>
            {[1, 2, 3].map((n) => (
              <Heart
                key={n}
                className={`w-4 h-4 ${n <= lives ? 'fill-rose-400 text-rose-400' : 'text-white/25'}`}
              />
            ))}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <Flame className="w-4 h-4" />
            {roundLoc.streakWord} {streak} (x{getStreakMultiplier(streak)})
          </span>
          <span className="text-teal-300 font-bold">{score} pts</span>
        </div>
      </div>

      <div className="h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-fuchsia-600 transition-all duration-300"
          style={{ width: `${((roundIdx + (feedback ? 1 : 0)) / totalRounds) * 100}%` }}
        />
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        <div className="rounded-2xl bg-fuchsia-50/60 border border-fuchsia-200 p-6 sm:p-7 space-y-3 text-center">
          <div className="text-xs font-mono font-bold text-fuchsia-800">{round.tag}</div>
          <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
            «{round.statement}»
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            disabled={feedback !== null}
            onClick={() => handleVote(true)}
            className={`py-5 px-6 rounded-2xl border-2 font-display text-xl font-bold flex items-center justify-center gap-2.5 transition-all ${
              feedback
                ? round.isTrue
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
                : 'bg-teal-50 text-teal-950 border-teal-300 hover:bg-teal-600 hover:text-white hover:border-teal-600'
            }`}
          >
            <CheckCircle2 className="w-6 h-6" />
            <span>{roundImmersion.trueBtn}</span>
          </button>

          <button
            type="button"
            disabled={feedback !== null}
            onClick={() => handleVote(false)}
            className={`py-5 px-6 rounded-2xl border-2 font-display text-xl font-bold flex items-center justify-center gap-2.5 transition-all ${
              feedback
                ? !round.isTrue
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
                : 'bg-rose-50 text-rose-950 border-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600'
            }`}
          >
            <AlertTriangle className="w-6 h-6" />
            <span>{roundImmersion.trapBtn}</span>
          </button>
        </div>

        {feedback && (
          <RoundFeedbackBox
            language={round.language}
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

/* ==================== LENGUA SPECIAL ARCADES (1-4) ==================== */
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

  const supportsComodin = gameId === 'cazapalabras' || gameId === 'detective-verbos';

  const handleRestart = () => {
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
    if (gameId === 'cazapalabras') {
      const r = CAZAPALABRAS_ROUNDS[roundIdx];
      const wrongOpts = r.options.filter((o) => o !== r.correctCategory);
      setEliminatedKeys(wrongOpts.slice(0, 2));
      setComodinUsed(true);
    } else if (gameId === 'detective-verbos') {
      const r = DETECTIVE_VERB_ROUNDS[roundIdx];
      const wrongIndices = r.options
        .map((_, i) => String(i))
        .filter((k) => Number(k) !== r.correctIndex);
      setEliminatedKeys(wrongIndices.slice(0, 2));
      setComodinUsed(true);
    }
  };

  const submitAnswer = (isCorrect: boolean, explanation: string, chosenKey: string) => {
    if (feedback) return;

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
        isNewRecord={score > bestScore && score > 0}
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

        {gameId === 'cazapalabras' && (() => {
          const r = CAZAPALABRAS_ROUNDS[roundIdx];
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
                {r.options.map((opt) => {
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

        {gameId === 'detective-verbos' && (() => {
          const r = DETECTIVE_VERB_ROUNDS[roundIdx];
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
                {r.options.map((opt, idx) => {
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

        {gameId === 'constructor-sintaxis' && (() => {
          const r = SYNTAX_MISSION_ROUNDS[roundIdx];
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

        {gameId === 'duelo-tildes' && (() => {
          const r = ACCENT_DUEL_ROUNDS[roundIdx];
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
                {r.options.map((opt) => {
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
        correct
          ? 'bg-teal-50 border-teal-200 text-teal-950'
          : 'bg-rose-50 border-rose-200 text-rose-950'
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
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900">
          {rank.title}
        </h2>
        <p className="text-base text-slate-600 max-w-md mx-auto">{rank.message}</p>
      </div>

      <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
        <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-4">
          <div className="text-xs text-slate-500">{loc.scoreLabel}</div>
          <div className="font-display text-3xl font-bold text-violet-800 tabular-nums">
            {score}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
          <div className="text-xs text-slate-500">{stat2Label}</div>
          <div className="font-display text-3xl font-bold text-slate-900 tabular-nums">
            {stat2Value}
          </div>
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
