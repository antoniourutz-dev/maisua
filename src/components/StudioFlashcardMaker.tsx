import { useState } from 'react';
import { Pencil, Plus, Trash2, ArrowRight, Check, Download, RotateCcw } from 'lucide-react';
import type { CustomFlashcard } from '../types/studio';
import type { SubjectId } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { bank, lessonById, metaFor } from '../utils/learning';
import { shiftDateKey, updateFlashcardBox } from '../utils/studioEngine';
import { uid } from '../utils/presentations';
import { exportText, useLearning } from './Learning';

export function StudioFlashcardMaker({ id }: { id?: string }) {
  const { state, studio, updateStudio, today } = useLearning();
  const [subject, filter] = useState<SubjectId | ''>('');
  const [draft, edit] = useState<CustomFlashcard>();
  const [queue, queueUp] = useState<string[]>();
  const [flip, reveal] = useState(false);
  const [guess, type] = useState('');
  const [count, score] = useState(0);
  const [query, search] = useState(studio.flashcards.find((c) => c.id === id)?.front || '');
  const all = studio.flashcards;
  const cards = all.filter(
    (c) =>
      (!subject || c.subjectId === subject) &&
      (c.front + ' ' + c.back).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );
  const due = cards.filter((c) => !c.due || c.due <= today);
  const active = all.find((c) => c.id === queue?.[0]);
  const errors = bank.filter(
    (q) =>
      (!subject || q.subject === subject) &&
      state.results[q.key]?.streak === 0 &&
      !all.some(
        (c) => c.front === [q.context, q.prompt].filter(Boolean).join('\n') && c.subjectId === q.subject,
      ),
  );
  const save = (c: CustomFlashcard) =>
    updateStudio((s) => ({ ...s, flashcards: [c, ...s.flashcards.filter((x) => x.id !== c.id)] }));
  function start(list: CustomFlashcard[]) {
    queueUp(list.map((c) => c.id));
    reveal(false);
    score(0);
    type('');
  }
  function grade(hit: boolean) {
    if (!active || !queue || !flip) return;
    if (!hit || !active.due || active.due <= today) {
      const next = updateFlashcardBox(active, hit);
      save({
        ...next,
        due: shiftDateKey(today, hit ? (active.box === 1 ? 1 : active.box === 2 ? 3 : 7) : 0),
      });
    }
    if (hit) score((n) => n + 1);
    queueUp(hit ? queue.slice(1) : [...queue.slice(1), active.id]);
    reveal(false);
    type('');
  }
  if (queue)
    return (
      <section className="sheet drill">
        <div className="section-title">
          <h2>{active ? metaFor(active.subjectId).shortTitle : 'Sesión completada'}</h2>
          <button className="link" onClick={() => queueUp(undefined)}>
            Ver colección
          </button>
        </div>
        <p role="status">
          {count} recordadas · {queue.length} pendientes
        </p>
        {active ? (
          <div key={active.id} className="work-form">
            <strong>{active.front}</strong>
            {active.hint && (
              <details>
                <summary>Necesito una pista</summary>
                <p>{active.hint}</p>
              </details>
            )}
            <label>
              Intenta responder sin mirar
              <textarea
                value={guess}
                onChange={(e) => type(e.target.value)}
                readOnly={flip}
                placeholder="Puedes escribir aquí o decirlo en voz alta"
                className="field"
              />
            </label>
            {flip ? (
              <>
                <div className="answer-show">
                  <small>Compara con tu respuesta</small>
                  {active.back}
                </div>
                <div className="actions">
                  <button onClick={() => grade(false)}>
                    <RotateCcw />
                    Otra vez
                  </button>
                  <button className="primary" onClick={() => grade(true)}>
                    <Check />
                    Lo recordé
                  </button>
                </div>
              </>
            ) : (
              <button className="primary" onClick={() => reveal(true)}>
                Ver respuesta <ArrowRight />
              </button>
            )}
          </div>
        ) : (
          <p>Las tarjetas que recuerdas volverán en 1, 3 o 7 días según tu progreso.</p>
        )}
      </section>
    );
  if (draft)
    return (
      <form
        className="sheet work-form drill"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.front.trim() || !draft.back.trim()) return;
          save({ ...draft, front: draft.front.trim(), back: draft.back.trim(), due: today, box: 1 });
          filter('');
          search('');
          edit(undefined);
        }}
      >
        <h2>{all.some((c) => c.id === draft.id) ? 'Editar tarjeta' : 'Nueva tarjeta'}</h2>
        <label>
          Materia
          <select
            className="field"
            value={draft.subjectId}
            onChange={(e) => edit({ ...draft, subjectId: e.target.value as SubjectId })}
          >
            {ALL_SUBJECTS_CATALOG.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortTitle}
              </option>
            ))}
          </select>
        </label>
        <label>
          Pregunta
          <textarea
            autoFocus
            required
            className="field"
            value={draft.front}
            onChange={(e) => edit({ ...draft, front: e.target.value })}
          />
        </label>
        <label>
          Pista opcional
          <input
            className="field"
            value={draft.hint || ''}
            onChange={(e) => edit({ ...draft, hint: e.target.value })}
          />
        </label>
        <label>
          Respuesta
          <textarea
            required
            rows={4}
            className="field"
            value={draft.back}
            onChange={(e) => edit({ ...draft, back: e.target.value })}
          />
        </label>
        <div className="actions">
          <button className="primary" type="submit" disabled={!draft.front.trim() || !draft.back.trim()}>
            Guardar tarjeta
          </button>
          <button type="button" onClick={() => edit(undefined)}>
            Cancelar
          </button>
        </div>
      </form>
    );
  return (
    <>
      <div className="section-title">
        <h2>Mis tarjetas · {cards.length}</h2>
        <div className="actions">
          <button
            disabled={!cards.length}
            onClick={() =>
              exportText(
                'Mis tarjetas',
                cards
                  .map((c) =>
                    [metaFor(c.subjectId).shortTitle, c.front, c.hint, c.back]
                      .filter(Boolean)
                      .join('\n'),
                  )
                  .join('\n\n'),
              )
            }
          >
            <Download />
            Descargar
          </button>
          <button
            className="primary"
            onClick={() =>
              edit({
                id: uid(),
                box: 1,
                subjectId: subject || lessonById.get(state.recent[0])?.subject || 'lengua',
                front: '',
                back: '',
                createdAt: Date.now(),
              })
            }
          >
            <Plus />
            Nueva tarjeta
          </button>
        </div>
      </div>
      <div className="sheet work-form">
        <div className="section-title">
          <div className="actions">
            <select
              className="compact"
              aria-label="Materia de las tarjetas"
              value={subject}
              onChange={(e) => filter(e.target.value as SubjectId)}
            >
              <option value="">Todas las materias</option>
              {ALL_SUBJECTS_CATALOG.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortTitle}
                </option>
              ))}
            </select>
            <input
              className="compact"
              placeholder="Buscar tarjeta"
              type="search"
              aria-label="Buscar tarjeta"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <div className="actions">
            <button onClick={() => start(cards)} disabled={!cards.length}>
              Todas
            </button>
            <button className="primary" onClick={() => start(due)} disabled={!due.length}>
              Repasar hoy ({due.length}) <ArrowRight />
            </button>
          </div>
        </div>
        {!!errors.length && (
          <button
            className="link"
            onClick={() => {
              const fresh = errors.map((q) => ({
                id: uid(),
                front: [q.context, q.prompt].filter(Boolean).join('\n'),
                back: q.options[q.correctIndex] + '\n' + q.explanation,
                subjectId: q.subject,
                box: 1 as const,
                createdAt: Date.now(),
              }));
              updateStudio((s) => ({ ...s, flashcards: [...fresh, ...s.flashcards] }));
              search('');
            }}
          >
            Crear tarjetas con mis errores ({errors.length})
          </button>
        )}
        {!cards.length && (
          <p>No hay tarjetas para esta selección. Puedes crearlas desde una lección o un esquema.</p>
        )}
        {cards.map((c) => (
          <article className="agenda-item" key={c.id}>
            <details>
              <summary>{c.front}</summary>
              <p>{c.back}</p>
            </details>
            <div>
              <small>{metaFor(c.subjectId).shortTitle}</small>
              <p className="fine">
                {!c.due || c.due <= today
                  ? 'Para hoy'
                  : new Date(c.due + 'T12:00:00').toLocaleDateString('es-ES')}
              </p>
            </div>
            <div className="actions">
              <button aria-label={'Editar ' + c.front} onClick={() => edit(c)}>
                <Pencil />
              </button>
              <button
                aria-label={'Eliminar ' + c.front}
                onClick={() => {
                  if (confirm('¿Eliminar esta tarjeta?'))
                    updateStudio((s) => ({
                      ...s,
                      flashcards: s.flashcards.filter((x) => x.id !== c.id),
                    }));
                }}
              >
                <Trash2 />
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
