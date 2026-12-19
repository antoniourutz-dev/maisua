import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canReviewFaro, initialFaro, readFaro } from './faroRoute';

test('La visita no cuenta y los datos corruptos no bloquean la ruta', () => {
  assert.deepEqual(readFaro('{bad-json'), initialFaro());
  assert.equal(readFaro(null).started, false);
  assert.equal(readFaro(JSON.stringify({...initialFaro(),stage:'review'})).stage,'check');
});
test('Un borrador vuelve al paso guardado y el repaso no sustituye al primer intento', () => {
  const first = { choice: 1, correct: false, day:'2026-12-19' };
  const saved = readFaro(JSON.stringify({...initialFaro(),started:true,stage:'project',first,deckId:'demo-1'}));
  assert.equal(saved.deckId,'demo-1');
  assert.equal(saved.stage,'project');
  assert.equal(canReviewFaro(saved,'2026-12-19'),false);
  assert.equal(canReviewFaro(saved,'2026-12-20'),true);
  const review = { choice: 0, correct: true, day:'2026-12-20' };
  assert.deepEqual({...readFaro(JSON.stringify({...saved,stage:'review',review})).first,measure:undefined}, {...first,measure:undefined});
});
