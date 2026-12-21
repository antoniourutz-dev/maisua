import type { NonLenguaSubjectId, SubjectTabId } from './subjects';
import type { StudioTabId } from './studio';

export type UnitId = 'u1' | 'u2' | 'u3' | 'u4' | 'u5' | 'u6' | 'u7';

export type CurriculumBlockId = 'bloque1' | 'bloque2' | 'bloque3' | 'bloque4';

export type UnitTabId = 'explicacion' | 'tablas' | 'guiado' | 'practica' | 'errores' | 'test';

export type AppView =
  | { type: 'hub' }
  | { type: 'expedition'; skill?: import('../expedition/path').Skill; report?: boolean }
  | { type: 'catalog' }
  | { type: 'projects'; id?: string }
  | { type: 'notebook' }
  | { type: 'achievements' }
  | { type: 'subject'; subjectId: NonLenguaSubjectId; tab: SubjectTabId; topic?: string }
  | { type: 'home' }
  | { type: 'unit'; unitId: UnitId; tab: UnitTabId; anchor?: string }
  | { type: 'games'; subject?: import('./subjects').SubjectId }
  | { type: 'studio'; tab?: StudioTabId; id?: string; date?: string }
  | { type: 'summary' }
  | { type: 'review'; subject?: import('./subjects').SubjectId }
  | { type: 'exam' };

export interface TheoryBlock {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
  examples: {
    sentence: string;
    highlight: string;
    note: string;
  }[];
  tip?: string;
}

export interface ExamTrap {
  id: string;
  title: string;
  wrongExample: string;
  rightExample: string;
  explanation: string;
  trick: string;
}

export interface QuizQuestion {
  id: string;
  unitId: UnitId;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  trapTag?: string;
}

export interface MistakeRecord {
  questionId: string;
  unitId: UnitId;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  lastWrongIndex: number;
  explanation: string;
  addedAt: number;
  attempts: number;
}

export interface UnitProgress {
  visitedTabs: UnitTabId[];
  practiceCompletedIds: string[];
  bestTestScore: number | null;
  testTotal: number;
  previousTestBest?: { score: number; total: number };
  bestTestBeforeOptionCorrection?: boolean;
}

export interface ExamAttempt {
  score: number;
  total: number;
  gradeOver10: number;
  byUnit: Record<UnitId, { correct: number; total: number }>;
  completedAt: number;
  beforeOptionCorrection?: boolean;
}

export interface CourseProgress {
  optionHistoryVersion?: 1;
  previousExamAttempts?: ExamAttempt[];
  points: number;
  units: Record<UnitId, UnitProgress>;
  mistakes: MistakeRecord[];
  masteredMistakeIds: string[];
  gameHighScores: Record<
    | 'lluvia-meteoritos'
    | 'constructor-expres'
    | 'descifra-concepto'
    | 'trivial-global'
    | 'cazapalabras'
    | 'detective-verbos'
    | 'constructor-sintaxis'
    | 'duelo-tildes'
    | 'parejas-relampago'
    | 'verdadero-trampa',
    number
  >;
  previousGameHighScores?: Partial<CourseProgress['gameHighScores']>;
  bestExam: ExamAttempt | null;
  lastExam: ExamAttempt | null;
}

/* Unit 1 Morphology Practice */
export interface MorphWordItem {
  word: string;
  category:
    | 'Determinante'
    | 'Sustantivo'
    | 'Adjetivo'
    | 'Pronombre'
    | 'Verbo'
    | 'Adverbio'
    | 'Preposición'
    | 'Conjunción'
    | 'Interjección';
  subcategory: string;
  explanation: string;
}

export interface MorphSentenceExercise {
  id: string;
  title: string;
  sentence: string;
  level: 'Básico' | 'Intermedio' | 'Examen';
  words: MorphWordItem[];
}

/* Unit 2 Verb Template Practice */
export interface VerbTemplateFields {
  infinitivo: string;
  conjugacion: '1ª (-ar)' | '2ª (-er)' | '3ª (-ir)';
  persona: '1ª' | '2ª' | '3ª' | 'No tiene';
  numero: 'Singular' | 'Plural' | 'No tiene';
  tiempo: string;
  modo: 'Indicativo' | 'Subjuntivo' | 'Imperativo' | 'Forma no personal';
  forma: 'Personal' | 'No personal';
  voz: 'Activa' | 'Pasiva';
}

export interface VerbExerciseItem {
  id: string;
  verbForm: string;
  contextSentence?: string;
  expected: VerbTemplateFields;
  alternatives?: Partial<Record<keyof VerbTemplateFields, string[]>>;
  explanation: string;
  examNote?: string;
}

export interface GuidedVerbExample {
  id: string;
  verbForm: string;
  context?: string;
  template: Record<keyof VerbTemplateFields, string>;
  steps: string[];
  trapWarning?: string;
}

/* Unit 3 Syntax Practice */
export interface SyntaxChunk {
  text: string;
  phraseType: 'SN' | 'SV' | 'SAdj' | 'SAdv' | 'SPrep' | 'Núcleo verbal';
  functionRole:
    | 'Sujeto'
    | 'Núcleo del Predicado'
    | 'Atributo'
    | 'Complemento Directo (CD)'
    | 'Complemento Indirecto (CI)'
    | 'CC de Lugar (CCL)'
    | 'CC de Tiempo (CCT)'
    | 'CC de Modo (CCM)'
    | 'CC de Cantidad (CCCant)'
    | 'CC de Compañía (CCComp)'
    | 'Complemento Predicativo (CPvo)';
  nucleus: string;
  explanation: string;
}

export interface SyntaxExerciseItem {
  id: string;
  sentence: string;
  level: 'Básico' | 'Intermedio' | 'Examen';
  subjectType: 'Sujeto expreso' | 'Sujeto omitido' | 'Oración impersonal';
  subjectLabel: string;
  predicateType: 'Predicado Verbal (PV)' | 'Predicado Nominal (PN)';
  chunks: SyntaxChunk[];
  summaryExplanation: string;
}

/* Unit 4 Syllable / Diptongo / Hiato / Accent Practice */
export interface SyllableExerciseItem {
  id: string;
  word: string;
  syllables: string;
  phenomenon: 'Diptongo' | 'Hiato' | 'Triptongo' | 'Ninguno';
  accentClass: 'Aguda' | 'Llana' | 'Esdrújula' | 'Sobreesdrújula';
  explanation: string;
}

export interface TildeExerciseItem {
  id: string;
  plainWord: string;
  accentedWord: string;
  accentIndex: number | null;
  ruleOption: string;
  ruleOptions: string[];
  contextSentence: string;
  explanation: string;
}

/* Units 5, 6, 7 Interactive Practice Challenges */
export interface ConceptChoiceExercise {
  id: string;
  tag: string;
  level: 'Básico' | 'Intermedio' | 'Examen';
  prompt: string;
  excerpt?: string;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
}

export interface GuidedStepExample {
  id: string;
  title: string;
  subtitle: string;
  prompt: string;
  steps: {
    label: string;
    detail: string;
    result: string;
  }[];
  finalTakeaway: string;
}
