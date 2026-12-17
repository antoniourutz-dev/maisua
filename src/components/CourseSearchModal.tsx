import { useLearning } from './Learning';
import { lessons } from '../utils/learning';
import { normalizeForSearch } from '../utils/searchEngine';
import type { AppView } from '../types/course';
import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, BookOpen, Gamepad2, Search, Table2, X } from 'lucide-react';
import {
  POPULAR_SEARCHES,
  searchCourseContent,
  type SearchDocument,
  type SearchItemKind,
} from '../utils/searchEngine';

interface CourseSearchModalProps {
  open: boolean;
  initialQuery?: string;
  onClose: () => void;
  onSelectResult: (doc: SearchDocument) => void;
}

const FILTER_OPTIONS: { id: 'all' | 'mine' | SearchItemKind; label: string }[] = [
  { id: 'all', label: 'Todo' },
  { id: 'mine', label: 'Mi trabajo' },
  { id: 'teoria', label: 'Teoría' },
  { id: 'tabla', label: 'Tablas' },
  { id: 'trampa', label: 'Trampas' },
  { id: 'juego', label: 'Juegos' },
];

export function CourseSearchModal({
  open,
  initialQuery = '',
  onClose,
  onSelectResult,
}: CourseSearchModalProps) {
  const { go, library, state, studio } = useLearning();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<'all' | 'mine' | SearchItemKind>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setFilter('all');
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(timer);
    }
  }, [open, initialQuery]);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal || !open) return;
    modal.showModal();
    return () => modal.close();
  }, [open]);
  if (!open) return null;
  type Personal = { label: string; title: string; text: string; view: AppView };
  const items: Personal[] = [
    ...library.decks.map((d): Personal => ({
      label: d.format && d.format !== 'wide' ? 'Diseño' : 'Presentación',
      title: d.title || 'Sin título',
      text: d.slides.map((s) => s.title + ' ' + s.body + ' ' + s.notes).join(' '),
      view: { type: 'studio', tab: 'presentaciones', id: d.id },
    })),
    ...lessons
      .filter((l) => state.notes[l.id])
      .map((l): Personal => ({
        label: 'Apunte',
        title: l.title,
        text: state.notes[l.id],
        view: l.view,
      })),
    ...studio.mindMaps.map((m): Personal => ({
      label: 'Esquema',
      title: m.title || 'Sin título',
      text: m.centerTopic + ' ' + m.branches.map((b) => b.title + ' ' + b.items.join(' ')).join(' '),
      view: { type: 'studio', tab: 'esquemas', id: m.id },
    })),
    ...[...studio.tasks, ...studio.exams].map((t): Personal => ({
      label: 'Agenda',
      title: t.title,
      text: t.date,
      view: { type: 'studio', tab: 'calendario', date: t.date },
    })),
    ...studio.flashcards.map((c): Personal => ({
      label: 'Tarjeta',
      title: c.front,
      text: c.back,
      view: { type: 'studio', tab: 'tarjetas', id: c.id },
    })),
    ...[...library.boards, ...studio.whiteboards].map((b): Personal => ({
      label: 'Pizarra',
      title: b.title,
      text: '',
      view: { type: 'studio', tab: 'pizarra', id: b.id },
    })),
  ];
  const tokens = normalizeForSearch(query).split(' ').filter(Boolean);
  const personal =
    filter === 'mine' || (filter === 'all' && tokens.length)
      ? items
          .filter((v) => {
            const term = normalizeForSearch([v.label, v.title, v.text].join(' '));
            return tokens.every((t) => term.includes(t));
          })
          .slice(0, filter === 'mine' ? items.length : 4)
      : [];
  const results = filter === 'mine' ? [] : searchCourseContent(query, filter, 12);
  const count = personal.length + results.length;

  const renderKindIcon = (kind: SearchItemKind) => {
    if (kind === 'tabla') return <Table2 className="w-4 h-4 text-indigo-600 shrink-0" />;
    if (kind === 'trampa') return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
    if (kind === 'juego') return <Gamepad2 className="w-4 h-4 text-rose-600 shrink-0" />;
    return <BookOpen className="w-4 h-4 text-emerald-700 shrink-0" />;
  };

  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Buscar en Maisua"
      className="course-search max-w-none max-h-none h-dvh w-full fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-12 sm:pt-16 bg-slate-950/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-emerald-200 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-emerald-100 space-y-3.5 bg-gradient-to-r from-violet-50/70 via-white to-rose-50/40">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-emerald-700 shrink-0" />
            <label htmlFor="course-global-search" className="sr-only">
              Buscar tema, palabra o juego en el curso
            </label>
            <input
              ref={inputRef}
              id="course-global-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca un tema, un apunte o una presentación"
              className="min-w-0 flex-1 bg-transparent text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-900 px-2 py-1 rounded-md"
              >
                Borrar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar buscador"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div role="group" aria-label="Filtrar resultados por tipo" className="switches">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={opt.id === filter}
                  onClick={() => setFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    filter === opt.id
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {count} {count === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
        </div>

        {/* Popular Suggestions when query is empty */}
        {!query.trim() && filter !== 'mine' && (
          <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/60 space-y-2">
            <p className="text-xs font-semibold text-slate-500">Búsquedas rápidas de examen</p>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-50 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="overflow-y-auto p-3 sm:p-4 space-y-2">
          {personal.map((v, i) => (
            <button
              className="work-row px-3"
              key={i}
              onClick={() => {
                go(v.view);
                onClose();
              }}
            >
              <span>
                <small>{v.label}</small>
                {v.title}
              </span>
              <ArrowRight />
            </button>
          ))}
          {count === 0 ? (
            <div className="py-10 px-4 text-center space-y-2">
              <p className="font-display text-lg font-bold text-slate-800">
                No hemos encontrado nada para «{query}»
              </p>
              <p className="text-sm text-slate-500">
                Prueba con otra palabra clave como «hiato», «euskera», «metáfora», «sujeto» o
                «conectores».
              </p>
            </div>
          ) : (
            results.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => {
                  onSelectResult(doc);
                  onClose();
                }}
                className="w-full text-left rounded-2xl border border-slate-200/90 hover:border-emerald-300 hover:bg-emerald-50/40 p-4 transition-colors flex items-start justify-between gap-4 group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    {renderKindIcon(doc.kind)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-emerald-700">{doc.unitLabel}</div>
                    <div className="font-display font-bold text-base text-slate-900 group-hover:text-emerald-900 leading-snug mt-0.5">
                      {doc.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                      {doc.snippet}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 shrink-0 mt-2 transition-colors" />
              </button>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
