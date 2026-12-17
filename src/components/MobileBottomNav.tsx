import { BookMarked, CalendarDays, Gamepad2, GraduationCap, LayoutGrid } from 'lucide-react';
import type { AppView } from '../types/course';

interface MobileBottomNavProps {
  view: AppView;
  mistakesCount: number;
  onNavigate: (view: AppView) => void;
}

export function MobileBottomNav({
  view,
  mistakesCount,
  onNavigate,
}: MobileBottomNavProps) {
  const isSubjects = view.type === 'hub' || view.type === 'subject' || view.type === 'home' || view.type === 'unit';

  const itemCls = (active: boolean) =>
    `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 min-h-[56px] text-[11px] font-semibold transition-colors ${
      active ? 'text-violet-700' : 'text-slate-500 active:text-slate-900'
    }`;

  return (
    <nav
      aria-label="Acceso rápido móvil"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-violet-200/80 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)] no-print"
    >
      <div className="flex items-stretch justify-around px-1">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'hub' })}
          className={itemCls(isSubjects)}
        >
          <LayoutGrid className="w-5 h-5" />
          <span>13 Materias</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'games' })}
          className={itemCls(view.type === 'games')}
        >
          <Gamepad2 className="w-5 h-5" />
          <span>Juegos</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'studio', tab: 'calendario' })}
          className={itemCls(view.type === 'studio')}
        >
          <CalendarDays className="w-5 h-5" />
          <span>Mi Taller</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'review' })}
          className={itemCls(view.type === 'review')}
        >
          <BookMarked className="w-5 h-5" />
          <span>{mistakesCount > 0 ? `Repaso (${mistakesCount})` : 'Repaso'}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'exam' })}
          className={itemCls(view.type === 'exam')}
        >
          <GraduationCap className="w-5 h-5" />
          <span>Examen</span>
        </button>
      </div>
    </nav>
  );
}
