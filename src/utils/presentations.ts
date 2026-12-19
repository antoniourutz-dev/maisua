import { formats, readArt, uid, type Art, type Format } from '../design/model';
export { uid } from '../design/model';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type { CustomMindMap } from '../types/studio';

export const themes = {
  bosque: { label: 'Bosque', ink: '#103c36', paper: '#edf7ef', accent: '#f4ba4e' },
  costa: { label: 'Cantábrico', ink: '#152d53', paper: '#e6f4ff', accent: '#53c5ce' },
  tierra: { label: 'Arcilla', ink: '#642e27', paper: '#fff4e8', accent: '#f19662' },
  noche: { label: 'Nocturno', ink: '#eaeaff', paper: '#201e42', accent: '#9587fa' },
};
export type Theme = keyof typeof themes;
export const layouts = {
  cover: 'Portada',
  text: 'Contenido',
  list: 'Puntos clave',
  image: 'Imagen y texto',
  closing: 'Cierre',
};
export type Layout = keyof typeof layouts;
export interface Slide {
  art?: Art;
  id: string;
  layout: Layout;
  title: string;
  body: string;
  notes: string;
  image?: string;
  alt?: string;
}
export interface Deck {
  format?: Format;
  favorite?: boolean;
  transition?: 'none' | 'fade' | 'slide' | 'rise';
  id: string;
  title: string;
  subject: SubjectId;
  slides: Slide[];
  theme: Theme;
  updated: number;
  source?: string;
}
export function slide(layout: Layout = 'text', title = '', body = '', notes = ''): Slide {
  return { id: uid(), layout, title, body, notes };
}
export function deck(title: string, subject: SubjectId, slides: Slide[], source?: string): Deck {
  return { id: uid(), title, subject, slides, theme: 'bosque', updated: Date.now(), source };
}
export const templates = {
  blank: { label: 'En blanco', detail: 'Empieza con una portada.', titles: [] },
  talk: {
    label: 'Exposición oral',
    detail: 'Abre con una pregunta y defiende tu idea.',
    titles: ['La pregunta', 'Mi idea principal', 'Un ejemplo', '¿Qué hemos aprendido?', 'Fuentes'],
  },
  lab: {
    label: 'Investigación',
    detail: 'De la hipótesis a las conclusiones.',
    titles: [
      'Pregunta e hipótesis',
      'Método y materiales',
      'Datos y observaciones',
      'Conclusiones y límites',
      'Fuentes',
    ],
  },
  story: {
    label: 'Historia ilustrada',
    detail: 'Narra un conflicto y su desenlace.',
    titles: ['El escenario', 'El conflicto', 'El giro', 'El desenlace', 'Créditos'],
  },
};
export function fromTemplate(kind: keyof typeof templates, subject: SubjectId) {
  const t = templates[kind];
  const title = kind === 'blank' ? 'Sin título' : t.label;
  return deck(title, subject, [
    slide('cover', kind === 'blank' ? '' : title),
    ...t.titles.map((v, i) =>
      slide(i === 3 ? 'closing' : i === 4 ? 'list' : kind === 'story' ? 'image' : 'text', v),
    ),
  ]);
}
// Preserve the full source material, splitting on word boundaries for readability.
export function chunks(text: string, limit = 210) {
  let s = text.trim(),
    out: string[] = [];
  while (s) {
    const window = Array.from(s).slice(0, limit).join('');
    const boundary = window.lastIndexOf(' ');
    const n = s.length > window.length && boundary > limit * 0.55 ? boundary : window.length;
    out.push(s.slice(0, n).trim());
    s = s.slice(n).trimStart();
  }
  return out;
}
export function fromText(title: string, subject: SubjectId, text: string, source?: string, eu = false) {
  const pieces = chunks(text)
    .flatMap((t) =>
      t.split('\n').reduce<string[]>((a, line, i) => {
        const j = Math.floor(i / 6);
        a[j] = i % 6 ? a[j] + '\n' + line : line;
        return a;
      }, []),
    )
    .filter((t) => t.trim());
  return deck(
    title,
    subject,
    [
      slide('cover', title),
      ...(pieces.length ? pieces : ['']).map((body, i) =>
        slide(
          'text',
          (eu ? 'Ideia nagusia' : 'Idea principal') + (pieces.length > 1 ? ' · ' + (i + 1) : ''),
          body,
        ),
      ),
      slide('closing', eu ? 'Zer ikasi dut?' : '¿Qué he aprendido?'),
      slide('list', eu ? 'Iturriak' : 'Fuentes'),
    ],
    source,
  );
}
export function fromMap(m: CustomMindMap) {
  return deck(
    m.title || m.centerTopic || 'Esquema',
    m.subjectId,
    [
      slide('cover', m.centerTopic || m.title),
      ...m.branches.flatMap((b) => {
        const parts = chunks(b.items.join('\n'));
        return (parts.length ? parts : ['']).map((body) => slide('list', b.title, body));
      }),
    ],
    'map:' + m.id,
  );
}
export function move<T>(items: T[], from: number, to: number) {
  if (from < 0 || to < 0 || from >= items.length || to >= items.length || from === to) return items;
  const copy = [...items];
  copy.splice(to, 0, copy.splice(from, 1)[0]);
  return copy;
}
export const bodyText = (s: Slide) =>
  s.layout === 'list'
    ? s.body
        .split('\n')
        .filter(Boolean)
        .map((t) => '• ' + t)
        .join('\n')
    : s.body;
