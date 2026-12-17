import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  CalendarPlus,
  Check,
  Layers,
  ChevronRight,
  Download,
  FilePenLine,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { StudyStudioState } from '../types/studio';
import type { AppView } from '../types/course';
import type { SubjectId } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import {
  bank,
  dueQuestions,
  lessonById,
  lessons,
  makeSession,
  metaFor,
  type LearningState,
  type Question,
} from '../utils/learning';
import { normalizeForSearch } from '../utils/searchEngine';
import { projects } from '../data/projects';

export type Go = (view: AppView) => void;
interface Learning {
  studio: StudyStudioState;
  updateStudio: Dispatch<SetStateAction<StudyStudioState>>;
  state: LearningState;
  update: Dispatch<SetStateAction<LearningState>>;
  answer: (key: string, picked: number) => void;
  go: Go;
  today: string;
}
export const LearningContext = createContext<Learning | null>(null);
export const useLearning = () => useContext(LearningContext)!;

export function LessonTools({ id }: { id: string }) {
  const { state, update, go, studio, updateStudio, today } = useLearning();
  const [planner, setPlanner] = useState(false);
  const [date, setDate] = useState(today);
  const lesson = lessonById.get(id)!;
  const taskId = 'lesson-' + id + '-' + date;
  const scheduled = studio.tasks.some((t) => t.id === taskId);
  const note = state.notes[id]?.trim() || '';
  const hasCard = studio.flashcards.some(
    (c) => c.subjectId === lesson.subject && c.front === lesson.title && c.back === note,
  );
  const makeCard = () => {
    if (!note || hasCard || note.length > 220) return;
    const now = Date.now();
    updateStudio((s) => ({
      ...s,
      flashcards: [
        {
          id: 'note-' + id + '-' + now,
          subjectId: lesson.subject,
          front: lesson.title,
          back: note,
          box: 1,
          createdAt: now,
        },
        ...s.flashcards,
      ],
    }));
  };
  const [open, setOpen] = useState(false);
  const saved = state.bookmarks.includes(id);
  const related = projects.filter((p) => p.lessons.includes(id));
  useEffect(() => {
    update((s) =>
      s.recent[0] === id ? s : { ...s, recent: [id, ...s.recent.filter((x) => x !== id)] },
    );
  }, [id, update]);
  return (
    <section id="lesson-tools" className="lesson-tools">
      <div className="tool-line">
        <button
          aria-pressed={saved}
          onClick={() =>
            update((s) => ({
              ...s,
              bookmarks: saved ? s.bookmarks.filter((x) => x !== id) : [...s.bookmarks, id],
            }))
          }
        >
          <Bookmark fill={saved ? 'currentColor' : 'none'} />
          {saved ? 'Guardado' : 'Guardar tema'}
        </button>
        <button aria-expanded={open} onClick={() => setOpen(!open)}>
          <FilePenLine />
          {state.notes[id] ? 'Mis apuntes' : 'Tomar apuntes'}
        </button>
        <button onClick={() => go({ type: 'review', subject: lessonById.get(id)?.subject })}>
          <RotateCcw />
          Repasar materia
        </button>
        <button aria-expanded={planner} onClick={() => setPlanner(!planner)}>
          <CalendarPlus />
          Planificar
        </button>
        {related.map((p) => (
          <button key={p.id} onClick={() => go({ type: 'projects', id: p.id })}>
            <BookOpen />
            {p[state.language].title}
          </button>
        ))}
      </div>
      {planner && (
        <form
          className="tool-line mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (!date || date < today || scheduled) return;
            updateStudio((s) => ({
              ...s,
              tasks: [
                ...s.tasks,
                {
                  id: taskId,
                  lessonId: id,
                  subjectId: lesson.subject,
                  date,
                  title: lesson.title,
                  done: false,
                  minutes: 15,
                },
              ],
            }));
          }}
        >
          <label>
            Repasar el{' '}
            <input
              className="rounded-lg border p-2"
              required
              type="date"
              min={today}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          {scheduled ? (
            <button type="button" onClick={() => go({ type: 'studio' })}>
              <Check />
              En la agenda · Ver tareas
            </button>
          ) : (
            <button type="submit">Añadir 15 min a mi agenda</button>
          )}
        </form>
      )}
      {open && (
        <div className="mt-3">
          <label>
            ¿Cómo lo explicarías con tus palabras?
            <textarea
              className="field mt-2"
              rows={4}
              maxLength={8000}
              value={state.notes[id] ?? ''}
              onChange={(e) => {
                const note = e.target.value;
                update((s) => ({ ...s, notes: { ...s.notes, [id]: note } }));
              }}
            />
          </label>
          <div className="tool-line mt-2">
            <button className="link" onClick={() => go({ type: 'notebook' })}>
              Abrir mi cuaderno <ArrowRight />
            </button>
            {hasCard ? (
              <button onClick={() => go({ type: 'studio', tab: 'tarjetas' })}>
                <Check />
                Ver mis tarjetas
              </button>
            ) : note.length > 220 ? (
              <span>Para crear una tarjeta, resume el apunte en 220 caracteres.</span>
            ) : (
              note && (
                <button onClick={makeCard}>
                  <Layers />
                  Crear tarjeta con el apunte
                </button>
              )
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function exportText(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function Notebook() {
  const { state, go } = useLearning();
  const [query, setQuery] = useState('');
  const all = lessons.filter((l) => state.bookmarks.includes(l.id) || state.notes[l.id]?.trim());
  const shown = all.filter((l) =>
    normalizeForSearch([l.title, metaFor(l.subject).title, state.notes[l.id]].join(' ')).includes(
      normalizeForSearch(query),
    ),
  );
  const work = projects.filter((p) => state.work[p.id]?.text.trim());
  const text = [
    ...all.map((l) => metaFor(l.subject).title + ' · ' + l.title + '\n' + (state.notes[l.id] || '')),
    ...work.map((p) => p[state.language].title + '\n' + state.work[p.id].text),
  ].join('\n\n');
  return (
    <div className="page narrow">
      <div className="section-title">
        <h1>Mi cuaderno</h1>
        <button className="primary" disabled={!text} onClick={() => exportText('Maisua', text)}>
          <Download />
          Descargar todo
        </button>
      </div>
      <p>
        Los apuntes y proyectos se guardan en este navegador. Descárgalos antes de cambiar de
        dispositivo.
      </p>
      <label className="search-field">
        <Search />
        <input
          placeholder="Buscar en apuntes y temas guardados"
          aria-label="Buscar apuntes"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {!shown.length && (
        <div className="panel">
          <p>
            {all.length
              ? 'No hay coincidencias.'
              : 'Abre una lección para guardar el tema o escribir apuntes.'}
          </p>
          <button className="link" onClick={() => go({ type: 'catalog' })}>
            Explorar materias <ArrowRight />
          </button>
        </div>
      )}
      {shown.map((l) => (
        <article key={l.id} className="panel">
          <small>{metaFor(l.subject).shortTitle}</small>
          <h2>{l.title}</h2>
          <p className="whitespace-pre-wrap">{state.notes[l.id]}</p>
          <button className="link" onClick={() => go(l.view)}>
            Abrir lección <ChevronRight />
          </button>
        </article>
      ))}
      {!!work.length && (
        <>
          <h2>Mis proyectos</h2>
          {work.map((p) => (
            <button
              key={p.id}
              className="panel row-button"
              onClick={() => go({ type: 'projects', id: p.id })}
            >
              {p[state.language].title}
              <ChevronRight />
            </button>
          ))}
        </>
      )}
    </div>
  );
}

export function ReviewBank({ subject, onActivity }: { subject?: SubjectId; onActivity: () => void }) {
  const { state, go, answer, today } = useLearning();
  const [filter, setFilter] = useState(subject);
  useEffect(() => {
    setFilter(subject);
  }, [subject]);
  const [round, setRound] = useState<Question[]>([]);
  const [choices, setChoices] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(5);
  const due = dueQuestions(state.results, today, filter);
  const active = bank.filter((q) => !filter || q.subject === filter);
  const attempted = active.filter((q) => state.results[q.key]);
  const start = (onlyDue = false) => {
    setRound(makeSession(state.results, today, count, filter, onlyDue));
    setChoices([]);
    setIndex(0);
    window.scrollTo(0, 0);
  };
  const q = round[index];
  const picked = choices[index];
  const right = round.filter((x, i) => choices[i] === x.correctIndex).length;
  return (
    <div className="page narrow">
      <div className="section-title">
        <h1>Repaso inteligente</h1>
        {!!round.length && (
          <button className="link" onClick={() => setRound([])}>
            Salir del repaso
          </button>
        )}
      </div>
      {!round.length ? (
        <>
          <div className="panel stack">
            <h2>Prepara tu sesión</h2>
            <p>
              Empezarás por tus errores y los repasos pendientes. Tras un acierto, la pregunta volverá en
              1, 3, 7, 14 y 30 días si sigues acertando.
            </p>
            <div className="pair">
              <label>
                Materia
                <select
                  className="field"
                  value={filter ?? ''}
                  onChange={(e) => setFilter((e.target.value as SubjectId) || undefined)}
                >
                  <option value="">Todas las materias</option>
                  {ALL_SUBJECTS_CATALOG.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.shortTitle}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Duración
                <select className="field" value={count} onChange={(e) => setCount(+e.target.value)}>
                  {[5, 10, 15].map((n) => (
                    <option key={n} value={n}>
                      {Math.min(active.length, n)} preguntas
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="tool-line">
              <button className="primary" onClick={() => start()}>
                Empezar sesión <ArrowRight />
              </button>
              {due.length > 0 && (
                <button className="secondary" onClick={() => start(true)}>
                  Solo pendientes ({due.length})
                </button>
              )}
            </div>
            <p aria-live="polite">
              {attempted.length} de {active.length} preguntas practicadas · {due.length} pendientes hoy
            </p>
          </div>
          <h2>Tu progreso por materia</h2>
          <div className="panel">
            {ALL_SUBJECTS_CATALOG.filter((m) => !filter || m.id === filter).map((m) => {
              const rows = attempted.filter((q) => q.subject === m.id).map((q) => state.results[q.key]);
              const hits = rows.reduce((n, r) => n + r.hits, 0),
                total = rows.reduce((n, r) => n + r.attempts, 0);
              return (
                <button
                  className="progress-row"
                  key={m.id}
                  onClick={() => {
                    setFilter(m.id);
                    window.scrollTo(0, 0);
                  }}
                >
                  <strong>{m.shortTitle}</strong>
                  <span>
                    {total ? hits + ' de ' + total + ' respuestas correctas' : 'Sin practicar'}
                  </span>
                  <b>{rows.filter((r) => r.due <= today).length} pend.</b>
                  <ChevronRight />
                </button>
              );
            })}
          </div>
          <button className="link" onClick={() => go({ type: 'exam' })}>
            Simulacro de Lengua · 28 preguntas <ArrowRight />
          </button>
        </>
      ) : q ? (
        <div className="panel stack" key={q.key}>
          <small>
            {metaFor(q.subject).shortTitle} · Pregunta {index + 1} de {round.length}
          </small>
          <progress value={choices.length} max={round.length} aria-label="Preguntas respondidas" />
          {q.context && <p>{q.context}</p>}
          <h2>{q.prompt}</h2>
          {q.hint && (
            <details>
              <summary>Necesito una pista</summary>
              <p>{q.hint}</p>
            </details>
          )}
          <div className="answers">
            {q.options.map((o, i) => (
              <button
                key={i}
                disabled={picked !== undefined}
                className={
                  picked === undefined
                    ? ''
                    : q.correctIndex === i
                      ? 'correct'
                      : picked === i
                        ? 'miss'
                        : ''
                }
                onClick={() => {
                  if (picked !== undefined) return;
                  setChoices([...choices, i]);
                  answer(q.key, i);
                  onActivity();
                }}
              >
                <b>{'ABCDEFG'[i]}</b>
                {o}
                {picked !== undefined && q.correctIndex === i && <Check />}
              </button>
            ))}
          </div>
          {picked !== undefined && (
            <div role="status" className="feedback">
              <strong>{picked === q.correctIndex ? '¡Bien hecho!' : 'Volveremos a practicarla.'}</strong>
              <p>{q.explanation}</p>
              <button
                className="primary"
                onClick={() => {
                  setIndex(index + 1);
                  window.scrollTo(0, 0);
                }}
              >
                {index + 1 === round.length ? 'Ver resultado' : 'Siguiente'}
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="panel stack">
          <small>Sesión completa</small>
          <h2>
            {right} de {round.length} aciertos
          </h2>
          <p>
            {right === round.length
              ? '¡Bikain! Vuelve mañana para afianzar lo aprendido.'
              : 'Repasa estas explicaciones y vuelve a intentarlo.'}
          </p>
          {round.map(
            (item, i) =>
              item.correctIndex !== choices[i] && (
                <div key={item.key} className="feedback">
                  <strong>{item.prompt}</strong>
                  <p>
                    {item.options[item.correctIndex]} · {item.explanation}
                  </p>
                  <button
                    className="link"
                    onClick={() =>
                      go(
                        lessonById.get(item.lesson ?? '')?.view ??
                          (item.subject === 'lengua'
                            ? { type: 'home' }
                            : { type: 'subject', subjectId: item.subject, tab: 'teoria' }),
                      )
                    }
                  >
                    Volver a la teoría <ArrowRight />
                  </button>
                </div>
              ),
          )}
          <div className="tool-line">
            <button className="primary" onClick={() => start(due.length > 0)}>
              {due.length ? 'Practicar pendientes' : 'Otra sesión'}
            </button>
            <button className="link" onClick={() => go({ type: 'hub' })}>
              Volver al inicio
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
