import type { UnitId, UnitTabId } from '../types/course';
import type { NonLenguaSubjectId, SubjectTabId } from '../types/subjects';
import { UNIT1_EXAM_TRAPS, UNIT1_META, UNIT1_THEORY } from '../data/unit1Morphology';
import { UNIT2_EXAM_TRAPS, UNIT2_META, UNIT2_THEORY } from '../data/unit2Verbs';
import { UNIT3_EXAM_TRAPS, UNIT3_META, UNIT3_THEORY } from '../data/unit3Syntax';
import { UNIT4_EXAM_TRAPS, UNIT4_META, UNIT4_THEORY } from '../data/unit4Accentuation';
import { UNIT5_EXAM_TRAPS, UNIT5_META, UNIT5_THEORY } from '../data/unit5LanguagesEuskadi';
import { UNIT6_EXAM_TRAPS, UNIT6_META, UNIT6_THEORY } from '../data/unit6Communication';
import { UNIT7_EXAM_TRAPS, UNIT7_META, UNIT7_THEORY } from '../data/unit7Literature';
import { MATEMATICAS_CONTENT, SCIENCE_CONTENT } from '../data/subjectMathAndScience';
import { EUSKARA_CONTENT, NATUR_ZIENTZIAK_CONTENT } from '../data/subjectEuskaraAndNatur';
import { ENGLISH_CONTENT, FRANCAIS_CONTENT } from '../data/subjectEnglishAndFrench';
import { GEOGRAFIA_HISTORIA_CONTENT, VALORES_ETICOS_CONTENT } from '../data/subjectGeografiaAndValores';
import { EDUCACION_FISICA_CONTENT, PLASTICA_CONTENT } from '../data/subjectEfAndPlastica';
import { MUSICA_CONTENT, TECNOLOGIA_CONTENT } from '../data/subjectMusicaAndTecnologia';
import { SUBJECT_VISUAL_BUNDLES } from '../data/subjectVisualExtras';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';

export type SearchItemKind = 'teoria' | 'tabla' | 'trampa' | 'juego';

export interface SearchDocument {
  id: string;
  kind: SearchItemKind;
  title: string;
  snippet: string;
  unitId?: UnitId;
  unitLabel: string;
  targetTab?: UnitTabId;
  targetSubjectId?: NonLenguaSubjectId;
  targetSubjectTab?: SubjectTabId;
  targetView: 'unit' | 'subject' | 'games' | 'summary' | 'exam';
  keywords: string;
}

export const POPULAR_SEARCHES = [
  'ecuaciones',
  'txalaparta',
  'ley de ohm',
  'circulo cromatico',
  'pas 112',
  'santimamine',
  'huella ecologica',
  'zelula',
  'density',
  'nor-nork',
  'past simple',
  'être',
];

/**
 * Strips Spanish/French/Basque diacritics and normalizes case/spaces for forgiving instant search.
 */
export function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¡!¿?«»"'.,;:()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const ALL_UNIT_SOURCES = [
  { meta: UNIT1_META, theory: UNIT1_THEORY, traps: UNIT1_EXAM_TRAPS },
  { meta: UNIT2_META, theory: UNIT2_THEORY, traps: UNIT2_EXAM_TRAPS },
  { meta: UNIT3_META, theory: UNIT3_THEORY, traps: UNIT3_EXAM_TRAPS },
  { meta: UNIT4_META, theory: UNIT4_THEORY, traps: UNIT4_EXAM_TRAPS },
  { meta: UNIT5_META, theory: UNIT5_THEORY, traps: UNIT5_EXAM_TRAPS },
  { meta: UNIT6_META, theory: UNIT6_THEORY, traps: UNIT6_EXAM_TRAPS },
  { meta: UNIT7_META, theory: UNIT7_THEORY, traps: UNIT7_EXAM_TRAPS },
];

const EXTRA_SUBJECT_SOURCES = [
  MATEMATICAS_CONTENT,
  EUSKARA_CONTENT,
  NATUR_ZIENTZIAK_CONTENT,
  SCIENCE_CONTENT,
  ENGLISH_CONTENT,
  FRANCAIS_CONTENT,
  GEOGRAFIA_HISTORIA_CONTENT,
  VALORES_ETICOS_CONTENT,
  EDUCACION_FISICA_CONTENT,
  PLASTICA_CONTENT,
  MUSICA_CONTENT,
  TECNOLOGIA_CONTENT,
];

