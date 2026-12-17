// Coordinates live in document space. The editor, thumbnails and exports share these dimensions.
export const formats = {
  wide: { name: 'Presentación', detail: '16:9', w: 1200, h: 675 },
  print: { name: 'Cartel A4', detail: '210 × 297 mm', w: 840, h: 1188 },
  square: { name: 'Cuadrado', detail: '1:1', w: 1000, h: 1000 },
  tall: { name: 'Historia', detail: '9:16', w: 675, h: 1200 },
  info: { name: 'Infografía', detail: '1:2', w: 800, h: 1600 },
};
export type Format = keyof typeof formats;
export const shapes = {
  rect: 'Rectángulo',
  oval: 'Elipse',
  triangle: 'Triángulo',
  star: 'Estrella',
  arrow: 'Flecha',
  line: 'Línea',
  diamond: 'Rombo',
  bubble: 'Bocadillo',
  hex: 'Hexágono',
  heart: 'Corazón',
  arch: 'Arco',
  wave: 'Onda',
};
export const fonts = {
  sans: 'Arial',
  book: 'Georgia',
  mono: 'Courier New',
  round: 'Verdana',
  display: 'Trebuchet MS',
  serif: 'Times New Roman',
};
export const uid = () =>
  globalThis.crypto?.randomUUID?.() ?? Date.now() + '-' + Math.random().toString(36).slice(2);
export type Kind = keyof typeof shapes | 'text' | 'image' | 'pen' | 'chart';
export type Box = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };
export type Layer = Box & {
  id: string;
  kind: Kind;
  fill: string;
  angle: number;
  opacity: number;
  locked?: boolean;
  hidden?: boolean;
  group?: string;
  stroke?: string;
  weight?: number;
  radius?: number;
  text?: string;
  font?: keyof typeof fonts;
  size?: number;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  align?: 'left' | 'center' | 'right';
  leading?: number;
  src?: string;
  ratio?: number;
  alt?: string;
  fit?: 'cover' | 'contain';
  focusX?: number;
  focusY?: number;
  zoom?: number;
  brightness?: number;
  saturation?: number;
  flip?: boolean;
  path?: Point[];
  bars?: { name: string; value: number }[];
  chart?: 'columns' | 'ring' | 'curve';
};
export type Art = { background: string; layers: Layer[] };
export const frame = (f?: Format) => formats[f ?? 'wide'];
export const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
export function layer(
  kind: Kind,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  props: Partial<Layer> = {},
): Layer {
  return { kind, x, y, w, h, fill, angle: 0, opacity: 1, ...props, id: uid() };
}
export const words = (
  text: string,
  x: number,
  y: number,
  w: number,
  h: number,
  size: number,
  fill: string,
  extra: Partial<Layer> = {},
) =>
  layer('text', x, y, w, h, fill, { text, size, font: 'sans', align: 'left', leading: 1.13, ...extra });
