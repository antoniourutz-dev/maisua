import type { SubjectId, SubjectLanguage } from '../types/subjects';
import type { ArenaSubjectFilter } from './multiGamesEngine';

export type ArcadeSpeedMode = 'normal' | 'turbo';

export interface MeteorWaveSpec {
  id: string;
  subjectId: SubjectId;
  subjectLabel: string;
  language: SubjectLanguage;
  prompt: string;
  correctOption: string;
  wrongOptions: [string, string];
  explanation: string;
}

export interface ActiveMeteorLane {
  lane: 0 | 1 | 2;
  text: string;
  isCorrect: boolean;
}

export interface SequencePuzzleSpec {
  id: string;
  subjectId: SubjectId;
  subjectLabel: string;
  language: SubjectLanguage;
  mission: string;
  orderedTiles: string[];
  hint: string;
  explanation: string;
}

export const METEOR_WAVES: MeteorWaveSpec[] = [
  // Lengua Castellana (3)
  {
    id: 'mw-len-1',
    subjectId: 'lengua',
    subjectLabel: 'Lengua',
    language: 'castellano',
    prompt: '¿Qué fenómeno vocálico hay en «de-cí-a»?',
    correctOption: 'Hiato (í + a)',
    wrongOptions: ['Diptongo', 'Triptongo'],
    explanation: 'La vocal cerrada tónica «í» se separa de la abierta «a» y SIEMPRE lleva tilde.',
  },
  {
    id: 'mw-len-2',
    subjectId: 'lengua',
    subjectLabel: 'Lengua',
    language: 'castellano',
    prompt: 'En «El perro duerme tranquilo», ¿qué es «duerme»?',
    correctOption: 'Verbo',
    wrongOptions: ['Adjetivo', 'Adverbio'],
    explanation: '«Duerme» expresa la acción y cambia de persona/tiempo: es el núcleo verbal.',
  },
  {
    id: 'mw-len-3',
    subjectId: 'lengua',
    subjectLabel: 'Lengua',
    language: 'castellano',
    prompt: '«En Bilbao llueve mucho hoy» es una oración...',
    correctOption: 'Impersonal',
    wrongOptions: ['Pasiva', 'Con atributo'],
    explanation: 'Los verbos meteorológicos (llover, nevar) no admiten sujeto: son impersonales.',
  },

  // Euskara (3 — 100% Euskera)
  {
    id: 'mw-eus-1',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    prompt: 'Osatu zuzen: «___ liburua irakurtzen du.»',
    correctOption: 'Maddik',
    wrongOptions: ['Maddi', 'Maddiri'],
    explanation: 'NOR-NORK aditza denez («liburua» objektua dago), subjektuak -K ergatiboa behar du.',
  },
  {
    id: 'mw-eus-2',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    prompt: 'Zein da zuzena (mugagabea)?',
    correctOption: 'Hiru lagun',
    wrongOptions: ['Hiru lagunak', 'Hiru laguna'],
    explanation: 'Zenbatzaileekin («hiru», «zenbat») izena MUGAGABEAN doa beti.',
  },
  {
    id: 'mw-eus-3',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    prompt: 'Nork idatzi zuen lehen euskal liburua (1545)?',
    correctOption: 'Bernart Etxepare',
    wrongOptions: ['Koldo Mitxelena', 'Pio Baroja'],
    explanation: 'Bernart Etxeparek argitaratu zuen «Linguae Vasconum Primitiae» 1545ean.',
  },

  // Matemáticas (3)
  {
    id: 'mw-mat-1',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    prompt: 'Calcula rápido: (−4) × (−5) =',
    correctOption: '+20',
    wrongOptions: ['−20', '−9'],
    explanation: 'Menos por menos da MÁS: (−4) × (−5) = +20.',
  },
  {
    id: 'mw-mat-2',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    prompt: 'Resuelve: 2x + 4 = 14 → x =',
    correctOption: '5',
    wrongOptions: ['9', '7'],
    explanation: '2x = 14 − 4 = 10 → x = 10 / 2 = 5.',
  },
  {
    id: 'mw-mat-3',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    prompt: 'Pitágoras: catetos 6 y 8 → hipotenusa c =',
    correctOption: '10',
    wrongOptions: ['14', '48'],
    explanation: '√(6² + 8²) = √(36 + 64) = √100 = 10 (terna 6-8-10).',
  },

  // Natur Zientziak (3 — 100% Euskera)
  {
    id: 'mw-nat-1',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    prompt: 'Zein organulutan egiten da fotosintesia?',
    correctOption: 'Kloroplastoa',
    wrongOptions: ['Mitokondrioa', 'Nukleoa'],
    explanation: 'Landare-zeluletako kloroplastoek eguzki-argia baliatzen dute fotosintesirako.',
  },
  {
    id: 'mw-nat-2',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    prompt: 'Atmosferako zein gas da ugariena (% 78)?',
    correctOption: 'Nitrogenoa',
    wrongOptions: ['Oxigenoa', 'CO₂'],
    explanation: 'Airearen % 78 nitrogenoa da eta % 21 oxigenoa.',
  },
  {
    id: 'mw-nat-3',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    prompt: 'Gorbeiako basoan, haritzak zer maila trofiko dira?',
    correctOption: 'Ekoizleak',
    wrongOptions: ['Harrapariak', 'Deskonposatzaileak'],
    explanation: 'Landare eta zuhaitzak autotrofoak dira: piramidearen oinarria (ekoizleak).',
  },

  // Science CLIL (3 — 100% English)
  {
    id: 'mw-sci-1',
    subjectId: 'science',
    subjectLabel: 'Science',
    language: 'english',
    prompt: 'Which formula calculates Weight in Newtons?',
    correctOption: 'W = m · g',
    wrongOptions: ['W = m / v', 'W = d / t'],
    explanation: 'Weight is the gravitational force on a mass: W = mass × gravity (Newtons).',
  },
  {
    id: 'mw-sci-2',
    subjectId: 'science',
    subjectLabel: 'Science',
    language: 'english',
    prompt: 'At 100 °C, liquid water changes into gas:',
    correctOption: 'Boiling',
    wrongOptions: ['Melting', 'Freezing'],
    explanation: 'At 100 °C water boils into water vapour (steam).',
  },
  {
    id: 'mw-sci-3',
    subjectId: 'science',
    subjectLabel: 'Science',
    language: 'english',
    prompt: 'What stays CONSTANT when you travel to the Moon?',
    correctOption: 'Mass (kg)',
    wrongOptions: ['Weight (N)', 'Gravity (g)'],
    explanation: 'Your mass in kg never changes in space — only your Weight (N) changes!',
  },

  // English (3 — 100% English)
  {
    id: 'mw-eng-1',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    prompt: 'Fix the Past Simple: «Did she ___ to Bilbao?»',
    correctOption: 'go',
    wrongOptions: ['went', 'goes'],
    explanation: 'DID-Gate Rule: after Did / didn’t, ALWAYS use the base form (go)!',
  },
  {
    id: 'mw-eng-2',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    prompt: 'Superlative of «good»: «The ___ film!»',
    correctOption: 'best',
    wrongOptions: ['goodest', 'most good'],
    explanation: 'Good is irregular: good → better → the best.',
  },
  {
    id: 'mw-eng-3',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    prompt: 'Choose Present Simple: «He ___ football.»',
    correctOption: 'plays',
    wrongOptions: ['play', 'playing'],
    explanation: 'In Present Simple affirmative, He/She/It always adds -s.',
  },

  // Français (3 — 100% Français)
  {
    id: 'mw-fra-1',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    prompt: 'Complète : «Je vais ___ cinéma.»',
    correctOption: 'au',
    wrongOptions: ['à le', 'aux'],
    explanation: 'Devant un nom masculin singulier, « à + le » fusionne toujours en « au ».',
  },
  {
    id: 'mw-fra-2',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    prompt: 'Comment dit-on 12:00 en français ?',
    correctOption: 'Il est midi',
    wrongOptions: ['Il est minuit', 'Il est douze'],
    explanation: '12:00 = « Il est midi » (et 00:00 = « Il est minuit »).',
  },
  {
    id: 'mw-fra-3',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    prompt: 'Quel verbe pour l’âge : «J’___ douze ans» ?',
    correctOption: 'ai',
    wrongOptions: ['suis', 'vais'],
    explanation: 'Pour dire son âge en français, on utilise le verbe AVOIR (« J’ai 12 ans »).',
  },

  // Geografía e Historia (3)
  {
    id: 'mw-gh-1',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geo e Historia',
    language: 'castellano',
    prompt: '¿Qué movimiento de la Tierra dura 365 días?',
    correctOption: 'Traslación',
    wrongOptions: ['Rotación', 'Latitud'],
    explanation: 'La inclinación del eje terrestre hace que la luz que recibe cada hemisferio cambie durante la traslación alrededor del Sol.',
  },
  {
    id: 'mw-gh-2',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geo e Historia',
    language: 'castellano',
    prompt: '¿Qué invento marca el inicio de la Historia?',
    correctOption: 'La escritura',
    wrongOptions: ['El fuego', 'La rueda'],
    explanation: 'La escritura (3.500 a. C. en Mesopotamia) cierra la Prehistoria e inicia la Historia.',
  },
  {
    id: 'mw-gh-3',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geo e Historia',
    language: 'castellano',
    prompt: '¿En qué hemisferio está Euskadi (43° N)?',
    correctOption: 'Hemisferio Norte',
    wrongOptions: ['Hemisferio Sur', 'Zona Polar'],
    explanation: '43° Norte sitúa a Euskadi en la zona templada del Hemisferio Norte.',
  },

  // Valores Cívicos y Éticos (3)
  {
    id: 'mw-ve-1',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    prompt: 'Actuar bien por convicción propia (sin vigilancia):',
    correctOption: 'Autonomía moral',
    wrongOptions: ['Heteronomía', 'Clickbait'],
    explanation: 'La autonomía moral nace de tu propio criterio ético, no del miedo al castigo.',
  },
  {
    id: 'mw-ve-2',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    prompt: 'De las 3R ecológicas, ¿cuál es la 1ª y más eficaz?',
    correctOption: 'Reducir',
    wrongOptions: ['Reciclar', 'Comprar más'],
    explanation: 'El mejor residuo es el que nunca se produce: primero Reducir, luego Reutilizar y Reciclar.',
  },
  {
    id: 'mw-ve-3',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    prompt: 'Antes de subir una foto de un amigo a redes debes:',
    correctOption: 'Pedir permiso',
    wrongOptions: ['Etiquetarlo sin más', 'Poner un filtro'],
    explanation: 'El consentimiento protege el derecho a la propia imagen y la huella digital.',
  },

  // Educación Física (3)
  {
    id: 'mw-ef-1',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Ed. Física',
    language: 'castellano',
    prompt: 'Peso máximo saludable para tu mochila escolar:',
    correctOption: '10% de tu peso',
    wrongOptions: ['30% de tu peso', '50% de tu peso'],
    explanation: 'Lo ideal es no superar el 10% de tu peso corporal (y jamás pasar del 15%).',
  },
  {
    id: 'mw-ef-2',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Ed. Física',
    language: 'castellano',
    prompt: 'Cuentas 35 latidos en 15 segundos → ¿ppm?',
    correctOption: '140 ppm',
    wrongOptions: ['70 ppm', '105 ppm'],
    explanation: 'Multiplicamos los latidos de 15 segundos por 4: 35 × 4 = 140 ppm.',
  },
  {
    id: 'mw-ef-3',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Ed. Física',
    language: 'castellano',
    prompt: 'Protocolo de emergencia PAS (112): la «P» es...',
    correctOption: 'Proteger',
    wrongOptions: ['Patinar', 'Preguntar'],
    explanation: 'PAS = Proteger la zona, Avisar al 112 y Socorrer.',
  },

  // Plástica (3)
  {
    id: 'mw-pl-1',
    subjectId: 'plastica',
    subjectLabel: 'Plástica',
    language: 'castellano',
    prompt: 'En color luz (RGB), Rojo + Verde produce:',
    correctOption: 'Amarillo',
    wrongOptions: ['Marrón', 'Cian'],
    explanation: 'En pantallas (síntesis aditiva RGB), luz Roja + luz Verde = Amarillo.',
  },
  {
    id: 'mw-pl-2',
    subjectId: 'plastica',
    subjectLabel: 'Plástica',
    language: 'castellano',
    prompt: 'Ángulo de cámara desde abajo para dar poder:',
    correctOption: 'Contrapicado',
    wrongOptions: ['Picado', 'Cenital'],
    explanation: 'El contrapicado engrandece al personaje y se usa muchísimo en cine y anime.',
  },
  {
    id: 'mw-pl-3',
    subjectId: 'plastica',
    subjectLabel: 'Plástica',
    language: 'castellano',
    prompt: 'Plano de cine que encuadra rostro y hombros:',
    correctOption: 'Primer Plano (PP)',
    wrongOptions: ['Plano General', 'Plano Americano'],
    explanation: 'El Primer Plano (PP) capta de cerca las emociones del personaje.',
  },

  // Música (3)
  {
    id: 'mw-mu-1',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    prompt: 'Umbral de peligro auditivo con auriculares:',
    correctOption: '85 dB',
    wrongOptions: ['30 dB', '45 dB'],
    explanation: 'Por encima de 85 decibelios (dB) de forma prolongada se daña el oído interno.',
  },
  {
    id: 'mw-mu-2',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    prompt: '¿Qué cualidad distingue grave de agudo (Hz)?',
    correctOption: 'Altura',
    wrongOptions: ['Duración', 'Intensidad'],
    explanation: 'La altura depende de la frecuencia en Hercios (Hz): más Hz = más agudo.',
  },
  {
    id: 'mw-mu-3',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    prompt: 'Instrumento vasco de tablas de madera golpeadas:',
    correctOption: 'Txalaparta',
    wrongOptions: ['Txistu', 'Alboka'],
    explanation: 'La txalaparta es un instrumento tradicional vasco de percusión tocado entre dos personas.',
  },

  // Tecnología (3)
  {
    id: 'mw-te-1',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    prompt: 'Ley de Ohm: pila de 12 V y R = 4 Ω → I =',
    correctOption: '3 A',
    wrongOptions: ['48 A', '8 A'],
    explanation: 'I = V / R = 12 V / 4 Ω = 3 Amperios.',
  },
  {
    id: 'mw-te-2',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    prompt: 'Si se funde 1 bombilla y las demás siguen ON, van en:',
    correctOption: 'Paralelo',
    wrongOptions: ['Serie', 'Cortocircuito'],
    explanation: 'En paralelo cada bombilla tiene su propia rama independiente, como en tu casa.',
  },
  {
    id: 'mw-te-3',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    prompt: 'Memoria rápida que se borra al apagar el PC:',
    correctOption: 'RAM',
    wrongOptions: ['SSD', 'CPU'],
    explanation: 'La memoria RAM es volátil: guarda lo que usas ahora mismo y se vacía al apagar.',
  },
];