const SUBJECT_LAB_DOCS: SearchDocument[] = [
  {
    id: 'lab-mat',
    kind: 'tabla',
    title: 'Laboratorio Visual de Matemáticas: Fracciones, Balanza y Áreas',
    snippet: 'Explora fracciones irreducibles, ecuaciones de 1er grado y áreas de rectángulo y triángulo.',
    unitLabel: 'Matemáticas · Laboratorio Visual',
    targetSubjectId: 'matematicas',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'matematicas mates fracciones porcentajes balanza ecuaciones enteros mcm mcd geometria areas',
  },
  {
    id: 'lab-eus',
    kind: 'tabla',
    title: 'Aditz-Makina (NOR / NOR-NORK) eta Deklinabide Gurpila',
    snippet: 'Praktikatu euskarazko aditzak, -k ergatiboa eta deklinabidea (non, nora, nondik, noren).',
    unitLabel: 'Euskara · Laboratorio Visual',
    targetSubjectId: 'euskara',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'euskara euskera nor nork aditza deklinabidea ergatiboa dut ditut gara bertsolaritza',
  },
  {
    id: 'lab-nat',
    kind: 'tabla',
    title: 'Zelula Interaktiboa (Landarea vs Animalia) eta Gorbeiako Elika-katea',
    snippet: 'Arakatu nukleoa, mitokondria, kloroplastoa, 6 erreinuak, Urdaibai eta Zumaiako Flyscha.',
    unitLabel: 'Natur Zientziak · Laboratorio Visual',
    targetSubjectId: 'natur-zientziak',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'natur zientziak biologia geologia zelula celula kloroplastoa mitokondria erreinuak flysch urdaibai ekosistema',
  },
  {
    id: 'lab-sci',
    kind: 'tabla',
    title: 'Science Lab: States of Matter & Density Sink-or-Float Simulator',
    snippet: 'Slide temperature from Ice to Steam and test object density (D = m / V) in pure water.',
    unitLabel: 'Science (English) · Visual Lab',
    targetSubjectId: 'science',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'science physics chemistry matter states density float sink forces energy solar system scientific method',
  },
  {
    id: 'lab-eng',
    kind: 'tabla',
    title: 'English Tense Time Machine (Present, Past Simple & Future)',
    snippet: 'Transform affirmative, negative, and question sentences across Present Simple, Continuous, Past Simple & Going to.',
    unitLabel: 'English · Visual Lab',
    targetSubjectId: 'english',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'english ingles present simple continuous past simple irregular verbs comparatives superlatives going to will',
  },
  {
    id: 'lab-fra',
    kind: 'tabla',
    title: 'Conjugateur Magique -ER (Français 1º ESO)',
    snippet: 'Conjugue parler, aimer et habiter en direct avec la négation ne... pas, être, avoir et l’heure.',
    unitLabel: 'Français · Laboratorio Visual',
    targetSubjectId: 'francais',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'francais frances etre avoir verbes er parler aimer habiter negation heure famille college cafe',
  },
  {
    id: 'lab-gh',
    kind: 'tabla',
    title: 'Atlas Interactivo de Euskadi y Línea del Tiempo (Prehistoria a Roma)',
    snippet: 'Explora Bizkaia, Gipuzkoa y Araba, Santimamiñe, Ekain, Sorginetxe, Oiasso e Iruña-Veleia.',
    unitLabel: 'Geografía e Historia · Laboratorio Visual',
    targetSubjectId: 'geografia-historia',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'geografia historia mapa euskadi bizkaia gipuzkoa araba santimamine ekain sorginetxe oiasso iruna veleia roma grecia prehistoria',
  },
  {
    id: 'lab-ve',
    kind: 'tabla',
    title: 'Simulador de Huella Ecológica (5R) y Brújula de Asertividad',
    snippet: 'Calcula tu impacto ambiental diario y practica respuestas asertivas ante conflictos y ciberacoso.',
    unitLabel: 'Valores Éticos · Laboratorio Visual',
    targetSubjectId: 'valores-eticos',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'valores eticos civicos huella ecologica ods 5r autonomia asertividad derechos humanos ciberacoso empatia',
  },
  {
    id: 'lab-ef',
    kind: 'tabla',
    title: 'Monitor de Pulso Cardíaco y Simulador Protocolo PAS 112',
    snippet: 'Calcula tu zona aeróbica saludable a partir de tus latidos en 15 segundos y domina Proteger-Avisar-Socorrer.',
    unitLabel: 'Educación Física · Laboratorio Visual',
    targetSubjectId: 'educacion-fisica',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'educacion fisica gorputz hezkuntza pulso frecuencia cardiaca pas 112 primeros auxilios jolasa jokoa brujula orientacion mochila',
  },
  {
    id: 'lab-pl',
    kind: 'tabla',
    title: 'Taller de Círculo Cromático CMY y Visor de Planos de Cine',
    snippet: 'Mezcla colores primarios, descubre complementarios y prueba encuadres de cine (PG, PM, PP, PD).',
    unitLabel: 'Plástica · Laboratorio Visual',
    targetSubjectId: 'plastica',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'plastica visual audiovisual circulo cromatico color complementarios cian magenta amarillo planos cine picado contrapicado mediatriz bisectriz comic',
  },
  {
    id: 'lab-mu',
    kind: 'tabla',
    title: 'Piano Interactivo DO-DO’ y Caja de Ritmos Txalaparta 4/4',
    snippet: 'Toca notas reales en Hz, crea ritmos de txalaparta y domina cualidades del sonido y familias instrumentales.',
    unitLabel: 'Música · Laboratorio Visual',
    targetSubjectId: 'musica',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'musica sonido altura timbre intensidad duracion pentagrama figuras compas txistu txalaparta trikitixa saxofon piano voz soprano tenor',
  },
  {
    id: 'lab-te',
    kind: 'tabla',
    title: 'Simulador de Circuito Ley de Ohm (V = I·R) y Robot por Bloques',
    snippet: 'Ajusta voltaje y resistencia para ver brillar la bombilla y ejecuta algoritmos paso a paso.',
    unitLabel: 'Tecnología · Laboratorio Visual',
    targetSubjectId: 'tecnologia',
    targetSubjectTab: 'laboratorio',
    targetView: 'subject',
    keywords: 'tecnologia digitalizacion electricidad ley de ohm circuito serie paralelo triangulacion scratch bloques algoritmo hardware software ram cpu phishing',
  },
];

