import test from 'node:test';
import assert from 'node:assert/strict';
import { naturPracticeSpecs, NATUR_PRACTICES_V1 } from './naturPractice';
import { NATUR_ZIENTZIAK_CONTENT } from './subjectEuskaraAndNatur';
import { LESSONS_EUSKARA_AND_NATUR } from './lessonsEuskaraAndNatur';

test('40 actividades Natur versionadas, integradas y con cinco tipos de razonamiento por tema', () => {
  assert.equal(NATUR_PRACTICES_V1.length, 40);
  assert.equal(new Set(NATUR_ZIENTZIAK_CONTENT.practices.map((q) => q.id)).size, NATUR_ZIENTZIAK_CONTENT.practices.length);
  assert.deepEqual(NATUR_ZIENTZIAK_CONTENT.practices.slice(0,40), NATUR_PRACTICES_V1);
  for (const {topic, rows} of naturPracticeSpecs) {
    assert.equal(rows.length,20);
    assert.equal(new Set(rows.map(([,kind])=>kind)).size,5);
    assert.equal(LESSONS_EUSKARA_AND_NATUR[topic].sections.length,4);
    for(const i of [0,1,2,3]) assert.ok(rows.filter((row)=>row[4]===i).length>=4);
    for (const [, , prompt, options, correctIndex, hint, rationale] of rows) {
      assert.equal(new Set(options).size,4);
      assert.ok(options[correctIndex] && prompt && hint && rationale.length > 40);
    }
  }
});
