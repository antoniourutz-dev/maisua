import { useLearning } from './Learning';
import { lessonById } from '../utils/learning';
import { uid } from '../utils/presentations';
import { useState } from 'react';
import { Eye, EyeOff, FlaskConical, HelpCircle, Sparkles, Zap } from 'lucide-react';
import type { SubjectAccent, SubjectLanguage } from '../types/subjects';
import { getSimulatorForTopic, type SimulatorKind } from '../utils/interactiveLessonsEngine';
import { getLessonCuriosity } from '../data/lessonCuriosities';
import {
  EfBackpackSimulator,
  EfPulseSimulator,
  MathDiscountSimulator,
  MathEquationSimulator,
  MathPythagorasSimulator,
  MusicaWaveSimulator,
  NaturEcosystemSimulator,
  PlasticaCinemaSimulator,
  PlasticaRgbSimulator,
  ScienceGravitySimulator,
  ScienceParticlesSimulator,
  TecnoCircuitSimulator,
} from './SimulatorsStemAndTech';
import {
  EnglishVerbMachineSimulator,
  EuskaraErgativeSimulator,
  FrenchClockSimulator,
  FrenchContractionsSimulator,
  GeoCoordinatesSimulator,
  GeoScaleSimulator,
  ValoresFactCheckSimulator,
} from './SimulatorsLanguagesAndGeo';

interface LessonInteractiveSimulatorProps {
  topicId: string;
  language: SubjectLanguage;
  accent: SubjectAccent;
}

const LOCALIZED_SIM_COPY: Record<
  SubjectLanguage,
  {
    kicker: string;
    heading: string;
    subtitle: string;
    didYouKnowLabel: string;
    realLifeLabel: string;
    miniChallengeLabel: string;
    revealBtn: string;
    hideBtn: string;
  }
> = {
  castellano: {
    kicker: 'LABORATORIO INTERACTIVO EN LA LECCIÓN',
    heading: '¡Pruébalo tú ahora!',
    subtitle: 'Toca los controles, cambia los valores y comprueba cómo funciona el concepto en directo.',
    didYouKnowLabel: '¿Sabías que...?',
    realLifeLabel: 'En tu día a día',
    miniChallengeLabel: 'Mini-reto rápido (piensa antes de destapar)',
    revealBtn: 'Ver respuesta',
    hideBtn: 'Ocultar respuesta',
  },
  euskera: {
    kicker: 'IKASGAIA BARRUKO LABORATEGI INTERAKTIBOA',
    heading: 'Probatu zuk zeuk orain!',
    subtitle: 'Ukitu kontrolak, aldatu balioak eta ikusi zuzenean nola funtzionatzen duen.',
    didYouKnowLabel: 'Ba al zenekien...?',
    realLifeLabel: 'Zure egunerokoan',
    miniChallengeLabel: 'Erronka azkarra (pentsatu erantzuna ikusi aurretik)',
    revealBtn: 'Ikusi erantzuna',
    hideBtn: 'Ezkutatu erantzuna',
  },
  english: {
    kicker: 'HANDS-ON LESSON SIMULATOR',
    heading: 'Try It Yourself!',
    subtitle: 'Slide, toggle, and test the concept live — discover how the rules react in real time.',
    didYouKnowLabel: 'Did you know...?',
    realLifeLabel: 'In your everyday life',
    miniChallengeLabel: 'Quick brain challenge (think before revealing)',
    revealBtn: 'Reveal answer',
    hideBtn: 'Hide answer',
  },
  francais: {
    kicker: 'SIMULATEUR INTERACTIF DANS LA LEÇON',
    heading: 'À toi de tester !',
    subtitle: 'Manipule les réglages en direct et observe la règle en action.',
    didYouKnowLabel: 'Le savais-tu ?',
    realLifeLabel: 'Dans ta vie de tous les jours',
    miniChallengeLabel: 'Mini-défi express (réfléchis avant de révéler)',
    revealBtn: 'Voir la réponse',
    hideBtn: 'Masquer la réponse',
  },
};

const ACCENT_RING: Record<
  SubjectAccent,
  { border: string; iconBg: string; kicker: string; btn: string }
