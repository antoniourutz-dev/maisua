import type { SubjectId } from '../types/subjects';

export interface CurriculumCoverageSpec {
  subjectId: SubjectId;
  decreeRef: string;
  officialNameEs: string;
  officialNameEu: string;
  blocksTitle: string;
  blocks: string[];
  scopeNote: string;
}

export const CURRICULUM_COVERAGE_BY_SUBJECT: Record<SubjectId, CurriculumCoverageSpec> = {
  lengua: {
    subjectId: 'lengua',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Lengua Castellana y Literatura',
    officialNameEu: 'Gaztelania eta Literatura',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Las lenguas y sus hablantes: realidad plurilingüe de Euskadi (euskera, castellano, dialectos y convivencia lingüística).',
      'B. Comunicación: elementos, funciones del lenguaje, tipos de texto y normas de ortografía y acentuación (diptongos, hiatos, tilde diacrítica).',
      'C. Educación literaria: géneros narrativo, lírico y dramático, métrica básica y principales figuras retóricas.',
      'D. Reflexión sobre la lengua: todas las categorías gramaticales, conjugación verbal completa (indicativo, subjuntivo, imperativo, formas no personales, voz pasiva) y análisis de sintagmas y oración simple.',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  euskara: {
    subjectId: 'euskara',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Lengua Vasca y Literatura',
    officialNameEu: 'Euskara eta Literatura',
    blocksTitle: 'Ikasteko gaiak',
    blocks: [
      'A. Hizkuntzak eta hiztunak: euskara batua, Euskaltzaindia, euskalkiak eta Euskadiko hizkuntza-aniztasuna.',
      'B. Komunikazioa: testu-motak (narrazioa, deskribapena, azalpena, iritzia), testu-antolatzaileak eta euskara batuko ortografia (H, txistukariak).',
      'C. Literatura-hezkuntza: ahozko tradizioa, euskal mitologia, bertsolaritza (neurria, errima) eta lehen euskal liburua (Bernart Etxepare, 1545).',
      'D. Hizkuntzari buruzko hausnarketa: NOR, NOR-NORK eta NOR-NORI aditz-sistemak, ergatiboa (-K) eta deklinabide kasu nagusiak.',
    ],
    scopeNote: 'Orientaziorako materiala. Galdetu ikastetxean zer landuko duzuen.',
  },
  matematicas: {
    subjectId: 'matematicas',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Matemáticas',
    officialNameEu: 'Matematika',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Sentido numérico: números enteros (ℤ), divisibilidad (m.c.m. y M.C.D.), fracciones, decimales, porcentajes y proporcionalidad directa.',
      'B. Sentido de la medida: cambios de unidades (longitud, superficie m², volumen m³) y sistema sexagesimal (horas, minutos y ángulos).',
      'C. Sentido espacial: ángulos de triángulos (180°), perímetros, áreas de figuras planas y teorema de Pitágoras.',
      'D. Sentido algebraico: lenguaje algebraico, monomios, ecuaciones de 1er grado, plano cartesiano (x, y) y funciones lineales básicas.',
      'E. Sentido estocástico: estadística descriptiva (media, mediana, moda) y probabilidad básica mediante la Regla de Laplace.',
      'F. Sentido socioafectivo: estrategias de resolución de problemas cotidianos y comprobación de resultados.',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  'natur-zientziak': {
    subjectId: 'natur-zientziak',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Biología y Geología',
    officialNameEu: 'Biologia eta Geologia',
    blocksTitle: 'Ikasteko gaiak',
    blocks: [
      'A. Proiektu zientifikoa: metodo zientifikoaren pausoak, hipotesiak, aldagaiak eta laborategiko tresnak.',
      'B. Geologia: Lurraren geruzak (geosfera, hidrosfera, atmosfera), arroken zikloa eta Euskal Kostaldeko Geoparkea (Zumaiako Flyscha).',
      'C. Zelula eta izaki bizidunak: zelula prokariotoa eta eukariotoa (animalia/landarea), 3 bizi-funtzioak eta 6 erreinuak (Eubacteria, Archaea, Protista, Fungi, Plantae, Animalia).',
      'D. Ekologia eta Osasun Bakarra (One Health): biotopoa, biozenosia, elika-kateak, Urdaibai, Gorbeia eta jasangarritasuna.',
    ],
    scopeNote: 'Orientaziorako materiala. Galdetu ikastetxean zer landuko duzuen.',
  },
  science: {
    subjectId: 'science',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Ciencias de la Naturaleza (itinerario CLIL en inglés)',
    officialNameEu: 'Zientziak (Ingelesez)',
    blocksTitle: 'Study guide',
    blocks: [
      'A. Scientific Method & Lab Skills: fair tests, independent/dependent/controlled variables, SI units, and lab safety.',
      'B. Matter, Mixtures & Density: kinetic particle model, state changes, pure substances vs. mixtures, separation methods (filtration, evaporation, decantation, magnetism), and D = m / V.',
      'C. Forces, Motion & Energy: contact/non-contact forces, speed (v = d / t), mass vs. weight, Newton’s laws, heat transfer (conduction, convection, radiation), and renewable energy.',
      'D. Earth & Solar System: inner rocky planets vs. outer giants, rotation (day/night), tilted revolution (seasons), and eclipses.',
    ],
    scopeNote: 'Units 2–3 map to Ciencias de la Naturaleza for years 1–2 (Decree 77/2023, Annex III, pp. 203–205). The Science and CLIL teaching review is pending. Check your school programme.',
  },
  english: {
    subjectId: 'english',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Lengua Extranjera (Inglés)',
    officialNameEu: 'Atzerriko Hizkuntza (Ingelesa)',
    blocksTitle: 'Study guide',
    blocks: [
      'A. Communication: everyday spoken & written functions (routines, past stories, future plans, polite requests in shops & cafés).',
      'B. Plurilingualism & Grammar: Present Simple vs. Continuous, Past Simple (regular & irregular), comparatives/superlatives, quantifiers, be going to/will, and modals.',
      'C. Interculturality: English-speaking cultures, respect for linguistic diversity, and connecting Basque local contexts with international communication.',
    ],
    scopeNote: 'Practice materials. Check your school programme for assessment criteria.',
  },
  francais: {
    subjectId: 'francais',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Segunda Lengua Extranjera (Francés)',
    officialNameEu: 'Aukerakoa · Bigarren Atzerriko Hizkuntza (Frantsesa)',
    blocksTitle: 'Guide de révision',
    blocks: [
      'A. Communication : salutations, se présenter, parler de sa famille, du collège, de l’heure, de sa ville et commander poliment au café.',
      'B. Plurilinguisme et grammaire : verbes être, avoir, aller, faire, verbes réguliers en -ER, négation (ne... pas), articles, possessifs et contractions (au/aux).',
      'C. Interculturalité : découverte de la francophonie (France, Belgique, Suisse, Québec) et ouverture culturelle européenne.',
    ],
    scopeNote: 'Ressources pour s’entraîner. Consulte le programme de ton établissement.',
  },
  'geografia-historia': {
    subjectId: 'geografia-historia',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Geografía e Historia',
    officialNameEu: 'Geografia eta Historia',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Retos del mundo actual y Tierra: coordenadas geográficas (latitud/longitud), escalas de mapas, rotación/traslación y climas.',
      'B. Geografía de Euskadi: vertiente cantábrica (Nervión, Oria) vs. mediterránea (Zadorra), Montes Vascos, clima oceánico y paisajes.',
      'C. Sociedades y territorios (Prehistoria): Paleolítico (cuevas de Ekain y Santimamiñe), Revolución Neolítica y Edad de los Metales (dólmenes vascos).',
      'D. Edad Antigua y compromiso cívico: Mesopotamia, Egipto, Grecia clásica (democracia) y Roma (puertos de Oiasso e Iruña-Veleia).',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  'valores-eticos': {
    subjectId: 'valores-eticos',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Educación en Valores Cívicos y Éticos',
    officialNameEu: 'Balio Zibiko eta Etikoetako Hezkuntza',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Autoconocimiento y autonomía moral: emociones, autoestima, asertividad, empatía y toma de decisiones responsables.',
      'B. Sociedad, justicia y democracia: Derechos Humanos (1948), Derechos de la Infancia, igualdad de género y mediación pacífica.',
      'C. Ciudadanía digital crítica: privacidad, contraste de bulos y prevención activa del ciberacoso.',
      'D. Sostenibilidad y ética ambiental: huella ecológica, economía circular (5R) y Objetivos de Desarrollo Sostenible (Agenda 2030).',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  'educacion-fisica': {
    subjectId: 'educacion-fisica',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Educación Física',
    officialNameEu: 'Gorputz Hezkuntza',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Vida activa y saludable: capacidades físicas básicas (R-F-V-F), cálculo de frecuencia cardíaca (FCM), calentamiento e higiene postural.',
      'B. Seguridad y primeros auxilios: Protocolo PAS (Proteger, Avisar 112 SOS Deiak, Socorrer) y prevención de lesiones.',
      'C. Cultura motriz de Euskadi: juegos tradicionales (jolasa vs. jokoa), Herri Kirolak, juego limpio (Fair Play) y deporte inclusivo.',
      'D. Interacción con el entorno y expresión: orientación en montaña (brújula, senderos PR/GR) y danza/expresión corporal.',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  plastica: {
    subjectId: 'plastica',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Educación Plástica, Visual y Audiovisual',
    officialNameEu: 'Plastika, Ikusizko eta Ikus-entzunezko Hezkuntza',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Patrimonio artístico y lenguaje visual: punto, línea, plano, texturas táctiles/visuales y equilibrio compositivo.',
      'B. Teoría del color: síntesis sustractiva (CMY) vs. aditiva (RGB), círculo cromático, colores cálidos, fríos y complementarios.',
      'C. Geometría y dibujo técnico: escuadra y cartabón, mediatriz, bisectriz, polígonos regulares y simetrías.',
      'D. Imagen y comunicación audiovisual: encuadres y planos de cine (PG, PM, PP), ángulos (picado/contrapicado), cómic y storyboard.',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  musica: {
    subjectId: 'musica',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Música',
    officialNameEu: 'Musika',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Escucha y percepción: las 4 cualidades del sonido (altura, duración, intensidad y timbre) y audición activa.',
      'B. Lenguaje musical e interpretación: pentagrama, clave de sol, figuras rítmicas (redonda a corchea) y compases.',
      'C. Familias instrumentales: cuerda, viento madera/metal, percusión y música electrónica.',
      'D. Contextos y patrimonio vasco: txistu y tamboril, txalaparta, trikitixa, alboka y respeto a la diversidad musical.',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
  tecnologia: {
    subjectId: 'tecnologia',
    decreeRef: 'Maisua · 1.º ESO / 1. DBH',
    officialNameEs: 'Iniciación a la Tecnología y la Digitalización',
    officialNameEu: 'Teknologia eta Digitalizazioa',
    blocksTitle: 'Guía de contenidos',
    blocks: [
      'A. Proceso de resolución de problemas tecnológicos: análisis, diseño, construcción, prueba y estructuras resistentes (triangulación).',
      'B. Electricidad básica: magnitudes (voltaje V, resistencia Ω, intensidad A), circuitos serie/paralelo y Ley de Ohm (I = V / R).',
      'C. Pensamiento computacional y programación: algoritmos, secuencias, bucles, condicionales y robótica educativa.',
      'D. Digitalización segura y sostenible: contraseñas fuertes, huella digital, licencias Creative Commons y residuos electrónicos (RAEE).',
    ],
    scopeNote: 'Material de apoyo. Consulta la programación de tu centro para saber qué se evalúa.',
  },
};
