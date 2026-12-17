import { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Layers,
  Plus,
  Download,
  Copy,
  Presentation,
  Trash2,
  Printer,
} from 'lucide-react';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type { CustomMindMap, MindMapBranch, CustomFlashcard } from '../types/studio';
import { fromMap, move, uid } from '../utils/presentations';
import { exportMindMapAsOutline } from '../utils/studioEngine';
import { lessonById } from '../utils/learning';
import { exportText, useLearning } from './Learning';

const colors = {
  violet: '#8255cf',
  emerald: '#13856a',
  sky: '#1676af',
  amber: '#ce8026',
  rose: '#cf5077',
  indigo: '#5568d1',
};
const names = ['Violeta', 'Verde', 'Azul', 'Naranja', 'Rosa', 'Índigo'];
function branch(title = '', color: MindMapBranch['color'] = 'emerald'): MindMapBranch {
  return { id: uid(), title, color, items: [] };
}
export function StudioMindMapCreator({ id }: { id?: string }) {
  const { studio, updateStudio, present, go, state } = useLearning();
  const [chosen, select] = useState(id);
  const [mode, setMode] = useState<'Editar' | 'Mapa' | 'Guion'>('Editar');
  const [feedback, notify] = useState('');
  const [draft, setDraft] = useState('');
  const list = studio.mindMaps;
  const m = list.find((x) => x.id === chosen) ?? list[0];
  function save(doc: CustomMindMap) {
    updateStudio((prev) => ({
      ...prev,
      mindMaps: [{ ...doc, updatedAt: Date.now() }, ...prev.mindMaps.filter((x) => x.id !== doc.id)],
    }));
  }
  function open(key: string) {
    notify('');
    select(key);
    setMode('Editar');
    setDraft('');
  }
  const patch = (p: Partial<CustomMindMap>) => save({ ...m, ...p });
  const change = (b: MindMapBranch, data: Partial<MindMapBranch>) =>
    patch({ branches: m.branches.map((x) => (x === b ? { ...b, ...data } : x)) });
  function create(copy = false) {
    const next = copy
      ? { ...m, id: uid(), title: 'Copia de ' + m.title }
      : {
          id: uid(),
          title: '',
          subjectId: lessonById.get(state.recent[0])?.subject ?? 'lengua',
          centerTopic: '',
          branches: [branch('Idea principal'), branch('Ejemplos', 'sky')],
          updatedAt: Date.now(),
        };
    save(next);
    open(next.id);
  }
  const cards: CustomFlashcard[] =
    m?.branches
      .filter((b) => b.title.trim() && b.items.some((x) => x.trim()))
      .map((b) => ({
        id: uid(),
        subjectId: m.subjectId,
        front: [m.centerTopic || m.title, b.title].filter(Boolean).join(' · '),
        back: b.items.filter(Boolean).join('\n'),
        createdAt: Date.now(),
        box: 1 as const,
      }))
      .filter(
        (c, i, all) =>
          ![...studio.flashcards, ...all.slice(0, i)].some(
            (x) => x.subjectId === c.subjectId && x.front === c.front && x.back === c.back,
          ),
      ) ?? [];
  return (
    <>
      <div className="section-title">
        <h2>Mis esquemas</h2>
        <div className="actions">
          {!!m && (
            <select
              className="compact"
              aria-label="Abrir esquema"
              value={m.id}
              onChange={(e) => open(e.target.value)}
            >
              {list.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.title || 'Sin título'}
                </option>
              ))}
            </select>
          )}
          <button className="primary" onClick={() => create()}>
            <Plus />
            Nuevo esquema
          </button>
        </div>
      </div>
      {m && (
        <div className="sheet map-doc">
          <div className="section-title">
            <div className="switches">
              {(['Editar', 'Mapa', 'Guion'] as const).map((v) => (
                <button key={v} aria-pressed={mode === v} onClick={() => setMode(v)}>
                  {v}
                </button>
              ))}
            </div>
            <div className="actions">
              <button onClick={() => create(true)} aria-label="Duplicar esquema">
                <Copy />
              </button>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(exportMindMapAsOutline(m));
                    notify('Guion copiado');
                  } catch {
                    notify('Selecciona el texto del guion o descárgalo para copiarlo.');
                  }
                  setTimeout(() => notify(''), 2500);
                }}
              >
                Copiar guion
              </button>
              <button onClick={() => exportText(m.title || 'Esquema', exportMindMapAsOutline(m))}>
                <Download />
                Guion
              </button>
              <button aria-label="Imprimir esquema" onClick={() => window.print()}>
                <Printer />
              </button>
              <button
                aria-label="Eliminar esquema"
                onClick={() => {
                  if (confirm('¿Eliminar este esquema?')) {
                    updateStudio((s) => ({ ...s, mindMaps: s.mindMaps.filter((x) => x.id !== m.id) }));
                    open('');
                  }
                }}
              >
                <Trash2 />
              </button>
            </div>
          </div>
          {feedback && <p role="status">{feedback}</p>}
          {mode === 'Editar' && (
            <div className="work-form">
              <div className="pair">
                <label>
                  Nombre del esquema
                  <input
                    className="field"
                    placeholder="Ej. El ciclo del agua"
                    value={m.title}
                    onChange={(e) => patch({ title: e.target.value })}
                  />
                </label>
                <label>
                  Materia
                  <select
                    className="field"
                    value={m.subjectId}
                    onChange={(e) => patch({ subjectId: e.target.value as SubjectId })}
                  >
                    {ALL_SUBJECTS_CATALOG.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.shortTitle}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Pregunta o idea central
                <input
                  className="field"
                  placeholder="¿Qué quiero explicar?"
                  value={m.centerTopic}
                  onChange={(e) => patch({ centerTopic: e.target.value })}
                />
              </label>
              <div className="branch-grid">
                {m.branches.map((b, i) => (
                  <div key={b.id} className="branch" style={{ borderTopColor: colors[b.color] }}>
                    <div className="actions">
                      <select
                        aria-label="Color de rama"
                        className="compact"
                        value={b.color}
                        onChange={(e) => change(b, { color: e.target.value as MindMapBranch['color'] })}
                      >
                        {Object.keys(colors).map((c, j) => (
                          <option value={c} key={c}>
                            {names[j]}
                          </option>
                        ))}
                      </select>
                      <button
                        aria-label="Subir rama"
                        disabled={!i}
                        onClick={() => patch({ branches: move(m.branches, i, i - 1) })}
                      >
                        <ArrowUp />
                      </button>
                      <button
                        aria-label="Bajar rama"
                        disabled={i === m.branches.length - 1}
                        onClick={() => patch({ branches: move(m.branches, i, i + 1) })}
                      >
                        <ArrowDown />
                      </button>
                      <button
                        aria-label="Eliminar rama"
                        onClick={() => {
                          if (confirm('¿Quitar la rama y sus ideas?'))
                            patch({ branches: m.branches.filter((x) => x !== b) });
                        }}
                      >
                        <Trash2 />
                      </button>
                    </div>
                    <input
                      className="field"
                      aria-label={'Rama ' + (i + 1)}
                      value={b.title}
                      placeholder="Idea clave"
                      onChange={(e) => change(b, { title: e.target.value })}
                    />
                    <textarea
                      className="field"
                      aria-label={'Detalles de la rama ' + (i + 1)}
                      rows={4}
                      value={b.items.join('\n')}
                      placeholder="Añade un detalle por línea"
                      onChange={(e) => change(b, { items: e.target.value.split('\n') })}
                    />
                  </div>
                ))}
              </div>
              <form
                className="actions"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draft.trim()) return;
                  patch({ branches: [...m.branches, branch(draft.trim())] });
                  setDraft('');
                }}
              >
                <input
                  className="field"
                  placeholder="Nueva rama"
                  aria-label="Nueva rama"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <button className="secondary" disabled={!draft.trim()}>
                  <Plus />
                  Añadir rama
                </button>
              </form>
            </div>
          )}
          {mode === 'Guion' ? (
            <pre className="outline-view">{exportMindMapAsOutline(m)}</pre>
          ) : (
            <div className={'tree-view ' + (mode === 'Editar' ? 'print-map' : '')}>
              <h2>{m.centerTopic || m.title || 'Idea central'}</h2>
              <div>
                {m.branches.map((b) => (
                  <div key={b.id} style={{ borderColor: colors[b.color] }}>
                    <h3>{b.title}</h3>
                    <ul>
                      {b.items.filter(Boolean).map((v, j) => (
                        <li key={j}>{v}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="actions">
            <button className="primary" onClick={() => present(fromMap(m))}>
              <Presentation />
              Crear presentación
            </button>
            <button
              disabled={!cards.length}
              onClick={() => {
                updateStudio((s) => ({ ...s, flashcards: [...cards, ...s.flashcards] }));
                go({ type: 'studio', tab: 'tarjetas' });
              }}
            >
              <Layers />
              Crear tarjetas ({cards.length})
            </button>
            <p className="fine">Una por rama con título y detalles, sin repetir tarjetas.</p>
          </div>
        </div>
      )}
    </>
  );
}