const CURATED_TABLE_DOCS: SearchDocument[] = [
  ...SUBJECT_LAB_DOCS,
  {
    id: 'tbl-u1-prep',
    kind: 'tabla',
    title: 'Las 23 preposiciones oficiales (RAE) y cuadro de las 9 categorías',
    snippet: 'a, ante, bajo, cabe, con, contra, de, desde, durante, en, entre, hacia, hasta, mediante, para, por, según, sin, so, sobre, tras, versus, vía.',
    unitId: 'u1',
    unitLabel: 'Lengua · Unidad 1 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'preposiciones lista completa categorias gramaticales grados adjetivo determinantes',
  },
  {
    id: 'tbl-u2-conj',
    kind: 'tabla',
    title: 'Tablas completas de conjugación: amar, temer, partir e irregulares',
    snippet: 'Todos los tiempos de Indicativo, Subjuntivo, Imperativo, formas no personales y verbos irregulares frecuentes.',
    unitId: 'u2',
    unitLabel: 'Lengua · Unidad 2 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'conjugaciones amar temer partir indicativo subjuntivo imperativo haber ser estar ir tener verbos irregulares',
  },
  {
    id: 'tbl-u3-sintagmas',
    kind: 'tabla',
    title: 'Tabla de los 5 sintagmas y preguntas-truco de complementos',
    snippet: 'SN, SV, SAdj, SAdv, SPrep · Atributo (LO), CD (lo/la/los/las), CI (le/les), CC y Predicativo.',
    unitId: 'u3',
    unitLabel: 'Lengua · Unidad 3 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'sintagmas nucleo atributo complemento directo cd indirecto ci circunstancial cc predicativo cpvo',
  },
  {
    id: 'tbl-u4-diacritica',
    kind: 'tabla',
    title: 'Combinaciones de diptongo, hiato, triptongo y tabla de tilde diacrítica',
    snippet: 'Vocales abiertas/cerradas y los 8 pares de monosílabos (tú/tu, él/el, mí/mi, sí/si, té/te, dé/de, sé/se, más/mas).',
    unitId: 'u4',
    unitLabel: 'Lengua · Unidad 4 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'diptongo hiato triptongo tilde diacritica agudas llanas esdrujulas monosílabos',
  },
  {
    id: 'tbl-u5-euskadi',
    kind: 'tabla',
    title: 'Mapa oficial de las 5 lenguas de España y tabla de vasquismos',
    snippet: 'Euskera (prerromana), castellano, catalán/valenciano, gallego, aranés y vasquismos como izquierda, chabola, pizarra o sirimiri.',
    unitId: 'u5',
    unitLabel: 'Lengua · Unidad 5 · Tablas (Euskadi)',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'euskera vasquismos lenguas espana euskadi bilinguismo catalan gallego aranes euskaltzaindia',
  },
  {
    id: 'tbl-u6-conectores',
    kind: 'tabla',
    title: 'Los 6 elementos de la comunicación y caja de conectores textuales',
    snippet: 'Emisor, receptor, mensaje, código, canal, contexto + conectores de orden, contraste (sin embargo), causa y consecuencia.',
    unitId: 'u6',
    unitLabel: 'Lengua · Unidad 6 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'comunicacion codigo canal conectores textuales cohesion coherencia adecuacion noticia 6w bulos',
  },
  {
    id: 'tbl-u7-figuras',
    kind: 'tabla',
    title: 'Cuadro de géneros literarios y las 7 figuras retóricas de 1º ESO',
    snippet: 'Narrativa, lírica, teatro + metáfora, comparación, personificación, hipérbole, anáfora, aliteración y epíteto.',
    unitId: 'u7',
    unitLabel: 'Lengua · Unidad 7 · Tablas',
    targetTab: 'tablas',
    targetView: 'unit',
    keywords: 'generos literarios narrativa lirica teatro figuras retoricas metafora comparacion simil personificacion hiperbole anafora epiteto metrica sinalefa rima',
  },
];