> = {
  violet: {
    border: 'border-violet-200',
    iconBg: 'bg-violet-100 text-violet-700',
    kicker: 'text-violet-700',
    btn: 'bg-violet-700 hover:bg-violet-800 text-white',
  },
  indigo: {
    border: 'border-indigo-200',
    iconBg: 'bg-indigo-100 text-indigo-700',
    kicker: 'text-indigo-700',
    btn: 'bg-indigo-700 hover:bg-indigo-800 text-white',
  },
  emerald: {
    border: 'border-emerald-200',
    iconBg: 'bg-emerald-100 text-emerald-700',
    kicker: 'text-emerald-700',
    btn: 'bg-emerald-700 hover:bg-emerald-800 text-white',
  },
  teal: {
    border: 'border-teal-200',
    iconBg: 'bg-teal-100 text-teal-700',
    kicker: 'text-teal-700',
    btn: 'bg-teal-700 hover:bg-teal-800 text-white',
  },
  sky: {
    border: 'border-sky-200',
    iconBg: 'bg-sky-100 text-sky-700',
    kicker: 'text-sky-700',
    btn: 'bg-sky-700 hover:bg-sky-800 text-white',
  },
  rose: {
    border: 'border-rose-200',
    iconBg: 'bg-rose-100 text-rose-700',
    kicker: 'text-rose-700',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white',
  },
  amber: {
    border: 'border-amber-200',
    iconBg: 'bg-amber-100 text-amber-700',
    kicker: 'text-amber-700',
    btn: 'bg-amber-600 hover:bg-amber-700 text-white',
  },
};

function renderSimulator(kind: SimulatorKind) {
  switch (kind) {
    case 'math-equation':
      return <MathEquationSimulator />;
    case 'math-discount':
      return <MathDiscountSimulator />;
    case 'math-pythagoras':
      return <MathPythagorasSimulator />;
    case 'science-particles':
      return <ScienceParticlesSimulator />;
    case 'science-gravity':
      return <ScienceGravitySimulator />;
    case 'euskara-ergative':
      return <EuskaraErgativeSimulator />;
    case 'natur-ecosystem':
      return <NaturEcosystemSimulator />;
    case 'english-verb-machine':
      return <EnglishVerbMachineSimulator />;
    case 'french-clock':
      return <FrenchClockSimulator />;
    case 'french-contractions':
      return <FrenchContractionsSimulator />;
    case 'geo-coordinates':
      return <GeoCoordinatesSimulator />;
    case 'geo-scale':
      return <GeoScaleSimulator />;
    case 'valores-factcheck':
      return <ValoresFactCheckSimulator />;
    case 'ef-backpack':
      return <EfBackpackSimulator />;
    case 'ef-pulse':
      return <EfPulseSimulator />;
    case 'plastica-rgb':
      return <PlasticaRgbSimulator />;
    case 'plastica-cinema':
      return <PlasticaCinemaSimulator />;
    case 'musica-wave':
      return <MusicaWaveSimulator />;
    case 'tecno-circuit':
      return <TecnoCircuitSimulator />;
  }
}

