import { useState, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Pencil,
  Trash2,
  Plus,
  BookOpen,
  ClipboardList,
  Check,
} from 'lucide-react';
import type { StudyTask, ExamEvent } from '../types/studio';
import type { SubjectId } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { lessonById, lessons, metaFor } from '../utils/learning';
import {
  buildMonthCalendarGrid,
  formatLocalDateKey,
  generateExamStudyPlan,
  shiftDateKey,
  CALENDAR_STICKERS_CATALOG,
  toggleDateSticker,
  clearDateStickers,
} from '../utils/studioEngine';
import { uid } from '../utils/presentations';
import { CalendarStickerArt } from './CalendarStickers';
import { useLearning } from './Learning';

const toDate = (date: string) => new Date(date + 'T12:00:00');
const short = (day: string) =>
  toDate(day).toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
type Entry = StudyTask | ExamEvent;
const isTask = (e: Entry): e is StudyTask => 'done' in e;
export function StudioExamPlanner({ date, reward }: { date?: string; reward: (n: number) => void }) {
  const { studio, updateStudio, go, today, state } = useLearning();
  const [day, pick] = useState(date || today);
  const [scope, setScope] = useState<'day' | 'week' | 'pending' | 'all'>(date ? 'day' : 'week');
  const [draft, edit] = useState<Entry>();
  const [filter, setFilter] = useState('');
  const [plan, auto] = useState(true);
  const [message, setMessage] = useState('');
  const month = toDate(day);
  const cells = buildMonthCalendarGrid(month.getFullYear(), month.getMonth());
  const monday = shiftDateKey(day, -((month.getDay() + 6) % 7));
  const sunday = shiftDateKey(monday, 6);
  const entries: Entry[] = [...studio.exams, ...studio.tasks]
    .filter((t) => !filter || t.subjectId === filter)
    .sort((a, b) => a.date.localeCompare(b.date));
  const shown = entries.filter((t) =>
    scope === 'day'
      ? t.date === day
      : scope === 'week'
        ? t.date >= monday && t.date <= sunday
        : scope === 'pending'
          ? isTask(t)
            ? !t.done
            : t.date >= today
          : true,
  );
  const pending = shown.filter(isTask).filter((t) => !t.done);
  const overdue = entries.filter((t) => isTask(t) && !t.done && t.date < today);
  function choose(key: string) {
    pick(key);
    if (draft) edit({ ...draft, date: key });
    setScope('day');
    setMessage('');
  }
  function create(exam: boolean) {
    const base = {
      id: uid(),
      title: '',
      date: day,
      subjectId: (filter as SubjectId) || lessonById.get(state.recent[0])?.subject || 'matematicas',
    };
    edit(exam ? { ...base, topics: '', priority: 'media' } : { ...base, done: false, minutes: 15 });
    auto(true);
    setMessage('');
  }
  function save(e: FormEvent) {
    e.preventDefault();
    if (!draft || !draft.title.trim() || !draft.date) return;
    const item = { ...draft, title: draft.title.trim() };
    if (isTask(item)) {
      updateStudio((s) => ({ ...s, tasks: [...s.tasks.filter((x) => x.id !== item.id), item] }));
      setMessage('Tarea guardada.');
    } else {
      const shouldPlan = plan && item.date > today;
      const generated = shouldPlan ? generateExamStudyPlan(item, today) : [];
      updateStudio((s) => {
        const completed = s.tasks.filter((t) => t.linkedExamId === item.id && t.done);
        return {
          ...s,
          exams: [...s.exams.filter((x) => x.id !== item.id), { ...item, planGenerated: shouldPlan }],
          tasks: [
            ...s.tasks.filter((t) => t.linkedExamId !== item.id || t.done),
            ...generated
              .filter((t) => !completed.some((c) => c.id === t.id))
              .map((t) => ({ ...t, rewarded: s.tasks.find((o) => o.id === t.id)?.rewarded })),
          ],
        };
      });
      setMessage(shouldPlan ? 'Plan guardado. Revisa las sesiones en Pendientes.' : 'Examen guardado.');
    }
    setFilter('');
    pick(item.date);
    setScope('day');
    edit(undefined);
  }
  function remove(item: Entry) {
    if (
      !confirm(
        '¿Eliminar «' + item.title + '»' + (isTask(item) ? '' : ' y sus sesiones de estudio') + '?',
      )
    )
      return;
    updateStudio((s) => ({
      ...s,
      exams: s.exams.filter((e) => e.id !== item.id),
      tasks: s.tasks.filter((t) => t.id !== item.id && t.linkedExamId !== item.id),
    }));
    setMessage('');
  }
  function done(t: StudyTask) {
    if (!t.done && !t.rewarded) reward(10);
    updateStudio((s) => ({
      ...s,
      tasks: s.tasks.map((v) => (v.id === t.id ? { ...v, done: !v.done, rewarded: true } : v)),
    }));
  }
  const group = Array.from(new Set(shown.map((x) => x.date)));
  return (
    <div className="agenda-layout">
      <section className="sheet month-box">
        <div className="section-title">
          <h2>{month.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}</h2>
          <div className="actions">
            {[-1, 0, 1].map((n) => (
              <button
                key={n}
                aria-label={n === 0 ? 'Hoy' : n < 0 ? 'Mes anterior' : 'Mes siguiente'}
                onClick={() =>
                  choose(
                    n === 0
                      ? today
                      : formatLocalDateKey(new Date(month.getFullYear(), month.getMonth() + n, 1)),
                  )
                }
              >
                {n === 0 ? 'Hoy' : n < 0 ? <ChevronLeft /> : <ChevronRight />}
              </button>
            ))}
          </div>
        </div>
        <div className="calendar-grid">
          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((ch) => (
            <b key={ch}>{ch}</b>
          ))}
          {cells.map((c) => {
            const rows = entries.filter((e) => e.date === c.dateKey);
            const stickers = studio.dateStickers[c.dateKey] || [];
            return (
              <button
                key={c.dateKey}
                aria-pressed={day === c.dateKey}
                aria-current={c.dateKey === today ? 'date' : undefined}
                aria-label={short(c.dateKey) + ' · ' + rows.length + ' eventos'}
                className={
                  !c.inCurrentMonth
                    ? 'muted'
                    : scope === 'week' && c.dateKey >= monday && c.dateKey <= sunday
                      ? 'in-week'
                      : ''
                }
                onClick={() => choose(c.dateKey)}
              >
                {c.dayNumber}
                {stickers.length > 0 && <CalendarStickerArt id={stickers[0]} size={15} />}
                <span>
                  {rows.some((t) => !isTask(t)) && <i />}
                  {rows.some((t) => isTask(t) && !t.done) && <i className="task-dot" />}
                  {rows.some((t) => isTask(t) && t.done) && <Check size={11} />}
                </span>
              </button>
            );
          })}
        </div>
        <div className="legend">
          <i /> Examen <i className="task-dot" /> Tarea <Check /> Hecha
        </div>
        <details>
          <summary>Pegatinas · {short(day)}</summary>
          <div className="actions">
            {CALENDAR_STICKERS_CATALOG.map((t) => (
              <button
                key={t.id}
                title={t.label}
                aria-label={t.label}
                aria-pressed={studio.dateStickers[day]?.includes(t.id) ?? false}
                onClick={() =>
                  updateStudio((s) => ({
                    ...s,
                    dateStickers: toggleDateSticker(s.dateStickers, day, t.id),
                  }))
                }
              >
                <CalendarStickerArt id={t.id} />
              </button>
            ))}
            <button
              onClick={() =>
                updateStudio((s) => ({ ...s, dateStickers: clearDateStickers(s.dateStickers, day) }))
              }
            >
              Limpiar día
            </button>
          </div>
        </details>
      </section>
      <div className="sheet plan-list">
        {!draft ? (
          <>
            <div className="section-title">
              <h2>
                {scope === 'day'
                  ? short(day)
                  : scope === 'week'
                    ? short(monday) + ' – ' + short(sunday)
                    : scope === 'all'
                      ? 'Toda la agenda'
                      : 'Pendientes'}
              </h2>
              <div className="actions">
                <button onClick={() => create(true)}>
                  <CalendarDays />
                  Examen
                </button>
                <button className="primary" onClick={() => create(false)}>
                  <Plus />
                  Nueva tarea
                </button>
              </div>
            </div>
            <div className="section-title">
              <div className="switches">
                {(['day', 'week', 'pending', 'all'] as const).map((v, i) => (
                  <button key={v} aria-pressed={scope === v} onClick={() => setScope(v)}>
                    {['Día', 'Semana', 'Pendientes', 'Todo'][i]}
                  </button>
                ))}
              </div>
              <select
                aria-label="Filtrar agenda"
                className="compact"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="">Todas las materias</option>
                {ALL_SUBJECTS_CATALOG.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.shortTitle}
                  </option>
                ))}
              </select>
            </div>
            <p role="status">
              {message ||
                pending.length +
                  ' tareas por hacer · ' +
                  pending.reduce((n, t) => n + t.minutes, 0) +
                  ' min'}
            </p>
            {!!overdue.length && scope !== 'pending' && (
              <button className="link" onClick={() => setScope('pending')}>
                Ver tareas atrasadas ({overdue.length})
              </button>
            )}
            {!shown.length && (
              <div className="empty">
                <ClipboardList />
                <h3>Tiempo disponible</h3>
                <p>
                  Elige una fecha para organizar tu estudio. Si añades un examen, puedes preparar un plan
                  de repaso.
                </p>
              </div>
            )}
            {group.map((key) => (
              <section key={key}>
                <small>{key === today ? 'Hoy' : short(key)}</small>
                {shown
                  .filter((t) => t.date === key)
                  .map((t) => {
                    const lesson = isTask(t) && t.lessonId ? lessonById.get(t.lessonId) : undefined;
                    return (
                      <div key={t.id} className="agenda-item">
                        {isTask(t) ? (
                          <input
                            type="checkbox"
                            aria-label={'Completar ' + t.title}
                            checked={t.done}
                            onChange={() => done(t)}
                          />
                        ) : (
                          <CalendarDays />
                        )}
                        <div>
                          <strong className={isTask(t) && t.done ? 'line-through' : ''}>
                            {t.title}
                          </strong>
                          <p>
                            {metaFor(t.subjectId).shortTitle} ·{' '}
                            {isTask(t) ? t.minutes + ' min' : 'Examen · Prioridad ' + t.priority}
                            {!isTask(t) && t.topics ? ' · ' + t.topics : ''}
                          </p>
                          {(!isTask(t) || !t.done) && (
                            <button
                              className="link"
                              onClick={() =>
                                go(
                                  isTask(t) && t.deckId
                                    ? { type: 'studio', tab: 'presentaciones', id: t.deckId }
                                    : (lesson?.view ?? { type: 'review', subject: t.subjectId }),
                                )
                              }
                            >
                              <BookOpen />
                              {isTask(t) && t.deckId ? 'Ensayar' : lesson ? 'Abrir tema' : 'Repasar'}
                            </button>
                          )}
                        </div>
                        <div className="actions">
                          <button
                            aria-label={'Editar ' + t.title}
                            onClick={() => {
                              edit(t);
                              auto(!isTask(t) && !!t.planGenerated);
                            }}
                          >
                            <Pencil />
                          </button>
                          <button aria-label={'Eliminar ' + t.title} onClick={() => remove(t)}>
                            <Trash2 />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </section>
            ))}
          </>
        ) : (
          <form className="work-form" onSubmit={save}>
            <h2>{isTask(draft) ? 'Tarea de estudio' : 'Examen'}</h2>
            <label>
              Título
              <input
                className="field"
                placeholder={isTask(draft) ? 'Ej. Preparar mi exposición' : 'Ej. Control de fracciones'}
                autoFocus
                required
                maxLength={200}
                value={draft.title}
                onChange={(e) => edit({ ...draft, title: e.target.value })}
              />
            </label>
            <div className="pair">
              <label>
                Fecha
                <input
                  className="field"
                  required
                  type="date"
                  value={draft.date}
                  onChange={(e) => edit({ ...draft, date: e.target.value })}
                />
              </label>
              <label>
                Materia
                <select
                  className="field"
                  value={draft.subjectId}
                  disabled={isTask(draft) && !!draft.deckId}
                  onChange={(e) => {
                    const subjectId = e.target.value as SubjectId;
                    edit(
                      isTask(draft)
                        ? { ...draft, subjectId, lessonId: undefined }
                        : { ...draft, subjectId },
                    );
                  }}
                >
                  {ALL_SUBJECTS_CATALOG.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.shortTitle}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            {isTask(draft) ? (
              <>
                <label>
                  Duración en minutos
                  <input
                    className="field"
                    required
                    type="number"
                    min={1}
                    max={180}
                    value={draft.minutes || ''}
                    onChange={(e) => edit({ ...draft, minutes: +e.target.value })}
                  />
                </label>
                {!draft.deckId && (
                  <label>
                    Enlazar lección
                    <select
                      className="field"
                      value={draft.lessonId || ''}
                      onChange={(e) => edit({ ...draft, lessonId: e.target.value || undefined })}
                    >
                      <option value="">Repaso de la materia</option>
                      {lessons
                        .filter((l) => l.subject === draft.subjectId)
                        .map((l) => (
                          <option key={l.id} value={l.id}>
                            {l.title}
                          </option>
                        ))}
                    </select>
                  </label>
                )}
              </>
            ) : (
              <>
                <label>
                  Temas
                  <input
                    className="field"
                    value={draft.topics}
                    onChange={(e) => edit({ ...draft, topics: e.target.value })}
                  />
                </label>
                <label>
                  Prioridad
                  <select
                    className="field"
                    value={draft.priority}
                    onChange={(e) =>
                      edit({ ...draft, priority: e.target.value as ExamEvent['priority'] })
                    }
                  >
                    {['alta', 'media', 'baja'].map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                {draft.date > today && (
                  <label className="check">
                    <input type="checkbox" checked={plan} onChange={(e) => auto(e.target.checked)} />
                    Generar sesiones antes del examen
                  </label>
                )}
                {draft.planGenerated && (
                  <p>
                    Al guardar se recalculan las sesiones pendientes. Desmarca el plan para retirarlas.
                    Las completadas se conservan.
                  </p>
                )}
              </>
            )}
            <div className="actions">
              <button type="submit" className="primary" disabled={!draft.title.trim()}>
                Guardar
              </button>
              <button type="button" onClick={() => edit(undefined)}>
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
