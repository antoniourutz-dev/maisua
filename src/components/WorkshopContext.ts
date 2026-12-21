import { createContext, useContext, type ContextType } from 'react';
import { LearningContext } from './Learning';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { bank, lessons, lessonById, metaFor, type Lesson } from '../utils/learning';
import type { AppView } from '../types/course';

export type WorkshopView = AppView | { type: 'primaryLesson'; lessonId: string };
export type WorkshopLesson = Omit<Lesson, 'view'> & { view: WorkshopView };
type Shared = Pick<
  NonNullable<ContextType<typeof LearningContext>>,
  'library' | 'state' | 'studio' | 'updateStudio' | 'today' | 'present'
>;
type CourseWorkshop = Shared & {
  go: (target: WorkshopView) => void;
  catalog: typeof ALL_SUBJECTS_CATALOG;
  bank: typeof bank;
  lessons: WorkshopLesson[];
  lessonById: ReadonlyMap<string, WorkshopLesson>;
  metaFor: typeof metaFor;
  draftKey: string;
};
export const WorkshopContext = createContext<CourseWorkshop | null>(null);
export function useCourseWorkshop(): CourseWorkshop {
  const course = useContext(WorkshopContext);
  const learning = useContext(LearningContext);
  if (course) return course;
  if (!learning) throw new Error('Missing course context');
  return {
    ...learning,
    go: (target) => {
      if (target.type !== 'primaryLesson') learning.go(target);
    },
    catalog: ALL_SUBJECTS_CATALOG,
    bank,
    lessons,
    lessonById,
    metaFor,
    draftKey: 'maisua.pizarra.v1',
  };
}
