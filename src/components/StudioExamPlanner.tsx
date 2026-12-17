import { FormEvent, useState } from 'react';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Plus,
  Sparkles,
  Stamp,
  Sticker,
  Trash2,
} from 'lucide-react';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type {
  CalendarStickerId,
  ExamEvent,
  ExamPriority,
  StudyTask,
} from '../types/studio';
import {
  buildMonthCalendarGrid,
  CALENDAR_STICKERS_CATALOG,
  formatLocalDateKey,
  generateExamStudyPlan,
  getDaysUntilDate,
  shiftDateKey,
} from '../utils/studioEngine';
import { playGameSound } from '../utils/soundFx';
import { CalendarStickerArt } from './CalendarStickers';

interface StudioExamPlannerProps {
  exams: ExamEvent[];
  tasks: StudyTask[];
  dateStickers: Record<string, CalendarStickerId[]>;
  onAddExam: (exam: ExamEvent) => void;
  onDeleteExam: (id: string) => void;
  onGeneratePlanForExam: (examId: string, tasks: StudyTask[]) => void;
  onAddTask: (task: StudyTask) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleDateSticker: (dateKey: string, stickerId: CalendarStickerId) => void;
  onClearDateStickers: (dateKey: string) => void;
}

const MONTH_THEMES = [
  { name: 'Enero', headerBg: 'from-sky-100 via-indigo-50 to-violet-100', accent: 'text-sky-900' },
  { name: 'Febrero', headerBg: 'from-rose-100 via-pink-50 to-amber-100', accent: 'text-rose-900' },
  { name: 'Marzo', headerBg: 'from-emerald-100 via-teal-50 to-sky-100', accent: 'text-emerald-900' },
  { name: 'Abril', headerBg: 'from-lime-100 via-emerald-50 to-amber-100', accent: 'text-emerald-900' },
  { name: 'Mayo', headerBg: 'from-amber-100 via-yellow-50 to-rose-100', accent: 'text-amber-900' },
  { name: 'Junio', headerBg: 'from-sky-100 via-cyan-50 to-amber-100', accent: 'text-sky-900' },
  { name: 'Julio', headerBg: 'from-orange-100 via-amber-50 to-yellow-100', accent: 'text-orange-900' },
  { name: 'Agosto', headerBg: 'from-amber-100 via-rose-50 to-orange-100', accent: 'text-amber-900' },
  { name: 'Septiembre', headerBg: 'from-violet-100 via-indigo-50 to-sky-100', accent: 'text-violet-900' },
  { name: 'Octubre', headerBg: 'from-orange-100 via-amber-50 to-rose-100', accent: 'text-orange-900' },
  { name: 'Noviembre', headerBg: 'from-indigo-100 via-violet-50 to-rose-100', accent: 'text-indigo-900' },
  { name: 'Diciembre', headerBg: 'from-rose-100 via-amber-50 to-emerald-100', accent: 'text-rose-900' },
];

const WEEKDAYS_ES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const PRIORITY_STYLE: Record<ExamPriority, { label: string; textCls: string; barCls: string }> = {
  alta: { label: 'Prioridad alta', textCls: 'text-rose-700', barCls: 'bg-rose-500' },
  media: { label: 'Prioridad media', textCls: 'text-amber-700', barCls: 'bg-amber-500' },
  baja: { label: 'Prioridad baja', textCls: 'text-emerald-700', barCls: 'bg-emerald-500' },
};

