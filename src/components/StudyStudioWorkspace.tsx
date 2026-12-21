import { useCourseWorkshop } from './WorkshopContext';
import {
  CalendarDays,
  Layers,
  Network,
  PenTool,
  Presentation,
  NotebookPen,
  PanelsTopLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import type { StudioTabId } from '../types/studio';
import { StudioWhiteboard } from './StudioWhiteboard';
import { StudioExamPlanner } from './StudioExamPlanner';
import { StudioFlashcardMaker } from './StudioFlashcardMaker';
import { StudioMindMapCreator } from './StudioMindMapCreator';
import { Designer } from '../design/Designer';
import { DeckShelf, Presentations, NewFormats, Gallery } from './Presentations';

export function StudyStudioWorkspace({
  tab,
  id,
  date,
  onRewardPoints,
}: {
  tab: StudioTabId;
  id?: string;
  date?: string;
  onRewardPoints: (n: number) => void;
}) {
  const { studio, library, go, today, state, updateStudio, lessonById } = useCourseWorkshop();
  const doc = tab === 'presentaciones' && library.decks.find((d) => d.id === id);
  if (doc) return <Designer key={doc.id} initial={doc} />;
  const boards = [...library.boards, ...studio.whiteboards];
  const pending = studio.tasks.filter((t) => !t.done).sort((a, b) => a.date.localeCompare(b.date));
  const due = studio.flashcards.filter((c) => !c.due || c.due <= today);
  const tabs = [
    ['inicio', 'Mi espacio', PanelsTopLeft, ''],
    ['calendario', 'Agenda', CalendarDays, pending.length === 1 ? '1 tarea pendiente' : pending.length + ' tareas pendientes'],
    ['presentaciones', 'Diseños', Presentation, library.decks.length === 1 ? '1 diseño' : library.decks.length + ' diseños'],
    ['esquemas', 'Esquemas', Network, studio.mindMaps.length + ' esquemas'],
    ['tarjetas', 'Tarjetas', Layers, due.length + ' para repasar'],
    ['pizarra', 'Pizarra', PenTool, boards.length + ' dibujos guardados'],
  ] as const;
  const open = (tab: StudioTabId) => go({ type: 'studio', tab });
  const recent = lessonById.get(state.recent[0]);
  return (
    <section className="page workshop">
      <div className="section-title">
        <h1>Mi taller</h1>
        <button className="secondary" onClick={() => go({ type: 'notebook' })}>
          <NotebookPen />
          Mi cuaderno
        </button>
      </div>
      <nav className="bench" aria-label="Herramientas del taller">
        {tabs.map(([key, title, Icon]) => (
          <button key={key} aria-current={tab === key ? 'page' : undefined} onClick={() => open(key)}>
            <Icon />
            {title}
          </button>
        ))}
      </nav>
      {tab === 'inicio' && (
        <>
          <div className="work-lead">
            <article
              style={
                {
                  '--desk': "url('/src/assets/images/studio_creative_banner_1797509960150.jpg')",
                } as React.CSSProperties
              }
            >
              <small>Del cuaderno al aula</small>
              <h2>Dale forma a tus ideas</h2>
              <p>Crea presentaciones, carteles e infografías con tus apuntes, fotos y dibujos.</p>
              <button className="primary" onClick={() => open('presentaciones')}>
                <Plus />
                Explorar plantillas
              </button>
            </article>
            <section className="sheet">
              <h2>Para hoy</h2>
              {pending.length ? (
                <button
                  className="work-row"
                  onClick={() => go({ type: 'studio', tab: 'calendario', date: pending[0].date })}
                >
                  <CalendarDays />
                  <span>
                    {pending[0].title}
                    <small>
                      {pending[0].date === today
                        ? 'Hoy'
                        : new Date(pending[0].date + 'T12:00:00').toLocaleDateString('es-ES')}{' '}
                      · {pending[0].minutes} min
                    </small>
                  </span>
                  <ChevronRight />
                </button>
              ) : (
                <button className="work-row" onClick={() => open('calendario')}>
                  <CalendarDays />
                  <span>Organizar la semana</span>
                  <ChevronRight />
                </button>
              )}
              <button className="work-row" onClick={() => open('tarjetas')}>
                <Layers />
                <span>{due.length ? 'Repasar tarjetas · ' + due.length : 'Crear una tarjeta'}</span>
                <ChevronRight />
              </button>
              {recent && (
                <button className="work-row" onClick={() => go(recent.view)}>
                  <NotebookPen />
                  <span>
                    {recent.title}
                    <small>Última lección</small>
                  </span>
                  <ChevronRight />
                </button>
              )}
            </section>
          </div>
          <section className="design-block">
            <h2>Crear desde cero</h2>
            <NewFormats />
          </section>
          {library.decks.length > 0 && (
            <>
              <div className="section-title">
                <h2>Seguir editando</h2>
                <button className="link" onClick={() => open('presentaciones')}>
                  Ver todo <ChevronRight />
                </button>
              </div>
              <DeckShelf max={4} />
            </>
          )}
          <Gallery mini />
          <div className="tool-grid">
            {tabs.slice(1).map(([key, title, Icon, hint]) => (
              <button className="sheet" key={key} onClick={() => open(key)}>
                <Icon />
                <strong>{title}</strong>
                <p>{hint}</p>
              </button>
            ))}
          </div>
          <footer>
            Los materiales se guardan en este navegador. Descarga una copia antes de borrar los datos o
            cambiar de dispositivo.
          </footer>
        </>
      )}
      {tab === 'presentaciones' && <Presentations id={id} />}
      {tab === 'calendario' && <StudioExamPlanner key={date} date={date} reward={onRewardPoints} />}
      {tab === 'esquemas' && <StudioMindMapCreator key={id} id={id} />}
      {tab === 'tarjetas' && <StudioFlashcardMaker key={id} id={id} />}
      {tab === 'pizarra' && (
        <StudioWhiteboard
          targetId={id}
          savedBoards={boards}
          onSaveBoard={(board) => library.save(board)}
          onDeleteBoard={(key) => {
            if (!confirm('¿Eliminar este dibujo guardado?')) return;
            if (library.boards.some((b) => b.id === key)) library.remove(key);
            else updateStudio((s) => ({ ...s, whiteboards: s.whiteboards.filter((b) => b.id !== key) }));
          }}
        />
      )}
    </section>
  );
}