const GAME_DOCS: SearchDocument[] = [
  {
    id: 'game-caza',
    kind: 'juego',
    title: 'Cazapalabras Relámpago (Categorías gramaticales)',
    snippet: 'Atrapa la categoría de la palabra destacada con rachas x3 y comodín 50/50.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego categorias morfologia determinante sustantivo adjetivo pronombre adverbio',
  },
  {
    id: 'game-verbos',
    kind: 'juego',
    title: 'Máquina del Tiempo Verbal (Verbos)',
    snippet: 'Resuelve tiempos compuestos, voz pasiva, subjuntivo y trampas verbales.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego verbos tiempos conjugacion subjuntivo voz pasiva recuperamos',
  },
  {
    id: 'game-sintaxis',
    kind: 'juego',
    title: 'Cazador de Sintagmas (Oración simple)',
    snippet: 'Toca directamente el Sujeto, Atributo, CD, CI, CC o Predicativo en cada oración.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego sintaxis sujeto omitido impersonal atributo cd ci predicativo',
  },
  {
    id: 'game-tildes',
    kind: 'juego',
    title: 'Duelo de Vocales y Tildes',
    snippet: 'Clasifica palabras en diptongo, hiato o triptongo y decide si llevan tilde.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego tildes diptongo hiato triptongo decia leed agua',
  },
  {
    id: 'game-memory',
    kind: 'juego',
    title: 'Parejas Relámpago (Memory con 5 mazos)',
    snippet: 'Empareja tildes diacríticas, participios, sintaxis, lenguas de Euskadi o figuras literarias.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego memory parejas euskadi euskera literatura metafora participios diacritica',
  },
  {
    id: 'game-tf',
    kind: 'juego',
    title: '¡Alerta Profe! Verdadero o Trampa',
    snippet: 'Detecta al vuelo afirmaciones verdaderas y trampas de examen de las 7 unidades de Euskadi.',
    unitLabel: 'Sala de Juegos · Lengua',
    targetView: 'games',
    keywords: 'juego verdadero falso trampa examen euskadi condicional literatura comunicacion',
  },
];

let cachedIndex: SearchDocument[] | null = null;

