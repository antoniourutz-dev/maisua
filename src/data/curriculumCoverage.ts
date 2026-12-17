import type { SubjectId } from '../types/subjects';

export interface CurriculumCoverageSpec {
  subjectId: SubjectId;
  decreeRef: string;
  officialNameEs: string;
  officialNameEu: string;
  blocksTitle: string;
  blocks: string[];
  verifiedNote: string;
}

export const CURRICULUM_COVERAGE_BY_SUBJECT: Record<SubjectId, CurriculumCoverageSpec> = {
  lengua: {
    subjectId: 'lengua',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 173–195)',
    officialNameEs: 'Lengua Castellana y Literatura',
    officialNameEu: 'Gaztelania eta Literatura',
    blocksTitle: 'Saberes básicos oficiales de 1º ESO cubiertos (4 bloques)',
    blocks: [
      'A. Las lenguas y sus hablantes: realidad plurilingüe de Euskadi (euskera, castellano, dialectos y convivencia lingüística).',
      'B. Comunicación: elementos, funciones del lenguaje, tipos de texto y normas de ortografía y acentuación (diptongos, hiatos, tilde diacrítica).',
      'C. Educación literaria: géneros narrativo, lírico y dramático, métrica básica y principales figuras retóricas.',
      'D. Reflexión sobre la lengua: todas las categorías gramaticales, conjugación verbal completa (indicativo, subjuntivo, imperativo, formas no personales, voz pasiva) y análisis de sintagmas y oración simple.',
    ],
    verifiedNote: '100% cubierto en 7 unidades, 6 laboratorios, 6 juegos y examen oficial de 28 preguntas.',
  },
  euskara: {
    subjectId: 'euskara',
    decreeRef: '77/2023 Dekretua · EHAA II. Eranskina (173–195 or.)',
    officialNameEs: 'Lengua Vasca y Literatura',
    officialNameEu: 'Euskara eta Literatura',
    blocksTitle: '1. DBHko oinarrizko jakintza ofizialak (4 bloke)',
    blocks: [
      'A. Hizkuntzak eta hiztunak: euskara batua, Euskaltzaindia, euskalkiak eta Euskadiko hizkuntza-aniztasuna.',
      'B. Komunikazioa: testu-motak (narrazioa, deskribapena, azalpena, iritzia), testu-antolatzaileak eta euskara batuko ortografia (H, txistukariak).',
      'C. Literatura-hezkuntza: ahozko tradizioa, euskal mitologia, bertsolaritza (neurria, errima) eta lehen euskal liburua (Bernart Etxepare, 1545).',
      'D. Hizkuntzari buruzko hausnarketa: NOR, NOR-NORK eta NOR-NORI aditz-sistemak, ergatiboa (-K) eta deklinabide kasu nagusiak.',
    ],
    verifiedNote: 'Euskarazko murgiltze osoa · Mapa mentala, Aditz-makina, Deklinabide gurpila eta Testa /10.',
  },
  matematicas: {
    subjectId: 'matematicas',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 221–234)',
    officialNameEs: 'Matemáticas',
    officialNameEu: 'Matematika',
    blocksTitle: 'Los 6 sentidos matemáticos oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Sentido numérico: números enteros (ℤ), divisibilidad (m.c.m. y M.C.D.), fracciones, decimales, porcentajes y proporcionalidad directa.',
      'B. Sentido de la medida: cambios de unidades (longitud, superficie m², volumen m³) y sistema sexagesimal (horas, minutos y ángulos).',
      'C. Sentido espacial: ángulos de triángulos (180°), perímetros, áreas de figuras planas y teorema de Pitágoras.',
      'D. Sentido algebraico: lenguaje algebraico, monomios, ecuaciones de 1er grado, plano cartesiano (x, y) y funciones lineales básicas.',
      'E. Sentido estocástico: estadística descriptiva (media, mediana, moda) y probabilidad básica mediante la Regla de Laplace.',
      'F. Sentido socioafectivo: estrategias de resolución de problemas cotidianos y comprobación de resultados.',
    ],
    verifiedNote: '100% de los 6 sentidos matemáticos del Decreto 77/2023 verificados con simuladores.',
  },
  'natur-zientziak': {
    subjectId: 'natur-zientziak',
    decreeRef: '77/2023 Dekretua · EHAA II. Eranskina (245–254 or.)',
    officialNameEs: 'Biología y Geología',
    officialNameEu: 'Biologia eta Geologia',
    blocksTitle: '1. DBHko Biologia eta Geologiako bloke ofizialak',
    blocks: [
      'A. Proiektu zientifikoa: metodo zientifikoaren pausoak, hipotesiak, aldagaiak eta laborategiko tresnak.',
      'B. Geologia: Lurraren geruzak (geosfera, hidrosfera, atmosfera), arroken zikloa eta Euskal Kostaldeko Geoparkea (Zumaiako Flyscha).',
      'C. Zelula eta izaki bizidunak: zelula prokariotoa eta eukariotoa (animalia/landarea), 3 bizi-funtzioak eta 6 erreinuak (Eubacteria, Archaea, Protista, Fungi, Plantae, Animalia).',
      'D. Ekologia eta Osasun Bakarra (One Health): biotopoa, biozenosia, elika-kateak, Urdaibai, Gorbeia eta jasangarritasuna.',
    ],
    verifiedNote: '77/2023 Dekretuko 6 erreinuak eta One Health ikuspegia barne, euskara hutsean.',
  },
  science: {
    subjectId: 'science',
    decreeRef: 'Decree 77/2023 · BOPV Annex II (Physics & Chemistry CLIL)',
    officialNameEs: 'Ciencias / Física y Química (CLIL Inglés)',
    officialNameEu: 'Zientziak (Ingelesez)',
    blocksTitle: 'Official 1º ESO Science CLIL Curriculum Blocks',
    blocks: [
      'A. Scientific Method & Lab Skills: fair tests, independent/dependent/controlled variables, SI units, and lab safety.',
      'B. Matter, Mixtures & Density: kinetic particle model, state changes, pure substances vs. mixtures, separation methods (filtration, evaporation, decantation, magnetism), and D = m / V.',
      'C. Forces, Motion & Energy: contact/non-contact forces, speed (v = d / t), mass vs. weight, Newton’s laws, heat transfer (conduction, convection, radiation), and renewable energy.',
      'D. Earth & Solar System: inner rocky planets vs. outer giants, rotation (day/night), tilted revolution (seasons), and eclipses.',
    ],
    verifiedNote: '100% English CLIL immersion with interactive Matter & Density labs and optional Spanish support.',
  },
  english: {
    subjectId: 'english',
    decreeRef: 'Decree 77/2023 · BOPV Annex II (pp. 142–155, A1+/A2)',
    officialNameEs: 'Lengua Extranjera (Inglés)',
    officialNameEu: 'Atzerriko Hizkuntza (Ingelesa)',
    blocksTitle: 'Official 1º ESO English Blocks (CEFR A1+/A2)',
    blocks: [
      'A. Communication: everyday spoken & written functions (routines, past stories, future plans, polite requests in shops & cafés).',
      'B. Plurilingualism & Grammar: Present Simple vs. Continuous, Past Simple (regular & irregular), comparatives/superlatives, quantifiers, be going to/will, and modals.',
      'C. Interculturality: English-speaking cultures, respect for linguistic diversity, and connecting Basque local contexts with international communication.',
    ],
    verifiedNote: '100% English immersion with Tense Time Machine lab, flashcards, matching games, and A1+/A2 quiz.',
  },
  francais: {
    subjectId: 'francais',
    decreeRef: 'Décret 77/2023 · BOPV Annexe II (pp. 279–288, Option A1)',
    officialNameEs: 'Segunda Lengua Extranjera (Francés)',
    officialNameEu: 'Aukerakoa · Bigarren Atzerriko Hizkuntza (Frantsesa)',
    blocksTitle: 'Savoirs officiels de 1º ESO couverts (Niveau A1)',
    blocks: [
      'A. Communication : salutations, se présenter, parler de sa famille, du collège, de l’heure, de sa ville et commander poliment au café.',
      'B. Plurilinguisme et grammaire : verbes être, avoir, aller, faire, verbes réguliers en -ER, négation (ne... pas), articles, possessifs et contractions (au/aux).',
      'C. Interculturalité : découverte de la francophonie (France, Belgique, Suisse, Québec) et ouverture culturelle européenne.',
    ],
    verifiedNote: 'Immersion 100 % en français avec Conjugateur -ER, cartes mentales, jeux et quiz officiel /10.',
  },
  'geografia-historia': {
    subjectId: 'geografia-historia',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 196–210)',
    officialNameEs: 'Geografía e Historia',
    officialNameEu: 'Geografia eta Historia',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos (Geografía e Historia)',
    blocks: [
      'A. Retos del mundo actual y Tierra: coordenadas geográficas (latitud/longitud), escalas de mapas, rotación/traslación y climas.',
      'B. Geografía de Euskadi: vertiente cantábrica (Nervión, Oria) vs. mediterránea (Zadorra), Montes Vascos, clima oceánico y paisajes.',
      'C. Sociedades y territorios (Prehistoria): Paleolítico (cuevas de Ekain y Santimamiñe), Revolución Neolítica y Edad de los Metales (dólmenes vascos).',
      'D. Edad Antigua y compromiso cívico: Mesopotamia, Egipto, Grecia clásica (democracia) y Roma (puertos de Oiasso e Iruña-Veleia).',
    ],
    verifiedNote: '100% cubierto con Mapa Interactivo de Euskadi y Línea del Tiempo histórica.',
  },
  'valores-eticos': {
    subjectId: 'valores-eticos',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 129–141, Obligatoria 1º ESO)',
    officialNameEs: 'Educación en Valores Cívicos y Éticos',
    officialNameEu: 'Balio Zibiko eta Etikoetako Hezkuntza',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Autoconocimiento y autonomía moral: emociones, autoestima, asertividad, empatía y toma de decisiones responsables.',
      'B. Sociedad, justicia y democracia: Derechos Humanos (1948), Derechos de la Infancia, igualdad de género y mediación pacífica.',
      'C. Ciudadanía digital crítica: privacidad, contraste de bulos y prevención activa del ciberacoso.',
      'D. Sostenibilidad y ética ambiental: huella ecológica, economía circular (5R) y Objetivos de Desarrollo Sostenible (Agenda 2030).',
    ],
    verifiedNote: '100% cubierto con Simulador de Dilemas Éticos y Calculadora de Huella Ecológica.',
  },
  'educacion-fisica': {
    subjectId: 'educacion-fisica',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 156–166)',
    officialNameEs: 'Educación Física',
    officialNameEu: 'Gorputz Hezkuntza',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Vida activa y saludable: capacidades físicas básicas (R-F-V-F), cálculo de frecuencia cardíaca (FCM), calentamiento e higiene postural.',
      'B. Seguridad y primeros auxilios: Protocolo PAS (Proteger, Avisar 112 SOS Deiak, Socorrer) y prevención de lesiones.',
      'C. Cultura motriz de Euskadi: juegos tradicionales (jolasa vs. jokoa), Herri Kirolak, juego limpio (Fair Play) y deporte inclusivo.',
      'D. Interacción con el entorno y expresión: orientación en montaña (brújula, senderos PR/GR) y danza/expresión corporal.',
    ],
    verifiedNote: '100% cubierto con Calculadora de Pulso, Simulador PAS 112 y retos visuales.',
  },
  plastica: {
    subjectId: 'plastica',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 167–172)',
    officialNameEs: 'Educación Plástica, Visual y Audiovisual',
    officialNameEu: 'Plastika, Ikusizko eta Ikus-entzunezko Hezkuntza',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Patrimonio artístico y lenguaje visual: punto, línea, plano, texturas táctiles/visuales y equilibrio compositivo.',
      'B. Teoría del color: síntesis sustractiva (CMY) vs. aditiva (RGB), círculo cromático, colores cálidos, fríos y complementarios.',
      'C. Geometría y dibujo técnico: escuadra y cartabón, mediatriz, bisectriz, polígonos regulares y simetrías.',
      'D. Imagen y comunicación audiovisual: encuadres y planos de cine (PG, PM, PP), ángulos (picado/contrapicado), cómic y storyboard.',
    ],
    verifiedNote: '100% cubierto con Mezclador CMY/RGB y Visor Interactivo de Planos de Cine.',
  },
  musica: {
    subjectId: 'musica',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 235–244)',
    officialNameEs: 'Música',
    officialNameEu: 'Musika',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Escucha y percepción: las 4 cualidades del sonido (altura, duración, intensidad y timbre) y audición activa.',
      'B. Lenguaje musical e interpretación: pentagrama, clave de sol, figuras rítmicas (redonda a corchea) y compases.',
      'C. Familias instrumentales: cuerda, viento madera/metal, percusión y música electrónica.',
      'D. Contextos y patrimonio vasco: txistu y tamboril, txalaparta, trikitixa, alboka y respeto a la diversidad musical.',
    ],
    verifiedNote: '100% cubierto con Piano Web Audio interactivo y Caja de Ritmos real.',
  },
  tecnologia: {
    subjectId: 'tecnologia',
    decreeRef: 'Decreto 77/2023 · BOPV Anexo II (pp. 255–265, Optativa 1º ESO)',
    officialNameEs: 'Tecnología y Digitalización',
    officialNameEu: 'Teknologia eta Digitalizazioa',
    blocksTitle: 'Bloques oficiales de 1º ESO cubiertos',
    blocks: [
      'A. Proceso de resolución de problemas tecnológicos: análisis, diseño, construcción, prueba y estructuras resistentes (triangulación).',
      'B. Electricidad básica: magnitudes (voltaje V, resistencia Ω, intensidad A), circuitos serie/paralelo y Ley de Ohm (I = V / R).',
      'C. Pensamiento computacional y programación: algoritmos, secuencias, bucles, condicionales y robótica educativa.',
      'D. Digitalización segura y sostenible: contraseñas fuertes, huella digital, licencias Creative Commons y residuos electrónicos (RAEE).',
    ],
    verifiedNote: '100% cubierto con Simulador de Circuito Ley de Ohm y Programador de Robot por Bloques.',
  },
};