export const cover = (s: Slide) => s.layout === 'cover' || s.layout === 'closing';
export const colors = (t: Theme, s: Slide) => {
  const { paper, ink, accent } = themes[t];
  return { background: cover(s) ? ink : paper, color: cover(s) ? paper : ink, accent };
};
export function checkSlides(d: Deck) {
  return d.slides
    .map((s, i) => ({
      index: i,
      advice: !s.title.trim()
        ? 'Añade un título que anuncie la idea.'
        : s.layout === 'image' && !s.image
          ? 'Añade una imagen o cambia la composición.'
          : !cover(s) && !s.body.trim() && !s.image
            ? 'Describe la idea con tus palabras.'
            : s.image && !s.alt?.trim()
              ? 'Describe la imagen para quien no pueda verla.'
              : s.body.length > (s.image ? 125 : 250) ||
                  s.body.split('\n').length > 6 ||
                  s.title.length > 85
                ? 'Divide el contenido en dos diapositivas.'
                : '',
    }))
    .filter((v) => v.advice);
}
export function fontScale(s: Slide) {
  const w = s.image || s.layout === 'image' ? 0.55 : 1;
  const title = Math.min(
    cover(s) ? 6.2 : 4.7,
    Math.max(2, Math.sqrt((1850 * w) / Math.max(1, s.title.length))),
  );
  const lines = s.body.split('\n').reduce((n, t) => n + Math.max(1, Math.ceil(t.length / (56 * w))), 0);
  const body = Math.max(1.6, Math.min(3, Math.sqrt(38 / (lines + 1)), 23 / lines));
  return { title, body };
}

// A portable copy contains only this presentation. Imported copies always get new IDs.
export function serializeDeck(d: Deck) {
  const { title, theme, subject, slides } = d;
  return JSON.stringify({
    format: d.format ? 'maisua-design-v2' : 'maisua-slides-v1',
    size: d.format,
    transition: d.transition,
    title,
    theme,
    subject,
    slides,
  });
}

const MiB = 1024 ** 2;
export const importLimits = {
  bytes: 16 * MiB,
  slides: 60,
  layers: 100,
  images: 60,
  imageChars: 4 * MiB, // approximately 3 MiB before Base64 encoding
} as const;

export class DeckLimitError extends Error {}

export function checkDeckFileSize(bytes: number) {
  if (bytes > importLimits.bytes) {
    throw new DeckLimitError('El archivo supera 16 MB. Divide el diseño en dos o reduce sus imágenes.');
  }
}

export function deserializeDeck(raw: string) {
  checkDeckFileSize(new TextEncoder().encode(raw).byteLength);
  const data = JSON.parse(raw);
  if (
    (data?.format !== 'maisua-slides-v1' &&
      (data?.format !== 'maisua-design-v2' ||
        typeof data.size !== 'string' ||
        !Object.hasOwn(formats, data.size))) ||
    (data.transition !== undefined && !['none', 'fade', 'slide', 'rise'].includes(data.transition)) ||
    typeof data.title !== 'string' ||
    !ALL_SUBJECTS_CATALOG.some((c) => c.id === data.subject) ||
    typeof data.theme !== 'string' ||
    !Object.hasOwn(themes, data.theme) ||
    !Array.isArray(data.slides) ||
    !data.slides.length
  )
    throw Error('Formato incorrecto');
  if (data.slides.length > importLimits.slides) {
    throw new DeckLimitError('La copia supera 60 diapositivas. Divide el diseño en dos.');
  }
  let imageCount = 0;
  const checkImage = (image: unknown) => {
    if (typeof image !== 'string') return;
    if (++imageCount > importLimits.images) {
      throw new DeckLimitError('La copia supera 60 imágenes. Quita algunas o divide el diseño.');
    }
    if (image.length > importLimits.imageChars) {
      throw new DeckLimitError('Una imagen ocupa más de 3 MB. Reduce su tamaño y exporta otra copia.');
    }
  };
  const slides: Slide[] = data.slides.map((s: Partial<Slide>) => {
    if (
      !s ||
      typeof s.layout !== 'string' ||
      !Object.hasOwn(layouts, s.layout) ||
      typeof s.title !== 'string' ||
      typeof s.body !== 'string' ||
      typeof s.notes !== 'string'
    )
      throw Error('Diapositiva incorrecta');
    const item = slide(s.layout, s.title, s.body, s.notes);
    if (s.art !== undefined) {
      if (Array.isArray(s.art?.layers)) {
        if (s.art.layers.length > importLimits.layers) {
          throw new DeckLimitError('Una diapositiva supera 100 capas. Simplifica esa diapositiva.');
        }
        for (const layer of s.art.layers) checkImage(layer?.src);
      }
      item.art = readArt(s.art);
    }
    if (s.image !== undefined) {
      checkImage(s.image);
      if (
        typeof s.image !== 'string' ||
        !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(s.image)
      )
        throw Error('Imagen incorrecta');
      item.image = s.image;
      item.alt = typeof s.alt === 'string' ? s.alt : '';
    }
    return item;
  });
  return {
    ...deck(data.title, data.subject, slides),
    theme: data.theme as Theme,
    format: data.format === 'maisua-design-v2' ? data.size : undefined,
    transition: data.transition,
  };
}