export const SEQUENCE_PUZZLES: SequencePuzzleSpec[] = [
  // Lengua (2)
  {
    id: 'sp-len-1',
    subjectId: 'lengua',
    subjectLabel: 'Lengua',
    language: 'castellano',
    mission: 'Ordena la estructura lógica de esta oración (Sujeto + Verbo + CD + CC):',
    orderedTiles: ['Mi prima', 'compró', 'un libro', 'en Bilbao'],
    hint: 'Empieza por quién realiza la acción (Sujeto) y termina por el lugar (CC).',
    explanation: 'Sujeto (Mi prima) + Núcleo verbal (compró) + CD (un libro) + CCL (en Bilbao).',
  },
  {
    id: 'sp-len-2',
    subjectId: 'lengua',
    subjectLabel: 'Lengua',
    language: 'castellano',
    mission: 'Ordena las 3 partes clásicas de una narración:',
    orderedTiles: ['Planteamiento', 'Nudo', 'Desenlace'],
    hint: 'Primero presentamos personajes, luego surge el conflicto y al final se resuelve.',
    explanation: 'Toda narración clásica sigue el orden Planteamiento → Nudo → Desenlace.',
  },

  // Euskara (2 — 100% Euskera)
  {
    id: 'sp-eus-1',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    mission: 'Eraiki euskarazko NOR-NORK esaldi zuzena (Subjektua + Objektua + Aditza):',
    orderedTiles: ['Maddik', 'sagarra', 'jaten', 'du'],
    hint: 'Euskaraz aditza («jaten du») esaldiaren amaieran joaten da!',
    explanation: 'Ordena zuzena: Maddik (-K ergatiboa) + sagarra (objektua) + jaten du (aditza).',
  },
  {
    id: 'sp-eus-2',
    subjectId: 'euskara',
    subjectLabel: 'Euskara',
    language: 'euskera',
    mission: 'Ordenatu NOR esaldia (Subjektua + Lekua + Aditza):',
    orderedTiles: ['Ni', 'eskolan', 'egoten', 'naiz'],
    hint: 'NOR aditzarekin «Ni» (-k gabe) hasieran eta «naiz» amaieran.',
    explanation: '«Ni eskolan egoten naiz» — subjektuak ez darama -k atzizkirik.',
  },

  // Matemáticas (2)
  {
    id: 'sp-mat-1',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    mission: 'Ordena paso a paso la resolución de la ecuación 2x + 6 = 16:',
    orderedTiles: ['2x + 6 = 16', '2x = 16 − 6', '2x = 10', 'x = 5'],
    hint: 'Primero pasa el +6 restando, luego simplifica y al final divide entre 2.',
    explanation: '2x + 6 = 16 → 2x = 10 → x = 5.',
  },
  {
    id: 'sp-mat-2',
    subjectId: 'matematicas',
    subjectLabel: 'Matemáticas',
    language: 'castellano',
    mission: 'Ordena la jerarquía de operaciones de mayor a menor prioridad:',
    orderedTiles: ['Paréntesis', 'Potencias', 'Multiplicar / Dividir', 'Sumar / Restar'],
    hint: 'Recuerda el orden PEMDAS: primero lo de dentro del paréntesis, último sumas y restas.',
    explanation: 'Paréntesis → Potencias/Raíces → Multiplicaciones/Divisiones → Sumas/Restas.',
  },

  // Natur Zientziak (2 — 100% Euskera)
  {
    id: 'sp-nat-1',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    mission: 'Ordenatu Gorbeiako elika-katea (Ekoizletik Harraparira):',
    orderedTiles: ['Haritza', 'Oreina', 'Azeria', 'Bakterioak'],
    hint: 'Landarearekin hasi eta deskonposatzaileekin bukatu!',
    explanation: 'Ekoizlea (Haritza) → Belarjalea (Oreina) → Harraparia (Azeria) → Deskonposatzailea.',
  },
  {
    id: 'sp-nat-2',
    subjectId: 'natur-zientziak',
    subjectLabel: 'Natur Zientziak',
    language: 'euskera',
    mission: 'Ordenatu Lurraren geruzak kanpoaldetik erdigunera:',
    orderedTiles: ['Lurrazala', 'Mantua', 'Kanpo-nukleoa', 'Barne-nukleoa'],
    hint: 'Zapaltzen dugun geruzatik hasi (Lurrazala) erdigune beroeneraino.',
    explanation: 'Kanpotik barrura: Lurrazala → Mantua → Kanpo-nukleoa → Barne-nukleoa.',
  },

  // Science (2 — 100% English)
  {
    id: 'sp-sci-1',
    subjectId: 'science',
    subjectLabel: 'Science',
    language: 'english',
    mission: 'Assemble the Scientific Method in the right order:',
    orderedTiles: ['Observation', 'Hypothesis', 'Experiment', 'Conclusion'],
    hint: 'You observe first, predict a hypothesis, test it, and conclude!',
    explanation: 'Observation → Hypothesis → Fair Experiment → Conclusion.',
  },
  {
    id: 'sp-sci-2',
    subjectId: 'science',
    subjectLabel: 'Science',
    language: 'english',
    mission: 'Order the 4 inner rocky planets from closest to the Sun:',
    orderedTiles: ['Mercury', 'Venus', 'Earth', 'Mars'],
    hint: 'My Very Educated Mother...',
    explanation: 'The 4 rocky inner planets are Mercury, Venus, Earth, and Mars.',
  },

  // English (2 — 100% English)
  {
    id: 'sp-eng-1',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    mission: 'Build a correct Past Simple negative sentence:',
    orderedTiles: ['She', "didn't", 'go', 'yesterday'],
    hint: 'Subject + DIDN’T + base verb + time expression!',
    explanation: 'She didn’t go yesterday (never «didn’t went»!).',
  },
  {
    id: 'sp-eng-2',
    subjectId: 'english',
    subjectLabel: 'English',
    language: 'english',
    mission: 'Build a Present Simple question:',
    orderedTiles: ['Does', 'he', 'play', 'basketball?'],
    hint: 'Start with the auxiliary DOES + subject + base verb.',
    explanation: 'Does he play basketball? (Does already carries the -s).',
  },

  // Français (2 — 100% Français)
  {
    id: 'sp-fra-1',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    mission: 'Construis la phrase avec ALLER + lieu contracté :',
    orderedTiles: ['Je', 'vais', 'au', 'stade'],
    hint: 'Sujet + verbe ALLER + article contracté (à + le = au) + lieu.',
    explanation: '« Je vais au stade. » (à + le fusionne en « au »).',
  },
  {
    id: 'sp-fra-2',
    subjectId: 'francais',
    subjectLabel: 'Français',
    language: 'francais',
    mission: 'Assemble cette présentation en français :',
    orderedTiles: ['Bonjour,', "j'ai", 'douze', 'ans'],
    hint: 'Salutation + verbe AVOIR + nombre + ans.',
    explanation: '« Bonjour, j’ai douze ans. » (On utilise toujours AVOIR pour l’âge).',
  },

  // Geografía e Historia (2)
  {
    id: 'sp-gh-1',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geo e Historia',
    language: 'castellano',
    mission: 'Ordena cronológicamente las etapas de la Prehistoria y Edad Antigua:',
    orderedTiles: ['Paleolítico', 'Neolítico', 'Edad de los Metales', 'Edad Antigua'],
    hint: 'Piedra tallada → Agricultura → Metales → Escritura (Edad Antigua).',
    explanation: 'Paleolítico → Neolítico → Edad de los Metales → Edad Antigua.',
  },
  {
    id: 'sp-gh-2',
    subjectId: 'geografia-historia',
    subjectLabel: 'Geo e Historia',
    language: 'castellano',
    mission: 'Ordena las zonas climáticas desde el Ecuador hasta el Polo:',
    orderedTiles: ['Zona Cálida', 'Zona Templada', 'Zona Fría'],
    hint: 'Empieza por donde los rayos solares llegan más directos (0°).',
    explanation: 'Del Ecuador (0°) al Polo (90°): Zona Cálida → Zona Templada → Zona Fría.',
  },

  // Valores Éticos (2)
  {
    id: 'sp-ve-1',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    mission: 'Ordena la jerarquía de las 3R ecológicas de más a menos eficaz:',
    orderedTiles: ['Reducir', 'Reutilizar', 'Reciclar'],
    hint: 'Primero evitar generar basura, luego darle segunda vida, al final reciclar.',
    explanation: 'Reducir > Reutilizar > Reciclar.',
  },
  {
    id: 'sp-ve-2',
    subjectId: 'valores-eticos',
    subjectLabel: 'Valores Éticos',
    language: 'castellano',
    mission: 'Ordena los 3 pasos del Escudo Anti-Bulos antes de reenviar:',
    orderedTiles: ['Parar', 'Verificar fuente', 'Decidir si compartir'],
    hint: 'Nunca reenvíes en caliente: frena, comprueba y decide.',
    explanation: 'Parar → Verificar en fuente oficial → Decidir con responsabilidad.',
  },

  // Educación Física (2)
  {
    id: 'sp-ef-1',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Ed. Física',
    language: 'castellano',
    mission: 'Ordena el protocolo oficial de primeros auxilios PAS:',
    orderedTiles: ['Proteger', 'Avisar (112)', 'Socorrer'],
    hint: 'P - A - S: primero asegura el lugar para que no haya más heridos.',
    explanation: 'Proteger → Avisar al 112 → Socorrer.',
  },
  {
    id: 'sp-ef-2',
    subjectId: 'educacion-fisica',
    subjectLabel: 'Ed. Física',
    language: 'castellano',
    mission: 'Ordena las 3 fases de una sesión saludable de Educación Física:',
    orderedTiles: ['Calentamiento', 'Parte principal', 'Vuelta a la calma'],
    hint: 'Activa el cuerpo primero y estira/relaja al terminar.',
    explanation: 'Calentamiento → Parte principal → Vuelta a la calma.',
  },

  // Plástica (2)
  {
    id: 'sp-pl-1',
    subjectId: 'plastica',
    subjectLabel: 'Plástica',
    language: 'castellano',
    mission: 'Ordena los planos de cine de MÁS abierto a MÁS cercano:',
    orderedTiles: ['Plano General', 'Plano Medio', 'Primer Plano', 'Plano Detalle'],
    hint: 'Empieza viendo todo el escenario y haz zoom hasta un detalle diminuto.',
    explanation: 'PG (todo) → PM (cintura) → PP (rostro) → PD (objeto diminuto).',
  },
  {
    id: 'sp-pl-2',
    subjectId: 'plastica',
    subjectLabel: 'Plástica',
    language: 'castellano',
    mission: 'Ordena los elementos gráficos de lo más simple a lo más complejo:',
    orderedTiles: ['Punto', 'Línea', 'Plano', 'Volumen'],
    hint: 'Un punto en movimiento crea una línea; una línea cerrada forma un plano...',
    explanation: 'Punto → Línea → Plano (2D) → Volumen (3D).',
  },

  // Música (2)
  {
    id: 'sp-mu-1',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    mission: 'Ordena las figuras musicales de MAYOR a MENOR duración:',
    orderedTiles: ['Redonda (4)', 'Blanca (2)', 'Negra (1)', 'Corchea (½)'],
    hint: 'Cada figura dura exactamente la mitad que la anterior.',
    explanation: 'Redonda (4 tiempos) → Blanca (2) → Negra (1) → Corchea (½).',
  },
  {
    id: 'sp-mu-2',
    subjectId: 'musica',
    subjectLabel: 'Música',
    language: 'castellano',
    mission: 'Ordena estas notas de la escala de grave a agudo:',
    orderedTiles: ['Do', 'Mi', 'Sol', 'Si'],
    hint: 'Do, Re, Mi, Fa, Sol, La, Si...',
    explanation: 'Ascendiendo por la escala: Do → Mi → Sol → Si.',
  },

  // Tecnología (2)
  {
    id: 'sp-te-1',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    mission: 'Ordena las 4 fases del proceso tecnológico (método de proyectos):',
    orderedTiles: ['Analizar problema', 'Diseñar boceto', 'Construir', 'Evaluar'],
    hint: 'Nunca se construye antes de diseñar ni se evalúa antes de construir.',
    explanation: 'Analizar → Diseñar → Construir → Evaluar y mejorar.',
  },
  {
    id: 'sp-te-2',
    subjectId: 'tecnologia',
    subjectLabel: 'Tecnología',
    language: 'castellano',
    mission: 'Ordena el flujo de información en un ordenador:',
    orderedTiles: ['Entrada (Teclado)', 'Proceso (CPU)', 'Salida (Pantalla)'],
    hint: 'Introduces datos → el procesador los calcula → los ves en pantalla.',
    explanation: 'Entrada → Proceso (CPU/RAM) → Salida.',
  },
];

