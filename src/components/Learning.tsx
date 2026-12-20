import { useOptionOrder } from '../utils/useOptionOrder';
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
  Presentation,
  Gamepad2,
  FilePenLine,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { StudyStudioState } from '../types/studio';
import type { AppView } from '../types/course';
import { masterySummary, type MasteryOutcome, type MasterySource } from '../utils/masteryPoints';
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
import { shuffled } from '../utils/play';
import { fromText, uid, type Deck } from '../utils/presentations';
import type { useWorkshop } from '../utils/useWorkshop';
interface Learning {
  library: ReturnType<typeof useWorkshop>;
  present: (deck: Deck) => void;
  studio: StudyStudioState;
  updateStudio: Dispatch<SetStateAction<StudyStudioState>>;
  state: LearningState;
  storageError: boolean;
  update: Dispatch<SetStateAction<LearningState>>;
  answerQuickCheck: (subject: SubjectId, topic: string, picked: number) => void;
  answer: (key: string, picked: number, beforeOptionCorrection?: boolean, options?: {
    assisted?: boolean; examPassed?: boolean; source?: MasterySource;
  }) => void;
  questionHelp: (key: string) => void;
  masteryAttempt: (key: string, subject: SubjectId, source: MasterySource, outcome: MasteryOutcome) => void;
  legacyPoints: number;
  go: Go;
  today: string;
}
export const LearningContext = createContext<Learning | null>(null);
export const useLearning = () => useContext(LearningContext)!;