export function cloneLayers(items: Layer[], offset = 0) {
  const groups = new Map<string, string>();
  return items.map((l) => {
    if (l.group && !groups.has(l.group)) groups.set(l.group, uid());
    return {
      ...l,
      x: l.x + offset,
      y: l.y + offset,
      id: uid(),
      group: l.group ? groups.get(l.group) : undefined,
    };
  });
}
export const radians = (angle: number) => (angle * Math.PI) / 180;
export function bounds(items: Box[]): Box {
  const x = Math.min(...items.map((l) => l.x)),
    y = Math.min(...items.map((l) => l.y));
  return {
    x,
    y,
    w: Math.max(...items.map((l) => l.x + l.w)) - x,
    h: Math.max(...items.map((l) => l.y + l.h)) - y,
  };
}
export function outer(l: Layer): Box {
  const a = radians(l.angle),
    c = Math.abs(Math.cos(a)),
    s = Math.abs(Math.sin(a));
  const w = l.w * c + l.h * s,
    h = l.h * c + l.w * s;
  return { x: l.x + (l.w - w) / 2, y: l.y + (l.h - h) / 2, w, h };
}
export function remap(l: Layer, old: Box, next: Box): Layer {
  const sx = next.w / old.w,
    sy = next.h / old.h;
  return {
    ...l,
    x: next.x + (l.x - old.x) * sx,
    y: next.y + (l.y - old.y) * sy,
    w: l.w * sx,
    h: l.h * sy,
    size: l.size ? clamp(l.size * Math.min(sx, sy), 5, 480) : undefined,
    radius: l.radius && l.radius * Math.min(sx, sy),
    weight: l.weight && l.weight * Math.min(sx, sy),
  };
}
export function fitArt(art: Art, from: Format, to: Format): Art {
  if (from === to) return art;
  const a = frame(from),
    b = frame(to),
    k = Math.min(b.w / a.w, b.h / a.h);
  return {
    ...art,
    layers: art.layers.map((l) => {
      if (l.x === 0 && l.y === 0 && l.w === a.w && l.h === a.h && ['rect', 'image'].includes(l.kind))
        return { ...l, w: b.w, h: b.h };
      return remap(
        l,
        { x: 0, y: 0, ...a },
        { x: (b.w - a.w * k) / 2, y: (b.h - a.h * k) / 2, w: a.w * k, h: a.h * k },
      );
    }),
  };
}
export function snapAxis(moving: number[], targets: number[], distance: number) {
  let delta = 0,
    guide: number | undefined;
  for (const to of targets)
    for (const from of moving) {
      if (Math.abs(to - from) < distance) {
        distance = Math.abs(to - from);
        guide = to;
        delta = to - from;
      }
    }
  return { delta, guide };
}
// Resize around the stationary opposite corner, including on rotated objects.
export function resize(
  box: Box,
  angle: number,
  corner: string,
  dx: number,
  dy: number,
  ratio: boolean,
): Box {
  const a = radians(angle),
    c = Math.cos(a),
    s = Math.sin(a);
  const sx = corner.includes('w') ? -1 : corner.includes('e') ? 1 : 0;
  const sy = corner.includes('n') ? -1 : corner.includes('s') ? 1 : 0;
  let w = Math.max(8, box.w + sx * (dx * c + dy * s)),
    h = Math.max(8, box.h + sy * (dy * c - dx * s));
  if (ratio) {
    const k = Math.max(
      8 / box.w,
      8 / box.h,
      Math.abs(w / box.w - 1) > Math.abs(h / box.h - 1) ? w / box.w : h / box.h,
    );
    w = box.w * k;
    h = box.h * k;
  }
  const x = ((w - box.w) * sx) / 2,
    y = ((h - box.h) * sy) / 2;
  return {
    x: box.x + (box.w - w) / 2 + x * c - y * s,
    y: box.y + (box.h - h) / 2 + x * s + y * c,
    w,
    h,
  };
}
export const media = {
  costa: ['euskadi_languages_art_1797490318040', 'Faro en la costa'],
  montes: ['natur_zientziak_art_1797491711975', 'Paisaje y naturaleza'],
  bosque: ['lesson_rock_cycle_ecosystems_1797502600885', 'Ecosistemas'],
  biologia: ['lesson_cell_anatomy_1797501710203', 'La célula'],
  historia: ['lesson_ancient_world_euskadi_1797502604830', 'Mundo antiguo'],
  arte: ['plastica_visual_art_1797494208654', 'Pintura y dibujo'],
  planos: ['math_geometry_art_1797491712160', 'Geometría'],
  mapas: ['geografia_historia_art_1797494204875', 'Geografía'],
  musica: ['musica_art_1797494207785', 'Música'],
  ciencia: ['science_lab_art_1797491712962', 'Laboratorio'],
  inventos: ['tecnologia_digital_art_1797494211249', 'Tecnología'],
  lectura: ['literature_magic_art_1797490320684', 'Literatura'],
  prensa: ['communication_media_art_1797490319559', 'Comunicación'],
  deporte: ['educacion_fisica_art_1797494209013', 'Deporte'],
  idiomas: ['english_world_art_1797491714597', 'Inglés'],
  paris: ['french_paris_art_1797491712253', 'París'],
  prehistoria: ['lesson_prehistory_euskadi_1797501711867', 'Prehistoria'],
  instrumentos: ['lesson_basque_instruments_1797501713699', 'Instrumentos vascos'],
  taller: ['studio_creative_banner_1797509960150', 'Mesa de estudio'],
  buho: ['studio_owl_mascot_1797509960768', 'Búho'],
} as const;
export type MediaKey = keyof typeof media;
export function source(src: string) {
  return Object.hasOwn(media, src) ? '/src/assets/images/' + media[src as MediaKey][0] + '.jpg' : src;
}
export function imageLayer(key: MediaKey, x: number, y: number, w: number, h: number, radius = 0) {
  return layer('image', x, y, w, h, '#ffffff', { src: key, alt: media[key][1], fit: 'cover', radius });
}
export function series(text: string) {
  return text
    .split('\n')
    .map((line) => {
      const [label, num, extra] = line.split(';');
      return {
        name: label.trim().slice(0, 30),
        value: extra === undefined && num?.trim() ? Number(num.trim().replace(',', '.')) : NaN,
      };
    })
    .filter((t) => t.name && Number.isFinite(t.value) && t.value >= 0 && t.value <= 1e9)
    .slice(0, 10);
}
const color = (v: unknown) => typeof v === 'string' && /^#[a-f0-9]{6}$/i.test(v);
export function readArt(art: Art): Art {
  if (!art || !color(art.background) || !Array.isArray(art.layers)) throw Error('Lienzo incorrecto');
  const layers = art.layers.map((l: Layer) => {
    if (
      !l ||
      typeof l.kind !== 'string' ||
      (!Object.hasOwn(shapes, l.kind) && !['pen', 'chart', 'text', 'image'].includes(l.kind)) ||
      !color(l.fill) ||
      (l.stroke !== undefined && !color(l.stroke)) ||
      ![l.x, l.y, l.w, l.h, l.angle, l.opacity].every(
        (n) => Number.isFinite(n) && Math.abs(n) < 100000,
      ) ||
      l.w <= 0 ||
      l.h <= 0 ||
      l.opacity < 0 ||
      l.opacity > 1
    )
      throw Error('Elemento incorrecto');
    for (const key of [
      'weight',
      'radius',
      'size',
      'leading',
      'zoom',
      'brightness',
      'saturation',
      'focusX',
      'focusY',
    ] as const) {
      const val = l[key];
      if (val !== undefined && (!Number.isFinite(val) || val < 0 || val > 10000))
        throw Error('Medida incorrecta');
    }
    if (
      (l.align !== undefined && !['center', 'left', 'right'].includes(l.align)) ||
      (l.fit !== undefined && !['cover', 'contain'].includes(l.fit)) ||
      (l.chart !== undefined && !['columns', 'ring', 'curve'].includes(l.chart)) ||
      (l.ratio !== undefined && (!Number.isFinite(l.ratio) || l.ratio <= 0)) ||
      (l.font !== undefined && (typeof l.font !== 'string' || !Object.hasOwn(fonts, l.font))) ||
      (l.text !== undefined && typeof l.text !== 'string') ||
      (l.alt !== undefined && typeof l.alt !== 'string') ||
      (l.group !== undefined && typeof l.group !== 'string')
    )
      throw Error('Estilo incorrecto');
    if (
      l.kind === 'image' &&
      (typeof l.src !== 'string' ||
        (!Object.hasOwn(media, l.src) &&
          !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(l.src)))
    )
      throw Error('Imagen incorrecta');
    if (
      l.kind === 'pen' &&
      (!Array.isArray(l.path) ||
        !l.path.length ||
        !l.path.every(
          (p) =>
            Number.isFinite(p.x) && Number.isFinite(p.y) && p.x >= 0 && p.x <= 1 && p.y >= 0 && p.y <= 1,
        ))
    )
      throw Error('Trazo incorrecto');
    if (
      l.kind === 'chart' &&
      (!Array.isArray(l.bars) ||
        !l.bars.length ||
        l.bars.length > 10 ||
        !l.bars.every(
          (b) =>
            typeof b.name === 'string' && Number.isFinite(b.value) && b.value >= 0 && b.value <= 1e9,
        ))
    )
      throw Error('Gráfico incorrecto');
    return l;
  });
  return { background: art.background, layers: cloneLayers(layers) };
}

export function inkFor(color: string) {
  const linear = [1, 3, 5]
    .map((i) => parseInt(color.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722 > 0.23 ? '#102b39' : '#ffffff';
}
export function crop(item: Layer, ratio: number) {
  const { w, h } = item,
    zoom = item.zoom ?? 1;
  const width = zoom * (item.fit === 'contain' ? Math.min(w, h * ratio) : Math.max(w, h * ratio)),
    height = width / ratio;
  return {
    width,
    height,
    x: ((w - width) * (item.focusX ?? 50)) / 100,
    y: ((h - height) * (item.focusY ?? 50)) / 100,
  };
}
