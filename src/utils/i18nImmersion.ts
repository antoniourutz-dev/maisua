import type { SubjectLanguage, SubjectTabId } from '../types/subjects';

export interface ImmersionStrings {
  allSubjectsShort: string;
  allSubjectsLong: string;
  searchTopic: string;
  switchSubjectAria: string;
  decreeRibbon: string;
  bestTestPrefix: string;
  testPending: string;
  starsAria: (stars: number, title: string) => string;
  officialBasqueNameLabel: string;
  helperToggleDefault: string;
  helperOn: string;
  helperOff: string;
  curriculumBtnShow: string;
  curriculumBtnHide: string;
  curriculumBadge: string;
  tabsAria: (title: string) => string;
  tabs: Record<SubjectTabId, { label: string; shortLabel: string }>;
  nextPrefix: string;
  backToAllSubjects: string;
  // Mind Map
  mindMapKicker: string;
  branchCounter: (code: string, total: number) => string;
  branchPrefix: string;
  branchSchemaTag: (code: string) => string;
  visualKeyTitle: string;
  examplesTitle: string;
  memoryTipLabel: string;
  mindMapNextPrompt: string;
  openVisualLab: string;
  playAndTest: string;
  // Visual Lab Footer
  labFooterPrompt: string;
  viewSchemas: string;
  goPractice: string;
  // Theory / Full Lessons
  keyTrickLabel: string;
  examTrapLabel: string;
  lessonSelectAria: string;
  lessonCounterLabel: (idx: number, total: number) => string;
  objectivesHeading: string;
  keyPointsHeading: string;
  referenceTableHeading: string;
  workedExampleHeading: string;
  workedProblemLabel: string;
  finalResultLabel: string;
  examplesSectionHeading: string;
  glossaryHeading: string;
  quickCheckHeading: string;
  quickCheckCorrect: string;
  quickCheckWrong: string;
  prevLessonBtn: string;
  nextLessonBtn: string;
  goToMindMapBtn: string;
  goToPracticeBtn: string;
  // Flashcards
  flashcardsKicker: string;
  flashcardsHeading: string;
  masteredLabel: string;
  cardCounter: (idx: number, total: number) => string;
  masteredBadge: string;
  hintPrefix: string;
  correctAnswerLabel: string;
  showHint: string;
  hideHint: string;
  flipCard: string;
  previous: string;
  next: string;
  iKnowItBtn: string;
  // Guided Practice
  practiceCounter: (idx: number, total: number, topic: string) => string;
  needHintBtn: string;
  practiceCorrect: string;
  practiceWrong: string;
  retryBtn: string;
  nextExerciseBtn: string;
  // Challenge & Quiz
  modePairs: string;
  modeLightning: string;
  modeExam: string;
  gamesRecordLabel: string;
  bestGradeLabel: string;
  pairsKicker: string;
  pairsCountLabel: string;
  restartBtn: string;
  pairsCompleteTitle: (score: number) => string;
  playAgainBtn: string;
  goToLightningBtn: string;
  pairsStep1: string;
  pairsStep2: string;
  pairCorrectFeedback: (explanation: string) => string;
  pairWrongFeedback: string;
  lightningDoneTitle: (title: string) => string;
  pointsEarnedLabel: (score: number) => string;
  takeMiniExamBtn: string;
  roundLabel: (current: number, total: number) => string;
  livesAria: (lives: number) => string;
  trueBtn: string;
  trapBtn: string;
  seeScoreBtn: string;
  miniExamTitle: (title: string, count: number) => string;
  miniExamSubtitle: string;
  answeredCount: (answered: number, total: number) => string;
  officialGradePrefix: string;
  gradeLine: (grade: string, correct: number, total: number) => string;
  repeatTestBtn: string;
  submitExamBtn: string;
  // Official Art. 32 Euskadi grades localized
  gradeBands: {
    sb: { label: string; message: string };
    nt: { label: string; message: string };
    bi: { label: string; message: string };
    su: { label: string; message: string };
    in: { label: string; message: string };
  };
}

