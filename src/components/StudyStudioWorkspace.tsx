import { useEffect, useState } from 'react';
import {
  CalendarDays,
  Layers,
  Network,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Timer,
  Trophy,
} from 'lucide-react';
import type {
  CalendarStickerId,
  CustomFlashcard,
  CustomMindMap,
  ExamEvent,
  SavedWhiteboardNote,
  StudioTabId,
  StudyStudioState,
  StudyTask,
} from '../types/studio';
import {
  clearDateStickers,
  formatTimerSeconds,
  toggleDateSticker,
} from '../utils/studioEngine';
import { playGameSound } from '../utils/soundFx';
import { ConfettiBurst } from './GameJuiceOverlay';
import { StudioExamPlanner } from './StudioExamPlanner';
import { StudioWhiteboard } from './StudioWhiteboard';
import { StudioMindMapCreator } from './StudioMindMapCreator';
import { StudioFlashcardMaker } from './StudioFlashcardMaker';

const STUDIO_BANNER_IMG = '/src/assets/images/studio_creative_banner_1797509960150.jpg';
const OWL_MASCOT_IMG = '/src/assets/images/studio_owl_mascot_1797509960768.jpg';

interface StudyStudioWorkspaceProps {
  initialTab?: StudioTabId;
  studio: StudyStudioState;
  onUpdateStudio: (updater: (prev: StudyStudioState) => StudyStudioState) => void;
  onRewardPoints: (points: number) => void;
}

const STUDIO_TABS: {
  id: StudioTabId;
  label: string;
  subtitle: string;
  Icon: typeof CalendarDays;
  activeBg: string;
  activeBorder: string;
  iconBox: string;
  idleHover: string;
}[] = [
  {
    id: 'calendario',
    label: 'Calendario',
    subtitle: 'Stickers y exámenes',
    Icon: CalendarDays,
    activeBg: 'bg-gradient-to-br from-rose-500 to-amber-500 text-white shadow-sm',
    activeBorder: 'border-rose-500',
    iconBox: 'bg-rose-100 text-rose-600',
    idleHover: 'hover:border-rose-300 hover:bg-rose-50/50',
  },
  {
    id: 'pizarra',
    label: 'Pizarra',
    subtitle: 'Dibujo y sellos',
    Icon: PenTool,
    activeBg: 'bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-sm',
    activeBorder: 'border-sky-500',
    iconBox: 'bg-sky-100 text-sky-600',
    idleHover: 'hover:border-sky-300 hover:bg-sky-50/50',
  },
  {
    id: 'esquemas',
    label: 'Esquemas',
    subtitle: 'Mapas mentales',
    Icon: Network,
    activeBg: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm',
    activeBorder: 'border-emerald-500',
    iconBox: 'bg-emerald-100 text-emerald-700',
    idleHover: 'hover:border-emerald-300 hover:bg-emerald-50/50',
  },
  {
    id: 'tarjetas',
    label: 'Mis Tarjetas 3D',
    subtitle: 'Mazo giratorio',
    Icon: Layers,
    activeBg: 'bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-sm',
    activeBorder: 'border-violet-600',
    iconBox: 'bg-violet-100 text-violet-700',
    idleHover: 'hover:border-violet-300 hover:bg-violet-50/50',
  },
];

const POMODORO_PRESETS = [
  { id: 'focus-25', label: '25m Estudio', seconds: 25 * 60, ringColor: '#f43f5e' },
  { id: 'sprint-15', label: '15m Sprint', seconds: 15 * 60, ringColor: '#8b5cf6' },
  { id: 'break-5', label: '5m Recreo', seconds: 5 * 60, ringColor: '#10b981' },
];

