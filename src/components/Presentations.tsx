import { useLayoutEffect, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FilePlus2,
  ImagePlus,
  Maximize2,
  Mic,
  Play,
  Plus,
  Printer,
  Redo2,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import { useLearning } from './Learning';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { projects } from '../data/projects';
import { lessonById, lessons, metaFor } from '../utils/learning';
import { formatTimerSeconds } from '../utils/studioEngine';
import type { SubjectId } from '../types/subjects';
import {
  divide,
  serializeDeck,
  deserializeDeck,
  type Deck,
  type Slide,
  type Theme,
  type Layout,
  themes,
  layouts,
  templates,
  fromTemplate,
  fromMap,
  fromText,
  slide,
  uid,
  checkSlides,
  move,
  bodyText,
  fontScale,
  colors,
} from '../utils/presentations';

function SubjectPicker({ value, change }: { value: SubjectId; change: (value: SubjectId) => void }) {
  return (
    <select
      className="field"
      aria-label="Materia de la presentación"
      value={value}
      onChange={(e) => change(e.target.value as SubjectId)}
    >
      {ALL_SUBJECTS_CATALOG.map((s) => (
        <option key={s.id} value={s.id}>
          {s.shortTitle}
        </option>
      ))}
    </select>
  );
}
function Frame({ deck, index, live = false }: { deck: Deck; index: number; live?: boolean }) {
  const s = deck.slides[index],
    palette = colors(deck.theme, s),
    scale = fontScale(s);
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    function measure() {
      if (!el || !el.clientHeight) return;
      const text = el.firstElementChild as HTMLElement;
      text.style.setProperty('--size', '1');
      const over = text.scrollHeight / el.clientHeight;
      if (over > 1.01) text.style.setProperty('--size', String(0.96 / over));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [s]);
  const picture = s.image || s.layout === 'image';
  return (
    <div className="slide-frame">
      <div
        className="slide-paper"
        style={
          {
            background: palette.background,
            color: palette.color,
            '--mark': palette.accent,
          } as CSSProperties
        }
      >
        <div className="slide-kicker">{metaFor(deck.subject).shortTitle}</div>
        <div ref={box} className={'slide-inner ' + (picture ? 'has-image' : '')}>
          <div>
            <div
              className="slide-title"
              style={{ fontSize: 'calc(' + scale.title + 'cqw * var(--size,1))' }}
            >
              {s.title || (!live ? 'Tu título' : '')}
            </div>
            <div
              className="slide-body"
              style={{ fontSize: 'calc(' + scale.body + 'cqw * var(--size,1))' }}
            >
              {bodyText(s)}
            </div>
          </div>
          {s.image ? (
            <img src={s.image} alt={s.alt || s.title} />
          ) : picture && !live ? (
            <div className="pic-space">Añade una imagen</div>
          ) : null}
        </div>
        <div className="slide-count">
          {index + 1} / {deck.slides.length}
        </div>
      </div>
    </div>
  );
}

export function DeckShelf({ max }: { max?: number }) {
  const { library, go, present, updateStudio } = useLearning();
  return (
    <div className="deck-shelf">
      {library.decks.slice(0, max).map((d) => (
        <article className="sheet" key={d.id}>
          <button
            className="deck-cover"
            onClick={() => go({ type: 'studio', tab: 'presentaciones', id: d.id })}
          >
            <Frame deck={d} index={0} />
            <strong>{d.title || 'Sin título'}</strong>
            <span>
              {d.slides.length} diap. · {new Date(d.updated).toLocaleDateString('es-ES')}
            </span>
          </button>
          <div className="actions">
            <button
              onClick={() =>
                present({ ...d, id: uid(), title: 'Copia de ' + d.title, updated: Date.now() })
              }
            >
              <Copy />
              Duplicar
            </button>
            <button
              aria-label={'Eliminar ' + d.title}
              onClick={() => {
                if (confirm('¿Eliminar «' + d.title + '» y sus tareas de ensayo?')) {
                  library.remove(d.id);
                  updateStudio((s) => ({ ...s, tasks: s.tasks.filter((t) => t.deckId !== d.id) }));
                }
              }}
            >
              <Trash2 />
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Presentations({ id }: { id?: string }) {
  const { library, present, go, state } = useLearning();
  const [subject, setSubject] = useState<SubjectId>(
    lessonById.get(state.recent[0])?.subject ?? 'lengua',
  );
  const [warning, warn] = useState('');
  const d = library.decks.find((x) => x.id === id);
  if (d) return <Editor key={d.id} deck={d} />;
  if (id)
    return (
      <div className="sheet">
        {library.ready ? 'No se encuentra la presentación.' : 'Abriendo…'}{' '}
        <button className="link" onClick={() => go({ type: 'studio', tab: 'presentaciones' })}>
          Ver presentaciones
        </button>
      </div>
    );
  return (
    <>
      <div className="section-title">
        <h2>Crear presentación</h2>
        <div className="actions">
          <label className="attach">
            Abrir archivo .maisua
            <input
              type="file"
              accept=".maisua,application/json"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                try {
                  const copy = deserializeDeck(await f.text());
                  for (const s of copy.slides)
                    if (s.image) {
                      const img = new Image();
                      img.src = s.image;
                      await img.decode();
                    }
                  present(copy);
                } catch {
                  warn(
                    'No se pudo leer este archivo. Elige una copia .maisua descargada desde el editor.',
                  );
                }
              }}
            />
          </label>
          <SubjectPicker value={subject} change={setSubject} />
        </div>
      </div>
      {warning && <p role="alert">{warning}</p>}
      <div className="templates">
        {(Object.keys(templates) as (keyof typeof templates)[]).map((kind, i) => {
          const theme = (Object.keys(themes) as Theme[])[i],
            t = themes[theme],
            preset = templates[kind];
          return (
            <button key={kind} onClick={() => present({ ...fromTemplate(kind, subject), theme })}>
              <div
                style={{ background: t.ink, color: t.paper, '--mark': t.accent } as CSSProperties}
                className="template-sample"
              >
                <span>{kind === 'blank' ? <FilePlus2 /> : preset.label}</span>
              </div>
              <strong>{preset.label}</strong>
              <span>{preset.detail}</span>
            </button>
          );
        })}
      </div>
      <div className="section-title">
        <h2>Mis presentaciones</h2>
        <p>{library.decks.length} en este navegador</p>
      </div>
      {library.decks.length ? (
        <DeckShelf />
      ) : (
        <div className="sheet">
          Elige una plantilla o usa «Crear presentación» en una lección, proyecto o esquema. Podrás
          ensayar y descargar un PowerPoint editable.
        </div>
      )}
    </>
  );
}

function Stage({ deck, rehearse, close }: { deck: Deck; rehearse: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const [start] = useState(Date.now);
  const [seconds, setSeconds] = useState(0);
  const last = deck.slides.length - 1;
  const step = (delta: number) => setN((i) => Math.max(0, Math.min(last, i + delta)));
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    const tick = window.setInterval(() => setSeconds(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => {
      clearInterval(tick);
      el.close();
    };
  }, [start]);
  const [wide, setWide] = useState(false);
  const startX = useRef(0);
  return (
    <dialog
      className={'stage ' + (wide ? 'wide' : '')}
      ref={ref}
      aria-label={rehearse ? 'Ensayo' : 'Presentación'}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (
          e.key === 'ArrowRight' ||
          e.key === 'PageDown' ||
          (e.key === ' ' && e.target === ref.current)
        ) {
          e.preventDefault();
          step(1);
        }
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          step(-1);
        }
        if (e.key === 'Home') setN(0);
        if (e.key === 'End') setN(last);
      }}
    >
      <div className="stage-inner">
        <div
          className="stage-main"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - startX.current;
            if (Math.abs(dx) > 55) step(dx < 0 ? 1 : -1);
          }}
        >
          <Frame deck={deck} index={n} live />
        </div>
        {rehearse && (
          <aside>
            <strong>Ensayo · {formatTimerSeconds(seconds)}</strong>
            <p>
              {deck.slides[n].notes ||
                'Explica esta idea sin leer. Usa un ejemplo y enlaza con la siguiente diapositiva.'}
            </p>
            {n < last && <small>Después · {deck.slides[n + 1].title}</small>}
          </aside>
        )}
        <div className="stage-controls">
          <button aria-label="Anterior" disabled={!n} onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <span aria-live="polite">
            {n + 1} / {last + 1}
          </span>
          <button aria-label="Siguiente" disabled={n === last} onClick={() => step(1)}>
            <ChevronRight />
          </button>
          <button aria-label="Ampliar" onClick={() => setWide(!wide)}>
            <Maximize2 />
          </button>
          <button onClick={close}>
            <X />
            Salir
          </button>
        </div>
      </div>
    </dialog>
  );
}

