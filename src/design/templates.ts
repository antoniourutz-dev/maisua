import { deck, slide, bodyText, colors, cover, type Slide, type Deck } from '../utils/presentations';
import type { SubjectId } from '../types/subjects';
import {
  layer as shape,
  words as text,
  imageLayer as photo,
  frame,
  fitArt,
  uid,
  cloneLayers,
  type Format,
  type MediaKey,
  type Art,
  type Layer,
} from './model';

export type Page = Slide & { art: Art };
export type Design = Omit<Deck, 'slides' | 'format'> & { slides: Page[]; format: Format };
const bold = { bold: true },
  center = { align: 'center', bold: true } as const;
const art = (background: string, ...layers: Layer[]): Art => ({ background, layers });
export function page(a: Art, s = slide()): Page {
  const lines = a.layers
    .filter((l) => !l.hidden && l.kind === 'text' && l.text?.trim())
    .sort((a, b) => (b.size ?? 0) - (a.size ?? 0));
  const { image, alt, ...rest } = s;
  return {
    ...rest,
    art: a,
    title: lines[0]?.text ?? '',
    body: lines
      .slice(1)
      .map((l) => l.text)
      .join('\n'),
  };
}
export function legacy(s: Slide, d: Deck): Page {
  if (s.art) return { ...s, art: s.art };
  const { background, color, accent } = colors(d.theme, s);
  const w = s.image ? 545 : 1050;
  const a = art(background, shape('rect', 72, 68, 92, 12, accent, { radius: 6 }));
  if (cover(s) && !s.image) {
    a.layers.push(
      shape('oval', 907, -245, 530, 530, accent),
      shape('star', 905, 132, 142, 142, color, { angle: 15 }),
    );
  }
  if (s.title || !s.image)
    a.layers.push(
      text(
        s.title || 'Tu título',
        72,
        cover(s) ? 210 : 112,
        w,
        cover(s) ? 200 : 130,
        cover(s) ? 82 : 60,
        color,
        bold,
      ),
    );
  if (s.body)
    a.layers.push(text(bodyText(s), 74, cover(s) ? 433 : 270, w, cover(s) ? 177 : 353, 35, color));
  if (s.image)
    a.layers.push(
      shape('image', s.title || s.body ? 645 : 80, 62, s.title || s.body ? 500 : 1040, 552, '#ffffff', {
        src: s.image,
        alt: s.alt,
        fit: 'contain',
      }),
    );
  return page(a, s);
}
export function prepare(d: Deck): Design {
  return { ...d, format: d.format ?? 'wide', slides: d.slides.map((s) => legacy(s, d)) };
}
export function copyPage(s: Page, from: Format, to = from): Page {
  return page(fitArt({ ...s.art, layers: cloneLayers(s.art.layers) }, from, to), { ...s, id: uid() });
}
export function blank(format: Format, subject: SubjectId): Design {
  return { ...deck('Sin título', subject, []), format, slides: [page(art('#ffffff'))] };
}
const navy = '#122859',
  yellow = '#ffcf47',
  white = '#ffffff',
  ink = '#18282a',
  mint = '#baffd7',
  green = '#064a43',
  ivory = '#fff4dc',
  red = '#f74c32',
  lilac = '#ddd5ff';
const tag = (t: string, y: number, c: string) =>
  text(t, 70, y, 700, 48, 25, c, { ...bold, font: 'mono' });
const body = (t: string, y: number, c: string) => text(t, 70, y, 510, 290, 36, c);
const tallText = (t: string, y: number, c: string) => text(t, 52, y, 735, 224, 97, c, bold);
const hero = (title: string, label: string, img: MediaKey, bg: string, fg: string, pop: string) =>
  art(
    bg,
    photo(img, 630, 0, 570, 675),
    tag(label, 63, fg),
    text(title, 65, 191, 560, 285, 94, fg, { ...bold, leading: 0.99 }),
    shape('line', 70, 530, 128, 9, pop),
    text('Nombre · DBH 1', 70, 568, 500, 50, 27, fg),
    shape('star', 555, 476, 166, 166, pop, { angle: 15 }),
    shape('oval', 613, 534, 50, 50, bg),
  );
const split = (title: string, story: string, img: MediaKey, bg: string, fg: string) =>
  art(
    bg,
    photo(img, 651, 64, 478, 546, 36),
    tag('02  /  CUADERNO DE CAMPO', 70, fg),
    text(title, 70, 168, 550, 163, 66, fg, bold),
    body(story, 360, fg),
  );
const steps = (title: string, lines: string[], bg: string, fg: string, pop: string) =>
  art(
    bg,
    text(title, 68, 65, 1050, 124, 75, fg, bold),
    ...lines.flatMap((line, i) => [
      shape('rect', 70 + 360 * i, 249, 333, 348, pop, { radius: 35 }),
      text('0' + (i + 1), 102 + 360 * i, 276, 268, 98, 68, bg, bold),
      text(line, 102 + 360 * i, 391, 260, 172, 35, bg, bold),
    ]),
  );