export function getMeteorWavesForFilter(filter: ArenaSubjectFilter): MeteorWaveSpec[] {
  if (filter === 'mixto') {
    // 10 diverse waves spanning multiple languages & areas
    const curatedIds = [
      'mw-mat-2',
      'mw-sci-1',
      'mw-eus-1',
      'mw-te-1',
      'mw-eng-1',
      'mw-fra-1',
      'mw-nat-1',
      'mw-mu-1',
      'mw-pl-1',
      'mw-gh-1',
    ];
    return curatedIds
      .map((id) => METEOR_WAVES.find((w) => w.id === id))
      .filter((w): w is MeteorWaveSpec => Boolean(w));
  }
  const matched = METEOR_WAVES.filter((w) => w.subjectId === filter);
  return matched.length > 0 ? matched : METEOR_WAVES.slice(0, 6);
}

export function buildMeteorLanes(wave: MeteorWaveSpec, seed: number): ActiveMeteorLane[] {
  const raw = [
    { text: wave.correctOption, isCorrect: true },
    { text: wave.wrongOptions[0], isCorrect: false },
    { text: wave.wrongOptions[1], isCorrect: false },
  ];
  // Deterministic 3-permutation based on seed
  const perms: Array<[number, number, number]> = [
    [0, 1, 2],
    [1, 0, 2],
    [2, 1, 0],
    [1, 2, 0],
    [2, 0, 1],
    [0, 2, 1],
  ];
  const order = perms[Math.abs(seed) % perms.length];
  return order.map((idx, laneIdx) => ({
    lane: laneIdx as 0 | 1 | 2,
    text: raw[idx].text,
    isCorrect: raw[idx].isCorrect,
  }));
}

