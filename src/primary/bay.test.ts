import test from 'node:test';
import assert from 'node:assert/strict';
import { tr } from './course';
import { lessonsFor } from './engine';
import {
  adjacent,
  beds,
  block,
  clues,
  completed,
  diagnose,
  discovery,
  hint,
  initialBoard,
  instruction,
  keys,
  mission,
  nextLevel,
  range,
  record,
  stages,
  stations,
  voyage,
  type Mission,
  type Sea,
} from './bay/engine';

// Solve by breadth-first search over location and letters collected. No route from the generator is used.
function route(m: Sea) {
  const queue = [{ pos: m.start, mask: 0, program: [] as number[] }],
    seen = new Set<string>();
  for (const { pos, mask, program } of queue) {
    if (pos === m.port && mask === (1 << m.mail.length) - 1) return program;
    const key = pos + ',' + mask;
    if (seen.has(key) || program.length === m.limit) continue;
    seen.add(key);
    for (const d of range(4)) {
      let p = pos,
        bits = mask;
      for (let length = 1; length < m.n; length++) {
        const next = p + [-m.n, 1, m.n, -1][d];
        if (next < 0 || next >= m.n * m.n || !adjacent(p, next, m.n) || m.rocks.includes(next))
          break;
        const index = m.mail.indexOf(next);
        if (index !== -1) bits |= 1 << index;
        queue.push({ pos: next, mask: bits, program: [...program, block(d, length)] });
        p = next;
      }
    }
  }
  throw Error('sin ruta');
}
function solve(m: Mission) {
  switch (m.kind) {
    case 'sail':
      return route(m);
    case 'garden': {
      for (let w = 1; w <= m.n; w++) {
        const cells: number[] = range(m.area).map((i) => Math.floor(i / w) * m.n + (i % w));
        if (cells.at(-1)! < m.n * m.n && beds(cells, m.n).perimeter === m.edge) return cells;
      }
      throw Error('sin parcela ' + m.area + ' ' + m.edge);
    }
    case 'bridge':
      return range(m.parts).filter((i) => i * m.bottom < m.top * m.parts);
    case 'glass':
      return m.left.map((i) => (m.slide ? i + 3 : Math.floor(i / 6) * 6 + 5 - (i % 6)));
    case 'shop': {
      const dp: number[][] = [[]];
      for (let i = 1; i <= m.target; i++) {
        dp.push(
          [1, 2, 5, 10, 20, 50, 100, 200]
            .filter((c) => c <= i)
            .map((c) => [c, ...dp[i - c]])
            .sort((a, b) => a.length - b.length)[0],
        );
      }
      return dp[m.target];
    }
    case 'mail':
      return m.answer;
    case 'birds':
      return m.bins.map((_, j) => m.flock.filter((a) => a === j).length * m.amount);
    case 'crane':
      return [(m.total - m.ballast) / m.count];
  }
}
for (const grade of [3, 4] as const)
  for (const k of keys)
    test('LH ' + grade + ' · ocho misiones resolubles · ' + k, () => {
      const unique = new Set();
      for (const stage of range(stages)) {
        const m = mission(k, grade, stage);
        unique.add(JSON.stringify(m));
        const answer = solve(m);
        assert.ok(diagnose(m, initialBoard(m)), k + stage);
        assert.equal(diagnose(m, answer), '', k + stage);
        if (m.kind === 'mail') {
          for (const lang of ['es', 'eu'] as const)
            assert.equal(clues(m, lang).length, m.houses - 1);
          for (const j of range(m.houses - 1)) {
            const swapped = [...m.answer];
            [swapped[j], swapped[j + 1]] = [swapped[j + 1], swapped[j]];
            assert.ok(diagnose(m, swapped));
          }
        }
        if (m.kind === 'crane') assert.ok(Number.isInteger(answer[0]) && answer[0] <= 30);
        if (m.kind === 'birds') assert.ok(answer.every((n) => n > 0 && n <= 12));
        for (const msg of [
          instruction(m),
          hint(m),
          discovery(m, answer),
          diagnose(m, initialBoard(m)),
        ]) {
          assert.doesNotMatch(msg, /undefined|NaN/);
          for (const lang of ['es', 'eu'] as const) assert.ok(tr(msg, lang).length > 0);
        }
      }
      assert.equal(unique.size, stages);
    });
test('Las misiones aceptan formas alternativas y explican los errores sin puntuar visitas', () => {
  const m = mission('garden', 3, 0);
  assert.equal(diagnose(m, [6, 7, 11, 12]), '');
  assert.equal(diagnose(m, [0, 1, 5, 6]), '');
  assert.match(diagnose(m, [0, 1, 2, 3]), /valla/);
  assert.match(diagnose(m, [0, 1, 7, 8]), /islas/);
  assert.match(diagnose(mission('shop', 4, 0), [5, 5, 5]), /exacto/);
  const sea = mission('sail', 3, 0);
  assert.equal(sea.kind, 'sail');
  assert.equal(voyage(sea, [block(3, 1)]).error, 'edge');
  const guided = record({}, 'sail', 0, false, true);
  assert.equal(completed(guided, 'sail'), 0);
  const solved = record(guided, 'sail', 0, true, false);
  assert.equal(nextLevel(solved, 'sail'), 1);
  assert.equal(solved.sail?.[0].guided, true);
  assert.deepEqual(record(solved, 'sail', 0, false, false), solved);
});
test('Los atajos de la bahía conducen a material del ciclo', () => {
  const ids = new Set([...lessonsFor(3), ...lessonsFor(4)].map((l) => l.slug));
  for (const k of keys)
    for (const slug of stations[k][2].split(' ')) assert.ok(ids.has(slug), slug);
});
