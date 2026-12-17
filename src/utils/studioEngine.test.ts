import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMonthCalendarGrid,
  CALENDAR_STICKERS_CATALOG,
  clearDateStickers,
  createInitialStudioState,
  exportMindMapAsOutline,
  formatLocalDateKey,
  formatTimerSeconds,
  generateExamStudyPlan,
  getDaysUntilDate,
  shiftDateKey,
  toggleDateSticker,
  updateFlashcardBox,
} from './studioEngine';

test('buildMonthCalendarGrid always generates 42 Monday-first cells containing the month', () => {
  const cells = buildMonthCalendarGrid(2026, 11); // December 2026
  assert.equal(cells.length, 42);
  const inMonth = cells.filter((c) => c.inCurrentMonth);
  assert.equal(inMonth.length, 31);
  assert.equal(inMonth[0].dateKey, '2026-12-01');
  assert.equal(inMonth[30].dateKey, '2026-12-31');
});

test('date shifting and days-until countdown work accurately across month boundaries', () => {
  assert.equal(shiftDateKey('2026-12-30', 3), '2027-01-02');
  assert.equal(getDaysUntilDate('2027-01-02', '2026-12-30'), 3);
  assert.equal(getDaysUntilDate('2026-12-30', '2026-12-30'), 0);
  assert.equal(getDaysUntilDate('2026-12-28', '2026-12-30'), -2);
  assert.equal(formatLocalDateKey(new Date(2026, 11, 17)), '2026-12-17');
});

test('generateExamStudyPlan creates 3 spaced tasks clamped on or after today', () => {
  const plan = generateExamStudyPlan(
    {
      id: 'ex-1',
      subjectId: 'matematicas',
      title: 'Álgebra',
      date: '2026-12-25',
      topics: 'Ecuaciones',
      priority: 'alta',
    },
    '2026-12-17'
  );
  assert.equal(plan.length, 3);
  for (const task of plan) {
    assert.equal(task.linkedExamId, 'ex-1');
    assert.ok(getDaysUntilDate(task.date, '2026-12-17') >= 0);
    assert.ok(getDaysUntilDate('2026-12-25', task.date) >= 1);
  }
});

test('updateFlashcardBox promotes on success and resets to box 1 on miss', () => {
  const card = createInitialStudioState().flashcards[0];
  assert.equal(card.box, 1);
  const box2 = updateFlashcardBox(card, true);
  assert.equal(box2.box, 2);
  const box3 = updateFlashcardBox(box2, true);
  assert.equal(box3.box, 3);
  const stay3 = updateFlashcardBox(box3, true);
  assert.equal(stay3.box, 3);
  const reset1 = updateFlashcardBox(box3, false);
  assert.equal(reset1.box, 1);
});

test('exportMindMapAsOutline and formatTimerSeconds produce clean output', () => {
  const map = createInitialStudioState().mindMaps[0];
  const text = exportMindMapAsOutline(map);
  assert.ok(text.includes(map.centerTopic));
  assert.ok(text.includes(map.branches[0].title));
  assert.equal(formatTimerSeconds(1500), '25:00');
  assert.equal(formatTimerSeconds(65), '01:05');
  assert.equal(formatTimerSeconds(-4), '00:00');
});

test('toggleDateSticker adds, toggles off, caps at 3 per day, and clearDateStickers cleans date', () => {
  assert.equal(CALENDAR_STICKERS_CATALOG.length, 10);
  let map = toggleDateSticker({}, '2026-12-20', 'estrella');
  assert.deepEqual(map['2026-12-20'], ['estrella']);

  map = toggleDateSticker(map, '2026-12-20', 'excursion');
  map = toggleDateSticker(map, '2026-12-20', 'deporte');
  assert.deepEqual(map['2026-12-20'], ['estrella', 'excursion', 'deporte']);

  // 4th sticker keeps newest 3
  map = toggleDateSticker(map, '2026-12-20', 'cumple');
  assert.deepEqual(map['2026-12-20'], ['excursion', 'deporte', 'cumple']);

  // Toggling existing removes it
  map = toggleDateSticker(map, '2026-12-20', 'deporte');
  assert.deepEqual(map['2026-12-20'], ['excursion', 'cumple']);

  // Clearing removes date key cleanly
  map = clearDateStickers(map, '2026-12-20');
  assert.equal(map['2026-12-20'], undefined);

  // Starter studio state seeds colorful initial stickers
  const initial = createInitialStudioState(new Date(2026, 11, 17));
  assert.ok(Object.keys(initial.dateStickers).length >= 5);
});