const finish = (title: string, fg: string, bg: string) =>
  art(
    bg,
    shape('oval', 460, 65, 280, 280, fg),
    shape('star', 506, 107, 185, 185, bg, { angle: 15 }),
    text(title, 60, 388, 1080, 171, 76, fg, center),
  );
const poster = (title: string, desc: string, img: MediaKey, bg: string, fg: string, pop: string) =>
  art(
    bg,
    text('MAISUA    /    DBH 1', 55, 53, 720, 54, 30, fg, { font: 'mono', ...bold }),
    tallText(title, 147, fg),
    photo(img, 52, 401, 736, 534, 40),
    shape('oval', 610, 827, 175, 175, pop),
    shape('arrow', 657, 876, 86, 80, bg, { angle: -45 }),
    text(desc, 54, 1007, 740, 137, 42, fg, bold),
  );
const square = (title: string, subtitle: string, img: MediaKey, bg: string, fg: string, pop: string) =>
  art(
    bg,
    shape('oval', -180, -470, 1270, 1140, pop),
    photo(img, 76, 68, 850, 536, 265),
    text(title, 55, 666, 890, 143, 95, fg, center),
    text(subtitle, 79, 840, 842, 83, 40, fg, { align: 'center' }),
  );
const story = (title: string, subtitle: string, img: MediaKey, bg: string, fg: string, pop: string) =>
  art(
    bg,
    photo(img, 0, 0, 675, 654),
    shape('wave', -7, 534, 690, 132, bg),
    shape('star', 35, 503, 177, 177, pop, { angle: 16 }),
    text(title, 46, 699, 597, 260, 80, fg, bold),
    text(subtitle, 48, 1024, 580, 119, 38, fg),
  );
const infographic = (
  title: string,
  img: MediaKey,
  list: string[],
  bg: string,
  fg: string,
  pop: string,
) =>
  art(
    bg,
    tag('EN CUATRO PASOS', 63, fg),
    text(title, 65, 152, 665, 189, 76, fg, bold),
    photo(img, 64, 388, 672, 430, 24),
    ...list.flatMap((t, i) => [
      shape('oval', 59, 887 + i * 168, 119, 119, pop),
      text(String(i + 1), 59, 910 + i * 168, 119, 78, 56, bg, center),
      text(t, 211, 886 + i * 168, 524, 146, 38, fg, bold),
    ]),
  );
export const sampleBars = [
  { name: 'Lunes', value: 18 },
  { name: 'Martes', value: 35 },
  { name: 'Miércoles', value: 27 },
  { name: 'Jueves', value: 42 },
];
const chart = (type: Layer['chart']) =>
  shape('chart', 572, 102, 550, 465, green, { bars: sampleBars, chart: type });
function sample(title: string, format: Format, ...pages: Art[]): Design {
  return { ...blank(format, 'lengua'), title, slides: pages.map((a) => page(a)) };
}
const sources = (bg: string, fg: string) =>
  art(
    bg,
    tag('PARA SABER MÁS', 76, fg),
    text('Mis fuentes', 68, 145, 1060, 125, 86, fg, bold),
    ...['Autor o institución', 'Título del recurso y fecha', 'Enlace o página consultada'].flatMap(
      (t, i) => [
        shape('line', 68, 322 + i * 85, 1060, 2, fg),
        text(String(i + 1), 74, 339 + i * 85, 92, 55, 33, fg, bold),
        text(t, 183, 339 + i * 85, 920, 55, 33, fg),
      ],
    ),
  );
