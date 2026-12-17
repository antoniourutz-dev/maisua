import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MATEMATICAS_CONTENT, SCIENCE_CONTENT } from './subjectMathAndScience';
import { EUSKARA_CONTENT, NATUR_ZIENTZIAK_CONTENT } from './subjectEuskaraAndNatur';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from './subjectEnglishAndFrench';
import { GEOGRAFIA_HISTORIA_CONTENT, VALORES_ETICOS_CONTENT } from './subjectGeografiaAndValores';
import { EDUCACION_FISICA_CONTENT, PLASTICA_CONTENT } from './subjectEfAndPlastica';
import { MUSICA_CONTENT, TECNOLOGIA_CONTENT } from './subjectMusicaAndTecnologia';
import { ALL_SUBJECT_LESSONS, getLessonEnrichment } from './subjectLessonsIndex';

const ALL_COURSES = [
  MATEMATICAS_CONTENT,
  EUSKARA_CONTENT,
  NATUR_ZIENTZIAK_CONTENT,
  SCIENCE_CONTENT,
  ENGLISH_CONTENT,
  FRANCAIS_CONTENT,
  GEOGRAFIA_HISTORIA_CONTENT,
  VALORES_ETICOS_CONTENT,
  EDUCACION_FISICA_CONTENT,
  PLASTICA_CONTENT,
  MUSICA_CONTENT,
  TECNOLOGIA_CONTENT,
];

describe('subjectLessonsIndex full-course coverage', () => {
  it('provides a unique complete lesson for every single topic across all 12 subjects (49 total)', () => {
    const allTopicIds = ALL_COURSES.flatMap((course) => course.topics.map((t) => t.id));
    assert.equal(allTopicIds.length, 49);
    assert.equal(ALL_SUBJECT_LESSONS.length, allTopicIds.length);

    for (const topicId of allTopicIds) {
      const lesson = getLessonEnrichment(topicId);
      assert.ok(lesson, `Missing full lesson enrichment for topicId: ${topicId}`);
      assert.ok(lesson.objectives.length >= 2, `${topicId} must have at least 2 learning objectives`);
      assert.ok(lesson.sections.length >= 2, `${topicId} must have at least 2 full sections`);
      for (const sec of lesson.sections) {
        assert.ok(sec.heading.trim().length > 0, `${topicId} section heading cannot be empty`);
        assert.ok(sec.paragraphs.length >= 1, `${topicId} section must have paragraphs`);
      }
      assert.ok(lesson.referenceTable.headers.length >= 3, `${topicId} referenceTable needs >= 3 columns`);
      assert.ok(lesson.referenceTable.rows.length >= 3, `${topicId} referenceTable needs >= 3 rows`);
      assert.ok(lesson.workedExample.steps.length >= 2, `${topicId} workedExample needs >= 2 steps`);
      assert.ok(lesson.workedExample.finalAnswer.trim().length > 0, `${topicId} needs finalAnswer`);
      assert.ok(lesson.glossary.length >= 3, `${topicId} glossary needs >= 3 terms`);
      assert.ok(lesson.quickCheck.options.length === 4, `${topicId} quickCheck needs 4 options`);
      assert.ok(
        lesson.quickCheck.correctIndex >= 0 && lesson.quickCheck.correctIndex < 4,
        `${topicId} quickCheck correctIndex out of range`
      );
    }
  });
});
