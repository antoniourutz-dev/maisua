import type { SubjectMeta } from '../types/subjects';

export const ALL_SUBJECTS_CATALOG: SubjectMeta[] = [
  {
    id: 'lengua',
    title: 'Lengua Castellana y Literatura',
    basqueName: 'Gaztelania eta Literatura',
    shortTitle: 'Lengua',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'lenguas',
    areaLabel: 'Lenguas',
    curriculumTag: '7 unidades · Decreto 77/2023',
    subtitle:
      'Morfología, el verbo completo, sintaxis, tildes, lenguas de Euskadi, comunicación y literatura.',
    topicsSummary:
      '7 unidades completas · Laboratorios visuales · 6 minijuegos · Examen final de 28 preguntas',
    illustration: '/src/assets/images/literature_magic_art_1797490320684.jpg',
    illustrationAlt:
      'Libro de cuentos pastel abierto con castillos mágicos, máscaras de teatro y pluma morada',
    accent: 'violet',
  },
  {
    id: 'euskara',
    title: 'Euskara eta Literatura',
    basqueName: 'Euskara eta Literatura',
    shortTitle: 'Euskara',
    language: 'euskera',
    languageLabel: 'Euskaraz',
    area: 'lenguas',
    areaLabel: 'Lenguas',
    curriculumTag: '4 atal · 1. DBH Dekretua 77/2023',
    subtitle:
      'Aditza (NOR eta NOR-NORK), deklinabidea, testu-motak, ortografia eta euskal literatura eta bertsolaritza.',
    topicsSummary:
      'Mapa mentala · Aditz-makina · Deklinabide gurpila · Parekatze jokoa eta Testa /10',
    illustration: '/src/assets/images/euskadi_languages_art_1797490318040.jpg',
    illustrationAlt:
      'Colinas verdes de Euskadi con faro costero, ovejas latxas y libros abiertos en estilo pastel',
    accent: 'emerald',
  },
  {
    id: 'matematicas',
    title: 'Matemáticas',
    basqueName: 'Matematika',
    shortTitle: 'Matemáticas',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'ciencias',
    areaLabel: 'Ciencias y Tech',
    curriculumTag: '6 sentidos · Decreto 77/2023',
    subtitle:
      'Enteros, fracciones y porcentajes, ecuaciones de 1er grado, geometría de áreas y estadística.',
    topicsSummary:
      'Mapa mental · Fracciones, Balanza y Áreas · Juego de parejas · Práctica y Test /10',
    illustration: '/src/assets/images/math_geometry_art_1797491712160.jpg',
    illustrationAlt:
      'Compás dorado, poliedros translúcidos, balanza matemática y escuadra de madera en estilo acuarela pastel',
    accent: 'indigo',
  },
  {
    id: 'natur-zientziak',
    title: 'Natur Zientziak · Biologia eta Geologia',
    basqueName: 'Biologia eta Geologia',
    shortTitle: 'Natur Zientziak',
    language: 'euskera',
    languageLabel: 'Euskaraz',
    area: 'ciencias',
    areaLabel: 'Ciencias y Tech',
    curriculumTag: '4 atal · 1. DBH Dekretua 77/2023',
    subtitle:
      'Zelula eta izaki bizidunak, 6 erreinuak, arroken zikloa, Lurra eta Euskadiko ekosistemak (Urdaibai, Flysch).',
    topicsSummary:
      'Mapa mentala · Zelula interaktiboa · Gorbeiako elika-katea · Joko bisuala eta Testa /10',
    illustration: '/src/assets/images/natur_zientziak_art_1797491711975.jpg',
    illustrationAlt:
      'Microscopio pastel, célula vegetal brillante, hojas de roble vasco y rocas del flysch junto a un baserri',
    accent: 'teal',
  },
  {
    id: 'science',
    title: 'Natural Science · Physics & Chemistry',
    basqueName: 'Zientziak (Ingelesez)',
    shortTitle: 'Science',
    language: 'english',
    languageLabel: 'In English',
    area: 'ciencias',
    areaLabel: 'Ciencias y Tech',
    curriculumTag: '4 units · 1º ESO Bilingual',
    subtitle:
      'Scientific method & mixtures, kinetic particle theory & density, forces & energy, Earth & Solar System.',
    topicsSummary:
      'Visual Mind Map · Matter & Density Lab · Matching Game · Guided Practice & Quiz /10',
    illustration: '/src/assets/images/science_lab_art_1797491712962.jpg',
    illustrationAlt:
      'Pastel glass lab flasks with sparkling liquids, miniature solar system, magnet and rainbow prism',
    accent: 'sky',
  },
  {
    id: 'english',
    title: 'English (1º ESO)',
    basqueName: 'Atzerriko Hizkuntza (Ingelesa)',
    shortTitle: 'English',
    language: 'english',
    languageLabel: 'In English',
    area: 'lenguas',
    areaLabel: 'Lenguas',
    curriculumTag: '4 units · Decreto 77/2023 A1+/A2',
    subtitle:
      'Present Simple vs. Continuous, Past Simple & irregular verbs, comparatives, future plans & speaking.',
    topicsSummary:
      'Visual Mind Map · Tense Time Machine · Matching Game · Flashcards & Speed Quiz /10',
    illustration: '/src/assets/images/english_world_art_1797491714597.jpg',
    illustrationAlt:
      'Pastel watercolor desk with miniature red London bus, spinning globe, phone booth and travel suitcase',
    accent: 'rose',
  },
  {
    id: 'geografia-historia',
    title: 'Geografía e Historia',
    basqueName: 'Geografia eta Historia',
    shortTitle: 'Geo e Historia',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'sociales',
    areaLabel: 'Sociales y Valores',
    curriculumTag: '4 bloques · Decreto 77/2023',
    subtitle:
      'Mapas y escalas, relieve y clima de Euskadi, Prehistoria (Santimamiñe, Ekain) y Edad Antigua (Grecia y Roma).',
    topicsSummary:
      'Mapa mental · Mapa de Euskadi y Línea del tiempo · Juego de épocas · Práctica y Test /10',
    illustration: '/src/assets/images/geografia_historia_art_1797494204875.jpg',
    illustrationAlt:
      'Globo terráqueo pastel, brújula dorada, columna griega, acueducto romano y mapa de Euskadi',
    accent: 'amber',
  },
  {
    id: 'valores-eticos',
    title: 'Valores Cívicos y Éticos',
    basqueName: 'Balio Zibiko eta Etikoak',
    shortTitle: 'Valores Éticos',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'sociales',
    areaLabel: 'Sociales y Valores',
    curriculumTag: '4 bloques · Obligatoria 1º ESO',
    subtitle:
      'Autonomía y emociones, igualdad y Derechos Humanos, diálogo pacífico, huella ecológica y ODS.',
    topicsSummary:
      'Mapa mental · Brújula ética y Huella ecológica · Parejas cívicas · Práctica y Test /10',
    illustration: '/src/assets/images/valores_eticos_art_1797494204717.jpg',
    illustrationAlt:
      'Planeta Tierra sostenido con hojas, balanza de justicia pastel y niños cooperando en acuarela',
    accent: 'emerald',
  },
  {
    id: 'educacion-fisica',
    title: 'Educación Física',
    basqueName: 'Gorputz Hezkuntza',
    shortTitle: 'Ed. Física',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'artes',
    areaLabel: 'Artes y Deporte',
    curriculumTag: '4 bloques · Decreto 77/2023',
    subtitle:
      'Capacidades físicas y pulso, higiene postural, protocolo PAS 112, orientación en montaña y jolasak/jokoak.',
    topicsSummary:
      'Mapa mental · Calculadora de pulso y PAS 112 · Juego visual de deportes · Test /10',
    illustration: '/src/assets/images/educacion_fisica_art_1797494209013.jpg',
    illustrationAlt:
      'Zapatillas deportivas pastel, brújula de orientación, mapa de montes vascos y balón de baloncesto',
    accent: 'teal',
  },
  {
    id: 'plastica',
    title: 'Educación Plástica, Visual y Audiovisual',
    basqueName: 'Plastika eta Ikus-entzunezkoa',
    shortTitle: 'Plástica',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'artes',
    areaLabel: 'Artes y Deporte',
    curriculumTag: '4 bloques · Decreto 77/2023',
    subtitle:
      'Punto, línea y textura, círculo cromático, composición y geometría plana, cómic y planos de cine.',
    topicsSummary:
      'Mapa mental · Mezclador de color y Visor de planos de cine · Parejas visuales · Test /10',
    illustration: '/src/assets/images/plastica_visual_art_1797494208654.jpg',
    illustrationAlt:
      'Círculo cromático pastel, pinceles, claqueta de cine, cámara de fotos y sólidos geométricos',
    accent: 'rose',
  },
  {
    id: 'musica',
    title: 'Música',
    basqueName: 'Musika',
    shortTitle: 'Música',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'artes',
    areaLabel: 'Artes y Deporte',
    curriculumTag: '4 bloques · Decreto 77/2023',
    subtitle:
      'Cualidades del sonido, lenguaje musical y ritmo, familias de instrumentos y folklore vasco (txistu, txalaparta).',
    topicsSummary:
      'Mapa mental · Piano y Caja de ritmos interactiva con sonido real · Familias · Test /10',
    illustration: '/src/assets/images/musica_art_1797494207785.jpg',
    illustrationAlt:
      'Clave de sol pastel, teclas de piano, guitarra acústica, txistu y txalaparta vasca en acuarela',
    accent: 'violet',
  },
  {
    id: 'tecnologia',
    title: 'Iniciación a la Tecnología y la Digitalización',
    basqueName: 'Teknologia eta Digitalizazioa',
    shortTitle: 'Tecnología',
    language: 'castellano',
    languageLabel: 'En Castellano',
    area: 'ciencias',
    areaLabel: 'Ciencias y Tech',
    curriculumTag: '4 bloques · Optativa 1º ESO',
    subtitle:
      'Proceso tecnológico y estructuras, electricidad y Ley de Ohm, algoritmos por bloques y ciberseguridad.',
    topicsSummary:
      'Mapa mental · Circuito Ley de Ohm y Robot por bloques · Parejas tech · Práctica y Test /10',
    illustration: '/src/assets/images/tecnologia_digital_art_1797494211249.jpg',
    illustrationAlt:
      'Pequeño robot amigable pastel, bombilla en circuito eléctrico, engranajes y bloques de programación',
    accent: 'sky',
    isOptativa: true,
  },
  {
    id: 'francais',
    title: 'Français (Option 1º ESO)',
    basqueName: 'Aukerakoa · Frantsesa',
    shortTitle: 'Français',
    language: 'francais',
    languageLabel: 'En Français',
    area: 'lenguas',
    areaLabel: 'Lenguas',
    curriculumTag: '4 unités · Option 1º ESO',
    subtitle:
      'Se présenter, être et avoir, les verbes en -ER, la famille, le collège, l’heure, la ville et la francophonie.',
    topicsSummary:
      'Carte mentale · Conjugateur -ER · Jeu de paires · Cartes mémoire et Quiz officiel /10',
    illustration: '/src/assets/images/french_paris_art_1797491712253.jpg',
    illustrationAlt:
      'Sunny Parisian desk overlooking the Eiffel Tower with croissant, artist palette, beret and notebook',
    accent: 'amber',
    isOptativa: true,
  },
];
