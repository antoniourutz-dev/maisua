import type { Dispatch, SetStateAction } from 'react';
import {
  WorkshopContext,
  type WorkshopView,
  type WorkshopLesson,
} from '../components/WorkshopContext';
import { StudyStudioWorkspace } from '../components/StudyStudioWorkspace';
import { empty, metaFor } from '../utils/learning';
import { type StudyStudioState, type StudioTabId } from '../types/studio';
import type { Deck } from '../utils/presentations';
import type { useWorkshop } from '../utils/useWorkshop';
import { activities, localQuestion, type Personal } from './engine';
import { type Lesson, subjects, tr, areaName } from './course';

export function Workshop({
  studio,
  updateStudio,
  library,
  present,
  go,
  personal,
  lessons,
  tab,
  id,
  date,
  today,
}: {
  studio: StudyStudioState;
  updateStudio: Dispatch<SetStateAction<StudyStudioState>>;
  library: ReturnType<typeof useWorkshop>;
  present: (d: Deck) => void;
  go: (v: WorkshopView) => void;
  personal: Personal;
  lessons: Lesson[];
  tab: StudioTabId;
  id?: string;
  date?: string;
  today: string;
}) {
  const lang = personal.language;
  const catalog = subjects.map((s) => ({
    ...metaFor(s),
    shortTitle: areaName(s, lang),
    title: areaName(s, lang),
  }));
  const links: WorkshopLesson[] = lessons.map((l) => ({
    id: l.id,
    title: tr(l.title, lang),
    subject: l.subject,
    view: { type: 'primaryLesson', lessonId: l.id },
  }));
  const bank = lessons
    .flatMap(activities)
    .filter((a) => !a.sort)
    .map((a) => localQuestion(a, lang));
  const props = { tab, id, date, onRewardPoints: () => {} };
  return (
    <WorkshopContext.Provider
      value={{
        catalog,
        bank,
        lessons: links,
        lessonById: new Map(links.map((l) => [l.id, l])),
        metaFor: (subject) => catalog.find((c) => c.id === subject) ?? metaFor(subject),
        draftKey: 'maisua.lh' + lessons[0].grade + '.pizarra.v1',
        studio,
        updateStudio,
        library,
        present,
        go,
        today,
        state: { ...empty, ...personal },
      }}
    >
      <StudyStudioWorkspace {...props} />
    </WorkshopContext.Provider>
  );
}
