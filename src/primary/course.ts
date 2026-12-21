import type { SubjectId } from '../types/subjects';
export type Grade = 3 | 4;
export type Language = 'es' | 'eu';
export const areas = {
  matematicas: ['Matemáticas|Matematika', 'math_geometry_art_1797491712160'],
  euskara: ['Euskara eta Literatura', 'euskadi_languages_art_1797490318040'],
  lengua: [
    'Lengua Castellana y Literatura|Gaztelania eta Literatura',
    'literature_magic_art_1797490320684',
  ],
  english: ['English', 'english_world_art_1797491714597'],
  'natur-zientziak': [
    'Conocimiento del Medio|Ingurunearen Ezagutza',
    'natur_zientziak_art_1797491711975',
  ],
  plastica: ['Educación Artística|Arte Hezkuntza', 'plastica_visual_art_1797494208654'],
  'educacion-fisica': ['Educación Física|Gorputz Hezkuntza', 'educacion_fisica_art_1797494209013'],
} as const satisfies Partial<Record<SubjectId, readonly [string, string]>>;
export type Area = keyof typeof areas;
export const subjects = Object.keys(areas) as Area[];
export const imageFor = (id: Area) => '/src/assets/images/' + areas[id][1] + '.jpg';
// Parallel explanations in ES | EU. Reading passages and language tasks stay in the target language.
export const tr = (value: string, lang: Language) => {
  const [es, eu] = value.split('|');
  return lang === 'eu' ? (eu ?? es) : es;
};
export const areaName = (id: Area, lang: Language) => tr(areas[id][0], lang);
export interface Check {
  prompt: string;
  options: string[];
  explanation: string;
  correctIndex: number;
}
export function q(
  prompt: string,
  answer: string,
  b: string,
  c: string,
  explanation: string,
): Check {
  return { prompt, options: [answer, b, c], correctIndex: 0, explanation };
}
export function unit(
  slug: string,
  title: string,
  guide: string,
  example: string,
  first: Check,
  second: Check,
  order: string,
  steps: string[],
  create: string,
) {
  return { slug, title, guide, example, questions: [first, second], order, steps, create };
}
export type Unit = ReturnType<typeof unit>;
export type Lesson = Unit & {
  grade: Grade;
  subject: Area;
  id: string;
  term: number;
  number: number;
};
export type Book = Record<Area, Unit[]>;
export function curriculum(grade: Grade, book: Book): Lesson[] {
  return subjects.flatMap((subject) =>
    book[subject].map((u, i) => ({
      ...u,
      subject,
      grade,
      id: 'lh' + grade + '-' + subject + '-' + u.slug,
      number: i + 1,
      term: Math.floor((i * 3) / book[subject].length) + 1,
    })),
  );
}