export function StudioExamPlanner({
  exams,
  tasks,
  dateStickers,
  onAddExam,
  onDeleteExam,
  onGeneratePlanForExam,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onToggleDateSticker,
  onClearDateStickers,
}: StudioExamPlannerProps) {
  const today = new Date();
  const todayKey = formatLocalDateKey(today);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [taskFilter, setTaskFilter] = useState<'all' | 'selected' | 'pending'>('all');

  // Optional "Stamp Brush" mode: pick a sticker and tap multiple calendar days to stamp it quickly
  const [stampSticker, setStampSticker] = useState<CalendarStickerId | null>(null);

  // Add Exam Form
  const [examSubject, setExamSubject] = useState<SubjectId>('matematicas');
  const [examTitle, setExamTitle] = useState('');
  const [examDate, setExamDate] = useState(() => shiftDateKey(todayKey, 6));
  const [examTopics, setExamTopics] = useState('');
  const [examPriority, setExamPriority] = useState<ExamPriority>('alta');
  const [examError, setExamError] = useState<string | null>(null);

  // Add Study Task Form
  const [taskSubject, setTaskSubject] = useState<SubjectId>('euskara');
  const [taskTitle, setTaskTitle] = useState('');
  const [taskMinutes, setTaskMinutes] = useState(20);
  const [taskError, setTaskError] = useState<string | null>(null);

  const calendarCells = buildMonthCalendarGrid(viewYear, viewMonth);
  const monthTheme = MONTH_THEMES[viewMonth] ?? MONTH_THEMES[0];

  const sortedExams = [...exams].sort((a, b) => a.date.localeCompare(b.date));
  const sortedTasks = [...tasks]
    .filter((t) => {
      if (taskFilter === 'selected') return t.date === selectedDate;
      if (taskFilter === 'pending') return !t.done;
      return true;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const doneCount = tasks.filter((t) => t.done).length;
  const tasksProgressPct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const totalMinutesPending = tasks
    .filter((t) => !t.done)
    .reduce((acc, t) => acc + t.minutes, 0);

  const selectedDayStickers = dateStickers[selectedDate] ?? [];
  const selectedDayExams = exams.filter((ex) => ex.date === selectedDate);
  const selectedDayTasks = tasks.filter((tk) => tk.date === selectedDate);

  const shiftMonth = (delta: number) => {
    const dt = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(dt.getFullYear());
    setViewMonth(dt.getMonth());
  };

  const handleDayCellClick = (dateKey: string) => {
    setSelectedDate(dateKey);
    if (stampSticker) {
      onToggleDateSticker(dateKey, stampSticker);
      playGameSound('snap', true);
    }
  };

  const handleStickerPaletteClick = (stickerId: CalendarStickerId) => {
    onToggleDateSticker(selectedDate, stickerId);
    playGameSound('snap', true);
  };

  const handleCreateExam = (e: FormEvent) => {
    e.preventDefault();
    if (!examTitle.trim() || !examDate) {
      setExamError('Escribe el nombre del examen y elige una fecha en el calendario.');
      return;
    }
    const created: ExamEvent = {
      id: `exam-${Date.now()}`,
      subjectId: examSubject,
      title: examTitle.trim(),
      date: examDate,
      topics: examTopics.trim(),
      priority: examPriority,
      planGenerated: false,
    };
    onAddExam(created);
    setSelectedDate(examDate);
    setExamTitle('');
    setExamTopics('');
    setExamError(null);
    playGameSound('combo', true);
  };

  const handleCreateTask = (e: FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      setTaskError('Escribe qué quieres repasar en esta sesión.');
      return;
    }
    const created: StudyTask = {
      id: `task-${Date.now()}`,
      date: selectedDate,
      subjectId: taskSubject,
      title: taskTitle.trim(),
      minutes: Math.max(5, Math.min(120, taskMinutes)),
      done: false,
    };
    onAddTask(created);
    setTaskTitle('');
    setTaskError(null);
    playGameSound('snap', true);
  };

  const handleAutoGeneratePlan = (exam: ExamEvent) => {
    const generated = generateExamStudyPlan(exam, todayKey);
    onGeneratePlanForExam(exam.id, generated);
    playGameSound('combo', true);
  };

  const formatCountdown = (dateKey: string) => {
    const days = getDaysUntilDate(dateKey, todayKey);
    if (days < 0) return { text: 'Realizado', cls: 'text-slate-500' };
    if (days === 0) return { text: '¡HOY!', cls: 'text-rose-600 font-bold' };
    if (days === 1) return { text: '¡Mañana!', cls: 'text-rose-600 font-bold' };
    if (days <= 3) return { text: `Faltan ${days} días`, cls: 'text-amber-700 font-bold' };
    return { text: `En ${days} días`, cls: 'text-violet-700 font-bold' };
  };

  return (
    <div className="space-y-6">
      {/* Top Row: Playful Spiral Sticker Calendar (7 cols) + Sticker Pack & Exam Form (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Spiral Notebook Sticker Calendar (7 cols) */}
        <section className="lg:col-span-7 bg-white rounded-3xl border-2 border-amber-200/90 overflow-hidden shadow-xs">
          {/* Playful Spiral Rings + Seasonal Month Header */}
          <div className={`bg-gradient-to-r ${monthTheme.headerBg} px-5 pt-4 pb-4 border-b border-amber-200/70 space-y-3`}>
            {/* Spiral Notebook Binder Rings Motif */}
            <div className="flex items-center justify-between px-4 sm:px-8" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span
                  key={idx}
                  className="w-3 h-3 rounded-full bg-white border-2 border-amber-400/80 shadow-inner"
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/90 border border-amber-200 flex items-center justify-center shadow-xs">
                  <CalendarIcon className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <h3 className={`font-display text-xl sm:text-2xl font-bold leading-none ${monthTheme.accent}`}>
                    {monthTheme.name} {viewYear}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {stampSticker
                      ? 'Modo Sello activo: toca cualquier día para pegar o quitar el sticker'
                      : 'Toca un día para ver tus planes y pegar stickers'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Mes anterior"
                  onClick={() => shiftMonth(-1)}
                  className="p-2 rounded-xl bg-white/90 border border-amber-200 hover:bg-white text-slate-700"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setViewYear(today.getFullYear());
                    setViewMonth(today.getMonth());
                    setSelectedDate(todayKey);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white/90 border border-amber-200 hover:bg-white text-xs font-bold text-slate-800"
                >
                  Hoy
                </button>
                <button
                  type="button"
                  aria-label="Mes siguiente"
                  onClick={() => shiftMonth(1)}
                  className="p-2 rounded-xl bg-white/90 border border-amber-200 hover:bg-white text-slate-700"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-3">
            {/* Active Stamp Mode Banner */}
            {stampSticker && (
              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 animate-pop-in">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-950">
                  <CalendarStickerArt id={stampSticker} size={26} />
                  <span>
                    Sellando «
                    {CALENDAR_STICKERS_CATALOG.find((s) => s.id === stampSticker)?.label}
                    » — toca cualquier fecha del calendario
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStampSticker(null)}
                  className="px-2.5 py-1 rounded-lg bg-amber-200 hover:bg-amber-300 text-amber-950 text-xs font-bold"
                >
                  Soltar sello
                </button>
              </div>
            )}

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-display font-bold">
              {WEEKDAYS_ES.map((day, idx) => (
                <div
                  key={day}
                  className={`py-1 rounded-lg ${
                    idx >= 5 ? 'text-amber-700 bg-amber-50/80' : 'text-slate-600'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* 42 Calendar Cells with Real Die-Cut SVG Stickers */}
            <div className="grid grid-cols-7 gap-1.5">
              {calendarCells.map((cell, idx) => {
                const dayExams = exams.filter((ex) => ex.date === cell.dateKey);
                const dayTasks = tasks.filter((tk) => tk.date === cell.dateKey);
                const cellStickers = dateStickers[cell.dateKey] ?? [];
                const isSelected = cell.dateKey === selectedDate;
                const isToday = cell.dateKey === todayKey;
                const isWeekend = idx % 7 >= 5;

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    data-testid={`calendar-day-${cell.dateKey}`}
                    onClick={() => handleDayCellClick(cell.dateKey)}
                    aria-label={`Día ${cell.dateKey}: ${cellStickers.length} stickers, ${dayExams.length} exámenes, ${dayTasks.length} tareas`}
                    className={`min-h-[64px] sm:min-h-[76px] rounded-2xl border-2 p-1.5 flex flex-col items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white border-violet-600 shadow-xs scale-[1.02]'
                        : isToday
                        ? 'bg-amber-50 text-amber-950 border-amber-400 font-bold'
                        : dayExams.length > 0
                        ? 'bg-rose-50/75 text-rose-950 border-rose-300 hover:border-rose-400'
                        : cell.inCurrentMonth
                        ? isWeekend
                          ? 'bg-amber-50/40 text-slate-700 border-amber-100 hover:border-amber-300'
                          : 'bg-white text-slate-800 border-slate-200/90 hover:border-violet-300 hover:bg-violet-50/30'
                        : 'bg-slate-50/60 text-slate-400 border-slate-100'
                    }`}
                  >
                    <div className="w-full flex items-center justify-between px-0.5">
                      <span className="text-xs sm:text-sm font-display font-bold tabular-nums leading-none">
                        {cell.dayNumber}
                      </span>
                      {dayTasks.length > 0 && (
                        <span
                          className={`text-[10px] font-mono font-bold leading-none px-1 py-0.5 rounded ${
                            isSelected
                              ? 'bg-emerald-300 text-slate-950'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {dayTasks.length}
                        </span>
                      )}
                    </div>

                    {/* Visual Die-Cut Stickers on this date */}
                    <div className="flex items-center justify-center -space-x-1.5 min-h-[26px]">
                      {cellStickers.map((stId, sIdx) => {
                        const meta = CALENDAR_STICKERS_CATALOG.find((m) => m.id === stId);
                        return (
                          <span
                            key={`${cell.dateKey}-${stId}-${sIdx}`}
                            data-testid={`cell-sticker-${stId}`}
                            className={`inline-block transition-transform animate-pop-in ${
                              meta?.tiltClass ?? ''
                            }`}
                          >
                            <CalendarStickerArt
                              id={stId}
                              size={cellStickers.length >= 3 ? 20 : 25}
                            />
                          </span>
                        );
                      })}
                      {cellStickers.length === 0 && dayExams.length > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                            isSelected ? 'bg-rose-300 text-slate-950' : 'bg-rose-200 text-rose-900'
                          }`}
                        >
                          EX
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Day Spotlight & Sticker Tray */}
            <div className="rounded-2xl bg-gradient-to-br from-amber-50/90 via-white to-rose-50/80 border-2 border-amber-200/80 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sticker className="w-4 h-4 text-rose-500" />
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-900">
                    Pegatinas para el día{' '}
                    <span className="font-mono text-violet-700">{selectedDate}</span>
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  {selectedDayStickers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearDateStickers(selectedDate);
                        playGameSound('flip', true);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-700 text-xs font-semibold text-slate-600"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                      <span>Quitar stickers</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 10 Clickable Die-Cut Stickers Tray */}
              <div
                className="grid grid-cols-2 sm:grid-cols-5 gap-2"
                role="group"
                aria-label={`Elegir stickers para el día ${selectedDate}`}
              >
                {CALENDAR_STICKERS_CATALOG.map((st) => {
                  const isApplied = selectedDayStickers.includes(st.id);
                  const isStampArmed = stampSticker === st.id;
                  return (
                    <div
                      key={st.id}
                      className={`rounded-2xl border-2 p-2 flex flex-col items-center gap-1 transition-all ${
                        isApplied
                          ? `${st.chipBg} ${st.chipBorder} shadow-xs`
                          : 'bg-white border-slate-200/90 hover:border-amber-300'
                      }`}
                    >
                      <button
                        type="button"
                        data-testid={`sticker-btn-${st.id}`}
                        aria-pressed={isApplied}
                        onClick={() => handleStickerPaletteClick(st.id)}
                        className="w-full flex flex-col items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-xl py-0.5"
                      >
                        <span className={`transition-transform hover:scale-110 ${st.tiltClass}`}>
                          <CalendarStickerArt id={st.id} size={32} />
                        </span>
                        <span className="text-[11px] font-bold text-slate-800 leading-tight text-center">
                          {st.shortLabel}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setStampSticker((cur) => (cur === st.id ? null : st.id))
                        }
                        aria-label={`Estampar ${st.label} en varios días`}
                        className={`w-full inline-flex items-center justify-center gap-1 px-1.5 py-0.5 rounded-lg text-[10px] font-bold transition-colors ${
                          isStampArmed
                            ? 'bg-amber-500 text-white'
                            : 'bg-slate-100 hover:bg-amber-100 text-slate-600 hover:text-amber-900'
                        }`}
                      >
                        <Stamp className="w-2.5 h-2.5" />
                        <span>{isStampArmed ? 'Sellando' : 'Sello'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-1">
                <span>
                  Toca una pegatina para ponerla o quitarla (hasta 3 por día). Usa <strong>Sello</strong> para marcar varias fechas seguidas.
                </span>
                {(selectedDayExams.length > 0 || selectedDayTasks.length > 0) && (
                  <span className="font-semibold text-violet-800">
                    Este día: {selectedDayExams.length} ex · {selectedDayTasks.length} tareas
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Add Exam Form (5 cols) — Warm, Inviting Student Card */}
        <section className="lg:col-span-5 bg-white rounded-3xl border-2 border-rose-200/90 overflow-hidden shadow-xs">
          <div className="bg-gradient-to-r from-rose-50 via-amber-50 to-violet-50 px-5 py-4 border-b border-rose-100 flex items-center gap-3">
            <CalendarStickerArt id="examen" size={38} className="-rotate-6" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Apuntar un próximo examen
              </h3>
              <p className="text-xs text-slate-600">
                Pone automáticamente un sticker de ¡Examen! y activa tu cuenta atrás.
              </p>
            </div>
          </div>

          <form onSubmit={handleCreateExam} className="p-5 sm:p-6 space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="ex-subject" className="text-xs font-bold text-slate-700">
                  Asignatura
                </label>
                <select
                  id="ex-subject"
                  value={examSubject}
                  onChange={(e) => setExamSubject(e.target.value as SubjectId)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 bg-white text-sm font-medium focus:outline-none focus:border-rose-400"
                >
                  {ALL_SUBJECTS_CATALOG.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="ex-date" className="text-xs font-bold text-slate-700">
                  Fecha del examen
                </label>
                <input
                  id="ex-date"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm font-mono focus:outline-none focus:border-rose-400"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="ex-title" className="text-xs font-bold text-slate-700">
                Nombre del examen o control
              </label>
              <input
                id="ex-title"
                type="text"
                value={examTitle}
                onChange={(e) => {
                  setExamTitle(e.target.value);
                  if (examError) setExamError(null);
                }}
                placeholder="Ej: Examen Tema 4: Sintaxis y Tildes"
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="ex-topics" className="text-xs font-bold text-slate-700">
                Temas que entran (opcional)
              </label>
              <input
                id="ex-topics"
                type="text"
                value={examTopics}
                onChange={(e) => setExamTopics(e.target.value)}
                placeholder="Ej: Sujeto, predicado, diptongos e hiatos"
                className="w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 text-sm focus:outline-none focus:border-rose-400"
              />
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-700 block">Importancia</span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'alta', label: 'Alta', activeCls: 'bg-rose-500 text-white border-rose-500' },
                    { id: 'media', label: 'Media', activeCls: 'bg-amber-500 text-white border-amber-500' },
                    { id: 'baja', label: 'Suave', activeCls: 'bg-emerald-500 text-white border-emerald-500' },
                  ] as const
                ).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setExamPriority(p.id)}
                    className={`py-2 rounded-xl text-xs font-bold border-2 transition-colors ${
                      examPriority === p.id
                        ? p.activeCls
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {examError && (
              <p role="alert" className="text-xs font-semibold text-rose-600">
                {examError}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white text-sm font-bold shadow-xs min-h-[46px] transition-transform active:scale-[0.99]"
            >
              <Plus className="w-4 h-4" />
              <span>Guardar examen en el calendario</span>
            </button>
          </form>
        </section>
      </div>

      {/* Bottom Row: Upcoming Exams Countdown + Cheerful Study Missions Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upcoming Exams List (5 cols) */}
        <section className="lg:col-span-5 bg-white rounded-3xl border-2 border-violet-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Cuenta atrás de exámenes ({sortedExams.length})
            </h3>
          </div>

          {sortedExams.length === 0 ? (
            <p className="text-sm text-slate-500">
              No tienes exámenes marcados todavía. Añade uno arriba para activar tu cuenta atrás.
            </p>
          ) : (
            <div className="space-y-3">
              {sortedExams.map((exam) => {
                const subjLabel =
                  ALL_SUBJECTS_CATALOG.find((s) => s.id === exam.subjectId)?.shortTitle ??
                  exam.subjectId;
                const cd = formatCountdown(exam.date);
                const pri = PRIORITY_STYLE[exam.priority];
                return (
                  <article
                    key={exam.id}
                    data-testid="exam-item-card"
                    className="rounded-2xl border-2 border-slate-200/90 bg-gradient-to-br from-white to-rose-50/40 overflow-hidden"
                  >
                    <div className={`h-1.5 w-full ${pri.barCls}`} aria-hidden="true" />
                    <div className="p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="font-bold text-violet-700">{subjLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono text-slate-600">{exam.date}</span>
                            <span aria-hidden="true">·</span>
                            <span className={pri.textCls}>{pri.label}</span>
                          </div>
                          <h4 className="font-display font-bold text-base text-slate-900 mt-0.5">
                            {exam.title}
                          </h4>
                        </div>
                        <span className={`text-xs font-mono shrink-0 ${cd.cls}`}>{cd.text}</span>
                      </div>

                      {exam.topics && (
                        <p className="text-xs text-slate-600 leading-relaxed">{exam.topics}</p>
                      )}

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleAutoGeneratePlan(exam)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 text-xs font-bold transition-colors"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {exam.planGenerated
                              ? 'Regenerar plan (3 sesiones)'
                              : 'Generar plan automático'}
                          </span>
                        </button>

                        <button
                          type="button"
                          aria-label={`Borrar examen ${exam.title}`}
                          onClick={() => onDeleteExam(exam.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Study Planner Checklist (7 cols) */}
        <section className="lg:col-span-7 bg-white rounded-3xl border-2 border-emerald-200/80 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-bold text-slate-900">
                Mis sesiones de repaso (+10 pts al completar)
              </h3>
              <p className="text-xs font-mono text-slate-600 tabular-nums">
                {doneCount}/{tasks.length} completadas ({tasksProgressPct}%) · {totalMinutesPending} min pendientes
              </p>
            </div>

            <div className="flex items-center gap-1 bg-emerald-50 p-1 rounded-xl border border-emerald-200/70">
              {[
                { id: 'all' as const, label: 'Todas' },
                { id: 'selected' as const, label: `Día ${selectedDate.slice(5)}` },
                { id: 'pending' as const, label: 'Pendientes' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTaskFilter(f.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${
                    taskFilter === f.id
                      ? 'bg-white text-emerald-900 shadow-xs'
                      : 'text-emerald-800/70 hover:text-emerald-950'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cheerful Progress Bar */}
          <div className="h-2.5 w-full bg-emerald-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-300"
              style={{ width: `${tasksProgressPct}%` }}
            />
          </div>

          {/* Quick-Add Study Task Form */}
          <form
            onSubmit={handleCreateTask}
            className="rounded-2xl bg-gradient-to-r from-emerald-50/70 to-sky-50/70 border border-emerald-200/80 p-3.5 space-y-2.5"
          >
            <div className="text-xs font-bold text-emerald-950">
              Añadir reto de estudio para el <span className="font-mono text-violet-700">{selectedDate}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={taskSubject}
                onChange={(e) => setTaskSubject(e.target.value as SubjectId)}
                aria-label="Asignatura de la tarea"
                className="px-2.5 py-2 rounded-xl border border-emerald-200 bg-white text-xs font-semibold"
              >
                {ALL_SUBJECTS_CATALOG.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortTitle}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={taskTitle}
                onChange={(e) => {
                  setTaskTitle(e.target.value);
                  if (taskError) setTaskError(null);
                }}
                placeholder="Ej: Hacer 10 tarjetas y test de Euskara"
                aria-label="Objetivo de la sesión de estudio"
                className="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-emerald-200 bg-white text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
              />
              <input
                type="number"
                min={5}
                max={120}
                step={5}
                value={taskMinutes}
                onChange={(e) => setTaskMinutes(Number(e.target.value))}
                aria-label="Duración en minutos"
                className="w-20 px-2.5 py-2 rounded-xl border border-emerald-200 bg-white text-xs font-mono text-center"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Añadir</span>
              </button>
            </div>
            {taskError && (
              <p role="alert" className="text-xs font-semibold text-rose-600">
                {taskError}
              </p>
            )}
          </form>

          {/* Tasks Checklist */}
          {sortedTasks.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-emerald-200 p-6 text-center text-sm text-slate-500">
              No hay sesiones en esta vista. Añade una arriba o pulsa{' '}
              <strong>Generar plan automático</strong> en cualquiera de tus exámenes.
            </div>
          ) : (
            <ul className="space-y-2">
              {sortedTasks.map((task) => {
                const subjLabel =
                  ALL_SUBJECTS_CATALOG.find((s) => s.id === task.subjectId)?.shortTitle ??
                  task.subjectId;
                return (
                  <li
                    key={task.id}
                    data-testid="study-task-item"
                    className={`rounded-2xl border-2 p-3.5 flex items-center justify-between gap-3 transition-all ${
                      task.done
                        ? 'bg-emerald-50/80 border-emerald-300'
                        : 'bg-white border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onToggleTask(task.id);
                        playGameSound(task.done ? 'flip' : 'correct', true);
                      }}
                      className="flex items-start gap-3 text-left flex-1 min-w-0"
                    >
                      <CheckCircle2
                        className={`w-5 h-5 mt-0.5 shrink-0 ${
                          task.done ? 'text-emerald-600 fill-emerald-100' : 'text-slate-300'
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <span className="font-bold text-violet-700">{subjLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-slate-500">{task.date}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-slate-500 font-mono tabular-nums">
                            <Clock className="w-3 h-3" />
                            {task.minutes} min
                          </span>
                        </div>
                        <p
                          className={`text-sm font-semibold mt-0.5 ${
                            task.done ? 'line-through text-slate-500' : 'text-slate-900'
                          }`}
                        >
                          {task.title}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      aria-label={`Borrar tarea ${task.title}`}
                      onClick={() => onDeleteTask(task.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
