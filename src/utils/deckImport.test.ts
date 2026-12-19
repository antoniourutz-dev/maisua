import assert from 'node:assert/strict';
import test from 'node:test';
import { checkDeckFileSize, DeckLimitError, deserializeDeck, importLimits, splitPortableCopy, checkRecoveryFileSize, recoveryLimits } from './presentations';

const slide = { layout: 'text', title: 'Prueba', body: 'Texto', notes: '' };
const deck = (slides: unknown[]) => JSON.stringify({
  format: 'maisua-slides-v1', title: 'Prueba', theme: 'bosque', subject: 'lengua', slides,
});

test('acepta los límites de tamaño y diapositivas y rechaza el siguiente valor', () => {
  assert.doesNotThrow(() => checkDeckFileSize(importLimits.bytes));
  assert.throws(() => checkDeckFileSize(importLimits.bytes + 1), DeckLimitError);
  const pages = Array.from({ length: importLimits.slides }, () => slide);
  assert.equal(deserializeDeck(deck(pages)).slides.length, 60);
  assert.throws(() => deserializeDeck(deck([...pages, slide])), /60 diapositivas/);
});

test('limita las capas antes de importar el diseño', () => {
  const shape = { kind: 'rect', x: 0, y: 0, w: 1, h: 1, angle: 0, opacity: 1, fill: '#ffffff' };
  const make = (length: number) => deck([{ ...slide, art: {
    background: '#ffffff', layers: Array.from({ length }, () => shape),
  } }]);
  assert.equal(deserializeDeck(make(importLimits.layers)).slides[0].art?.layers.length, 100);
  assert.throws(() => deserializeDeck(make(importLimits.layers + 1)), /100 capas/);
});

test('limita el tamaño por imagen y cuenta portada y capas juntas', () => {
  assert.throws(() => deserializeDeck(deck([{ ...slide, image: 'data:image/png;base64,' +
    'A'.repeat(importLimits.imageChars) }])), /más de 3 MB/);
  const src = 'data:image/png;base64,AAAA';
  const layer = { kind: 'image', src, x: 0, y: 0, w: 1, h: 1, angle: 0, opacity: 1, fill: '#ffffff' };
  const withImages = (length: number) => deck([{ ...slide, image: src, art: {
    background: '#ffffff', layers: Array.from({ length }, () => layer),
  } }]);
  assert.equal(deserializeDeck(withImages(importLimits.images - 1)).slides.length, 1);
  assert.throws(() => deserializeDeck(withImages(importLimits.images)), /60 imágenes/);
});

test('recuperar una copia de 61 páginas conserva notas y orden sin cambiar el límite normal', () => {
  const raw = deck(Array.from({ length: 61 }, (_, i) => ({...slide, title: 'Pág. ' + i, notes: 'Nota ' + i})));
  assert.throws(() => deserializeDeck(raw), /60 diapositivas/);
  const chunks = splitPortableCopy(raw);
  assert.deepEqual(chunks.map(x => x.filename), ['Prueba-parte-1.maisua', 'Prueba-parte-2.maisua']);
  const reopened = chunks.flatMap(x => deserializeDeck(x.contents).slides);
  assert.equal(reopened.length, 61);
  reopened.forEach((s, i) => {
    assert.equal(s.title,'Pág. ' + i);
    assert.equal(s.notes,'Nota ' + i);
  });
  assert.doesNotThrow(() => checkRecoveryFileSize(recoveryLimits.bytes));
  assert.throws(() => checkRecoveryFileSize(recoveryLimits.bytes + 1), /32 MB/);
  assert.throws(() => splitPortableCopy(deck(Array.from({ length: 241 }, () => slide))), /240 diapositivas/);
});

test('la recuperación conserva capas e imágenes y respeta los límites de cada parte', () => {
  const src = 'data:image/png;base64,AAAA';
  const layer = { kind: 'image', src, x: 0, y: 0, w: 1, h: 1, angle: 0, opacity: 1, fill: '#ffffff' };
  const make = (length: number) => ({ ...slide, art: {
    background: '#ffffff', layers: Array.from({ length }, () => layer),
  } });
  const result = splitPortableCopy(deck([make(35), make(26)]));
  assert.deepEqual(result.map(x => deserializeDeck(x.contents).slides[0].art?.layers.length),[35,26]);
  assert.throws(() => splitPortableCopy(deck([make(101)])), DeckLimitError);
});
