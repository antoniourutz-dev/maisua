import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SUBJECT_LESSONS } from './subjectLessonsIndex';
import { getLessonCuriosity } from './lessonCuriosities';

describe('lessonCuriosities — 49/49 teen curiosity & challenge coverage', () => {
  it('provides a complete curiosity & real-life mini-challenge for every lesson', () => {
    assert.equal(ALL_SUBJECT_LESSONS.length, 49);
    for (const lesson of ALL_SUBJECT_LESSONS) {
      const card = getLessonCuriosity(lesson.topicId);
      assert.ok(card, `Missing curiosity card for ${lesson.topicId}`);
      assert.ok(card.didYouKnow.length >= 30, `Short didYouKnow for ${lesson.topicId}`);
      assert.ok(card.inRealLife.length >= 25, `Short inRealLife for ${lesson.topicId}`);
      assert.ok(
        card.miniChallengeQuestion.length >= 15,
        `Short miniChallengeQuestion for ${lesson.topicId}`
      );
      assert.ok(
        card.miniChallengeAnswer.length >= 10,
        `Short miniChallengeAnswer for ${lesson.topicId}`
      );
    }
  });
});
