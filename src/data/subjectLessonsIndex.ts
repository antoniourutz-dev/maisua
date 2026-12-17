import type { SubjectLessonEnrichment } from '../types/subjects';
import { LESSONS_MATH_AND_SCIENCE } from './lessonsMathAndScience';
import { LESSONS_EUSKARA_AND_NATUR } from './lessonsEuskaraAndNatur';
import { ENGLISH_AND_FRENCH_LESSONS } from './lessonsEnglishAndFrench';
import { GEO_VALORES_EF_LESSONS } from './lessonsGeoValoresEf';
import { PLASTICA_MUSICA_TECH_LESSONS } from './lessonsPlasticaMusicaTech';

export const ALL_SUBJECT_LESSONS: SubjectLessonEnrichment[] = [
  ...Object.values(LESSONS_MATH_AND_SCIENCE),
  ...Object.values(LESSONS_EUSKARA_AND_NATUR),
  ...ENGLISH_AND_FRENCH_LESSONS,
  ...GEO_VALORES_EF_LESSONS,
  ...PLASTICA_MUSICA_TECH_LESSONS,
];

export const SUBJECT_LESSONS_BY_TOPIC_ID: Record<string, SubjectLessonEnrichment> =
  Object.fromEntries(ALL_SUBJECT_LESSONS.map((lesson) => [lesson.topicId, lesson]));

export function getLessonEnrichment(topicId: string): SubjectLessonEnrichment | undefined {
  return SUBJECT_LESSONS_BY_TOPIC_ID[topicId];
}
