import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import type { AppView } from '../types/course';
import type { SubjectAreaId, SubjectId } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';

interface TopNavProps {
  view: AppView;
  mistakesCount: number;
  onNavigate: (view: AppView) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenSearch: () => void;
}

const MOBILE_AREAS: { id: SubjectAreaId; label: string }[] = [
  { id: 'lenguas', label: 'Lenguas (4)' },
  { id: 'ciencias', label: 'Ciencias y Tecnología (4)' },
  { id: 'sociales', label: 'Sociales y Ética (2)' },
  { id: 'artes', label: 'Artes y Deporte (3)' },
];

export function TopNav({
  view,
  mistakesCount,
  onNavigate,
  onOpenSubject,
  onOpenSearch,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (next: AppView) => {
    setMobileMenuOpen(false);
    onNavigate(next);
  };

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm ${
      active
        ? 'text-violet-700 border-violet-700'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-violet-300'
    }`;

  const isLenguaActive = view.type === 'home' || view.type === 'unit' || view.type === 'summary';
  const isSubjectsActive = view.type === 'hub' || view.type === 'subject' || isLenguaActive;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-violet-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav({ type: 'hub' })}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
        >
          Euskadi <span className="text-violet-700">1º ESO</span>
        </button>

        {/* Zone 2: 4 Unified Platform-Wide Nav Links (All 13 Subjects Equal) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7"
        >
          <button
            type="button"
            onClick={() => handleNav({ type: 'hub' })}
            className={navLinkClass(isSubjectsActive)}
          >
            Asignaturas
          </button>
          <button
            type="button"
            onClick={() => handleNav({ type: 'games' })}
            className={navLinkClass(view.type === 'games')}
          >
            Juegos
          </button>
          <button
            type="button"
            onClick={() => handleNav({ type: 'studio', tab: 'calendario' })}
            className={navLinkClass(view.type === 'studio')}
          >
            Mi Taller
          </button>
          <button
            type="button"
            onClick={() => handleNav({ type: 'review' })}
            className={navLinkClass(view.type === 'review')}
          >
            {mistakesCount > 0 ? `Repaso (${mistakesCount})` : 'Repaso'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent text-slate-600 hover:text-violet-700 hover:border-violet-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 rounded-sm"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Buscar</span>
          </button>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ type: 'exam' })}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 ${
              view.type === 'exam'
                ? 'bg-slate-900 text-white'
                : 'bg-violet-700 text-white hover:bg-violet-800'
            }`}
          >
            Examen Final
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-violet-200 text-slate-700 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer (Grouped by 4 Official Areas) */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-violet-100 bg-white px-4 py-3 space-y-2 max-h-[82vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSearch();
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-violet-50 border border-violet-200 text-sm font-semibold text-violet-800"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Buscar en todas las asignaturas</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav({ type: 'hub' })}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold min-h-[44px] ${
              view.type === 'hub' ? 'bg-violet-50 text-violet-800' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Panel de 1º ESO (13 materias)
          </button>

          <div className="space-y-3 pt-1">
            {MOBILE_AREAS.map((area) => {
              const items = ALL_SUBJECTS_CATALOG.filter((s) => s.area === area.id);
              return (
                <div key={area.id} className="space-y-1">
                  <p className="px-3 text-[11px] font-mono font-bold text-slate-500">
                    {area.label}
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {items.map((subj) => {
                      const active =
                        (subj.id === 'lengua' && isLenguaActive) ||
                        (view.type === 'subject' && view.subjectId === subj.id);
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenSubject(subj.id);
                          }}
                          className={`w-full flex items-center justify-between gap-2 text-left px-3 py-2 rounded-lg text-sm font-medium min-h-[42px] ${
                            active
                              ? 'bg-violet-50 text-violet-800'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="truncate">{subj.shortTitle}</span>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            {subj.languageLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-1">
            <button
              type="button"
              onClick={() => handleNav({ type: 'games' })}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium min-h-[44px] ${
                view.type === 'games' ? 'bg-rose-50 text-rose-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Sala de Juegos (13 materias)
            </button>
            <button
              type="button"
              onClick={() => handleNav({ type: 'studio', tab: 'calendario' })}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium min-h-[44px] ${
                view.type === 'studio' ? 'bg-violet-50 text-violet-800' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              Mi Taller (Pizarra, Esquemas, Calendario)
            </button>
            <button
              type="button"
              onClick={() => handleNav({ type: 'review' })}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-base font-medium min-h-[44px] ${
                view.type === 'review' ? 'bg-violet-50 text-violet-800' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {mistakesCount > 0 ? `Banco de repaso (${mistakesCount} pendientes)` : 'Banco de repaso'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
