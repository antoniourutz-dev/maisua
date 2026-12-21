import { useCourseWorkshop } from './WorkshopContext';
import { useState } from 'react';
import {
  Copy,
  FileUp,
  Heart,
  Plus,
  Search,
  Trash2,
  ArrowRight,
  Monitor,
  FileText,
  Square,
  Smartphone,
  ChartNoAxesCombined,
} from 'lucide-react';
import { SubjectPicker } from '../design/SubjectPicker';
import type { SubjectId } from '../types/subjects';
import { checkDeckFileSize, checkRecoveryFileSize, DeckLimitError, deserializeDeck, splitPortableCopy } from '../utils/presentations';
import { download } from '../design/export';
import { Artwork } from '../design/Artwork';
import { blank, collection, prepare, useTemplate, type Design } from '../design/templates';
import { formats, frame, type Format } from '../design/model';

const choices = Object.keys(formats) as Format[];
const icons = {
  wide: Monitor,
  print: FileText,
  square: Square,
  tall: Smartphone,
  info: ChartNoAxesCombined,
};
export function NewFormats({ subject }: { subject?: SubjectId }) {
  const { present, state, lessonById } = useCourseWorkshop();
  return (
    <div className="new-formats">
      {choices.map((f) => {
        const Icon = icons[f];
        return (
          <button
            key={f}
            onClick={() =>
              present(blank(f, subject ?? lessonById.get(state.recent[0])?.subject ?? 'lengua'))
            }
          >
            <i>
              <Icon />
            </i>
            <span>
              {formats[f].name}
              <small>{formats[f].detail}</small>
            </span>
            <Plus />
          </button>
        );
      })}
    </div>
  );
}
function Preview({ d }: { d: Design }) {
  return (
    <div className="preview-design">
      <Artwork art={d.slides[0].art} {...frame(d.format)} />
    </div>
  );
}
export function Gallery({ subject, mini = false }: { subject?: SubjectId; mini?: boolean }) {
  const { present, go, state, lessonById } = useCourseWorkshop();
  const [format, filter] = useState<Format | ''>('');
  const list = mini
    ? [collection[0], collection[5], collection[7], collection[11]]
    : collection.filter((d) => !format || d.format === format);
  return (
    <section className="design-block">
      <div className="section-title">
        <h2>{mini ? 'Ideas para empezar' : 'Plantillas editables'}</h2>
        {mini ? (
          <button className="link" onClick={() => go({ type: 'studio', tab: 'presentaciones' })}>
            Ver todas <ArrowRight />
          </button>
        ) : (
          <select
            className="field"
            aria-label="Filtrar plantillas"
            value={format}
            onChange={(e) => filter(e.target.value as Format)}
          >
            <option value="">Todos los formatos</option>
            {choices.map((f) => (
              <option key={f} value={f}>
                {formats[f].name}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="templates">
        {list.map((d) => (
          <button
            key={d.id}
            onClick={() =>
              present(useTemplate(d, subject ?? lessonById.get(state.recent[0])?.subject ?? 'lengua'))
            }
          >
            <Preview d={d} />
            <strong>{d.title}</strong>
            <span>
              {frame(d.format).name} ·{' '}
              {d.slides.length === 1 ? '1 página' : d.slides.length + ' páginas'}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
export function DeckShelf({ max }: { max?: number }) {
  const { library, go, present, updateStudio, metaFor } = useCourseWorkshop();
  const [q, query] = useState(''),
    [fav, filter] = useState(false);
  const docs = library.decks
    .filter(
      (d) =>
        (!fav || d.favorite) &&
        [d.title, metaFor(d.subject).shortTitle, ...d.slides.map((s) => s.title + ' ' + s.body)]
          .join(' ')
          .toLowerCase()
          .includes(q.toLowerCase().trim()),
    )
    .slice(0, max);
  return (
    <>
      {!max && (
        <div className="design-search">
          <Search />
          <input
            placeholder="Buscar por título, materia o texto"
            aria-label="Buscar diseños"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <button className="secondary" aria-pressed={fav} onClick={() => filter(!fav)}>
            <Heart fill={fav ? 'currentColor' : 'none'} /> Favoritos
          </button>
        </div>
      )}
      {!docs.length && <p>No hay diseños con ese filtro.</p>}
      <div className="deck-shelf">
        {docs.map((d) => (
          <article key={d.id}>
            <button
              className="deck-cover"
              onClick={() => go({ type: 'studio', tab: 'presentaciones', id: d.id })}
            >
              <Preview d={prepare(d)} />
              <strong>{d.title || 'Sin título'}</strong>
              <span>
                {metaFor(d.subject).shortTitle} · {frame(d.format).name}
              </span>
            </button>
            <div className="actions">
              <span>{new Date(d.updated).toLocaleDateString('es-ES')}</span>
              <button
                aria-label="Favorito"
                aria-pressed={!!d.favorite}
                onClick={() => library.save({ ...d, favorite: !d.favorite })}
              >
                <Heart fill={d.favorite ? 'currentColor' : 'none'} />
              </button>
              <button
                aria-label="Duplicar diseño"
                onClick={() =>
                  present({
                    ...useTemplate(prepare(d), d.subject),
                    title: d.title + ' · Copia',
                    favorite: false,
                  })
                }
              >
                <Copy />
              </button>
              <button
                aria-label="Eliminar diseño"
                onClick={() => {
                  if (!confirm('¿Eliminar «' + d.title + '» y sus ensayos de la agenda?')) return;
                  library.remove(d.id);
                  updateStudio((s) => ({ ...s, tasks: s.tasks.filter((t) => t.deckId !== d.id) }));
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
export function Presentations({ id }: { id?: string }) {
  const { library, present, go, state, lessonById } = useCourseWorkshop();
  const [subject, setSubject] = useState<SubjectId>(
    lessonById.get(state.recent[0])?.subject ?? 'lengua',
  );
  const [warning, warn] = useState('');
  const [recovery, setRecovery] = useState<ReturnType<typeof splitPortableCopy>>([]);
  if (id)
    return (
      <div className="sheet">
        {library.ready ? 'No se encuentra el diseño.' : 'Abriendo…'}{' '}
        <button className="link" onClick={() => go({ type: 'studio', tab: 'presentaciones' })}>
          Ver diseños
        </button>
      </div>
    );
  return (
    <>
      <div className="section-title">
        <h2>Crear un diseño</h2>
        <div className="actions">
          <SubjectPicker value={subject} change={setSubject} />
          <label className="attach">
            <FileUp />
            Abrir archivo .maisua
            <input
              type="file"
              accept=".maisua,application/json"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                warn('');
                setRecovery([]);
                try {
                  checkDeckFileSize(f.size);
                  const d = deserializeDeck(await f.text());
                  for (const s of d.slides)
                    for (const url of [s.image, ...(s.art?.layers.map((l) => l.src) ?? [])]) {
                      if (!url?.startsWith('data:')) continue;
                      const img = new Image();
                      img.src = url;
                      await img.decode();
                    }
                  present(d);
                } catch (error) {
                  warn(
                    error instanceof DeckLimitError ? error.message + ' Si es una copia antigua, prueba a recuperarla en partes.' :
                      'No se pudo leer el archivo. Elige una copia .maisua descargada desde el editor.',
                  );
                }
              }}
            />
          </label>
          <label className="attach">
            Recuperar copia antigua en partes
            <input type="file" accept=".maisua,application/json" onChange={async (event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (!file) return;
              warn('');
              setRecovery([]);
              try {
                checkRecoveryFileSize(file.size);
                setRecovery(splitPortableCopy(await file.text()));
              } catch (error) {
                warn(error instanceof DeckLimitError ? error.message : 'No se pudo recuperar el archivo. No se ha modificado la copia original ni tu biblioteca.');
              }
            }} />
          </label>
        </div>
      </div>
      {recovery.length > 0 && (
        <section className="panel stack">
          <p role="status">Copia dividida en {recovery.length} partes. Descarga cada parte y ábrela con «Abrir archivo .maisua». No se ha tocado el original.</p>
          {recovery.map(({filename, contents}, i) => (
            <button key={filename} className="link" onClick={() => download(new Blob([contents], {type:'application/json'}), filename)}>
              Descargar parte {i + 1} de {recovery.length}
            </button>
          ))}
        </section>
      )}
      {warning && <p role="alert">{warning}</p>}
      <NewFormats subject={subject} />
      {library.decks.length > 0 && (
        <section className="design-block">
          <h2>Mis diseños</h2>
          <DeckShelf />
        </section>
      )}
      <Gallery subject={subject} />
      <footer>
        Todo se guarda en este navegador. Descarga una copia .maisua para editar en otro dispositivo.
      </footer>
    </>
  );
}