const IMMERSION_DICT: Record<SubjectLanguage, ImmersionStrings> = {
  castellano: {
    allSubjectsShort: 'Todas (13)',
    allSubjectsLong: 'Todas las asignaturas',
    searchTopic: 'Buscar tema',
    switchSubjectAria: 'Cambiar de asignatura',
    decreeRibbon: 'Decreto 77/2023 · 1º ESO Euskadi',
    bestTestPrefix: 'Mejor test',
    testPending: 'Test pendiente',
    starsAria: (stars, title) => `${stars} de 3 estrellas en ${title}`,
    officialBasqueNameLabel: 'Nombre oficial en euskera:',
    helperToggleDefault: 'Ayuda en castellano',
    helperOn: 'Activada',
    helperOff: 'Oculta',
    curriculumBtnShow: 'Ver currículo oficial (Decreto 77/2023)',
    curriculumBtnHide: 'Ocultar currículo oficial',
    curriculumBadge: '100% Decreto 77/2023',
    tabsAria: (title) => `Modos de aprendizaje de ${title}`,
    tabs: {
      teoria: { label: '1. Lecciones Completas', shortLabel: '1. Lecciones' },
      'mapa-mental': { label: '2. Mapa Mental', shortLabel: '2. Mapa' },
      laboratorio: { label: '3. Laboratorio Visual', shortLabel: '3. Lab' },
      flashcards: { label: '4. Flashcards', shortLabel: '4. Tarjetas' },
      practica: { label: '5. Práctica Guiada', shortLabel: '5. Práctica' },
      reto: { label: '6. Juegos y Test /10', shortLabel: '6. Juegos' },
    },
    nextPrefix: 'Siguiente:',
    backToAllSubjects: 'Volver a las 13 asignaturas',
    mindMapKicker: 'Mapa Mental Interactivo · Toca cualquier rama para explorarla',
    branchCounter: (code, total) => `Rama ${code} de 0${total}`,
    branchPrefix: 'Rama',
    branchSchemaTag: (code) => `RAMA ${code} · ESQUEMA VISUAL`,
    visualKeyTitle: 'CLAVE VISUAL PARA RECORDAR AL INSTANTE',
    examplesTitle: 'EJEMPLOS COTIDIANOS (PARA ENTENDERLO A LA PRIMERA)',
    memoryTipLabel: 'Truco de memoria:',
    mindMapNextPrompt: '¿Ya tienes el mapa en la cabeza? Experimenta en el laboratorio visual o juega con parejas.',
    openVisualLab: 'Abrir Laboratorio Visual',
    playAndTest: 'Jugar y hacer Test',
    labFooterPrompt: '¿Ya lo visualizas claro? Repasa las lecciones completas o practica para ganar estrellas.',
    viewSchemas: 'Ver lecciones completas',
    goPractice: 'Ir a practicar',
    keyTrickLabel: 'Truco clave:',
    examTrapLabel: 'Trampa de examen:',
    lessonSelectAria: 'Elegir lección del temario',
    lessonCounterLabel: (idx, total) => `Lección ${idx} de ${total}`,
    objectivesHeading: 'Qué vas a dominar en esta lección',
    keyPointsHeading: 'Ideas esenciales para repasar antes del examen',
    referenceTableHeading: 'Tabla de referencia completa',
    workedExampleHeading: 'Ejemplo resuelto paso a paso',
    workedProblemLabel: 'Enunciado:',
    finalResultLabel: 'Resultado final:',
    examplesSectionHeading: 'Ejemplos aplicados',
    glossaryHeading: 'Vocabulario clave de la lección',
    quickCheckHeading: 'Comprueba si lo has entendido (1 pregunta rápida)',
    quickCheckCorrect: '¡Correcto! Has dominado esta parte de la lección.',
    quickCheckWrong: 'Revisa el razonamiento para afianzarlo:',
    prevLessonBtn: 'Lección anterior',
    nextLessonBtn: 'Siguiente lección',
    goToMindMapBtn: 'Ver Mapa Mental',
    goToPracticeBtn: 'Practicar esta asignatura',
    flashcardsKicker: 'Tarjetas de memoria activa (Flashcards)',
    flashcardsHeading: 'Piensa tu respuesta y dale la vuelta a la tarjeta',
    masteredLabel: 'Dominadas:',
    cardCounter: (idx, total) => `Tarjeta ${idx} de ${total}`,
    masteredBadge: 'Dominada ✓',
    hintPrefix: 'Pista:',
    correctAnswerLabel: 'Respuesta correcta',
    showHint: 'Ver pista',
    hideHint: 'Ocultar pista',
    flipCard: 'Dar la vuelta',
    previous: 'Anterior',
    next: 'Siguiente',
    iKnowItBtn: '¡Me la sé! (+15 pts)',
    practiceCounter: (idx, total, topic) => `Práctica ${idx} de ${total} · ${topic}`,
    needHintBtn: '¿Necesitas una pista sin spoiler?',
    practiceCorrect: '¡Excelente! +25 pts',
    practiceWrong: '¡Casi! Mira la explicación para no fallar en el examen:',
    retryBtn: 'Reintentar',
    nextExerciseBtn: 'Siguiente ejercicio',
    modePairs: 'Juego Visual de Parejas',
    modeLightning: 'Reto Relámpago',
    modeExam: 'Mini-Examen (/10)',
    gamesRecordLabel: 'Récord juegos:',
    bestGradeLabel: 'Mejor nota:',
    pairsKicker: 'Juego Práctico de Conexión Visual',
    pairsCountLabel: 'parejas',
    restartBtn: 'Reiniciar',
    pairsCompleteTitle: (score) => `¡Todas las parejas conectadas! (+${score} pts)`,
    playAgainBtn: 'Jugar otra vez',
    goToLightningBtn: 'Pasar al Reto Relámpago →',
    pairsStep1: '1. TOCA UN CONCEPTO (IZQUIERDA)',
    pairsStep2: '2. TOCA SU PAREJA EXACTA (DERECHA)',
    pairCorrectFeedback: (exp) => `¡Pareja exacta! +30 pts · ${exp}`,
    pairWrongFeedback: 'Esa pareja no coincide todavía. ¡Prueba con otra combinación!',
    lightningDoneTitle: (title) => `¡Reto completado en ${title}!`,
    pointsEarnedLabel: (score) => `${score} puntos conseguidos`,
    takeMiniExamBtn: 'Hacer Mini-Examen sobre 10 →',
    roundLabel: (c, t) => `Ronda ${c}/${t}`,
    livesAria: (l) => `${l} vidas restantes`,
    trueBtn: '¡Es Verdadero!',
    trapBtn: '¡Es una Trampa!',
    seeScoreBtn: 'Ver puntuación',
    miniExamTitle: (title, count) => `Mini-Examen de ${title} (${count} preguntas)`,
    miniExamSubtitle: 'Calificación oficial Decreto 77/2023 Euskadi (IN · SU · BI · NT · SB) sobre 10.',
    answeredCount: (a, t) => `${a}/${t} respondidas`,
    officialGradePrefix: 'Calificación oficial Euskadi:',
    gradeLine: (g, c, t) => `Nota: ${g} / 10 (${c}/${t} aciertos)`,
    repeatTestBtn: 'Repetir test',
    submitExamBtn: 'Corregir Mini-Examen',
    gradeBands: {
      sb: { label: 'SB · Sobresaliente (Bikain)', message: '¡Dominio sobresaliente del tema! Estás preparado para el examen.' },
      nt: { label: 'NT · Notable (Oso ongi)', message: '¡Muy buen trabajo! Repasa los pequeños detalles para rozar el 10.' },
      bi: { label: 'BI · Bien (Ongi)', message: '¡Buen nivel! Con un repaso en las flashcards subirás al Notable.' },
      su: { label: 'SU · Suficiente (Nahikoa)', message: 'Aprobado. Repasa las trampas de examen y vuelve a intentarlo.' },
      in: { label: 'IN · Insuficiente (Gutxiegi)', message: 'Toca repasar el mapa mental y la práctica guiada. ¡A la siguiente sale!' },
    },
  },
  euskera: {
    allSubjectsShort: 'Guztiak (13)',
    allSubjectsLong: 'Irakasgai guztiak',
    searchTopic: 'Bilatu gaia',
    switchSubjectAria: 'Aldatu irakasgaia',
    decreeRibbon: '77/2023 Dekretua · 1. DBH Euskadi',
    bestTestPrefix: 'Test onena',
    testPending: 'Testa egiteke',
    starsAria: (stars, title) => `${stars} / 3 izar ${title} irakasgaian`,
    officialBasqueNameLabel: 'Izen ofiziala:',
    helperToggleDefault: 'Laguntza gaztelaniaz',
    helperOn: 'Aktibatuta',
    helperOff: 'Ezkutuan',
    curriculumBtnShow: 'Ikusi curriculum ofiziala (77/2023 Dekretua)',
    curriculumBtnHide: 'Ezkutatu curriculum ofiziala',
    curriculumBadge: '%100 · 77/2023 Dekretua',
    tabsAria: (title) => `${title} ikasteko moduak`,
    tabs: {
      teoria: { label: '1. Ikasgai Osoak', shortLabel: '1. Ikasgaiak' },
      'mapa-mental': { label: '2. Mapa Mentala', shortLabel: '2. Mapa' },
      laboratorio: { label: '3. Laborategi Bisuala', shortLabel: '3. Lab' },
      flashcards: { label: '4. Txartelak', shortLabel: '4. Txartelak' },
      practica: { label: '5. Praktika Gidatua', shortLabel: '5. Praktika' },
      reto: { label: '6. Jokoak eta Testa /10', shortLabel: '6. Jokoak' },
    },
    nextPrefix: 'Hurrengoa:',
    backToAllSubjects: 'Itzuli 13 irakasgaietara',
    mindMapKicker: 'Mapa Mental Interaktiboa · Sakatu edozein adar aztertzeko',
    branchCounter: (code, total) => `${code}. adarra (0${total}-tik)`,
    branchPrefix: 'Adarra',
    branchSchemaTag: (code) => `${code}. ADARRA · ESKEMA BISUALA`,
    visualKeyTitle: 'BEREHALA GOGORATZEKO GAKO BISUALA',
    examplesTitle: 'EGUNEROKO ADIBIDEAK (LEHENENGOAN ULERTZEKO)',
    memoryTipLabel: 'Memoria-trikimailua:',
    mindMapNextPrompt: 'Mapa buruan daukazu jada? Probatu laborategi bisuala edo jokatu bikoteekin.',
    openVisualLab: 'Ireki Laborategi Bisuala',
    playAndTest: 'Jokatu eta egin Testa',
    labFooterPrompt: 'Argi ikusten duzu? Pasa ikasgai osoak irakurtzera edo praktikatu izarrak irabazteko.',
    viewSchemas: 'Ikusi ikasgai osoak',
    goPractice: 'Joan praktikatzera',
    keyTrickLabel: 'Gako-trikimailua:',
    examTrapLabel: 'Azterketako tranpa:',
    lessonSelectAria: 'Aukeratu gaiaren ikasgaia',
    lessonCounterLabel: (idx, total) => `${idx}. ikasgaia (${total}-tik)`,
    objectivesHeading: 'Zer menderatuko duzu ikasgai honetan',
    keyPointsHeading: 'Azterketarako funtsezko ideiak',
    referenceTableHeading: 'Erreferentziazko taula osoa',
    workedExampleHeading: 'Urratsez urratseko adibide ebatzia',
    workedProblemLabel: 'Enuntziatua:',
    finalResultLabel: 'Azken emaitza:',
    examplesSectionHeading: 'Adibide aplikatuak',
    glossaryHeading: 'Ikasgaiko hiztegi gakoa',
    quickCheckHeading: 'Egiaztatu ulertu duzun (galdera azkar 1)',
    quickCheckCorrect: 'Zuzen! Ikasgaiaren zati hau primeran ulertu duzu.',
    quickCheckWrong: 'Berrikusi azalpena guztiz finkatzeko:',
    prevLessonBtn: 'Aurreko ikasgaia',
    nextLessonBtn: 'Hurrengo ikasgaia',
    goToMindMapBtn: 'Ikusi Mapa Mentala',
    goToPracticeBtn: 'Praktikatu irakasgai hau',
    flashcardsKicker: 'Memoria aktiboko txartelak (Flashcards)',
    flashcardsHeading: 'Pentsatu erantzuna eta buelta eman txartelari',
    masteredLabel: 'Menderatuak:',
    cardCounter: (idx, total) => `${idx}. txartela (${total}-tik)`,
    masteredBadge: 'Menderatua ✓',
    hintPrefix: 'Pista:',
    correctAnswerLabel: 'Erantzun zuzena',
    showHint: 'Ikusi pista',
    hideHint: 'Ezkutatu pista',
    flipCard: 'Buelta eman',
    previous: 'Aurrekoa',
    next: 'Hurrengoa',
    iKnowItBtn: 'Badakit! (+15 p.)',
    practiceCounter: (idx, total, topic) => `${idx}. praktika (${total}-tik) · ${topic}`,
    needHintBtn: 'Pista bat behar duzu spoiler gabe?',
    practiceCorrect: 'Bikain! +25 p.',
    practiceWrong: 'Ia-ia! Irakurri azalpena azterketan hutsik ez egiteko:',
    retryBtn: 'Saiatu berriro',
    nextExerciseBtn: 'Hurrengo ariketa',
    modePairs: 'Bikote Bisualen Jokoa',
    modeLightning: 'Tximista Erronka',
    modeExam: 'Mini-Azterketa (/10)',
    gamesRecordLabel: 'Joko errekorra:',
    bestGradeLabel: 'Nota onena:',
    pairsKicker: 'Lotura Bisualeko Joko Praktikoa',
    pairsCountLabel: 'bikote',
    restartBtn: 'Berrabiarazi',
    pairsCompleteTitle: (score) => `Bikote guztiak lotuta! (+${score} p.)`,
    playAgainBtn: 'Jokatu berriro',
    goToLightningBtn: 'Joan Tximista Erronkara →',
    pairsStep1: '1. SAKATU KONTZEPTU BAT (EZKERRA)',
    pairsStep2: '2. SAKATU BERE BIKOTEA (ESKUINA)',
    pairCorrectFeedback: (exp) => `Bikote zuzena! +30 p. · ${exp}`,
    pairWrongFeedback: 'Bikote hori ez dator bat oraindik. Saiatu beste batekin!',
    lightningDoneTitle: (title) => `Erronka osatuta: ${title}!`,
    pointsEarnedLabel: (score) => `${score} puntu lortuta`,
    takeMiniExamBtn: 'Egin Mini-Azterketa /10 →',
    roundLabel: (c, t) => `${c}/${t} txanda`,
    livesAria: (l) => `${l} bizitza geratzen dira`,
    trueBtn: 'Egia da!',
    trapBtn: 'Tranpa da!',
    seeScoreBtn: 'Ikusi puntuazioa',
    miniExamTitle: (title, count) => `${title} · Mini-Azterketa (${count} galdera)`,
    miniExamSubtitle: 'Euskadiko 77/2023 Dekretuko kalifikazio ofiziala (Gutxiegi – Bikain) 10en gainean.',
    answeredCount: (a, t) => `${a}/${t} erantzunda`,
    officialGradePrefix: 'Euskadiko kalifikazio ofiziala:',
    gradeLine: (g, c, t) => `Nota: ${g} / 10 (${c}/${t} zuzen)`,
    repeatTestBtn: 'Errepikatu testa',
    submitExamBtn: 'Zuzendu Mini-Azterketa',
    gradeBands: {
      sb: { label: 'BK · Bikain (9–10)', message: 'Gaiaren menderatze bikaina! Prest zaude azterketarako.' },
      nt: { label: 'OO · Oso ongi (7–8,9)', message: 'Lan oso ona! Xehetasun txikiak errepasatuta 10era iritsiko zara.' },
      bi: { label: 'ON · Ongi (6–6,9)', message: 'Maila ona! Txartelekin errepaso azkar bat eginda gora egingo duzu.' },
      su: { label: 'NH · Nahikoa (5–5,9)', message: 'Gaindituta. Errepasatu azterketako tranpak eta saiatu berriro.' },
      in: { label: 'GU · Gutxiegi (<5)', message: 'Errepasatu mapa mentala eta praktika gidatua. Hurrengoan lortuko duzu!' },
    },
  },
  english: {
    allSubjectsShort: 'All (13)',
    allSubjectsLong: 'All 13 subjects',
    searchTopic: 'Search topic',
    switchSubjectAria: 'Switch subject',
    decreeRibbon: 'Decree 77/2023 · 1º ESO Euskadi',
    bestTestPrefix: 'Best quiz',
    testPending: 'Quiz pending',
    starsAria: (stars, title) => `${stars} out of 3 stars in ${title}`,
    officialBasqueNameLabel: 'Official Basque name:',
    helperToggleDefault: 'Spanish support',
    helperOn: 'On',
    helperOff: 'Off',
    curriculumBtnShow: 'View official curriculum (Decree 77/2023)',
    curriculumBtnHide: 'Hide official curriculum',
    curriculumBadge: '100% Decree 77/2023',
    tabsAria: (title) => `Learning modes for ${title}`,
    tabs: {
      teoria: { label: '1. Full Lessons', shortLabel: '1. Lessons' },
      'mapa-mental': { label: '2. Mind Map', shortLabel: '2. Map' },
      laboratorio: { label: '3. Visual Lab', shortLabel: '3. Lab' },
      flashcards: { label: '4. Flashcards', shortLabel: '4. Cards' },
      practica: { label: '5. Guided Practice', shortLabel: '5. Practice' },
      reto: { label: '6. Games & Quiz /10', shortLabel: '6. Games' },
    },
    nextPrefix: 'Next:',
    backToAllSubjects: 'Back to all 13 subjects',
    mindMapKicker: 'Interactive Mind Map · Tap any branch to explore',
    branchCounter: (code, total) => `Branch ${code} of 0${total}`,
    branchPrefix: 'Branch',
    branchSchemaTag: (code) => `BRANCH ${code} · VISUAL OVERVIEW`,
    visualKeyTitle: 'VISUAL FORMULA TO REMEMBER INSTANTLY',
    examplesTitle: 'REAL-LIFE EXAMPLES (UNDERSTAND IT AT A GLANCE)',
    memoryTipLabel: 'Memory tip:',
    mindMapNextPrompt: 'Got the big picture? Experiment in the visual lab or play the matching game.',
    openVisualLab: 'Open Visual Lab',
    playAndTest: 'Play & Take Quiz',
    labFooterPrompt: 'Crystal clear now? Review the full lessons or practice to earn stars.',
    viewSchemas: 'Read full lessons',
    goPractice: 'Go to practice',
    keyTrickLabel: 'Pro tip:',
    examTrapLabel: 'Exam trap:',
    lessonSelectAria: 'Choose a lesson',
    lessonCounterLabel: (idx, total) => `Lesson ${idx} of ${total}`,
    objectivesHeading: 'What you will master in this lesson',
    keyPointsHeading: 'Essential exam takeaways',
    referenceTableHeading: 'Complete reference table',
    workedExampleHeading: 'Step-by-step worked example',
    workedProblemLabel: 'Task:',
    finalResultLabel: 'Final answer:',
    examplesSectionHeading: 'Applied examples',
    glossaryHeading: 'Key vocabulary',
    quickCheckHeading: 'Check your understanding (1 quick question)',
    quickCheckCorrect: 'Spot on! You have mastered this lesson.',
    quickCheckWrong: 'Check the reasoning to lock it in:',
    prevLessonBtn: 'Previous lesson',
    nextLessonBtn: 'Next lesson',
    goToMindMapBtn: 'Open Mind Map',
    goToPracticeBtn: 'Practice this subject',
    flashcardsKicker: 'Active Recall Deck (Flashcards)',
    flashcardsHeading: 'Think of your answer, then flip the card',
    masteredLabel: 'Mastered:',
    cardCounter: (idx, total) => `Card ${idx} of ${total}`,
    masteredBadge: 'Mastered ✓',
    hintPrefix: 'Hint:',
    correctAnswerLabel: 'Correct answer',
    showHint: 'Show hint',
    hideHint: 'Hide hint',
    flipCard: 'Flip card',
    previous: 'Previous',
    next: 'Next',
    iKnowItBtn: 'I know it! (+15 pts)',
    practiceCounter: (idx, total, topic) => `Practice ${idx} of ${total} · ${topic}`,
    needHintBtn: 'Need a spoiler-free hint?',
    practiceCorrect: 'Spot on! +25 pts',
    practiceWrong: 'Almost! Check the explanation so you ace the exam:',
    retryBtn: 'Try again',
    nextExerciseBtn: 'Next exercise',
    modePairs: 'Visual Matching Game',
    modeLightning: 'Lightning Challenge',
    modeExam: 'Mini-Quiz (/10)',
    gamesRecordLabel: 'Games record:',
    bestGradeLabel: 'Best grade:',
    pairsKicker: 'Hands-On Visual Matching Game',
    pairsCountLabel: 'pairs',
    restartBtn: 'Restart',
    pairsCompleteTitle: (score) => `All pairs matched! (+${score} pts)`,
    playAgainBtn: 'Play again',
    goToLightningBtn: 'Go to Lightning Challenge →',
    pairsStep1: '1. TAP A CONCEPT (LEFT)',
    pairsStep2: '2. TAP ITS EXACT MATCH (RIGHT)',
    pairCorrectFeedback: (exp) => `Exact match! +30 pts · ${exp}`,
    pairWrongFeedback: 'Not a match yet. Try another pair!',
    lightningDoneTitle: (title) => `Challenge complete in ${title}!`,
    pointsEarnedLabel: (score) => `${score} points earned`,
    takeMiniExamBtn: 'Take Mini-Quiz out of 10 →',
    roundLabel: (c, t) => `Round ${c}/${t}`,
    livesAria: (l) => `${l} lives left`,
    trueBtn: 'It is True!',
    trapBtn: 'It is a Trap!',
    seeScoreBtn: 'See score',
    miniExamTitle: (title, count) => `${title} Mini-Quiz (${count} questions)`,
    miniExamSubtitle: 'Official Euskadi Decree 77/2023 grading scale (IN · SU · BI · NT · SB) out of 10.',
    answeredCount: (a, t) => `${a}/${t} answered`,
    officialGradePrefix: 'Official Euskadi grade:',
    gradeLine: (g, c, t) => `Grade: ${g} / 10 (${c}/${t} correct)`,
    repeatTestBtn: 'Retake quiz',
    submitExamBtn: 'Check Mini-Quiz',
    gradeBands: {
      sb: { label: 'SB · Outstanding (9–10)', message: 'Outstanding mastery! You are ready for the exam.' },
      nt: { label: 'NT · Very Good (7–8.9)', message: 'Great job! Review a few details to hit a perfect 10.' },
      bi: { label: 'BI · Good (6–6.9)', message: 'Solid work! A quick flashcard review will boost your score.' },
      su: { label: 'SU · Pass (5–5.9)', message: 'You passed! Check the exam traps and try once more.' },
      in: { label: 'IN · Needs Review (<5)', message: 'Revisit the mind map and guided practice — you will nail it next time!' },
    },
  },
  francais: {
    allSubjectsShort: 'Toutes (13)',
    allSubjectsLong: 'Toutes les 13 matières',
    searchTopic: 'Rechercher',
    switchSubjectAria: 'Changer de matière',
    decreeRibbon: 'Décret 77/2023 · 1º ESO Euskadi',
    bestTestPrefix: 'Meilleur quiz',
    testPending: 'Quiz à faire',
    starsAria: (stars, title) => `${stars} étoiles sur 3 en ${title}`,
    officialBasqueNameLabel: 'Nom officiel en basque :',
    helperToggleDefault: 'Aide en espagnol',
    helperOn: 'Activée',
    helperOff: 'Masquée',
    curriculumBtnShow: 'Voir le programme officiel (Décret 77/2023)',
    curriculumBtnHide: 'Masquer le programme officiel',
    curriculumBadge: '100 % Décret 77/2023',
    tabsAria: (title) => `Modes d’apprentissage de ${title}`,
    tabs: {
      teoria: { label: '1. Leçons Complètes', shortLabel: '1. Leçons' },
      'mapa-mental': { label: '2. Carte Mentale', shortLabel: '2. Carte' },
      laboratorio: { label: '3. Laboratoire Visuel', shortLabel: '3. Labo' },
      flashcards: { label: '4. Cartes Mémoire', shortLabel: '4. Cartes' },
      practica: { label: '5. Pratique Guidée', shortLabel: '5. Pratique' },
      reto: { label: '6. Jeux et Quiz /10', shortLabel: '6. Jeux' },
    },
    nextPrefix: 'Suivant :',
    backToAllSubjects: 'Retour aux 13 matières',
    mindMapKicker: 'Carte Mentale Interactive · Clique sur une branche pour l’explorer',
    branchCounter: (code, total) => `Branche ${code} sur 0${total}`,
    branchPrefix: 'Branche',
    branchSchemaTag: (code) => `BRANCHE ${code} · SCHÉMA VISUEL`,
    visualKeyTitle: 'FORMULE VISUELLE À RETENIR TOUT DE SUITE',
    examplesTitle: 'EXEMPLES DU QUOTIDIEN (POUR COMPRENDRE DU PREMIER COUP)',
    memoryTipLabel: 'Astuce mémoire :',
    mindMapNextPrompt: 'Tu as la carte en tête ? Teste le laboratoire visuel ou joue aux paires.',
    openVisualLab: 'Ouvrir le Laboratoire',
    playAndTest: 'Jouer et faire le Quiz',
    labFooterPrompt: 'Tout est clair ? Relis les leçons complètes ou entraîne-toi pour gagner des étoiles.',
    viewSchemas: 'Lire les leçons complètes',
    goPractice: 'S’entraîner',
    keyTrickLabel: 'Astuce clé :',
    examTrapLabel: 'Piège d’examen :',
    lessonSelectAria: 'Choisir une leçon',
    lessonCounterLabel: (idx, total) => `Leçon ${idx} sur ${total}`,
    objectivesHeading: 'Ce que tu vas maîtriser dans cette leçon',
    keyPointsHeading: 'Points essentiels pour le contrôle',
    referenceTableHeading: 'Tableau de référence complet',
    workedExampleHeading: 'Exemple résolu étape par étape',
    workedProblemLabel: 'Consigne :',
    finalResultLabel: 'Résultat final :',
    examplesSectionHeading: 'Exemples concrets',
    glossaryHeading: 'Vocabulaire clé de la leçon',
    quickCheckHeading: 'Vérifie si tu as compris (1 question rapide)',
    quickCheckCorrect: 'Bravo ! Tu maîtrises bien cette leçon.',
    quickCheckWrong: 'Relis l’explication pour bien la retenir :',
    prevLessonBtn: 'Leçon précédente',
    nextLessonBtn: 'Leçon suivante',
    goToMindMapBtn: 'Voir la Carte Mentale',
    goToPracticeBtn: 'S’entraîner dans cette matière',
    flashcardsKicker: 'Cartes de mémoire active (Flashcards)',
    flashcardsHeading: 'Pense à ta réponse puis retourne la carte',
    masteredLabel: 'Maîtrisées :',
    cardCounter: (idx, total) => `Carte ${idx} sur ${total}`,
    masteredBadge: 'Maîtrisée ✓',
    hintPrefix: 'Indice :',
    correctAnswerLabel: 'Bonne réponse',
    showHint: 'Voir l’indice',
    hideHint: 'Masquer l’indice',
    flipCard: 'Retourner la carte',
    previous: 'Précédente',
    next: 'Suivante',
    iKnowItBtn: 'Je la connais ! (+15 pts)',
    practiceCounter: (idx, total, topic) => `Exercice ${idx} sur ${total} · ${topic}`,
    needHintBtn: 'Besoin d’un indice sans spoiler ?',
    practiceCorrect: 'Bravo ! +25 pts',
    practiceWrong: 'Presque ! Lis l’explication pour réussir à l’examen :',
    retryBtn: 'Réessayer',
    nextExerciseBtn: 'Exercice suivant',
    modePairs: 'Jeu Visuel de Paires',
    modeLightning: 'Défi Éclair',
    modeExam: 'Mini-Quiz (/10)',
    gamesRecordLabel: 'Record jeux :',
    bestGradeLabel: 'Meilleure note :',
    pairsKicker: 'Jeu Pratique d’Association Visuelle',
    pairsCountLabel: 'paires',
    restartBtn: 'Recommencer',
    pairsCompleteTitle: (score) => `Toutes les paires trouvées ! (+${score} pts)`,
    playAgainBtn: 'Rejouer',
    goToLightningBtn: 'Passer au Défi Éclair →',
    pairsStep1: '1. CHOISIS UN CONCEPT (GAUCHE)',
    pairsStep2: '2. CHOISIS SA PAIRE EXACTE (DROITE)',
    pairCorrectFeedback: (exp) => `Paire exacte ! +30 pts · ${exp}`,
    pairWrongFeedback: 'Cette paire ne correspond pas encore. Essaie une autre combinaison !',
    lightningDoneTitle: (title) => `Défi terminé en ${title} !`,
    pointsEarnedLabel: (score) => `${score} points gagnés`,
    takeMiniExamBtn: 'Faire le Mini-Quiz sur 10 →',
    roundLabel: (c, t) => `Manche ${c}/${t}`,
    livesAria: (l) => `${l} vies restantes`,
    trueBtn: 'C’est Vrai !',
    trapBtn: 'C’est un Piège !',
    seeScoreBtn: 'Voir le score',
    miniExamTitle: (title, count) => `Mini-Quiz de ${title} (${count} questions)`,
    miniExamSubtitle: 'Barème officiel du Décret 77/2023 Euskadi (IN · SU · BI · NT · SB) sur 10.',
    answeredCount: (a, t) => `${a}/${t} répondues`,
    officialGradePrefix: 'Note officielle Euskadi :',
    gradeLine: (g, c, t) => `Note : ${g} / 10 (${c}/${t} bonnes réponses)`,
    repeatTestBtn: 'Refaire le quiz',
    submitExamBtn: 'Corriger le Mini-Quiz',
    gradeBands: {
      sb: { label: 'SB · Excellent (9–10)', message: 'Maîtrise excellente ! Tu es prêt(e) pour le contrôle.' },
      nt: { label: 'NT · Très Bien (7–8,9)', message: 'Très bon travail ! Encore un petit effort pour atteindre 10.' },
      bi: { label: 'BI · Bien (6–6,9)', message: 'Bon niveau ! Un tour de cartes mémoire va booster ta note.' },
      su: { label: 'SU · Assez Bien (5–5,9)', message: 'Validé ! Révise les pièges d’examen et réessaie.' },
      in: { label: 'IN · À revoir (<5)', message: 'Revois la carte mentale et la pratique guidée. Tu vas y arriver !' },
    },
  },
};

export function getImmersionStrings(language: SubjectLanguage): ImmersionStrings {
  return IMMERSION_DICT[language];
}

export function getLocalizedEuskadiGrade(
  language: SubjectLanguage,
  gradeOver10: number
): { label: string; message: string } {
  const bands = IMMERSION_DICT[language].gradeBands;
  if (gradeOver10 >= 9) return bands.sb;
  if (gradeOver10 >= 7) return bands.nt;
  if (gradeOver10 >= 6) return bands.bi;
  if (gradeOver10 >= 5) return bands.su;
  return bands.in;
}