export const recoveryLimits = { bytes: 32 * MiB, slides: 240, parts: 16 } as const;

export function checkRecoveryFileSize(bytes: number) {
  if (bytes > recoveryLimits.bytes) {
    throw new DeckLimitError('La recuperación admite hasta 32 MB. Conserva el archivo original. Si aún tienes el diseño en el equipo de origen, descárgalo en partes desde allí.');
  }
}

// Work on a copy: only grouping changes. Each result must pass the normal importer.
export function splitPortableCopy(raw: string, fromEditor = false) {
  const byteLength = (value: string) => new TextEncoder().encode(value).byteLength;
  if (!fromEditor) checkRecoveryFileSize(byteLength(raw));
  const data = JSON.parse(raw);
  if (!Array.isArray(data?.slides) || data.slides.length === 0) throw Error('Formato incorrecto');
  if (data.slides.length > recoveryLimits.slides && !fromEditor) {
    throw new DeckLimitError('La recuperación admite hasta 240 diapositivas. Conserva la copia original y divide el diseño en el equipo de origen si aún lo tienes allí.');
  }
  const header = (index: number) => ({
    format: data.format,
    size: data.size,
    transition: data.transition,
    title: typeof data.title === 'string' ? data.title + ' · Parte ' + index : data.title,
    theme: data.theme,
    subject: data.subject,
  });
  const result: { filename: string; contents: string }[] = [];
  let pages: Slide[] = [];
  let contentBytes = 0;
  let images = 0;
  function flush() {
    if (!pages.length) return;
    if (result.length >= recoveryLimits.parts) {
      throw new DeckLimitError('Hacen falta más de 16 partes. Conserva el original y divide el diseño antes de exportarlo.');
    }
    const index = result.length + 1;
    const contents = JSON.stringify({ ...header(index), slides: pages });
    deserializeDeck(contents);
    const safeTitle = (data.title.trim() || 'Maisua').replace(/[\\/:*?"<>|]/g, '-').slice(0, 100);
    result.push({ filename: safeTitle + '-parte-' + index + '.maisua', contents });
    pages = [];
    contentBytes = 0;
    images = 0;
  }
  for (const rawPage of data.slides) {
    const page = rawPage as Slide;
    const bytes = byteLength(JSON.stringify(page));
    const pageImages = Number(typeof page?.image === 'string') +
      (Array.isArray(page?.art?.layers) ? page.art.layers.filter((layer) => typeof layer?.src === 'string').length : 0);
    const overhead = () => byteLength(JSON.stringify({ ...header(result.length + 1), slides: [] }));
    if (pages.length && (pages.length === importLimits.slides ||
      images + pageImages > importLimits.images ||
      overhead() + contentBytes + 1 + bytes > importLimits.bytes)) flush();
    if (overhead() + bytes > importLimits.bytes) {
      throw new DeckLimitError('Una diapositiva no cabe en una parte. Conserva el original y reduce sus imágenes en el equipo de origen.');
    }
    contentBytes += bytes + Number(pages.length > 0);
    images += pageImages;
    pages.push(page);
  }
  flush();
  return result;
}

export function divide(s: Slide) {
  const parts = chunks(s.body, s.image ? 110 : 180).flatMap((part) => {
    const lines = part.split('\n'),
      out: string[] = [];
    while (lines.length) out.push(lines.splice(0, 5).join('\n'));
    return out;
  });
  if (parts.length < 2) return [s];
  return parts.map((body, i) =>
    i ? slide(s.layout === 'list' ? 'list' : 'text', s.title + ' · ' + (i + 1), body) : { ...s, body },
  );
}
