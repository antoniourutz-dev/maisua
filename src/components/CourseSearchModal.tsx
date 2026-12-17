import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Gamepad2,
  Search,
  Table2,
  X,
} from 'lucide-react';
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

const FILTER_OPTIONS: { id: 'all' | SearchItemKind; label: string }[] = [
  { id: 'all', label: 'Todo' },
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
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<'all' | SearchItemKind>('all');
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
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const results = searchCourseContent(query, filter, 12);

  const renderKindIcon = (kind: SearchItemKind) => {
    if (kind === 'tabla') return <Table2 className="w-4 h-4 text-indigo-600 shrink-0" />;
    if (kind === 'trampa') return <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />;
    if (kind === 'juego') return <Gamepad2 className="w-4 h-4 text-rose-600 shrink-0" />;
    return <BookOpen className="w-4 h-4 text-violet-700 shrink-0" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Buscador del curso de Lengua 1º ESO"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-12 sm:pt-16 bg-slate-950/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-3xl border border-violet-200 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        {/* Search Input Header */}
        <div className="p-4 sm:p-5 border-b border-violet-100 space-y-3.5 bg-gradient-to-r from-violet-50/70 via-white to-rose-50/40">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-violet-700 shrink-0" />
            <label htmlFor="course-global-search" className="sr-only">
              Buscar tema, palabra o juego en el curso
            </label>
            <input
              ref={inputRef}
              id="course-global-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca en cualquier asignatura: ecuaciones, zelula, density, past simple, être, hiato..."
              className="flex-1 bg-transparent text-base sm:text-lg text-slate-900 placeholder:text-slate-400 focus:outline-none"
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
            <div
              role="group"
              aria-label="Filtrar resultados por tipo"
              className="inline-flex items-center gap-1 p-1 bg-violet-100/70 rounded-xl"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFilter(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    filter === opt.id
                      ? 'bg-white text-violet-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>
        </div>

        {/* Popular Suggestions when query is empty */}
        {!query.trim() && (
          <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/60 space-y-2">
            <p className="text-xs font-semibold text-slate-500">Búsquedas rápidas de examen</p>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-violet-200 text-xs font-semibold text-violet-800 hover:bg-violet-50 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results List */}
        <div className="overflow-y-auto p-3 sm:p-4 space-y-2">
          {results.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-2">
              <p className="font-display text-lg font-bold text-slate-800">
                No hemos encontrado nada para «{query}»
              </p>
              <p className="text-sm text-slate-500">
                Prueba con otra palabra clave como «hiato», «euskera», «metáfora», «sujeto» o «conectores».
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
                className="w-full text-left rounded-2xl border border-slate-200/90 hover:border-violet-300 hover:bg-violet-50/40 p-4 transition-colors flex items-start justify-between gap-4 group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    {renderKindIcon(doc.kind)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-violet-700">{doc.unitLabel}</div>
                    <div className="font-display font-bold text-base text-slate-900 group-hover:text-violet-900 leading-snug mt-0.5">
                      {doc.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mt-1 leading-relaxed">
                      {doc.snippet}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-violet-700 shrink-0 mt-2 transition-colors" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