const talk = [
  split(
    'La pregunta',
    'Empieza por algo que despierte curiosidad. ¿Por qué merece la pena investigarlo?',
    'prensa',
    ivory,
    green,
  ),
  steps(
    'Mi idea principal',
    ['Explico mi respuesta.', 'Muestro una prueba.', 'Relaciono el dato con mi idea.'],
    green,
    ivory,
    mint,
  ),
  art(
    ivory,
    photo('taller', 0, 0, 594, 675),
    text('Un ejemplo', 658, 134, 479, 138, 69, green, bold),
    text(
      'Cambia la imagen y cuenta una situación de tu entorno que ayude a entenderlo.',
      660,
      324,
      452,
      262,
      36,
      green,
    ),
  ),
  finish('¿Qué hemos aprendido?', green, mint),
  sources(green, ivory),
];
export const collection: Design[] = [
  sample(
    'La costa vasca',
    'wide',
    hero('La costa\nvasca', '01   /   GEOGRAFÍA', 'costa', navy, white, yellow),
    split(
      'Un paisaje que cambia',
      '¿Qué huellas deja el oleaje en un acantilado? Compara dos imágenes del mismo lugar.',
      'bosque',
      ivory,
      navy,
    ),
    steps(
      'Mi investigación',
      [
        'Localizo la zona en el mapa.',
        'Identifico dos formas del relieve.',
        'Explico cómo se han formado.',
      ],
      navy,
      white,
      yellow,
    ),
    finish('¿Qué protegerías tú?', navy, yellow),
  ),
  sample(
    'Exposición oral',
    'wide',
    hero('Mi gran\npregunta', 'EXPOSICIÓN ORAL', 'taller', green, ivory, mint),
    ...talk,
  ),
  sample(
    'Laboratorio',
    'wide',
    hero('Diario de\nlaboratorio', 'SCIENCE   /   01', 'ciencia', mint, green, red),
    steps(
      'Antes de empezar',
      ['Planteo una hipótesis.', 'Elijo qué voy a medir.', 'Defino qué mantendré igual.'],
      green,
      white,
      mint,
    ),
    art(
      white,
      tag('DATOS DE EJEMPLO', 78, green),
      text('Resultados', 70, 183, 490, 133, 66, green, bold),
      text(
        'Cambia los valores del gráfico. Añade la unidad de medida y explica qué observas.',
        70,
        342,
        424,
        234,
        33,
        green,
      ),
      chart('columns'),
    ),
    finish('¿Se cumple mi hipótesis?', green, mint),
    sources(green, mint),
  ),
  sample(
    'Historia ilustrada',
    'wide',
    hero('Tras sus\nhuellas', 'HISTORIA ILUSTRADA', 'prehistoria', ivory, ink, red),
    split(
      'El escenario',
      'Describe el lugar, la época y a quien protagoniza tu historia.',
      'historia',
      ink,
      ivory,
    ),
    steps(
      'El viaje',
      ['¿Qué problema surge?', '¿Qué cambia de repente?', '¿Cómo acaba la aventura?'],
      ivory,
      ink,
      ink,
    ),
    sources(ink, ivory),
  ),
  sample(
    'Palabras en juego',
    'print',
    poster(
      'Club de\nlectura',
      'Viernes · Biblioteca\nTrae un libro para compartir.',
      'lectura',
      lilac,
      navy,
      red,
    ),
  ),
  sample(
    'Kontzertua',
    'print',
    poster(
      'Musika\njaialdia',
      'Ostirala · 17:00\nIkastetxeko areto nagusian',
      'instrumentos',
      red,
      ivory,
      navy,
    ),
  ),
  sample(
    'Galería de arte',
    'print',
    poster(
      'Arte en\nlas aulas',
      'Una exposición colectiva\nPon aquí la fecha y el lugar.',
      'arte',
      yellow,
      ink,
      red,
    ),
  ),
  sample(
    'Ecosistemas',
    'square',
    square('Gure basoak', 'Zer egin dezakegu basoak zaintzeko?', 'montes', green, mint, yellow),
  ),
  sample(
    'Día del deporte',
    'square',
    square('En equipo', 'Juegos cooperativos en el patio', 'deporte', navy, white, red),
  ),
  sample(
    'París en un día',
    'tall',
    story('Bonjour,\nParis !', 'Mon carnet de voyage', 'paris', ivory, navy, red),
  ),
  sample(
    'Inventos',
    'tall',
    story('Ideas que\nfuncionan', 'Feria de tecnología · DBH 1', 'inventos', ink, mint, yellow),
  ),
  sample(
    'Cómo estudiar',
    'info',
    infographic(
      'Estudia con un plan',
      'taller',
      [
        'Elige una pregunta concreta.',
        'Explícala sin mirar tus apuntes.',
        'Comprueba tu respuesta y corrige.',
        'Vuelve a intentarlo mañana.',
      ],
      ivory,
      green,
      green,
    ),
  ),
  sample(
    'Un experimento',
    'info',
    infographic(
      'El método científico',
      'ciencia',
      [
        '¿Qué quiero averiguar?',
        'Escribo mi hipótesis.',
        'Registro los datos de la prueba.',
        'Comparo y explico los resultados.',
      ],
      navy,
      white,
      yellow,
    ),
  ),
];
export function useTemplate(d: Design, subject: SubjectId): Design {
  return {
    ...d,
    id: uid(),
    subject,
    slides: d.slides.map((s) => copyPage(s, d.format)),
    updated: Date.now(),
  };
}
export function review(d: Design) {
  const { w, h } = frame(d.format);
  return d.slides
    .map(({ art: a }, i) => {
      const items = a.layers.filter((l) => !l.hidden);
      const advice = !items.length
        ? 'Página vacía. Añade una idea o elimina la página.'
        : items.some((l) => l.kind === 'image' && !l.alt?.trim())
          ? 'Describe las imágenes para quien no pueda verlas.'
          : items.some((l) => l.x + l.w <= 0 || l.y + l.h <= 0 || l.x >= w || l.y >= h)
            ? 'Hay un elemento fuera de la página. Revisa las capas.'
            : items.some((l) => l.kind === 'text' && ((l.size ?? 32) < w / 65 || !l.text?.trim()))
              ? 'Revisa el tamaño o el contenido del texto.'
              : items.reduce((sum, l) => sum + (l.text?.length ?? 0), 0) >
                  (d.format === 'wide' ? 350 : 900)
                ? 'Prueba a dividir el texto en dos páginas.'
                : '';
      return { i, advice };
    })
    .filter((v) => v.advice);
}
