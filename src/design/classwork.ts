import type { CustomMindMap, Stroke } from '../types/studio';
import { fromMap, chunks } from '../utils/presentations';
import { uid, layer, words, bounds, type Point, type Layer } from './model';
import { prepare, page } from './templates';

export const branchColors = {
  violet: '#8255cf',
  emerald: '#13856a',
  sky: '#1676af',
  amber: '#ce8026',
  rose: '#cf5077',
  indigo: '#5568d1',
};
export function mapDesign(m: CustomMindMap) {
  const d = prepare(fromMap(m));
  if (!m.branches.length) return d;
  const diagrams = [];
  for (let i = 0; i < m.branches.length; i += 3) {
    const branches = m.branches.slice(i, i + 3);
    const items: Layer[] = [
      layer('rect', 221, 42, 758, 121, '#104b44', { radius: 29 }),
      words(m.centerTopic || m.title, 243, 76, 714, 73, 44, '#ffffff', { align: 'center', bold: true }),
      layer('line', 598, 163, 4, 43, '#82a39d'),
    ];
    const start = (1200 - branches.length * 364) / 2;
    if (branches.length > 1)
      items.push(layer('line', start + 182, 202, (branches.length - 1) * 364, 4, '#82a39d'));
    branches.forEach((b, j) => {
      const x = start + j * 364 + 14,
        group = uid(),
        fill = branchColors[b.color];
      items.push(
        layer('line', x + 166, 204, 4, 51, '#82a39d'),
        layer('rect', x, 254, 336, 346, '#ffffff', { radius: 20, group }),
        layer('rect', x + 23, 278, 70, 10, fill, { radius: 5, group }),
        words(b.title, x + 24, 315, 285, 87, 37, '#192e33', { bold: true, group }),
        words(
          b.items
            .filter(Boolean)
            .slice(0, 4)
            .map((t) => '• ' + t)
            .join('\n'),
          x + 24,
          414,
          285,
          165,
          27,
          '#243d44',
          { group },
        ),
      );
    });
    diagrams.push(page({ background: '#edf6f1', layers: items }));
  }
  return { ...d, slides: [...diagrams, ...d.slides.slice(1)] };
}

export function penLayer(points: Point[], ink: string, weight: number, id: string = uid()) {
  const box = bounds(points.map((p) => ({ ...p, w: 1, h: 1 })));
  return {
    ...layer('pen', box.x, box.y, box.w, box.h, ink, {
      weight,
      path: points.map((p) => ({ x: (p.x - box.x) / box.w, y: (p.y - box.y) / box.h })),
    }),
    id,
  };
}

export function boardStroke(s: Stroke, x: number, y: number): Layer | undefined {
  if (!s.points.length) return;
  const points = s.points.map((p) => ({ x: p.x + x, y: p.y + y })),
    a = points[0],
    b = points.at(-1)!;
  if (s.tool === 'text') {
    const size = 18 + s.width * 3;
    return words(
      s.text ?? '',
      b.x,
      Math.max(y, b.y - size),
      Math.max(1, 1040 + x - b.x),
      size * 1.25,
      size,
      s.color,
      { bold: true },
    );
  }
  if (s.tool === 'stamp-star') {
    const r = 24 + s.width * 2;
    return layer('star', b.x - r, b.y - r, 2 * r, 2 * r, s.color === '#0f172a' ? '#facc15' : s.color, {
      stroke: '#92400e',
      weight: 2.5,
    });
  }
  if (s.tool === 'stamp-check') {
    const r = 18 + s.width * 1.5;
    return penLayer(
      [
        { x: b.x - 0.45 * r, y: b.y + 0.05 * r },
        { x: b.x - 0.1 * r, y: b.y + 0.4 * r },
        { x: b.x + 0.48 * r, y: b.y - 0.35 * r },
      ],
      '#047857',
      4,
    );
  }
  if (s.tool === 'stamp-circle' || s.tool === 'stamp-triangle') {
    const r = (s.tool === 'stamp-circle' ? 24 : 28) + s.width * 2;
    const path =
      s.tool === 'stamp-circle'
        ? Array.from({ length: 65 }, (_, i) => ({
            x: b.x + r * Math.cos((i * Math.PI) / 32),
            y: b.y + r * Math.sin((i * Math.PI) / 32),
          }))
        : [
            { x: b.x, y: b.y - r },
            { x: b.x + r * 0.92, y: b.y + r * 0.72 },
            { x: b.x - r * 0.92, y: b.y + r * 0.72 },
            { x: b.x, y: b.y - r },
          ];
    return penLayer(path, s.color, Math.max(3, s.width));
  }
  const hi = s.tool === 'highlighter';
  const path =
    s.tool === 'line'
      ? [a, b]
      : s.tool === 'rect'
        ? [a, { x: b.x, y: a.y }, b, { x: a.x, y: b.y }, a]
        : points.length === 1
          ? [a, a]
          : points;
  return { ...penLayer(path, s.color, s.width * (hi ? 5 : 1)), opacity: hi ? 0.32 : 1 };
}
export function splitLongText(l: Layer) {
  return chunks(l.text ?? '', 210).map((text, i) => ({
    ...l,
    id: i ? uid() : l.id,
    text,
    group: undefined,
  }));
}
