import type { SubjectId } from './subjects';

export type StudioTabId = 'calendario' | 'pizarra' | 'esquemas' | 'tarjetas';

export type WhiteboardPaper = 'blank' | 'grid' | 'lined' | 'chalkboard' | 'axes';

export interface SavedWhiteboardNote {
  id: string;
  title: string;
  subjectId: SubjectId;
  paper: WhiteboardPaper;
  dataUrl: string;
  updatedAt: number;
}

export interface MindMapBranch {
  id: string;
  title: string;
  color: 'violet' | 'emerald' | 'sky' | 'amber' | 'rose' | 'indigo';
  items: string[];
}

export interface CustomMindMap {
  id: string;
  title: string;
  centerTopic: string;
  subjectId: SubjectId;
  branches: MindMapBranch[];
  updatedAt: number;
}

export interface CustomFlashcard {
  id: string;
  subjectId: SubjectId;
  front: string;
  back: string;
  hint?: string;
  box: 1 | 2 | 3; // Leitner mastery box: 1 = Repasar, 2 = En proceso, 3 = Dominada
  createdAt: number;
}

export type ExamPriority = 'alta' | 'media' | 'baja';

export interface ExamEvent {
  id: string;
  subjectId: SubjectId;
  title: string;
  date: string; // YYYY-MM-DD
  topics: string;
  priority: ExamPriority;
  planGenerated?: boolean;
}

export interface StudyTask {
  id: string;
  date: string; // YYYY-MM-DD
  subjectId: SubjectId;
  title: string;
  minutes: number;
  done: boolean;
  linkedExamId?: string;
  lessonId?: string;
  rewarded?: boolean;
}

export type CalendarStickerId =
  | 'examen'
  | 'entrega'
  | 'excursion'
  | 'deporte'
  | 'cumple'
  | 'musica'
  | 'repaso'
  | 'estrella'
  | 'descanso'
  | 'alerta';

export interface StudyStudioState {
  exams: ExamEvent[];
  tasks: StudyTask[];
  dateStickers: Record<string, CalendarStickerId[]>;
  flashcards: CustomFlashcard[];
  mindMaps: CustomMindMap[];
  whiteboards: SavedWhiteboardNote[];
  pomodoroSessionsCompleted: number;
}
