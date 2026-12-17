import PptxGenJS from 'pptxgenjs';
import { type Deck, bodyText, colors, fontScale } from './presentations';
import { metaFor } from './learning';

export async function makePowerPoint(deck: Deck) {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.author = 'Maisua';
  pptx.title = deck.title;
  for (const [i, s] of deck.slides.entries()) {
    const page = pptx.addSlide();
    const c = colors(deck.theme, s);
    const font = fontScale(s);
    const box = {
      x: 0.85,
      color: c.color.slice(1),
      fontFace: 'Arial',
      margin: 0,
      fit: 'shrink' as const,
      wrap: true,
    };
    page.background = { color: c.background.slice(1) };
    page.addShape(pptx.ShapeType.rect, {
      x: 0.85,
      y: 0.64,
      w: 0.54,
      h: 0.12,
      fill: { color: c.accent.slice(1) },
      line: { transparency: 100 },
    });
    page.addText(metaFor(deck.subject).shortTitle.toUpperCase(), {
      ...box,
      x: 1.55,
      y: 0.52,
      w: 9,
      h: 0.36,
      fontSize: 13,
      bold: true,
    });
    page.addText(i + 1 + ' / ' + deck.slides.length, {
      ...box,
      y: 6.74,
      w: 11.65,
      h: 0.32,
      align: 'right',
      fontSize: 12,
    });
    const width = s.image ? 6.28 : 11.65;
    page.addText(s.title, {
      ...box,
      y: s.body ? 1.26 : 1.5,
      w: width,
      h: s.body ? 2.16 : 4.42,
      fontSize: font.title * 8.6,
      bold: true,
      valign: s.body ? 'bottom' : 'middle',
    });
    if (s.body)
      page.addText(bodyText(s), {
        ...box,
        y: 3.72,
        w: width,
        h: 2.86,
        fontSize: font.body * 8.8,
        valign: 'top',
      });
    if (s.image) {
      const img = new Image();
      img.src = s.image;
      await img.decode();
      const scale = Math.min(4.95 / img.naturalWidth, 5.25 / img.naturalHeight);
      const w = img.naturalWidth * scale,
        h = img.naturalHeight * scale;
      page.addImage({
        data: s.image,
        x: 10.04 - w / 2,
        y: 3.8 - h / 2,
        w,
        h,
        altText: s.alt || s.title,
      });
    }
    if (s.notes) page.addNotes(s.notes);
  }
  return pptx;
}