async function photo(file: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 12 * 1024 * 1024)
    throw Error();
  const img = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, 1400 / Math.max(img.width, img.height));
  canvas.width = Math.max(1, Math.round(img.width * scale));
  canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  return canvas.toDataURL('image/jpeg', 0.86);
}

function Editor({ deck: d }: { deck: Deck }) {
  const { library, go, state, studio, today, updateStudio } = useLearning();
  const [index, select] = useState(0);
  const [stage, setStage] = useState<'present' | 'rehearse'>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [date, setDate] = useState(today);
  const [tab, setTab] = useState<'Editar' | 'Insertar' | 'Revisar'>('Editar');
  const [past, undo] = useState<Deck[]>([]);
  const [future, redo] = useState<Deck[]>([]);
  const timeline = useRef<HTMLDivElement>(null);
  const s = d.slides[index];
  const boards = [...library.boards, ...studio.whiteboards];
  const issues = checkSlides(d);
  const sourceLesson = d.source?.startsWith('lesson:') ? lessonById.get(d.source.slice(7)) : undefined;
  const sourceProject = projects.find((p) => d.source === 'project:' + p.id);
  const saved = studio.tasks.some((t) => t.deckId === d.id && t.date === date);
  useEffect(() => {
    timeline.current?.children[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [index]);
  const save = (doc: Deck, i: number) => {
    library.save({ ...doc, updated: Date.now() });
    if (d.title !== doc.title || d.subject !== doc.subject) {
      updateStudio((prev) =>
        prev.tasks.some((t) => t.deckId === doc.id)
          ? {
              ...prev,
              tasks: prev.tasks.map((t) =>
                t.deckId === doc.id
                  ? {
                      ...t,
                      subjectId: doc.subject,
                      title: t.title === 'Ensayar · ' + d.title ? 'Ensayar · ' + doc.title : t.title,
                    }
                  : t,
              ),
            }
          : prev,
      );
    }
    select(Math.min(i, doc.slides.length - 1));
  };
  function change(patch: Partial<Deck>, i = index) {
    undo((prev) => [d, ...prev.slice(0, 39)]);
    redo([]);
    save({ ...d, ...patch }, i);
  }
  function patch(p: Partial<Slide>) {
    change({ slides: d.slides.map((item) => (item === s ? { ...s, ...p } : item)) });
  }
  function insert(items: Slide[]) {
    if (!items.length) return;
    change(
      { slides: [...d.slides.slice(0, index + 1), ...items, ...d.slides.slice(index + 1)] },
      index + 1,
    );
    setTab('Editar');
  }
  const shift = (delta: number) =>
    change({ slides: move(d.slides, index, index + delta) }, index + delta);
  async function download() {
    setBusy(true);
    setError('');
    try {
      const { makePowerPoint } = await import('../utils/exportDeck');
      const ppt = await makePowerPoint(d);
      await ppt.writeFile({
        fileName:
          (d.title
            .trim()
            .replace(/[^\p{L}\d _-]/gu, '')
            .slice(0, 90) || 'Maisua') + '.pptx',
      });
    } catch {
      setError('No se pudo generar el archivo. Prueba de nuevo o imprime tu presentación.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="deck-editor" inert={busy}>
      <div className="editor-bar">
        <button
          className="icon-btn"
          aria-label="Volver a presentaciones"
          onClick={() => go({ type: 'studio', tab: 'presentaciones' })}
        >
          <ArrowLeft />
        </button>
        <div className="file-name">
          <input
            aria-label="Nombre del archivo"
            value={d.title}
            maxLength={100}
            onChange={(e) => change({ title: e.target.value })}
            placeholder="Sin título"
          />
          <span role="status">
            {library.failed
              ? 'Error de guardado'
              : library.pending
                ? 'Guardando…'
                : 'Guardado en este navegador'}
          </span>
        </div>
        <div className="actions">
          <button
            disabled={!past.length}
            aria-label="Deshacer"
            onClick={() => {
              redo([d, ...future]);
              save(past[0], index);
              undo(past.slice(1));
            }}
          >
            <Undo2 />
          </button>
          <button
            disabled={!future.length}
            aria-label="Rehacer"
            onClick={() => {
              undo([d, ...past]);
              save(future[0], index);
              redo(future.slice(1));
            }}
          >
            <Redo2 />
          </button>
          <button onClick={() => setStage('rehearse')}>
            <Mic />
            Ensayar
          </button>
          <button disabled={busy} onClick={download}>
            <Download />
            {busy ? 'Preparando…' : 'PowerPoint'}
          </button>
          <button
            title="Imprimir o guardar como PDF"
            aria-label="Imprimir o guardar como PDF"
            onClick={() => window.print()}
          >
            <Printer />
          </button>
          <button className="primary" onClick={() => setStage('present')}>
            <Play />
            Presentar
          </button>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Preparando el archivo…</p>}
      <div className="editor-grid">
        <div className="filmstrip" ref={timeline} aria-label="Diapositivas">
          {d.slides.map((item, i) => (
            <button
              key={item.id}
              aria-label={'Diapositiva ' + (i + 1) + ' ' + item.title}
              onClick={() => select(i)}
              aria-pressed={i === index}
            >
              <Frame deck={d} index={i} />
              <span>
                {i + 1} · {item.title || layouts[item.layout]}
              </span>
            </button>
          ))}
        </div>
        <div className="editing">
          <div className="actions">
            <button onClick={() => insert([slide()])}>
              <Plus />
              Diapositiva
            </button>
            <button aria-label="Duplicar diapositiva" onClick={() => insert([{ ...s, id: uid() }])}>
              <Copy />
            </button>
            <button aria-label="Mover antes" disabled={index === 0} onClick={() => shift(-1)}>
              <ArrowUp />
            </button>
            <button
              aria-label="Mover después"
              disabled={index === d.slides.length - 1}
              onClick={() => shift(1)}
            >
              <ArrowDown />
            </button>
            <button
              aria-label="Eliminar diapositiva"
              disabled={d.slides.length === 1}
              onClick={() => change({ slides: d.slides.filter((x) => x !== s) })}
            >
              <Trash2 />
            </button>
          </div>
          <Frame deck={d} index={index} />
          <label>
            Notas para el ensayo
            <textarea
              className="field"
              rows={3}
              value={s.notes}
              placeholder="¿Cómo explicarías la idea sin leerla?"
              onChange={(e) => patch({ notes: e.target.value })}
            />
          </label>
          <p className="fine">
            Las notas se incluyen en el PowerPoint. Se ocultan al presentar en Maisua.
          </p>
        </div>
        <aside className="sheet inspector">
          <div className="switches">
            {(['Editar', 'Insertar', 'Revisar'] as const).map((t) => (
              <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          {tab === 'Editar' ? (
            <>
              <div className="actions">
                {(Object.keys(themes) as Theme[]).map((k) => (
                  <button
                    key={k}
                    className="swatch"
                    aria-label={themes[k].label}
                    title={themes[k].label}
                    aria-pressed={d.theme === k}
                    style={{ background: themes[k].ink, borderColor: themes[k].accent }}
                    onClick={() => change({ theme: k })}
                  />
                ))}
              </div>
              <label>
                Diseño
                <select
                  className="field"
                  onChange={(e) => patch({ layout: e.target.value as Layout })}
                  value={s.layout}
                >
                  {Object.entries(layouts).map(([v, n]) => (
                    <option key={v} value={v}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Título de diapositiva
                <input
                  className="field"
                  value={s.title}
                  maxLength={130}
                  onChange={(e) => {
                    const title = e.target.value;
                    if (!index && (!d.title || d.title === 'Sin título' || d.title === s.title))
                      change({ title, slides: [{ ...s, title }, ...d.slides.slice(1)] });
                    else patch({ title });
                  }}
                />
              </label>
              <label>
                Texto
                <textarea
                  className="field"
                  rows={4}
                  maxLength={450}
                  value={s.body}
                  onChange={(e) => patch({ body: e.target.value })}
                  placeholder={s.layout === 'list' ? 'Un punto por línea' : 'Una idea y un ejemplo'}
                />
              </label>
              {divide(s).length > 1 && (
                <button
                  className="secondary"
                  onClick={() =>
                    change({ slides: d.slides.flatMap((item) => (item === s ? divide(s) : [item])) })
                  }
                >
                  Dividir texto en {divide(s).length} diapositivas
                </button>
              )}
              {issues.find((v) => v.index === index) && (
                <p className="fine">{issues.find((v) => v.index === index)?.advice}</p>
              )}
              <label className="attach">
                <ImagePlus />
                {s.image ? 'Cambiar imagen' : 'Añadir imagen'}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  disabled={busy}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    setBusy(true);
                    setError('');
                    try {
                      const image = await photo(file);
                      patch({ image, alt: '', layout: 'image' });
                    } catch {
                      setError('Usa un archivo JPG, PNG o WebP válido de hasta 12 MB.');
                    } finally {
                      setBusy(false);
                    }
                  }}
                />
              </label>
              {s.image && (
                <>
                  <label>
                    Descripción de la imagen
                    <input
                      className="field"
                      value={s.alt ?? ''}
                      onChange={(e) => patch({ alt: e.target.value })}
                    />
                  </label>
                  <button className="link" onClick={() => patch({ image: undefined, layout: 'text' })}>
                    Quitar imagen
                  </button>
                </>
              )}
              <SubjectPicker value={d.subject} change={(subject) => change({ subject })} />
            </>
          ) : tab === 'Insertar' ? (
            <>
              <p className="fine">Elige material para añadirlo después de esta diapositiva.</p>
              <details open>
                <summary>Apuntes y proyectos</summary>
                {lessons
                  .filter((l) => state.notes[l.id]?.trim())
                  .map((l) => (
                    <button
                      key={l.id}
                      onClick={() =>
                        insert(
                          fromText(l.title, l.subject, state.notes[l.id])
                            .slides.slice(1, -2)
                            .map((x, i) => ({ ...x, title: i ? l.title + ' · ' + (i + 1) : l.title })),
                        )
                      }
                    >
                      {l.title}
                    </button>
                  ))}
                {projects
                  .filter((p) => state.work[p.id]?.text.trim())
                  .map((p) => (
                    <button
                      key={p.id}
                      onClick={() =>
                        insert(
                          fromText(p[state.language].title, d.subject, state.work[p.id].text)
                            .slides.slice(1, -2)
                            .map((x) => ({ ...x, title: p[state.language].title })),
                        )
                      }
                    >
                      {p[state.language].title}
                    </button>
                  ))}
                {!Object.values(state.notes).some((n) => n.trim()) &&
                  !Object.values(state.work).some((w) => w.text.trim()) && (
                    <p className="fine">
                      Escribe en una lección o proyecto para reutilizar tu texto aquí.
                    </p>
                  )}
              </details>
              <details>
                <summary>Pizarras ({boards.length})</summary>
                {boards.map((b) => (
                  <button
                    key={b.id}
                    onClick={() =>
                      insert([{ ...slide('image', b.title), image: b.dataUrl, alt: b.title }])
                    }
                  >
                    {b.title}
                  </button>
                ))}
              </details>
              <details>
                <summary>Esquemas ({studio.mindMaps.length})</summary>
                {studio.mindMaps.map((m) => (
                  <button key={m.id} onClick={() => insert(fromMap(m).slides)}>
                    {m.title}
                  </button>
                ))}
              </details>
              <details>
                <summary>Tarjetas ({studio.flashcards.length})</summary>
                {studio.flashcards.map((c) => (
                  <button key={c.id} onClick={() => insert([slide('text', c.front, c.back, c.hint)])}>
                    {c.front}
                  </button>
                ))}
              </details>
            </>
          ) : (
            <>
              <strong>Antes de exponer</strong>
              {!issues.length && (
                <p className="fine">
                  Cada diapositiva tiene contenido. Revisa las fuentes y comprueba que todo se lee bien.
                </p>
              )}
              {issues.map((v) => (
                <button
                  className="advice"
                  key={v.index}
                  onClick={() => {
                    select(v.index);
                    setTab('Editar');
                  }}
                >
                  {v.index + 1} · {v.advice}
                </button>
              ))}
              <p className="fine">
                ¿Qué pregunta respondes? ¿Qué prueba apoya tu idea? ¿Quién creó las imágenes y de dónde
                salen tus datos?
              </p>
              <label>
                Fecha de ensayo
                <input
                  className="field"
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>
              <button
                className="secondary"
                disabled={!date || date < today || saved}
                onClick={() =>
                  updateStudio((prev) => ({
                    ...prev,
                    tasks: [
                      ...prev.tasks,
                      {
                        id: uid(),
                        deckId: d.id,
                        subjectId: d.subject,
                        date,
                        title: 'Ensayar · ' + d.title,
                        minutes: 15,
                        done: false,
                      },
                    ],
                  }))
                }
              >
                {saved ? (
                  <>
                    <CheckCircle2 />
                    En la agenda
                  </>
                ) : (
                  'Programar ensayo'
                )}
              </button>
            </>
          )}
        </aside>
      </div>
      <div className="actions deck-files">
        <button
          onClick={() => {
            const link = document.createElement('a');
            link.href = URL.createObjectURL(new Blob([serializeDeck(d)], { type: 'application/json' }));
            link.download = (d.title.trim() || 'Presentación') + '.maisua';
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 3000);
          }}
        >
          <Download />
          Descargar copia .maisua
        </button>
        <p className="fine">
          Incluye imágenes y notas. Ábrela en Presentaciones para seguir editando en otro dispositivo.
        </p>
        {sourceLesson && <button onClick={() => go(sourceLesson.view)}>Volver a la lección</button>}
        {sourceProject && (
          <button onClick={() => go({ type: 'projects', id: sourceProject.id })}>
            Volver al proyecto
          </button>
        )}
      </div>
      {stage && <Stage rehearse={stage === 'rehearse'} deck={d} close={() => setStage(undefined)} />}
      <div className="deck-print">
        {d.slides.map((item, i) => (
          <Frame key={item.id} deck={d} index={i} live />
        ))}
      </div>
    </div>
  );
}