export function getSearchIndex(): SearchDocument[] {
  if (cachedIndex) return cachedIndex;

  const docs: SearchDocument[] = [...CURATED_TABLE_DOCS, ...GAME_DOCS];

  // Index all 12 non-Lengua subjects (Mind Map + Topics + Exam Traps + Visual Match & Reto Games)
  for (const subj of EXTRA_SUBJECT_SOURCES) {
    const meta = ALL_SUBJECTS_CATALOG.find((m) => m.id === subj.id)!;
    const visual = SUBJECT_VISUAL_BUNDLES[subj.id];

    docs.push({
      id: `subj-mm-${subj.id}`,
      kind: 'tabla',
      title: `Mapa Mental Interactivo: ${meta.title}`,
      snippet: visual.mindMapSubtitle,
      unitLabel: `${meta.shortTitle} · Mapa Mental`,
      targetSubjectId: subj.id,
      targetSubjectTab: 'mapa-mental',
      targetView: 'subject',
      keywords: `mapa mental esquema visual ${meta.title} ${meta.basqueName} ${visual.branches.map((b) => `${b.label} ${b.shortHook}`).join(' ')}`,
    });

    for (const topic of subj.topics) {
      docs.push({
        id: `subj-th-${topic.id}`,
        kind: 'teoria',
        title: topic.title,
        snippet: topic.summary,
        unitLabel: `${meta.shortTitle} · ${topic.number}`,
        targetSubjectId: subj.id,
        targetSubjectTab: 'teoria',
        targetView: 'subject',
        keywords: `${meta.title} ${meta.basqueName} ${meta.languageLabel} ${topic.spanishTitle ?? ''} ${topic.spanishSummary ?? ''} ${topic.keyPoints.join(' ')} ${topic.trick}`,
      });

      docs.push({
        id: `subj-tr-${topic.id}`,
        kind: 'trampa',
        title: `Trampa en ${meta.shortTitle}: ${topic.examTrap.right}`,
        snippet: topic.examTrap.why,
        unitLabel: `${meta.shortTitle} · Trampa de examen`,
        targetSubjectId: subj.id,
        targetSubjectTab: 'teoria',
        targetView: 'subject',
        keywords: `${meta.title} ${meta.basqueName} ${topic.title} ${topic.examTrap.wrong} ${topic.examTrap.right}`,
      });
    }

    docs.push({
      id: `subj-game-${subj.id}`,
      kind: 'juego',
      title: `${visual.matchGameTitle} y Reto Relámpago (${meta.shortTitle})`,
      snippet: `${visual.matchGameSubtitle} Incluye Verdadero o Trampa con rachas x3 y Mini-Examen oficial /10.`,
      unitLabel: `${meta.shortTitle} · Juegos y Test`,
      targetSubjectId: subj.id,
      targetSubjectTab: 'reto',
      targetView: 'subject',
      keywords: `juego parejas reto flashcards tarjetas test examen ${meta.title} ${meta.basqueName} ${meta.shortTitle} ${meta.languageLabel}`,
    });
  }

  // Index all 7 units of Lengua Castellana
  for (const src of ALL_UNIT_SOURCES) {
    for (const block of src.theory) {
      docs.push({
        id: `th-${block.id}`,
        kind: 'teoria',
        title: block.title,
        snippet: block.summary,
        unitId: src.meta.id,
        unitLabel: `Lengua · ${src.meta.number} · Teoría`,
        targetTab: 'explicacion',
        targetView: 'unit',
        keywords: `lengua castellana ${src.meta.title} ${block.keyPoints.join(' ')} ${block.tip ?? ''}`,
      });
    }

    for (const trap of src.traps) {
      docs.push({
        id: `tr-${trap.id}`,
        kind: 'trampa',
        title: trap.title,
        snippet: trap.trick,
        unitId: src.meta.id,
        unitLabel: `Lengua · ${src.meta.number} · Trampa de examen`,
        targetTab: 'errores',
        targetView: 'unit',
        keywords: `lengua castellana ${trap.wrongExample} ${trap.rightExample} ${trap.explanation}`,
      });
    }
  }

  cachedIndex = docs;
  return docs;
}

export function searchCourseContent(
  query: string,
  kindFilter: 'all' | SearchItemKind = 'all',
  limit = 14
): SearchDocument[] {
  const index = getSearchIndex();
  const filtered = kindFilter === 'all' ? index : index.filter((d) => d.kind === kindFilter);

  const normQuery = normalizeForSearch(query);
  if (!normQuery) {
    return filtered.slice(0, Math.min(8, limit));
  }

  const tokens = normQuery.split(' ').filter((t) => t.length >= 2);
  if (tokens.length === 0) {
    return filtered.slice(0, Math.min(8, limit));
  }

  const scored: { doc: SearchDocument; score: number }[] = [];

  for (const doc of filtered) {
    const titleNorm = normalizeForSearch(doc.title);
    const snippetNorm = normalizeForSearch(doc.snippet);
    const kwNorm = normalizeForSearch(`${doc.unitLabel} ${doc.keywords}`);
    const full = `${titleNorm} ${snippetNorm} ${kwNorm}`;

    const allPresent = tokens.every((tok) => full.includes(tok));
    if (!allPresent) continue;

    let score = 0;
    if (titleNorm.includes(normQuery)) score += 30;
    for (const tok of tokens) {
      if (titleNorm.includes(tok)) score += 12;
      if (snippetNorm.includes(tok)) score += 6;
      if (kwNorm.includes(tok)) score += 3;
    }
    if (doc.kind === 'tabla') score += 2;

    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.doc);
}
