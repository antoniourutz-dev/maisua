import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deserializeDeck, fromTemplate, serializeDeck, slide, deck } from '../utils/presentations';
import {
  outer,
  fitArt,
  layer,
  words,
  resize,
  snapAxis,
  series,
  inkFor,
  cloneLayers,
  crop,
  readArt,
} from './model';
import { collection, prepare, useTemplate, review, page } from './templates';
import { boardStroke, mapDesign, splitLongText } from './classwork';

test('La biblioteca genera copias editables y portátiles en cinco formatos', () => {
  assert.equal(new Set(collection.map((d) => d.format)).size, 5);
  for (const d of collection) {
    const copy = useTemplate(d, 'plastica');
    assert.notEqual(copy.id, d.id);
    const loaded = prepare(deserializeDeck(serializeDeck({ ...copy, transition: 'slide' })));
    assert.equal(loaded.format, d.format);
    assert.equal(loaded.transition, 'slide');
    assert.equal(loaded.subject, 'plastica');
    assert.equal(loaded.slides.length, d.slides.length);
    d.slides.forEach((s, i) => {
      const next = loaded.slides[i];
      assert.notEqual(s.id, next.id);
      assert.equal(next.art.layers.length, s.art.layers.length);
      assert.ok(next.art.layers.length >= 2);
      for (const [j, l] of next.art.layers.entries()) {
        const src = s.art.layers[j];
        assert.notEqual(l.id, src.id);
        assert.deepEqual([l.text, l.x, l.y, l.src, l.fill], [src.text, src.x, src.y, src.src, src.fill]);
      }
    });
  }
});
test('Lee una presentación anterior sin perder su imagen, notas o formato de lista', () => {
  const original = deck('Prueba', 'euskara', [
    {
      ...slide('list', 'Gure herria', 'A\nB', 'Erantzuna'),
      image: 'data:image/png;base64,AAAA',
      alt: 'Mapa',
    },
  ]);
  const migrated = prepare(deserializeDeck(serializeDeck(original)));
  const s = migrated.slides[0];
  assert.equal(migrated.format, 'wide');
  assert.equal(s.notes, 'Erantzuna');
  assert.equal(s.body, '• A\n• B');
  assert.equal(s.art.layers.find((l) => l.kind === 'image')?.src, original.slides[0].image);
  assert.equal(prepare(migrated).slides[0].body, s.body);
  assert.equal(original.slides[0].art, undefined);
});
test('Las coordenadas se ajustan sin deformar la imagen al cambiar de formato', () => {
  const a = {
    background: '#ffffff',
    layers: [layer('rect', 0, 0, 1200, 675, '#ffffff'), words('A', 500, 237.5, 200, 200, 80, '#000000')],
  };
  const [bg, item] = fitArt(a, 'wide', 'square').layers;
  assert.equal(bg.w, 1000);
  assert.equal(bg.h, 1000);
  assert.equal(item.w, item.h);
  assert.equal(item.x + item.w / 2, 500);
  assert.equal(item.y + item.h / 2, 500);
  assert.equal(a.layers[1].size, 80);
});
test('Las guías eligen el objetivo más cercano y se pueden desactivar', () => {
  assert.deepEqual(snapAxis([40, 90], [36, 92], 5), { delta: 2, guide: 92 });
  assert.equal(snapAxis([40], [40], 0).guide, undefined);
});
test('La esquina opuesta se mantiene fija al girar y escalar', () => {
  const l = layer('rect', 0, 0, 120, 60, '#ffffff', { angle: 90 });
  const after = resize(l, 90, 'se', -10, 20, true);
  assert.equal(after.w / after.h, 2);
  const a = outer(l),
    b = outer({ ...l, ...after });
  assert.equal(a.y, b.y);
  assert.equal(a.x + a.w, b.x + b.w);
  const left = resize(l, 0, 'w', -75, 0, false);
  assert.equal(left.x + left.w, 120);
});
test('El recorte es continuo y no cambia la proporción real de la foto', () => {
  const image = layer('image', 10, 20, 200, 200, '#ffffff', { focusX: 25 });
  assert.deepEqual(crop(image, 2), { width: 400, height: 200, x: -50, y: 0 });
  assert.deepEqual(crop({ ...image, fit: 'contain' }, 2), { width: 200, height: 100, x: 0, y: 50 });
  assert.equal(crop({ ...image, zoom: 2 }, 2).x, -150);
});
test('Duplicar conserva el grupo de la copia sin vincularlo al original', () => {
  const a = words('Hola', 0, 0, 100, 100, 50, '#ffffff', { group: 'g' });
  const [b, c] = cloneLayers([a, a], 15);
  assert.equal(b.group, c.group);
  assert.notEqual(b.group, a.group);
  assert.notEqual(b.id, c.id);
  assert.equal(b.x, 15);
  assert.equal(a.x, 0);
});
test('Los valores del gráfico admiten coma decimal y rechazan filas vacías o ambiguas', () => {
  assert.deepEqual(series('Vitoria;2,1\nBilbao;0\nA;-1\nB;\nC;1;2'), [
    { name: 'Vitoria', value: 2.1 },
    { name: 'Bilbao', value: 0 },
  ]);
  assert.equal(inkFor('#132850'), '#ffffff');
  assert.equal(inkFor('#fefefe'), '#102b39');
});
test('Se rechazan imágenes externas, coordenadas inválidas y gráficos sin datos', () => {
  const shape = layer('image', 0, 0, 30, 30, '#ffffff');
  for (const item of [
    { ...shape, src: 'https://example.com/image.jpg' },
    { ...shape, w: -1, src: 'costa' },
    { ...shape, kind: 'chart' as const, bars: [] },
    { ...shape, kind: 'pen' as const, path: [{ x: 2, y: 0 }] },
  ]) {
    assert.throws(() => readArt({ background: '#ffffff', layers: [item] }));
  }
  assert.throws(() =>
    deserializeDeck(serializeDeck(collection[0]).replace('"size":"wide"', '"size":"invalid"')),
  );
});
test('La revisión detecta descripción ausente y páginas vacías', () => {
  const d = prepare(fromTemplate('blank', 'musica'));
  d.slides = [
    page({ background: '#ffffff', layers: [] }),
    page({
      background: '#ffffff',
      layers: [layer('image', 0, 0, 200, 200, '#ffffff', { src: 'costa' })],
    }),
  ];
  assert.deepEqual(
    review(d).map((c) => c.i),
    [0, 1],
  );
});
test('El mapa mantiene las ramas y sus detalles sin recortar el material original', () => {
  const m = mapDesign({
    id: 'm',
    subjectId: 'musica',
    centerTopic: 'Ritmo',
    title: 'Música',
    updatedAt: 1,
    branches: Array.from({ length: 5 }, (_, i) => ({
      id: String(i),
      color: 'sky',
      title: 'Rama ' + i,
      items: ['uno', 'dos', 'tres', 'cuatro', 'cinco'],
    })),
  });
  assert.equal(m.slides.length, 7);
  assert.ok(m.slides[1].body.includes('Rama 4'));
  assert.ok(m.slides.at(-1)?.body.includes('cinco'));
});
test('Trazos, etiquetas y textos largos se pueden seguir editando', () => {
  const s = {
    color: '#000000',
    width: 3,
    points: [
      { x: 1, y: 2 },
      { x: 51, y: 52 },
    ],
  };
  const path = boardStroke({ ...s, tool: 'line' }, 80, 60)!;
  assert.equal(path.kind, 'pen');
  assert.equal(path.x, 81);
  const txt = boardStroke({ ...s, tool: 'text', text: 'etiqueta '.repeat(40).trim() }, 80, 60)!;
  const parts = splitLongText(txt);
  assert.equal(parts.length, 2);
  assert.equal(parts.map((p) => p.text).join(' '), txt.text);
});
