import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, byKey, empty, lessons, recordAnswer } from './learning';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { missions } from '../data/labMissions';
import { createStarterMindMaps, generateExamStudyPlan, shiftDateKey } from './studioEngine';
import { quizSet, gameSet, shuffled } from './play';
import { getMeteorWavesForFilter, getSequencePuzzlesForFilter } from './arcadeGamesEngine';
import { getDecoderWordsForFilter } from './wordDecoderEngine';
import {
  bodyText,
  checkSlides,
  chunks,
  fromMap,
  fromTemplate,
  fromText,
  slide,
  divide,
  move,
  serializeDeck,
  deserializeDeck,
} from './presentations';

const day = '2026-12-30';

test('La agenda usa solo los días disponibles y no crea dos sesiones el mismo día', () => {
  for (let n = -1; n <= 10; n++) {
    const date = shiftDateKey(day, n);
    const items = generateExamStudyPlan(
      { id: 'm', subjectId: 'matematicas', priority: 'media', title: 'Fracciones', date, topics: '' },
      day,
    );
    assert.equal(items.length, Math.max(0, Math.min(n, 3)));
    assert.equal(new Set(items.map((t) => t.date)).size, items.length);
    assert.equal(new Set(items.map((t) => t.id)).size, items.length);
    assert.ok(items.every((t) => t.date >= day && t.date < date && t.linkedExamId === 'm'));
  }
});
test('Las 56 lecciones tienen un reto propio y las misiones llevan al tema previsto', () => {
  for (const lesson of lessons) {
    const local = bank.filter(
      (q) => q.lesson === lesson.id && (q.subject === 'lengua' || q.key.startsWith('term/')),
    );
    assert.ok(local.length >= 4, lesson.id);
  }
  for (const [id, m] of Object.entries(missions)) {
    const q = byKey.get('lab/' + id)!;
    assert.equal(q.lesson, m.topic);
    assert.equal(q.subject, id.startsWith('u') ? 'lengua' : id);
    assert.equal(q.options[q.correctIndex], m.options[m.correctIndex]);
    assert.ok(q.hint && q.explanation);
  }
});
test('Las sesiones de juegos intercalan materias, respetan el filtro y recuperan errores', () => {
  for (const tf of [false, true]) {
    const mixed = quizSet('mixto', tf, {}, day);
    assert.equal(new Set(mixed.map((q) => q.subject)).size, 12);
    for (const subject of ALL_SUBJECTS_CATALOG) {
      const round = quizSet(subject.id, tf, {}, day);
      assert.ok(round.length > 0);
      assert.ok(round.every((q) => q.subject === subject.id && q.key.startsWith('tf/') === tf));
      assert.equal(new Set(round.map((q) => q.key)).size, round.length);
      const q = round[0];
      const state = recordAnswer(empty, q.key, (q.correctIndex + 1) % q.options.length, day);
      assert.equal(quizSet(subject.id, tf, state.results, day)[0].key, q.key);
    }
  }
});
test('Los tres juegos mixtos toman una ronda por materia y no modifican las fuentes', () => {
  const source = [1, 2, 3];
  const copy = shuffled(source);
  assert.notEqual(source, copy);
  assert.deepEqual(source, [1, 2, 3]);
  for (const rows of [
    gameSet('mixto', getMeteorWavesForFilter, 10),
    gameSet('mixto', getSequencePuzzlesForFilter, 8),
    gameSet('mixto', getDecoderWordsForFilter, 8),
  ]) {
    assert.ok(rows.length >= 8);
    assert.equal(new Set(rows.map((r) => r.subjectId)).size, rows.length);
  }
});
test('Los apuntes largos se distribuyen conservando caracteres y el idioma del proyecto', () => {
  const content = 'Gaur mendira joan gara 🏔️. '.repeat(85) + 'a'.repeat(260);
  const d = fromText('Bidaia', 'euskara', content, 'project:1', true);
  assert.equal(d.slides.at(-1)?.title, 'Iturriak');
  assert.equal(
    d.slides
      .slice(1, -2)
      .map((s) => s.body)
      .join('')
      .replace(/\s/g, ''),
    content.replace(/\s/g, ''),
  );
  assert.ok(chunks(content).every((t) => Array.from(t).length <= 210));
  assert.equal(new Set(d.slides.map((s) => s.id)).size, d.slides.length);
});
test('Reordenar, dividir e insertar esquemas no modifica el original', () => {
  const m = createStarterMindMaps()[0];
  const d = fromMap(m);
  const list = move(d.slides, 1, 0);
  assert.equal(list[1].title, m.centerTopic);
  assert.equal(list[0].title, m.branches[0].title);
  assert.equal(move(list, 0, -1), list);
  const first = slide('list', 'Datos', 'a\nb\nc\nd\ne\nf', 'Guion');
  const slides = divide(first);
  assert.equal(slides.length, 2);
  assert.equal(slides[0].notes, 'Guion');
  assert.equal(slides[1].notes, '');
  assert.equal(bodyText(slides[1]), '• f');
});
test('La copia portátil conserva la imagen y las notas, sin enlazarla al original', () => {
  const d = fromTemplate('blank', 'musica');
  assert.equal(checkSlides(d).length, 1);
  d.source = 'lesson:mu-t1';
  d.slides[0] = {
    ...slide('image', 'Onda', 'Frecuencia', 'No leer'),
    image: 'data:image/png;base64,AAAA',
  };
  assert.match(checkSlides(d)[0].advice, /imagen/);
  d.slides[0].alt = 'Una onda';
  assert.equal(checkSlides(d).length, 0);
  const raw = serializeDeck(d);
  const copy = deserializeDeck(raw);
  assert.notEqual(copy.id, d.id);
  assert.notEqual(copy.slides[0].id, d.slides[0].id);
  assert.equal(copy.source, undefined);
  assert.equal(copy.slides[0].image, d.slides[0].image);
  assert.equal(copy.slides[0].notes, 'No leer');
  assert.throws(() => deserializeDeck(raw.replace('data:image/png;base64,AAAA', 'imagen.png')));
  assert.throws(() => deserializeDeck(raw.replace('bosque', 'otro')));
  assert.throws(() => deserializeDeck(raw.replace('musica', 'otra')));
  assert.throws(() => deserializeDeck('{"slides":[]}'));
});
