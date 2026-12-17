import type { NonLenguaSubjectId, SubjectCourseContent, SubjectId, SubjectLanguage } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { MATEMATICAS_CONTENT, SCIENCE_CONTENT } from '../data/subjectMathAndScience';
import { EUSKARA_CONTENT, NATUR_ZIENTZIAK_CONTENT } from '../data/subjectEuskaraAndNatur';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../data/subjectEnglishAndFrench';
import { GEOGRAFIA_HISTORIA_CONTENT, VALORES_ETICOS_CONTENT } from '../data/subjectGeografiaAndValores';
import { EDUCACION_FISICA_CONTENT, PLASTICA_CONTENT } from '../data/subjectEfAndPlastica';
import { MUSICA_CONTENT, TECNOLOGIA_CONTENT } from '../data/subjectMusicaAndTecnologia';
import { SUBJECT_VISUAL_BUNDLES } from '../data/subjectVisualExtras';
import { MEMORY_DECKS, TRUE_FALSE_ROUNDS } from '../data/gamesData';
import { FINAL_EXAM_QUESTIONS } from '../data/finalExam';

export type ArenaSubjectFilter = 'mixto' | SubjectId;

export interface MultiMemoryDeck {
  id: string;
  subjectId: SubjectId;
  subjectTitle: string;
  language: SubjectLanguage;
  languageLabel: string;
  title: string;
  subtitle: string;
  pairs: { id: string; a: string; b: string; tip: string }[];
}

