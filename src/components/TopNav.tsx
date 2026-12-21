import {
  BookOpen,
  Compass,
  Gamepad2,
  House,
  Layers,
  NotebookPen,
  Search,
  Star,
  PencilRuler,
} from 'lucide-react';
import type { AppView } from '../types/course';
import { useLearning } from './Learning';

export function TopNav({
  view,
  points,
  due,
  search,
}: {
  view: AppView;
  points: number;
  due: number;
  search: () => void;
}) {
  const { go } = useLearning();
  const pages = [
    ['hub', 'Inicio', House],
    ['catalog', 'Materias', BookOpen],
    ['projects', 'Proyectos', Compass],
    ['review', 'Repaso', Layers],
    ['studio', 'Mi taller', PencilRuler],
    ['games', 'Juegos', Gamepad2],
  ] as const;
  const active = view.type === 'expedition' ? 'games' : ['subject', 'home', 'unit', 'summary', 'exam'].includes(view.type)
    ? 'catalog'
    : view.type;
  return (
    <header className="main-head">
      <div className="mast">
        <button aria-label="Maisua · Inicio" onClick={() => go({ type: 'hub' })} className="brand">
          <span>
            <BookOpen strokeWidth={2.5} />
            <i />
          </span>
          Maisua
        </button>
        <nav aria-label="Navegación principal">
          {pages.map(([type, name, Icon]) => (
            <button
              key={type}
              aria-current={active === type ? 'page' : undefined}
              onClick={() => go({ type })}
            >
              <Icon />
              {name}
              {type === 'review' && due > 0 && <b>{due}</b>}
            </button>
          ))}
        </nav>
        <div className="head-tools">
          <button aria-label="Buscar en Maisua" onClick={search}>
            <Search />
            <span>Buscar</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button aria-label="Mi cuaderno" title="Mi cuaderno" onClick={() => go({ type: 'notebook' })}>
            <NotebookPen />
          </button>
          <button
            className="score"
            title="Puntos y logros"
            aria-label={points + ' puntos. Ver logros'}
            onClick={() => go({ type: 'achievements' })}
          >
            <Star />
            {points}
          </button>
        </div>
      </div>
    </header>
  );
}
