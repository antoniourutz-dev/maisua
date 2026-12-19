import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { deserializeDeck, serializeDeck } from '../utils/presentations';
import { Artwork } from './Artwork';
import { frame, source, type Art } from './model';
import type { Design } from './templates';

function asUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
// Resolve all local illustrations before drawing the SVG, including cropped image layers.
export async function render(art: Art, w: number, h: number, scale = 2) {
  const layers = await Promise.all(
    art.layers.map(async (item) => {
      if (item.kind !== 'image' || item.hidden || item.ratio) return item;
      const image = new Image();
      image.src = source(item.src!);
      await image.decode();
      return { ...item, ratio: image.naturalWidth / image.naturalHeight };
    }),
  );
  const host = document.createElement('div'),
    root = createRoot(host);
  flushSync(() => root.render(<Artwork art={{ ...art, layers }} w={w} h={h} />));
  const svg = host.querySelector('svg')!.cloneNode(true) as SVGSVGElement;
  root.unmount();
  for (const node of Array.from(svg.querySelectorAll('image'))) {
    const url = node.getAttribute('href')!;
    if (url.startsWith('data:')) continue;
    if (!url.startsWith('/src/assets/images/')) throw Error('Imagen desconocida');
    const res = await fetch(url);
    if (!res.ok) throw Error('No se pudo cargar una imagen');
    node.setAttribute('href', await asUrl(await res.blob()));
  }
  const canvas = document.createElement('canvas');
  const k = Math.min(scale, 4096 / Math.max(w, h));
  canvas.width = Math.max(1, Math.round(w * k));
  canvas.height = Math.max(1, Math.round(h * k));
  svg.setAttribute('width', String(canvas.width));
  svg.setAttribute('height', String(canvas.height));
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' }),
  );
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    canvas.getContext('2d')!.drawImage(img, 0, 0);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function download(blob: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
export type FileKind = 'maisua' | 'pdf' | 'png' | 'jpg' | 'pptx';
export async function saveFile(d: Design, i: number, kind: FileKind) {
  const name = (d.title.trim() || 'Maisua').replace(/[\\/:*?"<>|]/g, '-').slice(0, 125);
  const { w, h } = frame(d.format);
  if (kind === 'maisua') {
    const contents = serializeDeck(d);
    deserializeDeck(contents);
    return download(new Blob([contents], { type: 'application/json' }), name + '.maisua');
  }
  if (kind === 'pptx') {
    const { makePowerPoint } = await import('../utils/exportDeck');
    const ppt = await makePowerPoint(d);
    return ppt.writeFile({ fileName: name + '.pptx' });
  }
  if (kind === 'pdf') {
    const { PDFDocument } = await import('pdf-lib');
    const pdf = await PDFDocument.create();
    pdf.setTitle(d.title);
    pdf.setAuthor('Maisua');
    const width = d.format === 'print' ? 595.28 : w * 0.75,
      height = d.format === 'print' ? 841.89 : h * 0.75;
    for (const s of d.slides) {
      const c = await render(s.art, w, h, d.format === 'print' ? 3 : 2);
      const image = await pdf.embedJpg(c.toDataURL('image/jpeg', 0.97));
      pdf.addPage([width, height]).drawImage(image, { width, height, x: 0, y: 0 });
      c.width = 0;
    }
    return download(
      new Blob([new Uint8Array(await pdf.save())], { type: 'application/pdf' }),
      name + '.pdf',
    );
  }
  const canvas = await render(d.slides[i].art, w, h);
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject()), kind === 'png' ? 'image/png' : 'image/jpeg', 0.96),
  );
  download(blob, name + '-' + (i + 1) + '.' + kind);
}
export async function photo(file: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 12 * 1024 * 1024)
    throw Error();
  const img = new Image(),
    url = URL.createObjectURL(file);
  try {
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas'),
      s = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
    c.width = Math.max(1, Math.round(img.naturalWidth * s));
    c.height = Math.max(1, Math.round(img.naturalHeight * s));
    c.getContext('2d')!.drawImage(img, 0, 0);
    return {
      src: c.toDataURL(file.type === 'image/jpeg' ? 'image/jpeg' : 'image/png', 0.91),
      alt: '',
      ratio: c.width / c.height,
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}
