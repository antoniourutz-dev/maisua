export type SubjectId =
  | 'lengua'
  | 'matematicas'
  | 'euskara'
  | 'natur-zientziak'
  | 'science'
  | 'english'
  | 'francais'
  | 'geografia-historia'
  | 'valores-eticos'
  | 'educacion-fisica'
  | 'plastica'
  | 'musica'
  | 'tecnologia';

export type NonLenguaSubjectId = Exclude<SubjectId, 'lengua'>;

export type SubjectLanguage = 'castellano' | 'euskera' | 'english' | 'francais';

export type SubjectAreaId = 'lenguas' | 'ciencias' | 'sociales' | 'artes';

export type SubjectTabId =
  | 'mapa-mental'
  | 'laboratorio'
  | 'teoria'
  | 'flashcards'
  | 'practica'
  | 'reto';

export type SubjectAccent =
  | 'violet'
  | 'indigo'
  | 'emerald'
  | 'teal'
  | 'sky'
  | 'rose'
  | 'amber';

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  basqueName: string;
  shortTitle: string;
  language: SubjectLanguage;
  languageLabel: string;
  area: SubjectAreaId;
  areaLabel: string;
  curriculumTag: string;
  subtitle: string;
  topicsSummary: string;
  illustration: string;
  illustrationAlt: string;
  accent: SubjectAccent;
  isOptativa?: boolean;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  callout?: {
    label: string;
    text: string;
  };
}

export interface LessonReferenceTable {
  title: string;
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonWorkedExample {
  title: string;
  problem: string;
  steps: {
    label: string;
    explanation: string;
    result?: string;
  }[];
  finalAnswer: string;
}

export interface LessonGlossaryItem {
  term: string;
  definition: string;
}

export interface SubjectLessonEnrichment {
  topicId: string;
  objectives: string[];
  sections: LessonSection[];
  referenceTable: LessonReferenceTable;
  workedExample: LessonWorkedExample;
  glossary: LessonGlossaryItem[];
  quickCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface SubjectTopic {
  id: string;
  number: string;
  title: string;
  spanishTitle?: string;
  summary: string;
  spanishSummary?: string;
  keyPoints: string[];
  examples: {
    highlight: string;
    content: string;
    note: string;
  }[];
  trick: string;
  examTrap: {
    wrong: string;
    right: string;
    why: string;
  };
}

export interface SubjectFlashcard {
  id: string;
  category: string;
  front: string;
  hint: string;
  back: string;
}

export interface SubjectPracticeQuestion {
  id: string;
  topicId?: string;
  topicTitle: string;
  prompt: string;
  context?: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubjectQuizQuestion {
  id: string;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SubjectQuickRound {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface SubjectCourseContent {
  id: NonLenguaSubjectId;
  language: SubjectLanguage;
  supportsSpanishHelper: boolean;
  helperToggleLabel?: string;
  topics: SubjectTopic[];
  flashcards: SubjectFlashcard[];
  practices: SubjectPracticeQuestion[];
  quiz: SubjectQuizQuestion[];
  quickRounds: SubjectQuickRound[];
}

export interface MindMapBranch {
  id: string;
  code: string;
  label: string;
  shortHook: string;
  visualFormula: string;
  explanation: string;
  examples: string[];
  memoryTip: string;
  tone: 'violet' | 'indigo' | 'emerald' | 'teal' | 'sky' | 'rose' | 'amber';
}

export interface VisualMatchPair {
  id: string;
  leftTitle: string;
  leftBadge?: string;
  rightMatch: string;
  explanation: string;
}

export interface SubjectVisualBundle {
  mindMapCenter: string;
  mindMapSubtitle: string;
  branches: MindMapBranch[];
  matchGameTitle: string;
  matchGameSubtitle: string;
  matchPairs: VisualMatchPair[];
}

export interface SubjectProgressRecord {
  visitedTabs: SubjectTabId[];
  masteredFlashcardIds: string[];
  completedPracticeIds: string[];
  bestQuizGrade: number | null; // over 10
  previousBestQuizGrade?: number;
  bestQuizBeforeOptionCorrection?: boolean;
  bestQuickScore: number;
}

export interface PlatformSubjectsProgress {
  optionHistoryVersion?: 1;
  points: number;
  subjects: Record<NonLenguaSubjectId, SubjectProgressRecord>;
}