export function LessonTools({ id }: { id: string }) {
  const { state, update, go, studio, updateStudio, today, present } = useLearning();
  const [more, expand] = useState(false);
  const [drill, toggle] = useState(false);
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
      <div className="tool-line lesson-shortcuts" data-more={more}>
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
        <button aria-expanded={planner} onClick={() => setPlanner(!planner)}>
          <CalendarPlus />
          Planificar
        </button>
        <button aria-expanded={drill} onClick={() => toggle(!drill)}>
          <Gamepad2 />
          Reto del tema
        </button>
        <button className="more-tools" aria-expanded={more} onClick={() => expand(!more)}>
          {more ? 'Menos opciones' : 'Más opciones'}
        </button>
        <button onClick={() => go({ type: 'review', subject: lesson.subject })}>
          <RotateCcw />
          Repasar materia
        </button>
        <button onClick={() => go({ type: 'games', subject: lesson.subject })}>Más juegos</button>
        <button
          onClick={() =>
            present(
              fromText(lesson.title, lesson.subject, note, 'lesson:' + id, state.language === 'eu'),
            )
          }
        >
          <Presentation />
          Crear presentación
        </button>
        {related.map((p) => (
          <button key={p.id} onClick={() => go({ type: 'projects', id: p.id })}>
            <BookOpen />
            {p[state.language].title}
          </button>
        ))}
      </div>
      {drill && <LessonDrill key={id} lesson={id} />}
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
            <button type="button" onClick={() => go({ type: 'studio', tab: 'calendario', date })}>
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

function LessonDrill({ lesson }: { lesson: string }) {
  const { answer, state, updateStudio, studio } = useLearning();
  const draw = () =>
    shuffled(
      bank.filter((q) => q.lesson === lesson && (q.key.startsWith('term/') || q.subject === 'lengua')),
    )
      .sort((a, b) => (state.results[a.key]?.streak ?? 0) - (state.results[b.key]?.streak ?? 0))
      .slice(0, 4);
  const [items, setItems] = useState(draw);
  const ordering = useOptionOrder(items);
  const [i, advance] = useState(0);
  const [picked, pick] = useState<number>();
  const [errors, miss] = useState<Question[]>([]);
  const q = items[i];
  function restart(list: Question[]) {
    setItems(list);
    ordering.reshuffle();
    advance(0);
    miss([]);
  }
  if (!q)
    return (
      <div className="feedback mt-3">
        <strong>
          {items.length - errors.length} aciertos de {items.length}
        </strong>
        <div className="actions">
          {!!errors.length && (
            <button onClick={() => restart(shuffled(errors))}>Volver a intentar los fallos</button>
          )}
          <button onClick={() => restart(draw())}>Otro reto</button>
        </div>
      </div>
    );
  const front = [q.context, q.prompt].filter(Boolean).join('\n');
  const saved = studio.flashcards.some((c) => c.front === front && c.subjectId === q.subject);
  return (
    <div className="micro-quiz mt-3">
      <small>
        Reto · {i + 1} / {items.length}
      </small>
      {q.context && <p>{q.context}</p>}
      <strong>{q.prompt}</strong>
      <div className="answers">
        {ordering.options[i].map(({ text: o, originalIndex: n }) => (
          <button
            key={n}
            disabled={picked !== undefined}
            className={
              picked === undefined ? '' : q.correctIndex === n ? 'correct' : picked === n ? 'miss' : ''
            }
            onClick={() => {
              if (picked !== undefined) return;
              pick(n);
              answer(q.key, n);
              if (n !== q.correctIndex) miss([...errors, q]);
            }}
          >
            {o}
            {picked !== undefined && n === q.correctIndex && <Check />}
          </button>
        ))}
      </div>
      {picked !== undefined && (
        <div role="status" className="feedback">
          <strong>
            {picked === q.correctIndex ? 'Acierto' : 'Solución'} · {q.options[q.correctIndex]}
          </strong>
          <p>{q.explanation}</p>
          <div className="actions">
            <button
              onClick={() => {
                advance(i + 1);
                pick(undefined);
              }}
            >
              {i === items.length - 1 ? 'Ver resultado' : 'Siguiente'}
              <ArrowRight />
            </button>
            <button
              disabled={saved}
              onClick={() =>
                updateStudio((s) => ({
                  ...s,
                  flashcards: [
                    {
                      id: uid(),
                      box: 1 as const,
                      subjectId: q.subject,
                      front,
                      back: q.options[q.correctIndex] + '\n' + q.explanation,
                      createdAt: Date.now(),
                    },
                    ...s.flashcards,
                  ],
                }))
              }
            >
              {saved ? 'En mis tarjetas' : 'Crear tarjeta'}
            </button>
          </div>
        </div>
      )}
    </div>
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

function Portfolio({ close }: { close: () => void }) {
  const { studio, library, state, go, today, legacyPoints } = useLearning();
  const [subject, filter] = useState<SubjectId | ''>('');
  const mastery = masterySummary(state.mastery, subject || undefined);
  const selected = ALL_SUBJECTS_CATALOG.filter((m) => !subject || m.id === subject);
  const completed = projects.filter(
    (p) =>
      state.work[p.id]?.done &&
      (!subject || p.lessons.some((l) => lessonById.get(l)?.subject === subject)),
  );
  const due = dueQuestions(state.results, today, subject || undefined);
  const agenda = studio.tasks.filter((t) => !subject || t.subjectId === subject);
  const active = bank.filter((q) => state.results[q.key] && (!subject || q.subject === subject));
  const current = active.filter((q) => !state.results[q.key].lastBeforeOptionCorrection);
  const next = [...agenda].filter((t) => !t.done).sort((a, b) => a.date.localeCompare(b.date))[0];
  return (
    <article className="page portfolio">
      <div className="section-title no-print">
        <button className="link" onClick={close}>
          ← Mi cuaderno
        </button>
        <div className="actions">
          <select
            className="compact"
            value={subject}
            onChange={(e) => filter(e.target.value as SubjectId)}
            aria-label="Materia del informe"
          >
            <option value="">Todas las materias</option>
            {ALL_SUBJECTS_CATALOG.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortTitle}
              </option>
            ))}
          </select>
          <button className="primary" onClick={() => window.print()}>
            Imprimir o guardar PDF
          </button>
        </div>
      </div>
      <div>
        <small>
          1.º ESO · {subject ? metaFor(subject).shortTitle : 'Todas las materias'} ·{' '}
          {new Date(today + 'T12:00:00').toLocaleDateString('es-ES')}
        </small>
        <h1>Mi informe de aprendizaje</h1>
        <p>
          Resumen de la actividad en este navegador. Los aciertos se refieren al último intento de cada
          pregunta distinta. Los proyectos se autoevalúan.
        </p>
      </div>
      <section className="sheet" aria-label="Dominio demostrado">
        <h2>{mastery.points} puntos de dominio</h2>
        <p>{mastery.hits} aciertos a la primera sin ayuda · {mastery.assisted} con ayuda (0 puntos).</p>
        <p>Las visitas y los reintentos son actividad, no puntos de dominio.</p>
        {!subject && <p>Puntuación anterior del navegador: {legacyPoints}, no incluida en el dominio.</p>}
      </section>
      <div className="cards">
        {[
          [current.length, 'Preguntas practicadas tras la corrección'],
          [due.length, 'Para repasar'],
          [completed.length, 'Proyectos terminados'],
          [agenda.filter((t) => t.done).length, 'Tareas hechas'],
        ].map(([n, label]) => (
          <div key={label} className="sheet">
            <h2>{n}</h2>
            <p>{label}</p>
          </div>
        ))}
      </div>
      <div className="sheet">
        <h2>Progreso por materia</h2>
        {!!Object.keys(state.legacyQuickChecks ?? {}).length && (
          <p>Las comprobaciones de lección anteriores se conservan sin atribuirlas a una materia. Vuelve a contestarlas para confirmar el progreso.</p>
        )}
        <p>Elige una fila para practicar. Abrir una lección cuenta como visita.</p>
        {active.some((q) => state.results[q.key]?.beforeOptionCorrection) && (
          <p>Los intentos anteriores a la corrección se conservan; las rachas de repaso vuelven a empezar.</p>
        )}
        {selected.map((m) => {
          const list = current.filter((q) => q.subject === m.id);
          const hits = list.filter((q) => state.results[q.key].picked === q.correctIndex);
          const topics = lessons.filter((l) => l.subject === m.id);
          return (
            <button
              key={m.id}
              className="report-row"
              onClick={() => go({ type: 'review', subject: m.id })}
            >
              <strong>{m.shortTitle}</strong>
              <span>
                {topics.filter((l) => state.recent.includes(l.id)).length} / {topics.length} visitas a
                temas
              </span>
              <span>
                {list.length ? hits.length + ' / ' + list.length + ' aciertos' : 'Sin practicar'}
                {active.some((q) => q.subject === m.id && state.results[q.key].beforeOptionCorrection) && ' · historial anterior separado'}
              </span>
              <span>{due.filter((q) => q.subject === m.id).length} pendientes</span>
              <ChevronRight />
            </button>
          );
        })}
      </div>
      <div className="pair">
        <section className="sheet">
          <h2>Qué puedo mejorar</h2>
          {due.slice(0, 4).map((q) => (
            <button
              className="work-row"
              key={q.key}
              onClick={() =>
                go(
                  (q.lesson ? lessonById.get(q.lesson)?.view : undefined) ?? {
                    type: 'review',
                    subject: q.subject,
                  },
                )
              }
            >
              <span>
                <small>
                  {metaFor(q.subject).shortTitle} ·{' '}
                  {state.results[q.key].streak ? 'Repasar' : 'Corregir'}
                </small>
                {q.prompt}
              </span>
              <ChevronRight />
            </button>
          ))}
          {!due.length && (
            <p>
              No hay preguntas vencidas. Prueba a explicar una idea de memoria y contrástala con tus
              apuntes.
            </p>
          )}
          {next && (
            <button
              className="work-row"
              onClick={() => go({ type: 'studio', tab: 'calendario', date: next.date })}
            >
              <span>
                <small>Próxima tarea · {next.date}</small>
                {next.title}
              </span>
              <ChevronRight />
            </button>
          )}
        </section>
        <section className="sheet">
          <h2>Trabajos para enseñar</h2>
          {completed.map((p) => (
            <button key={p.id} className="work-row" onClick={() => go({ type: 'projects', id: p.id })}>
              <BookOpen />
              {p[state.language].title}
            </button>
          ))}
          {library.decks
            .filter((d) => !subject || d.subject === subject)
            .map((d) => (
              <button
                key={d.id}
                className="work-row"
                onClick={() => go({ type: 'studio', tab: 'presentaciones', id: d.id })}
              >
                <Presentation />
                {d.title || 'Sin título'}
              </button>
            ))}
          {!completed.length && !library.decks.some((d) => !subject || d.subject === subject) && (
            <p>Aquí aparecerán tus proyectos terminados y diseños.</p>
          )}
        </section>
      </div>
      <footer>
        Para comentar en tutoría · ¿Qué puedo hacer ahora sin ayuda? ¿Qué ejemplo lo demuestra? ¿Qué paso
        me sigue costando?
      </footer>
    </article>
  );
}