export function StudyStudioWorkspace({
  initialTab = 'calendario',
  studio,
  onUpdateStudio,
  onRewardPoints,
}: StudyStudioWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<StudioTabId>(initialTab);
  const [bannerError, setBannerError] = useState(false);
  const [mascotError, setMascotError] = useState(false);

  // Built-in Cheerful Circular Pomodoro Timer
  const [presetId, setPresetId] = useState(POMODORO_PRESETS[0].id);
  const [secondsLeft, setSecondsLeft] = useState(POMODORO_PRESETS[0].seconds);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerCelebration, setTimerCelebration] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          setTimerCelebration(true);
          window.setTimeout(() => setTimerCelebration(false), 3200);
          playGameSound('victory', true);
          onUpdateStudio((s) => ({
            ...s,
            pomodoroSessionsCompleted: s.pomodoroSessionsCompleted + 1,
          }));
          onRewardPoints(25);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [onRewardPoints, onUpdateStudio, timerRunning]);

  const activePreset = POMODORO_PRESETS.find((p) => p.id === presetId) ?? POMODORO_PRESETS[0];
  const timerProgress = Math.max(0, Math.min(1, secondsLeft / activePreset.seconds));
  const ringRadius = 40;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - timerProgress);

  const handleSelectPreset = (id: string) => {
    const found = POMODORO_PRESETS.find((p) => p.id === id) ?? POMODORO_PRESETS[0];
    setPresetId(found.id);
    setSecondsLeft(found.seconds);
    setTimerRunning(false);
  };

  const handleResetTimer = () => {
    setSecondsLeft(activePreset.seconds);
    setTimerRunning(false);
  };

  // Studio CRUD Handlers
  const handleAddExam = (exam: ExamEvent) => {
    onUpdateStudio((prev) => {
      const existingStickers = prev.dateStickers[exam.date] ?? [];
      const nextStickers = existingStickers.includes('examen')
        ? prev.dateStickers
        : toggleDateSticker(prev.dateStickers, exam.date, 'examen');
      return {
        ...prev,
        exams: [...prev.exams, exam],
        dateStickers: nextStickers,
      };
    });
  };

  const handleDeleteExam = (examId: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      exams: prev.exams.filter((e) => e.id !== examId),
      tasks: prev.tasks.filter((t) => t.linkedExamId !== examId),
    }));
  };

  const handleGeneratePlanForExam = (examId: string, generatedTasks: StudyTask[]) => {
    onUpdateStudio((prev) => {
      let nextStickers = prev.dateStickers;
      for (const tk of generatedTasks) {
        if (!(nextStickers[tk.date] ?? []).includes('repaso')) {
          nextStickers = toggleDateSticker(nextStickers, tk.date, 'repaso');
        }
      }
      return {
        ...prev,
        exams: prev.exams.map((e) => (e.id === examId ? { ...e, planGenerated: true } : e)),
        tasks: [...prev.tasks.filter((t) => t.linkedExamId !== examId), ...generatedTasks],
        dateStickers: nextStickers,
      };
    });
  };

  const handleAddTask = (task: StudyTask) => {
    onUpdateStudio((prev) => ({ ...prev, tasks: [...prev.tasks, task] }));
  };

  const handleToggleTask = (taskId: string) => {
    let gainedPoint = false;
    onUpdateStudio((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== taskId) return t;
        if (!t.done) gainedPoint = true;
        return { ...t, done: !t.done };
      }),
    }));
    if (gainedPoint) onRewardPoints(10);
  };

  const handleDeleteTask = (taskId: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const handleToggleDateSticker = (dateKey: string, stickerId: CalendarStickerId) => {
    onUpdateStudio((prev) => ({
      ...prev,
      dateStickers: toggleDateSticker(prev.dateStickers, dateKey, stickerId),
    }));
  };

  const handleClearDateStickers = (dateKey: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      dateStickers: clearDateStickers(prev.dateStickers, dateKey),
    }));
  };

  const handleSaveBoard = (board: SavedWhiteboardNote) => {
    onUpdateStudio((prev) => ({
      ...prev,
      whiteboards: [board, ...prev.whiteboards].slice(0, 12),
    }));
  };

  const handleDeleteBoard = (id: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      whiteboards: prev.whiteboards.filter((w) => w.id !== id),
    }));
  };

  const handleSaveMindMap = (map: CustomMindMap) => {
    onUpdateStudio((prev) => {
      const exists = prev.mindMaps.some((m) => m.id === map.id);
      return {
        ...prev,
        mindMaps: exists
          ? prev.mindMaps.map((m) => (m.id === map.id ? map : m))
          : [map, ...prev.mindMaps],
      };
    });
  };

  const handleDeleteMindMap = (id: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      mindMaps: prev.mindMaps.filter((m) => m.id !== id),
    }));
  };

  const handleAddFlashcard = (card: CustomFlashcard) => {
    onUpdateStudio((prev) => ({
      ...prev,
      flashcards: [card, ...prev.flashcards],
    }));
  };

  const handleUpdateFlashcard = (card: CustomFlashcard) => {
    onUpdateStudio((prev) => ({
      ...prev,
      flashcards: prev.flashcards.map((c) => (c.id === card.id ? card : c)),
    }));
  };

  const handleDeleteFlashcard = (id: string) => {
    onUpdateStudio((prev) => ({
      ...prev,
      flashcards: prev.flashcards.filter((c) => c.id !== id),
    }));
  };

  const stickerCountTotal = Object.values(studio.dateStickers ?? {}).reduce(
    (sum, list) => sum + list.length,
    0
  );

  const tabMetaCount: Record<StudioTabId, string> = {
    calendario: `${studio.exams.length} ex · ${stickerCountTotal} stickers`,
    pizarra: `${studio.whiteboards.length} guardadas`,
    esquemas: `${studio.mindMaps.length} mapas`,
    tarjetas: `${studio.flashcards.length} tarjetas`,
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-5">
      {/* Playful Illustrated Student Desk Hero + Cheerful Pomodoro Ring */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 via-white to-sky-50 border-2 border-amber-200/80 shadow-xs">
        <ConfettiBurst active={timerCelebration} />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Friendly Mascot & Illustrated Creative Desk (7 cols) */}
          <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-3.5">
            <div className="flex items-start gap-4">
              {!mascotError && (
                <img
                  src={OWL_MASCOT_IMG}
                  alt="Mascota búho estudioso de 1º ESO sujetando un sticker de estrella dorada y un lápiz"
                  referrerPolicy="no-referrer"
                  onError={() => setMascotError(true)}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-300 bg-white shadow-xs shrink-0"
                />
              )}
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs sm:text-sm font-bold text-rose-600">
                  Mi Taller Creativo · 1º ESO Euskadi
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight text-balance">
                  Tu mesa de estudio con stickers, pizarra, mapas y tarjetas 3D
                </h1>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed max-w-xl">
              Decora tu calendario con pegatinas, dibuja tus problemas en la pizarra, diseña mapas
              mentales de colores y entrena tu memoria con tus propias tarjetas 3D.
            </p>

            {/* Compact Illustrated Desk Preview Banner on Desktop/Tablet */}
            {!bannerError && (
              <div className="rounded-2xl overflow-hidden border border-amber-200/80 h-28 sm:h-32 relative">
                <img
                  src={STUDIO_BANNER_IMG}
                  alt="Escritorio creativo de estudio con calendario de espiral con stickers de estrellas y cohetes, rotuladores arcoíris, cuaderno de mapas mentales y tarjetas pastel"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-transparent px-3.5 sm:px-4 pt-7 pb-2.5 flex items-center justify-between gap-2 text-xs text-white font-semibold">
                  <span className="truncate">Guardado automático local</span>
                  <span className="font-mono font-bold text-amber-300 tabular-nums whitespace-nowrap shrink-0">
                    {stickerCountTotal} stickers
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Joyful Circular Pomodoro Focus Ring (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-violet-100/80 via-amber-50/70 to-rose-100/80 border-t lg:border-t-0 lg:border-l border-amber-200/80 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-slate-900">
                <Timer className="w-4 h-4 text-rose-600" />
                <span>Reloj Pomodoro</span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 tabular-nums">
                <Trophy className="w-3.5 h-3.5 text-amber-600" />
                {studio.pomodoroSessionsCompleted} metas · +25 pts
              </span>
            </div>

            {/* Animated SVG Ring + Action Buttons */}
            <div className="flex items-center justify-center sm:justify-between gap-5">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="#ffffff"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringRadius}
                    fill="none"
                    stroke={activePreset.ringColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    className="transition-[stroke-dashoffset] duration-500 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl sm:text-2xl font-bold tabular-nums text-slate-900">
                    {formatTimerSeconds(secondsLeft)}
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    {timerRunning ? '¡A tope!' : 'Listo'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 flex-1 max-w-[190px]">
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning((r) => !r);
                    playGameSound('snap', true);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl text-white text-sm font-bold shadow-xs transition-transform active:scale-95 min-h-[42px] ${
                    timerRunning
                      ? 'bg-amber-500 hover:bg-amber-600'
                      : 'bg-rose-500 hover:bg-rose-600'
                  }`}
                >
                  {timerRunning ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>{timerRunning ? 'Pausar' : '¡Empezar!'}</span>
                </button>
                <button
                  type="button"
                  aria-label="Reiniciar temporizador"
                  onClick={handleResetTimer}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-slate-700 text-xs font-semibold min-h-[36px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar</span>
                </button>
              </div>
            </div>

            {/* Friendly Presets */}
            <div className="grid grid-cols-3 gap-1.5">
              {POMODORO_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p.id)}
                  className={`px-2 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    presetId === p.id
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white/85 text-slate-700 border border-white hover:bg-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4 Colorful Creative Station Tabs */}
      <div
        role="tablist"
        aria-label="Herramientas de Mi Taller de Estudio"
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
      >
        {STUDIO_TABS.map(({ id, label, subtitle, Icon, activeBg, activeBorder, iconBox, idleHover }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(id);
                playGameSound('flip', true);
              }}
              className={`rounded-2xl border-2 p-3.5 sm:p-4 text-left flex items-center gap-3 transition-all hover:-translate-y-0.5 min-h-[72px] ${
                active
                  ? `${activeBg} ${activeBorder}`
                  : `bg-white text-slate-800 border-slate-200 ${idleHover}`
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  active ? 'bg-white/20 text-white' : iconBox
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display font-bold text-sm sm:text-base truncate leading-tight">
                  {label}
                </div>
                <div
                  className={`text-xs truncate mt-0.5 ${
                    active ? 'text-white/90 font-medium' : 'text-slate-500'
                  }`}
                >
                  {subtitle}
                </div>
                <div
                  className={`text-[11px] font-mono truncate mt-0.5 tabular-nums ${
                    active ? 'text-amber-100 font-bold' : 'text-slate-400'
                  }`}
                >
                  {tabMetaCount[id]}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Studio Tool */}
      {activeTab === 'calendario' && (
        <StudioExamPlanner
          exams={studio.exams}
          tasks={studio.tasks}
          dateStickers={studio.dateStickers ?? {}}
          onAddExam={handleAddExam}
          onDeleteExam={handleDeleteExam}
          onGeneratePlanForExam={handleGeneratePlanForExam}
          onAddTask={handleAddTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onToggleDateSticker={handleToggleDateSticker}
          onClearDateStickers={handleClearDateStickers}
        />
      )}

      {activeTab === 'pizarra' && (
        <StudioWhiteboard
          savedBoards={studio.whiteboards}
          onSaveBoard={handleSaveBoard}
          onDeleteBoard={handleDeleteBoard}
        />
      )}

      {activeTab === 'esquemas' && (
        <StudioMindMapCreator
          mindMaps={studio.mindMaps}
          onSaveMindMap={handleSaveMindMap}
          onDeleteMindMap={handleDeleteMindMap}
        />
      )}

      {activeTab === 'tarjetas' && (
        <StudioFlashcardMaker
          flashcards={studio.flashcards}
          onAddFlashcard={handleAddFlashcard}
          onUpdateFlashcard={handleUpdateFlashcard}
          onDeleteFlashcard={handleDeleteFlashcard}
        />
      )}
    </div>
  );
}