export interface MultiTrueFalseRound {
  id: string;
  subjectId: SubjectId;
  subjectTitle: string;
  language: SubjectLanguage;
  tag: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface MultiTrivialRound {
  id: string;
  subjectId: SubjectId;
  subjectTitle: string;
  language: SubjectLanguage;
  tag: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const CONTENT_MAP: Record<NonLenguaSubjectId, SubjectCourseContent> = {
  matematicas: MATEMATICAS_CONTENT,
  euskara: EUSKARA_CONTENT,
  'natur-zientziak': NATUR_ZIENTZIAK_CONTENT,
  science: SCIENCE_CONTENT,
  english: ENGLISH_CONTENT,
  francais: FRANCAIS_CONTENT,
  'geografia-historia': GEOGRAFIA_HISTORIA_CONTENT,
  'valores-eticos': VALORES_ETICOS_CONTENT,
  'educacion-fisica': EDUCACION_FISICA_CONTENT,
  plastica: PLASTICA_CONTENT,
  musica: MUSICA_CONTENT,
  tecnologia: TECNOLOGIA_CONTENT,
};

const NON_LENGUA_IDS = Object.keys(CONTENT_MAP) as NonLenguaSubjectId[];

function getSubjectMeta(id: SubjectId) {
  return ALL_SUBJECTS_CATALOG.find((s) => s.id === id)!;
}

export function getAllMultiSubjectMemoryDecks(): MultiMemoryDeck[] {
  const lenguaMeta = getSubjectMeta('lengua');
  const lenguaDecks: MultiMemoryDeck[] = MEMORY_DECKS.map((deck) => ({
    id: `lengua-${deck.id}`,
    subjectId: 'lengua',
    subjectTitle: lenguaMeta.shortTitle,
    language: 'castellano',
    languageLabel: lenguaMeta.languageLabel,
    title: deck.title,
    subtitle: deck.subtitle,
    pairs: deck.pairs.map((p) => ({
      id: p.pairId,
      a: p.left,
      b: p.right,
      tip: p.tip,
    })),
  }));

  const otherDecks: MultiMemoryDeck[] = NON_LENGUA_IDS.map((subjectId) => {
    const meta = getSubjectMeta(subjectId);
    const bundle = SUBJECT_VISUAL_BUNDLES[subjectId];
    return {
      id: `subj-${subjectId}`,
      subjectId,
      subjectTitle: meta.shortTitle,
      language: meta.language,
      languageLabel: meta.languageLabel,
      title: bundle.matchGameTitle,
      subtitle: bundle.matchGameSubtitle,
      pairs: bundle.matchPairs.slice(0, 6).map((pair) => ({
        id: pair.id,
        a: pair.leftTitle,
        b: pair.rightMatch,
        tip: pair.explanation,
      })),
    };
  });

  return [...otherDecks, ...lenguaDecks];
}

export function getMemoryDecksForFilter(filter: ArenaSubjectFilter): MultiMemoryDeck[] {
  const all = getAllMultiSubjectMemoryDecks();
  if (filter === 'mixto') return all;
  return all.filter((d) => d.subjectId === filter);
}

export function getTrueFalseRoundsForFilter(filter: ArenaSubjectFilter): MultiTrueFalseRound[] {
  if (filter === 'lengua') {
    const meta = getSubjectMeta('lengua');
    return TRUE_FALSE_ROUNDS.map((r) => ({
      id: r.id,
      subjectId: 'lengua',
      subjectTitle: meta.shortTitle,
      language: 'castellano',
      tag: r.unitTag,
      statement: r.statement,
      isTrue: r.isTrue,
      explanation: r.explanation,
    }));
  }

  if (filter !== 'mixto') {
    const meta = getSubjectMeta(filter);
    const content = CONTENT_MAP[filter];
    return content.quickRounds.map((r, idx) => ({
      id: r.id,
      subjectId: filter,
      subjectTitle: meta.shortTitle,
      language: content.language,
      tag: `${meta.shortTitle} · #${idx + 1}`,
      statement: r.statement,
      isTrue: r.isTrue,
      explanation: r.explanation,
    }));
  }

  // Mixto Global: 1 round from each of the 13 official subjects!
  const mix: MultiTrueFalseRound[] = [];
  const lenguaFirst = TRUE_FALSE_ROUNDS[0];
  if (lenguaFirst) {
    mix.push({
      id: `mix-${lenguaFirst.id}`,
      subjectId: 'lengua',
      subjectTitle: 'Lengua',
      language: 'castellano',
      tag: 'Lengua · Castellano',
      statement: lenguaFirst.statement,
      isTrue: lenguaFirst.isTrue,
      explanation: lenguaFirst.explanation,
    });
  }

  NON_LENGUA_IDS.forEach((subjectId, i) => {
    const meta = getSubjectMeta(subjectId);
    const content = CONTENT_MAP[subjectId];
    const round = content.quickRounds[i % content.quickRounds.length];
    if (round) {
      mix.push({
        id: `mix-${round.id}`,
        subjectId,
        subjectTitle: meta.shortTitle,
        language: content.language,
        tag: `${meta.shortTitle} · ${meta.languageLabel}`,
        statement: round.statement,
        isTrue: round.isTrue,
        explanation: round.explanation,
      });
    }
  });

  return mix;
}

export function getTrivialRoundsForFilter(filter: ArenaSubjectFilter): MultiTrivialRound[] {
  if (filter === 'lengua') {
    return FINAL_EXAM_QUESTIONS.slice(0, 12).map((q) => ({
      id: `triv-${q.id}`,
      subjectId: 'lengua',
      subjectTitle: 'Lengua',
      language: 'castellano',
      tag: `Lengua · ${q.unitId.toUpperCase()}`,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
  }

  if (filter !== 'mixto') {
    const meta = getSubjectMeta(filter);
    const content = CONTENT_MAP[filter];
    const fromQuiz: MultiTrivialRound[] = content.quiz.map((q) => ({
      id: `triv-${q.id}`,
      subjectId: filter,
      subjectTitle: meta.shortTitle,
      language: content.language,
      tag: `${meta.shortTitle} · ${meta.languageLabel}`,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
    const fromPractice: MultiTrivialRound[] = content.practices.map((p) => ({
      id: `triv-${p.id}`,
      subjectId: filter,
      subjectTitle: meta.shortTitle,
      language: content.language,
      tag: `${meta.shortTitle} · ${p.topicTitle}`,
      prompt: p.prompt,
      options: p.options,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
    }));
    return [...fromQuiz, ...fromPractice].slice(0, 12);
  }

  // Mixto Global: 13 rounds — one from EVERY single official subject!
  const mix: MultiTrivialRound[] = [];
  const lenguaQ = FINAL_EXAM_QUESTIONS[0];
  if (lenguaQ) {
    mix.push({
      id: `mix-triv-${lenguaQ.id}`,
      subjectId: 'lengua',
      subjectTitle: 'Lengua',
      language: 'castellano',
      tag: 'Lengua · Castellano',
      prompt: lenguaQ.prompt,
      options: lenguaQ.options,
      correctIndex: lenguaQ.correctIndex,
      explanation: lenguaQ.explanation,
    });
  }

  NON_LENGUA_IDS.forEach((subjectId, idx) => {
    const meta = getSubjectMeta(subjectId);
    const content = CONTENT_MAP[subjectId];
    const q = content.quiz[idx % content.quiz.length];
    if (q) {
      mix.push({
        id: `mix-triv-${q.id}`,
        subjectId,
        subjectTitle: meta.shortTitle,
        language: content.language,
        tag: `${meta.shortTitle} · ${meta.languageLabel}`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
    }
  });

  return mix;
}
