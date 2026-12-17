import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Play,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type { CustomFlashcard } from '../types/studio';
import { updateFlashcardBox } from '../utils/studioEngine';
import { playGameSound } from '../utils/soundFx';
import { ConfettiBurst } from './GameJuiceOverlay';

interface StudioFlashcardMakerProps {
  flashcards: CustomFlashcard[];
  onAddFlashcard: (card: CustomFlashcard) => void;
  onUpdateFlashcard: (card: CustomFlashcard) => void;
  onDeleteFlashcard: (id: string) => void;
}

const BOX_LABELS: Record<1 | 2 | 3, { label: string; textCls: string }> = {
  1: { label: 'Repasar', textCls: 'text-amber-700' },
  2: { label: 'En proceso', textCls: 'text-sky-700' },
  3: { label: 'Dominada', textCls: 'text-emerald-700' },
};

export function StudioFlashcardMaker({
  flashcards,
  onAddFlashcard,
  onUpdateFlashcard,
  onDeleteFlashcard,
}: StudioFlashcardMakerProps) {
  const [filterSubject, setFilterSubject] = useState<'all' | SubjectId>('all');
  const [subjectId, setSubjectId] = useState<SubjectId>('matematicas');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [hint, setHint] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // 3D Study Session State
  const [studying, setStudying] = useState(false);
  const [studyIndex, setStudyIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionHits, setSessionHits] = useState(0);

  const visibleCards =
    filterSubject === 'all'
      ? flashcards
      : flashcards.filter((c) => c.subjectId === filterSubject);

  const masteredCount = visibleCards.filter((c) => c.box === 3).length;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) {
      setFormError('Escribe tanto la pregunta (anverso) como la respuesta (reverso).');
      return;
    }
    const newCard: CustomFlashcard = {
      id: `fc-${Date.now()}`,
      subjectId,
      front: front.trim(),
      back: back.trim(),
      hint: hint.trim() || undefined,
      box: 1,
      createdAt: Date.now(),
    };
    onAddFlashcard(newCard);
    setFront('');
    setBack('');
    setHint('');
    setFormError(null);
    playGameSound('snap', true);
  };

  const startStudySession = () => {
    if (visibleCards.length === 0) return;
    setStudying(true);
    setStudyIndex(0);
    setFlipped(false);
    setShowHint(false);
    setSessionDone(false);
    setSessionHits(0);
    playGameSound('flip', true);
  };

  const handleRateCard = (knewIt: boolean) => {
    const current = visibleCards[studyIndex];
    if (!current) return;
    onUpdateFlashcard(updateFlashcardBox(current, knewIt));
    if (knewIt) {
      setSessionHits((h) => h + 1);
      playGameSound('correct', true);
    } else {
      playGameSound('wrong', true);
    }

    if (studyIndex + 1 >= visibleCards.length) {
      setSessionDone(true);
      playGameSound('victory', true);
    } else {
      setStudyIndex((i) => i + 1);
      setFlipped(false);
      setShowHint(false);
    }
  };

  // Active 3D Study Mode
  if (studying) {
    if (sessionDone) {
      return (
        <section className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-8 text-center space-y-5 relative overflow-hidden animate-pop-in">
          <ConfettiBurst active />
          <div className="relative z-10 space-y-2">
            <div className="text-xs font-mono font-bold text-emerald-700">SESIÓN COMPLETADA</div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              ¡Has repasado {visibleCards.length} tarjetas propias!
            </h3>
            <p className="text-sm sm:text-base text-slate-600">
              Dominaste en esta vuelta <strong>{sessionHits}</strong> de {visibleCards.length}.
            </p>
          </div>
          <div className="relative z-10 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={startStudySession}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-bold min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Repasar otra vez</span>
            </button>
            <button
              type="button"
              onClick={() => setStudying(false)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold min-h-[44px]"
            >
              <span>Volver a mis tarjetas</span>
            </button>
          </div>
        </section>
      );
    }

    const activeCard = visibleCards[studyIndex];
    const subjLabel =
      ALL_SUBJECTS_CATALOG.find((s) => s.id === activeCard.subjectId)?.shortTitle ??
      activeCard.subjectId;

    return (
      <section className="bg-white rounded-3xl border border-violet-200 p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div className="text-xs sm:text-sm font-mono text-slate-600">
            <strong className="text-violet-700">{subjLabel}</strong> · Tarjeta{' '}
            <span className="tabular-nums font-bold">
              {studyIndex + 1}/{visibleCards.length}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setStudying(false)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <X className="w-4 h-4" />
            <span>Salir del estudio</span>
          </button>
        </div>

        {/* True 3D Flip Card */}
        <div className="max-w-xl mx-auto">
          <button
            type="button"
            data-testid="studio-flashcard-3d"
            onClick={() => {
              setFlipped((f) => !f);
              playGameSound('flip', true);
            }}
            className="card-3d-scene w-full min-h-[240px] sm:min-h-[260px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-3xl"
          >
            <div className={`card-3d-inner ${flipped ? 'is-flipped' : ''}`}>
              {/* Front Face */}
              <div className="card-3d-face rounded-3xl border-2 border-violet-300 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                <div className="text-xs font-mono font-bold text-violet-700">
                  PREGUNTA · TOCA PARA GIRAR 3D
                </div>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                  {activeCard.front}
                </p>
                <div className="text-xs text-slate-500">
                  Nivel actual: <strong>{BOX_LABELS[activeCard.box].label}</strong>
                </div>
              </div>

              {/* Back Face */}
              <div className="card-3d-face card-3d-back rounded-3xl border-2 border-emerald-400 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                <div className="text-xs font-mono font-bold text-emerald-700">
                  RESPUESTA / RECORDATORIO
                </div>
                <p className="font-display text-lg sm:text-xl font-bold text-emerald-950 leading-relaxed">
                  {activeCard.back}
                </p>
                <div className="text-xs text-emerald-800">
                  Evalúa abajo si te la sabías para subirla de nivel.
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Optional Hint & Self-Grading Controls */}
        <div className="max-w-xl mx-auto space-y-3">
          {activeCard.hint && !flipped && (
            <div className="text-center">
              {showHint ? (
                <p className="text-xs sm:text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 inline-flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{activeCard.hint}</span>
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowHint(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:underline"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Ver pista</span>
                </button>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleRateCard(false)}
              className="px-4 py-3 rounded-xl border-2 border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 font-bold text-sm min-h-[48px]"
            >
              Repasar luego
            </button>
            <button
              type="button"
              onClick={() => handleRateCard(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm min-h-[48px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>¡Me la sé!</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Create Custom Card Form (5 cols) */}
      <section className="lg:col-span-5 bg-white rounded-3xl border border-violet-200/80 p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">
            Crear tarjeta de recordatorio
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Apunta fórmulas, vocabulario, fechas o trucos de examen para repasarlos girando en 3D.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label htmlFor="fc-subject" className="text-xs font-semibold text-slate-700">
              Asignatura
            </label>
            <select
              id="fc-subject"
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value as SubjectId)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:border-violet-500"
            >
              {ALL_SUBJECTS_CATALOG.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortTitle} ({s.languageLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="fc-front" className="text-xs font-semibold text-slate-700">
              Pregunta o concepto (Anverso)
            </label>
            <textarea
              id="fc-front"
              rows={2}
              value={front}
              onChange={(e) => {
                setFront(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Ej: ¿Cómo se calcula el área de un triángulo?"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="fc-back" className="text-xs font-semibold text-slate-700">
              Respuesta o fórmula (Reverso)
            </label>
            <textarea
              id="fc-back"
              rows={3}
              value={back}
              onChange={(e) => {
                setBack(e.target.value);
                if (formError) setFormError(null);
              }}
              placeholder="Ej: Área = (Base × Altura) / 2. ¡No olvidar dividir entre 2!"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="fc-hint" className="text-xs font-semibold text-slate-700">
              Truco o pista (opcional)
            </label>
            <input
              id="fc-hint"
              type="text"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              placeholder="Ej: Es exactamente la mitad de un rectángulo"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-rose-600">
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-bold min-h-[44px]"
          >
            <Plus className="w-4 h-4" />
            <span>Añadir tarjeta a mi mazo</span>
          </button>
        </form>
      </section>

      {/* Deck Browser & Study Launcher (7 cols) */}
      <section className="lg:col-span-7 space-y-4">
        <div className="bg-gradient-to-br from-violet-50/80 via-white to-fuchsia-50/70 rounded-3xl border-2 border-violet-200/90 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-violet-700 tabular-nums">
                {visibleCards.length} tarjetas · {masteredCount} dominadas (★★★)
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Mi mazo personal de estudio 3D
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value as 'all' | SubjectId)}
                aria-label="Filtrar tarjetas por asignatura"
                className="px-3 py-2 rounded-xl border-2 border-violet-200 bg-white text-xs sm:text-sm font-semibold text-slate-700"
              >
                <option value="all">Todas las asignaturas</option>
                {ALL_SUBJECTS_CATALOG.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortTitle}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={visibleCards.length === 0}
                onClick={startStudySession}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 disabled:opacity-40 text-white text-xs sm:text-sm font-bold shadow-xs min-h-[42px]"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Modo Estudio 3D</span>
              </button>
            </div>
          </div>

          <div className="h-2.5 w-full bg-violet-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full transition-all duration-300"
              style={{
                width: `${visibleCards.length > 0 ? Math.round((masteredCount / visibleCards.length) * 100) : 0}%`,
              }}
            />
          </div>
        </div>

        {visibleCards.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-violet-200 bg-white/80 p-8 text-center text-sm text-slate-500">
            No hay tarjetas en este filtro. Crea tu primera tarjeta a la izquierda para empezar a repasar girando en 3D.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {visibleCards.map((card) => {
              const subjLabel =
                ALL_SUBJECTS_CATALOG.find((s) => s.id === card.subjectId)?.shortTitle ??
                card.subjectId;
              const boxMeta = BOX_LABELS[card.box];
              const topBar =
                card.box === 3
                  ? 'bg-emerald-500'
                  : card.box === 2
                  ? 'bg-sky-500'
                  : 'bg-amber-400';
              return (
                <article
                  key={card.id}
                  data-testid="custom-flashcard-item"
                  className="bg-white rounded-2xl border-2 border-slate-200 hover:border-violet-300 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-0.5"
                >
                  <div className={`h-1.5 w-full ${topBar}`} aria-hidden="true" />
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-violet-700">{subjLabel}</span>
                        <span className={`font-mono font-bold ${boxMeta.textCls}`}>
                          {boxMeta.label}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 leading-snug">
                        {card.front}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-2">
                        {card.back}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`Nivel ${card.box} de 3 estrellas`}
                      >
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`w-4 h-4 ${
                              n <= card.box
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        aria-label={`Eliminar tarjeta ${card.front}`}
                        onClick={() => onDeleteFlashcard(card.id)}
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
    </div>
  );
}
