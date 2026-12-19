import { useState } from 'react';
import {
  ChartColumn,
  ChartLine,
  ChartPie,
  Download,
  CalendarPlus,
  Play,
  Printer,
  Plus,
  ChevronLeft,
} from 'lucide-react';
import { SubjectPicker } from './SubjectPicker';
import { useLearning } from '../components/Learning';
import { lessons } from '../utils/learning';
import { projects } from '../data/projects';
import { mapDesign } from './classwork';
import { DeckLimitError, fromText, serializeDeck, splitPortableCopy, type Deck } from '../utils/presentations';
import {
  formats,
  frame,
  inkFor,
  shapes,
  media,
  source,
  layer,
  words,
  imageLayer,
  uid,
  type Format,
  type MediaKey,
} from './model';
import { collection, sampleBars, copyPage, review, prepare, type Design } from './templates';
import { Artwork } from './Artwork';
import { Range, Settings, Swatches, UploadImage, LayerList } from './Controls';
import type { Editor } from './useEditor';
import { download, saveFile, type FileKind } from './export';

function Templates({ ed: e }: { ed: Editor }) {
  const [chosen, choose] = useState<Design>();
  const [q, setQ] = useState('');
  const sorted = [...collection].sort(
    (a, b) => Number(b.format === e.doc.format) - Number(a.format === e.doc.format),
  );
  const list = sorted.filter((d) =>
    (d.title + ' ' + formats[d.format].name).toLowerCase().includes(q.toLowerCase()),
  );
  if (!chosen)
    return (
      <>
        <input
          type="search"
          value={q}
          placeholder="Buscar plantillas"
          aria-label="Buscar plantillas"
          onChange={(ev) => setQ(ev.target.value)}
        />
        {!list.length && <p>No hay resultados. Prueba otro formato o título.</p>}
        <div className="designTiles">
          {list.map((d) => (
            <button key={d.id} onClick={() => choose(d)}>
              <div>
                <Artwork art={d.slides[0].art} {...frame(d.format)} />
              </div>
              <strong>{d.title}</strong>
              <small>
                {formats[d.format].name} · {d.slides.length} pág.
              </small>
            </button>
          ))}
        </div>
      </>
    );
  return (
    <>
      <button onClick={() => choose(undefined)}>
        <ChevronLeft />
        Todas las plantillas
      </button>
      <h4>{chosen.title}</h4>
      {chosen.format !== e.doc.format && <p>El contenido se ajustará al formato actual.</p>}
      {chosen.slides.length > 1 && (
        <button
          className="accept"
          onClick={() => e.addPages(chosen.slides.map((s) => copyPage(s, chosen.format, e.doc.format)))}
        >
          Añadir las {chosen.slides.length} páginas
        </button>
      )}
      {chosen.slides.map((s) => (
        <div key={s.id} className="tplItem">
          <Artwork art={s.art} {...frame(chosen.format)} />
          <div className="drow">
            <button onClick={() => e.apply(s, chosen.format, false)}>
              <Plus />
              Añadir
            </button>
            <button
              onClick={() => {
                if (!e.layers.length || confirm('¿Sustituir el contenido de esta página?'))
                  e.apply(s, chosen.format, true);
              }}
            >
              Aplicar aquí
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
function Elements({ ed: e }: { ed: Editor }) {
  const { w, h } = e.dim;
  const size = Math.min(w, h) * 0.34;
  return (
    <>
      <h4>Formas</h4>
      <div className="shapeGrid">
        {(Object.keys(shapes) as (keyof typeof shapes)[]).map((kind) => {
          const k = kind === 'line' ? 0.05 : kind === 'arrow' ? 0.55 : 1;
          return (
            <button
              key={kind}
              aria-label={shapes[kind]}
              title={shapes[kind]}
              onClick={() =>
                e.insert([layer(kind, (w - size) / 2, (h - size * k) / 2, size, size * k, '#1c9a7d')])
              }
            >
              <Artwork
                w={100}
                h={100}
                art={{ background: '', layers: [layer(kind, 8, 50 - 42 * k, 84, 84 * k, '#284955')] }}
              />
            </button>
          );
        })}
      </div>
      <h4>Gráficos con datos</h4>
      {(
        [
          ['columns', 'Columnas', ChartColumn],
          ['ring', 'Anillo', ChartPie],
          ['curve', 'Línea', ChartLine],
        ] as const
      ).map(([chart, name, Icon]) => (
        <button
          key={chart}
          onClick={() => {
            e.insert([
              layer('chart', w * 0.18, h * 0.2, w * 0.64, h * 0.6, '#087662', {
                chart,
                bars: sampleBars,
              }),
            ]);
            e.open('Ajustes');
          }}
        >
          <Icon />
          {name}
        </button>
      ))}
    </>
  );
}
function Materials({ ed: e }: { ed: Editor }) {
  const { state, studio, library } = useLearning();
  const boards = [...library.boards, ...studio.whiteboards];
  const notes = [
    ...lessons
      .filter((l) => state.notes[l.id]?.trim())
      .map((l) => ({ title: l.title, text: state.notes[l.id] })),
    ...projects
      .filter((p) => state.work[p.id]?.text.trim())
      .map((p) => ({ title: p[state.language].title, text: state.work[p.id].text })),
  ];
  function append(d: Deck, inner = false) {
    const pages = prepare(d).slides;
    const selected = inner && pages.length > 3 ? pages.slice(1, -2) : pages;
    e.addPages(
      selected.map((s, i) => {
        const item = copyPage(s, 'wide', e.doc.format);
        if (!inner) return item;
        const heading = d.title + (i ? ' · ' + (i + 1) : '');
        return {
          ...item,
          title: heading,
          art: {
            ...item.art,
            layers: item.art.layers.map((l) =>
              l.kind === 'text' && l.text === s.title ? { ...l, text: heading } : l,
            ),
          },
        };
      }),
    );
  }
  return (
    <>
      <p>Reutiliza tus materiales sin cambiar los originales.</p>
      <h4>Apuntes y proyectos</h4>
      {!notes.length && <p>Tus notas de clase y proyectos aparecerán aquí.</p>}
      {notes.map((n, i) => (
        <button key={i} onClick={() => append(fromText(n.title, e.doc.subject, n.text), true)}>
          <Plus />
          {n.title}
        </button>
      ))}
      <h4>Esquemas · {studio.mindMaps.length}</h4>
      {studio.mindMaps.map((m) => (
        <button key={m.id} onClick={() => append(mapDesign(m))}>
          <Plus />
          {m.title}
        </button>
      ))}
      <h4>Pizarras · {boards.length}</h4>
      {boards.map((b) => (
        <button
          key={b.id}
          onClick={() =>
            e.insert([
              layer('image', e.dim.w * 0.15, e.dim.h * 0.15, e.dim.w * 0.7, e.dim.h * 0.7, '#ffffff', {
                src: b.dataUrl,
                alt: b.title,
                fit: 'contain',
              }),
            ])
          }
        >
          <img src={b.dataUrl} alt="" />
          {b.title}
        </button>
      ))}
      <h4>Tarjetas · {studio.flashcards.length}</h4>
      {studio.flashcards.map((c) => (
        <button key={c.id} onClick={() => append(fromText(c.front, c.subjectId, c.back), true)}>
          <Plus />
          {c.front}
        </button>
      ))}
      <h4>Otros diseños</h4>
      {library.decks
        .filter((d) => d.id !== e.doc.id)
        .map((d) => (
          <button
            key={d.id}
            onClick={() =>
              e.addPages(prepare(d).slides.map((s) => copyPage(s, d.format ?? 'wide', e.doc.format)))
            }
          >
            <Plus />
            {d.title}
          </button>
        ))}
    </>
  );
}
function Images({ ed: e }: { ed: Editor }) {
  const [q, set] = useState('');
  const { w, h } = e.dim;
  return (
    <>
      <UploadImage ed={e} />
      <p>También puedes arrastrar o pegar una foto. JPG, PNG o WebP de hasta 12 MB.</p>
      <h4>Ilustraciones de Maisua</h4>
      <input
        type="search"
        aria-label="Buscar ilustraciones"
        placeholder="Buscar ilustraciones"
        value={q}
        onChange={(ev) => set(ev.target.value)}
      />
      <div className="designTiles">
        {(Object.keys(media) as MediaKey[])
          .filter((k) => (k + ' ' + media[k][1]).toLowerCase().includes(q.toLowerCase()))
          .map((k) => (
            <button
              key={k}
              onClick={() => e.insert([imageLayer(k, w * 0.2, h * 0.2, w * 0.6, h * 0.6)])}
            >
              <img loading="lazy" src={source(k)} alt={media[k][1]} />
              <small>{media[k][1]}</small>
            </button>
          ))}
      </div>
    </>
  );
}
function Notes({ ed: e }: { ed: Editor }) {
  const { today, studio, updateStudio } = useLearning();
  const [date, set] = useState(today);
  const d = e.doc,
    saved = studio.tasks.some((t) => t.deckId === d.id && t.date === date);
  const checks = review(d);
  return (
    <>
      <label>
        Notas de la página {e.index + 1}
        <textarea
          rows={5}
          value={e.current.notes}
          placeholder="¿Cómo explicarías esta idea?"
          onChange={(ev) => e.updatePage(e.art, 'notes', ev.target.value)}
        />
      </label>
      <button className="accept" onClick={() => e.play('ensayo')}>
        <Play />
        Ensayar con cronómetro
      </button>
      <p>
        Tus notas se ven en el ensayo y se incluyen en el PowerPoint. Se ocultan al presentar en clase.
      </p>
      <label>
        Fecha de ensayo
        <input type="date" min={today} value={date} onChange={(ev) => set(ev.target.value)} />
      </label>
      <button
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
        <CalendarPlus />
        {saved ? 'Ya está en tu agenda' : 'Añadir a mi agenda'}
      </button>
      <h4>Revisar antes de entregar</h4>
      {checks.map((c) => (
        <button key={c.i} onClick={() => e.jump(c.i)}>
          Pág. {c.i + 1} · {c.advice}
        </button>
      ))}
      {!checks.length && (
        <p>
          No hemos detectado problemas de contenido o tamaño. Comprueba también tus fuentes y la
          ortografía.
        </p>
      )}
    </>
  );
}
function DownloadMenu({ ed: e }: { ed: Editor }) {
  const [busy, set] = useState<FileKind>();
  const [parts, setParts] = useState<ReturnType<typeof splitPortableCopy>>([]);
  const [problem, setProblem] = useState('');
  return (
    <>
      {(
        [
          ['pptx', 'PowerPoint', 'Texto y objetos editables, con notas'],
          ['pdf', 'PDF', 'Todas las páginas para entregar'],
          ['png', 'PNG', 'Imagen de esta página · 2×'],
          ['jpg', 'JPG', 'Imagen de esta página · 2×'],
          ['maisua', 'Copia .maisua', 'Para seguir editando en otro equipo'],
        ] as const
      ).map(([key, title, detail]) => (
        <button
          key={key}
          disabled={!!busy}
          onClick={async () => {
            set(key);
            setProblem('');
            setParts([]);
            try {
              await saveFile(e.doc, e.index, key);
            } catch (error) {
              if (key === 'maisua' && error instanceof DeckLimitError) {
                setProblem(error.message + ' Tu diseño sigue guardado. Puedes preparar una copia en partes.');
              } else {
                e.tell('No se pudo exportar. Comprueba las imágenes y vuelve a intentarlo.');
              }
            } finally {
              set(undefined);
            }
          }}
        >
          <Download />
          <span>
            {busy === key ? 'Preparando…' : title}
            <small>{detail}</small>
          </span>
        </button>
      ))}
      {problem && <p role="alert">{problem}</p>}
      <button disabled={!!busy} onClick={() => {
        setProblem('');
        setParts([]);
        try {
          setParts(splitPortableCopy(serializeDeck(e.doc), true));
        } catch (error) {
          setProblem(error instanceof DeckLimitError ? error.message : 'No se pudo dividir el diseño. El original sigue guardado.');
        }
      }}>
        <Download />
        Preparar .maisua por partes
      </button>
      {parts.map(({filename, contents}, i) => (
        <button key={filename} onClick={() => download(new Blob([contents], { type: 'application/json' }), filename)}>
          Descargar parte {i + 1} de {parts.length}
        </button>
      ))}
      <button onClick={() => window.print()}>
        <Printer />
        Imprimir
      </button>
      <p>
        Los diseños se guardan en este navegador. Para cambiar de dispositivo, abre tu archivo .maisua
        desde Diseños.
      </p>
    </>
  );
}
export function Tools({ ed: e }: { ed: Editor }) {
  const { w, h } = e.dim;
  switch (e.panel) {
    case 'Plantillas':
      return <Templates ed={e} />;
    case 'Texto':
      return (
        <>
          {(
            [
              ['Añadir un título', 0.102, true],
              ['Subtítulo', 0.066, true],
              ['Cuerpo de texto', 0.042, false],
            ] as const
          ).map(([t, k, bold]) => (
            <button
              key={t}
              style={{ fontWeight: bold ? 750 : 450, fontSize: k * 8 + 0.61 + 'rem' }}
              onClick={() => {
                const height = Math.min(w, h) * k * 1.6;
                const item = words(
                  t,
                  w * 0.1,
                  (h - height) / 2,
                  w * 0.8,
                  height,
                  Math.min(w, h) * k,
                  inkFor(e.art.background),
                  { bold, align: 'center' },
                );
                e.insert([item]);
                e.edit(item.id);
              }}
            >
              {t}
            </button>
          ))}
          <p>
            Haz doble clic o toca dos veces para escribir directamente. Arrastra una esquina para cambiar
            el tamaño.
          </p>
          <h4>Composiciones</h4>
          {(
            [
              ['Una idea clave', '#182850', '#fff1bb', 'book'],
              ['DATO CURIOSO', '#ffce46', '#122859', 'mono'],
              ['En mis palabras', '#0b6157', '#ffffff', 'display'],
            ] as const
          ).map(([label, bg, fg, font]) => (
            <button
              style={{ background: bg, color: fg }}
              key={label}
              onClick={() => {
                const group = uid();
                e.insert([
                  layer('rect', w * 0.1, h * 0.39, w * 0.8, h * 0.22, bg, { radius: 26, group }),
                  words(label, w * 0.13, h * 0.456, w * 0.74, h * 0.11, Math.min(w, h) * 0.075, fg, {
                    font,
                    align: 'center',
                    bold: true,
                    group,
                  }),
                ]);
              }}
            >
              {label}
            </button>
          ))}
        </>
      );
    case 'Elementos':
      return <Elements ed={e} />;
    case 'Imágenes':
      return <Images ed={e} />;
    case 'Dibujo':
      return (
        <>
          <Swatches name="Tinta" value={e.ink} set={e.setInk} />
          <Range name="Grosor" value={e.weight} min={1} max={64} set={e.setWeight} />
          <button
            className="accept"
            onClick={() => {
              e.closeSmall();
              e.setDraw(true);
            }}
          >
            Dibujar sobre el lienzo
          </button>
          <p>Puedes mover, girar y editar cada trazo cuando termines.</p>
        </>
      );
    case 'Mis cosas':
      return <Materials ed={e} />;
    case 'Capas':
      return <LayerList ed={e} />;
    case 'Ajustes':
      return <Settings ed={e} />;
    case 'Notas':
      return <Notes ed={e} />;
    case 'Descargar':
      return <DownloadMenu ed={e} />;
    case 'Diseño':
      return (
        <>
          <label>
            Nombre del archivo
            <input
              value={e.doc.title}
              onChange={(ev) => e.change({ title: ev.target.value }, e.index, 'name')}
            />
          </label>
          <label>
            Materia
            <SubjectPicker value={e.doc.subject} change={(subject) => e.change({ subject })} />
          </label>
          <label>
            Formato de todas las páginas
            <select value={e.doc.format} onChange={(ev) => e.format(ev.target.value as Format)}>
              {Object.entries(formats).map(([key, f]) => (
                <option key={key} value={key}>
                  {f.name} · {f.detail}
                </option>
              ))}
            </select>
          </label>
          <label>
            Transición al presentar en Maisua
            <select
              value={e.doc.transition ?? 'none'}
              onChange={(ev) => e.change({ transition: ev.target.value as Design['transition'] })}
            >
              <option value="none">Sin transición</option>
              <option value="fade">Fundido</option>
              <option value="slide">Deslizar</option>
              <option value="rise">Aparecer desde abajo</option>
            </select>
          </label>
          <Swatches
            name="Fondo de página"
            value={e.art.background}
            set={(background) => e.updatePage({ ...e.art, background }, 'background')}
          />
          <button
            onClick={() =>
              e.change({
                slides: e.doc.slides.map((s) => ({
                  ...s,
                  art: { ...s.art, background: e.art.background },
                })),
              })
            }
          >
            Aplicar fondo a todas
          </button>
          <h4>Paletas de color</h4>
          {[
            '#143152 #ffcf47 #fff3da',
            '#134f4b #e5ffa2 #fffef2',
            '#47194b #ff8473 #f9dbff',
            '#261442 #52e4bf #ece4ff',
          ].map((p, i) => (
            <button
              key={p}
              aria-label={'Aplicar paleta ' + (i + 1)}
              onClick={() => {
                const [fg, accent, bg] = p.split(' ');
                e.updatePage({
                  background: bg,
                  layers: e.layers.map((l, j) =>
                    l.locked || l.kind === 'image'
                      ? l
                      : { ...l, fill: l.kind === 'text' || j % 2 ? fg : accent },
                  ),
                });
              }}
            >
              {p.split(' ').map((c) => (
                <i style={{ background: c, flex: 1, height: '1.5rem' }} key={c} />
              ))}
            </button>
          ))}
        </>
      );
    case 'Ayuda':
      return (
        <>
          <h4>Editar en el lienzo</h4>
          <p>
            Toca un objeto y pulsa Editar. También puedes tocar dos veces el texto. Mueve las esquinas
            para cambiar la escala y los lados para cambiar el encuadre.
          </p>
          <h4>Seleccionar y organizar</h4>
          <p>
            Activa Selección múltiple para tocar varios objetos. También puedes arrastrar desde un hueco,
            o pulsar Mayús y hacer clic. Capas te permite acceder a elementos ocultos tras otros.
          </p>
          <h4>Atajos</h4>
          <p>
            Usa Ctrl o ⌘ junto con Z para deshacer, Mayús Z para rehacer, D para duplicar, G para
            agrupar, C y V para copiar y pegar. Las flechas desplazan la selección. Con Mayús avanzas de
            diez en diez.
          </p>
          <h4>Acercar y desplazar</h4>
          <p>
            Separa dos dedos para ampliar o usa el zoom y activa la mano para recorrer el lienzo. Pulsa
            Ajustar para volver a ver toda la página.
          </p>
        </>
      );
  }
  return null;
}