export function LessonInteractiveSimulator({
  topicId,
  language,
  accent,
}: LessonInteractiveSimulatorProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const { state, update, studio, updateStudio } = useLearning();
  const [run, reset] = useState(0);
  const [guessLabel, reflectionLabel, saveLabel, savedLabel, cardLabel, resetLabel] = {
    castellano: [
      'Mi primera respuesta',
      '¿Qué cambiarías al comparar las respuestas? Explica por qué.',
      'Añadir al cuaderno',
      'En el cuaderno',
      'Crear tarjeta',
      'Reiniciar simulador',
    ],
    euskera: [
      'Nire lehen erantzuna',
      'Zer aldatuko zenuke erantzunak alderatuta? Zergatik?',
      'Gehitu koadernoan',
      'Koadernoan',
      'Sortu txartela',
      'Berrabiarazi simulagailua',
    ],
    english: [
      'My first answer',
      'What would you change after comparing the answers? Why?',
      'Add to notebook',
      'In notebook',
      'Create flashcard',
      'Reset simulator',
    ],
    francais: [
      'Ma première réponse',
      'Que changerais-tu après avoir comparé les réponses ? Pourquoi ?',
      'Ajouter au cahier',
      'Dans le cahier',
      'Créer une fiche',
      'Réinitialiser le simulateur',
    ],
  }[language];
  const draft = state.observations?.[topicId] ?? { guess: '', reflection: '' };
  const edit = (patch: Partial<typeof draft>) =>
    update((s) => ({ ...s, observations: { ...s.observations, [topicId]: { ...draft, ...patch } } }));
  const kind = getSimulatorForTopic(topicId);
  const curiosity = getLessonCuriosity(topicId);
  const copy = LOCALIZED_SIM_COPY[language];
  const theme = ACCENT_RING[accent];
  const front = curiosity?.miniChallengeQuestion || '';
  const lines = [front, draft.guess.trim(), draft.reflection.trim()].filter(Boolean).join('\n');
  const note = state.notes[topicId] || '';
  const saved = note.includes(lines);
  const card = studio.flashcards.some((c) => c.front === front);

  return (
    <div className="space-y-5">
      {/* Live Hands-On Interactive Playground */}
      <section
        aria-label={copy.heading}
        className={`rounded-2xl border-2 bg-gradient-to-br from-white via-white to-slate-50/80 p-4 sm:p-6 space-y-4 ${theme.border}`}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${theme.iconBg}`}
          >
            <FlaskConical className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className={`text-[11px] font-mono font-bold tracking-wide ${theme.kicker}`}>
              {copy.kicker}
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">{copy.heading}</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{copy.subtitle}</p>
          </div>
        </div>

        <div key={run}>{renderSimulator(kind)}</div>
        <button className="link" onClick={() => reset((n) => n + 1)}>
          {resetLabel}
        </button>
      </section>

      {/* Teen-Friendly Curiosity + Everyday Connection + Interactive Mini-Challenge */}
      {curiosity && (
        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5">
              <div className={`flex items-center gap-1.5 text-xs font-mono font-bold ${theme.kicker}`}>
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>{copy.didYouKnowLabel}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{curiosity.didYouKnow}</p>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700">
                <Zap className="w-4 h-4 shrink-0" />
                <span>{copy.realLifeLabel}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{curiosity.inRealLife}</p>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-500">
                  <HelpCircle className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>{copy.miniChallengeLabel}</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900">{front}</p>
                <label>
                  {guessLabel}
                  <textarea
                    className="field mt-2"
                    value={draft.guess}
                    maxLength={700}
                    onChange={(e) => edit({ guess: e.target.value })}
                  />
                </label>
              </div>

              <button
                type="button"
                onClick={() => setShowAnswer((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors min-h-[42px] shrink-0 ${theme.btn}`}
              >
                {showAnswer ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{showAnswer ? copy.hideBtn : copy.revealBtn}</span>
              </button>
            </div>

            {showAnswer && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-sm text-emerald-950 font-medium leading-relaxed">
                {curiosity.miniChallengeAnswer}
                <label className="block mt-4">
                  {reflectionLabel}
                  <textarea
                    className="field mt-2"
                    maxLength={700}
                    value={draft.reflection}
                    onChange={(e) => edit({ reflection: e.target.value })}
                  />
                </label>
                <div className="actions mt-3">
                  <button
                    className="primary"
                    disabled={saved || !draft.reflection.trim() || note.length + lines.length > 7998}
                    onClick={() =>
                      update((s) => ({
                        ...s,
                        notes: { ...s.notes, [topicId]: [note, lines].filter(Boolean).join('\n\n') },
                      }))
                    }
                  >
                    {saved ? savedLabel : saveLabel}
                  </button>
                  <button
                    disabled={card}
                    onClick={() =>
                      updateStudio((s) => ({
                        ...s,
                        flashcards: [
                          {
                            id: uid(),
                            front,
                            back: curiosity.miniChallengeAnswer,
                            subjectId: lessonById.get(topicId)!.subject,
                            box: 1 as const,
                            createdAt: Date.now(),
                          },
                          ...s.flashcards,
                        ],
                      }))
                    }
                  >
                    {card ? '✓ ' : ''}
                    {cardLabel}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
