import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_SUBJECT_LESSONS } from './subjectLessonsIndex';
import { getLessonVisualMeta } from './lessonVisualsCatalog';

describe('lessonVisualsCatalog full coverage & valid local image paths', () => {
  it('maps every single one of the 49 lessons to an existing local illustration and observation points', () => {
    assert.equal(ALL_SUBJECT_LESSONS.length, 49);

    for (const lesson of ALL_SUBJECT_LESSONS) {
      const meta = getLessonVisualMeta(lesson.topicId);
      assert.ok(meta, `Missing visual meta for ${lesson.topicId}`);
      assert.ok(meta.figureTitle.trim().length > 0, `Empty figureTitle for ${lesson.topicId}`);
      assert.ok(meta.observationPrompt.trim().length > 0, `Empty observationPrompt for ${lesson.topicId}`);
      assert.ok(meta.visualPoints.length >= 3, `${lesson.topicId} needs >= 3 visualPoints`);
      assert.ok(meta.image.startsWith('/src/assets/images/'), `${lesson.topicId} must use local asset path`);

      const diskPath = path.join(process.cwd(), meta.image.replace(/^\//, ''));
      assert.ok(fs.existsSync(diskPath), `Image file missing on disk for ${lesson.topicId}: ${diskPath}`);
    }
  });
});