export function stepMeteorFall(
  currentYPercent: number,
  dtSec: number,
  speedMode: ArcadeSpeedMode,
  waveIndex: number
): number {
  const safeDt = Math.max(0, Math.min(0.05, dtSec));
  const baseSpeed = speedMode === 'turbo' ? 13.5 : 8.2;
  const ramp = Math.min(5.5, waveIndex * 0.65);
  return Math.min(100, currentYPercent + (baseSpeed + ramp) * safeDt);
}

export function getArcadeComboMultiplier(streak: number): number {
  if (streak >= 7) return 4;
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function scoreMeteorHit(
  yPercent: number,
  streakAfterHit: number,
  speedMode: ArcadeSpeedMode
): { points: number; altitudeBonus: number; multiplier: number } {
  const clampedY = Math.max(0, Math.min(100, yPercent));
  const altitudeBonus = Math.max(0, Math.round(((85 - clampedY) / 85) * 30));
  const base = speedMode === 'turbo' ? 50 : 40;
  const multiplier = getArcadeComboMultiplier(streakAfterHit);
  return {
    points: (base + altitudeBonus) * multiplier,
    altitudeBonus,
    multiplier,
  };
}

export function getSequencePuzzlesForFilter(filter: ArenaSubjectFilter): SequencePuzzleSpec[] {
  if (filter === 'mixto') {
    const curatedIds = [
      'sp-mat-1',
      'sp-eus-1',
      'sp-sci-1',
      'sp-eng-1',
      'sp-fra-1',
      'sp-te-1',
      'sp-nat-1',
      'sp-ef-1',
    ];
    return curatedIds
      .map((id) => SEQUENCE_PUZZLES.find((p) => p.id === id))
      .filter((p): p is SequencePuzzleSpec => Boolean(p));
  }
  const matched = SEQUENCE_PUZZLES.filter((p) => p.subjectId === filter);
  return matched.length > 0 ? matched : SEQUENCE_PUZZLES.slice(0, 4);
}

export function shuffleTilesNonSolved(tiles: string[], seed: number): string[] {
  if (tiles.length <= 1) return [...tiles];
  const copy = [...tiles];
  let s = Math.abs(seed) + 17;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 31 + 7) % 997;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  const identical = copy.every((val, idx) => val === tiles[idx]);
  if (identical) {
    const first = copy[0];
    copy[0] = copy[copy.length - 1];
    copy[copy.length - 1] = first;
  }
  return copy;
}

export function evaluateSequenceAttempt(
  selectedTiles: string[],
  expectedTiles: string[],
  streakAfterHit: number
): { isCorrect: boolean; matchedCount: number; pointsAwarded: number } {
  let matchedCount = 0;
  for (let i = 0; i < expectedTiles.length; i++) {
    if (selectedTiles[i] === expectedTiles[i]) matchedCount++;
  }
  const isCorrect =
    selectedTiles.length === expectedTiles.length && matchedCount === expectedTiles.length;
  const multiplier = getArcadeComboMultiplier(streakAfterHit);
  return {
    isCorrect,
    matchedCount,
    pointsAwarded: isCorrect ? 55 * multiplier : 0,
  };
}