export function Notebook() {
  const [report, showReport] = useState(false);
  const { state, go, present, library } = useLearning();
  const [query, setQuery] = useState('');
  if (report) return <Portfolio close={() => showReport(false)} />;
  const all = lessons.filter((l) => state.bookmarks.includes(l.id) || state.notes[l.id]?.trim());
  const shown = all.filter((l) =>
    normalizeForSearch([l.title, metaFor(l.subject).title, state.notes[l.id]].join(' ')).includes(
      normalizeForSearch(query),
    ),
  );
  const work = projects.filter((p) => state.work[p.id]?.text.trim());
  const matches = (s: string) => normalizeForSearch(s).includes(normalizeForSearch(query));
  const shownWork = work.filter((p) => matches(p[state.language].title + ' ' + state.work[p.id].text));
  const decks = library.decks.filter((d) =>
    matches(d.title + ' ' + d.slides.map((s) => s.title + ' ' + s.body).join(' ')),
  );
  const text = [
    ...all.map((l) => metaFor(l.subject).title + ' · ' + l.title + '\n' + (state.notes[l.id] || '')),
    ...work.map((p) => p[state.language].title + '\n' + state.work[p.id].text),
  ].join('\n\n');
  return (
    <div className="page narrow">
      <div className="section-title">
        <h1>Mi cuaderno</h1>
        <div className="actions">
          <button onClick={() => showReport(true)}>Mi informe</button>
          <button className="primary" disabled={!text} onClick={() => exportText('Maisua', text)}>
            <Download />
            Descargar textos
          </button>
        </div>
      </div>
      <p>
        Los apuntes y proyectos se guardan en este navegador. Descárgalos antes de cambiar de
        dispositivo.
      </p>
      <label className="search-field">
        <Search />
        <input
          placeholder="Buscar apuntes, proyectos y diseños"
          aria-label="Buscar apuntes"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {!shown.length && !shownWork.length && !decks.length && (
        <div className="panel">
          <p>
            {all.length || work.length || library.decks.length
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
          <button
            className="link"
            onClick={() =>
              present(fromText(l.title, l.subject, state.notes[l.id] || '', 'lesson:' + l.id))
            }
          >
            <Presentation />
            Crear presentación
          </button>
        </article>
      ))}
      {!!decks.length && (
        <section className="sheet">
          <h2>Mis diseños</h2>
          {decks.map((d) => (
            <button
              key={d.id}
              className="work-row"
              onClick={() => go({ type: 'studio', tab: 'presentaciones', id: d.id })}
            >
              <Presentation />
              <span>{d.title}</span>
              <ChevronRight />
            </button>
          ))}
        </section>
      )}
      {!!shownWork.length && (
        <>
          <h2>Mis proyectos</h2>
          {shownWork.map((p) => (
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
  const { questionHelp, state, go, answer, today } = useLearning();
  const [filter, setFilter] = useState(subject);
  useEffect(() => {
    setFilter(subject);
  }, [subject]);
  const [round, setRound] = useState<Question[]>([]);
  const ordering = useOptionOrder(round);
  const [choices, setChoices] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(5);
  const due = dueQuestions(state.results, today, filter);
  const active = bank.filter((q) => !filter || q.subject === filter);
  const attempted = active.filter((q) => state.results[q.key]);
  const start = (onlyDue = false) => {
    ordering.reshuffle();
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
              const hits = rows.reduce((n, r) => n + r.hits - (r.beforeOptionCorrection?.hits ?? 0), 0);
              const total = rows.reduce((n, r) => n + r.attempts - (r.beforeOptionCorrection?.attempts ?? 0), 0);
              const oldHits = rows.reduce((n, r) => n + (r.beforeOptionCorrection?.hits ?? 0), 0);
              const oldTotal = rows.reduce((n, r) => n + (r.beforeOptionCorrection?.attempts ?? 0), 0);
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
                    {total ? hits + ' de ' + total + ' respuestas correctas' : 'Sin intentos nuevos'}
                    {oldTotal > 0 && <small>{oldHits} de {oldTotal} · historial anterior a la corrección</small>}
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
            <details onToggle={(e) => { if (e.currentTarget.open) questionHelp(q.key); }}>
              <summary>Necesito una pista</summary>
              <p>{q.hint}</p>
            </details>
          )}
          <div className="answers">
            {ordering.options[index].map(({ text: o, originalIndex: i }, position) => (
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
                <b>{'ABCDEFG'[position]}</b>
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
