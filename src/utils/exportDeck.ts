import PptxGenJS from 'pptxgenjs';
import { typeset } from '../design/Artwork';
import { render } from '../design/export';
import { fonts, frame } from '../design/model';
import type { Design } from '../design/templates';

export async function makePowerPoint(deck: Design) {
  const pptx = new PptxGenJS(),
    { w, h } = frame(deck.format);
  const unit = deck.format === 'print' ? w / (210 / 25.4) : 90;
  pptx.defineLayout({ name: 'MAISUA', width: w / unit, height: h / unit });
  pptx.layout = 'MAISUA';
  pptx.author = 'Maisua';
  pptx.title = deck.title;
  for (const s of deck.slides) {
    const page = pptx.addSlide();
    page.background = { color: s.art.background.slice(1) };
    for (const l of s.art.layers) {
      if (l.hidden) continue;
      const box = {
        x: l.x / unit,
        y: l.y / unit,
        w: l.w / unit,
        h: l.h / unit,
        rotate: ((l.angle % 360) + 360) % 360,
      };
      const color = l.fill.slice(1),
        transparency = Math.round((1 - l.opacity) * 100);
      if (l.kind === 'text') {
        const { size, rows, dy } = typeset(l);
        page.addText(rows.join('\n'), {
          ...box,
          color,
          transparency,
          fontFace: fonts[l.font ?? 'sans'],
          fontSize: (size * 72) / unit,
          margin: 0,
          wrap: false,
          align: l.align,
          bold: l.bold,
          italic: l.italic,
          underline: l.underline ? { style: 'sng' } : undefined,
          valign: 'top',
          lineSpacing: (dy * 72) / unit,
          paraSpaceAfter: 0,
          paraSpaceBefore: 0,
        });
      } else if (['rect', 'line', 'oval', 'diamond', 'triangle', 'hex'].includes(l.kind) && !l.radius) {
        const shape =
          l.kind === 'oval'
            ? 'ellipse'
            : l.kind === 'diamond'
              ? 'diamond'
              : l.kind === 'triangle'
                ? 'triangle'
                : l.kind === 'hex'
                  ? 'hexagon'
                  : 'rect';
        page.addShape(pptx.ShapeType[shape], {
          ...box,
          fill: { color, transparency },
          line:
            l.stroke && l.weight
              ? { color: l.stroke.slice(1), width: (l.weight * 72) / unit, transparency }
              : { transparency: 100 },
        });
      } else {
        // Transparent independent objects preserve cropping, filters and hand drawing.
        const pad = l.weight ?? 0;
        const c = await render(
          { background: '', layers: [{ ...l, x: pad, y: pad, angle: 0 }] },
          l.w + 2 * pad,
          l.h + 2 * pad,
        );
        page.addImage({
          ...box,
          x: box.x - pad / unit,
          y: box.y - pad / unit,
          w: box.w + (2 * pad) / unit,
          h: box.h + (2 * pad) / unit,
          data: c.toDataURL('image/png'),
          altText: l.alt || l.kind,
        });
        c.width = 0;
      }
    }
    if (s.notes) page.addNotes(s.notes);
  }
  return pptx;
}
