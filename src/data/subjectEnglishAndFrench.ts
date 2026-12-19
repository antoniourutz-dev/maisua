import type { SubjectCourseContent } from '../types/subjects';

export const ENGLISH_CONTENT: SubjectCourseContent = {
  id: 'english',
  language: 'english',
  supportsSpanishHelper: true,
  helperToggleLabel: 'Spanish support',
  topics: [
    {
      id: 'eng-t1',
      number: 'Unit 1',
      title: 'Present Simple vs. Present Continuous',
      spanishTitle: 'Presente simple frente a presente continuo',
      summary:
        'Use Present Simple for daily habits, routines, and facts. Use Present Continuous (am/is/are + -ing) for actions happening RIGHT NOW.',
      spanishSummary:
        'Present Simple para rutinas y hechos generales; Present Continuous (be + -ing) para lo que ocurre en este preciso momento.',
      keyPoints: [
        'Present Simple: I/You/We/They play — He/She/It plays (+S or +ES!). Negatives & questions use DO / DOES (She doesn’t play / Does he play?).',
        'Frequency adverbs (Present Simple clues): always, usually, often, sometimes, never — they go BEFORE normal verbs (I always study) and AFTER «be» (She is always happy).',
        'Present Continuous: Subject + am/is/are + verb-ing (I am studying, They are running).',
        'Right-now clues: now, right now, at the moment, today, Look!, Listen!',
      ],
      examples: [
        {
          highlight: 'Contrast in one sentence',
          content: 'I usually walk to school in Bilbao, but today I am taking the metro because it is raining!',
          note: '«Usually» triggers Present Simple (walk); «today» triggers Present Continuous (am taking / is raining).',
        },
      ],
      trick:
        'When «DOES» or «DOESN’T» enters the sentence, it «steals» the -S from the verb: «Does she like music?» (NOT likes!).',
      examTrap: {
        wrong: '«She don’t likes pizza» / «I am playing football every Monday.»',
        right: '«She doesn’t like pizza» / «I play football every Monday.»',
        why: 'He/She/It needs DOESN’T + base verb, and «every Monday» is a routine (Present Simple).',
      },
    },
    {
      id: 'eng-t2',
      number: 'Unit 2',
      title: 'Past Simple: Regular (-ed), Irregular Verbs & Was/Were',
      spanishTitle: 'Pasado simple: verbos regulares, irregulares y was/were',
      summary:
        'We use the Past Simple for finished actions at a specific time in the past (yesterday, last week, in 2024, two days ago).',
      spanishSummary:
        'El Past Simple expresa acciones terminadas en el pasado. En afirmativa usamos -ed o la 2ª columna; en negativa e interrogativa usamos DID + infinitivo.',
      keyPoints: [
        'Verb TO BE in the past: I/He/She/It WAS (wasn’t) | You/We/They WERE (weren’t). Never use «did» with was/were!',
        'Regular verbs add -ed: play → played, study → studied (y→ied), stop → stopped.',
        'Essential irregular verbs (2nd column): go → went, see → saw, eat → ate, have → had, do → did, make → made, buy → bought, take → took, write → wrote.',
        'Negatives & Questions: Subject + DIDN’T + base verb (We didn’t go) | DID + Subject + base verb? (Did you see the film?).',
      ],
      examples: [
        {
          highlight: 'Affirmative vs. Negative',
          content: 'Yesterday we WENT to San Sebastián, but we DIDN’T SWIM because the sea was cold.',
          note: 'Notice: WENT (past) in affirmative, but DIDN’T SWIM (base form!) in negative.',
        },
      ],
      trick:
        'DID and DIDN’T are «past magnets»: once DID is in the sentence, the main verb relaxes back to its base form!',
      examTrap: {
        wrong: '«Did you went to the cinema yesterday?» / «I didn’t saw him.»',
        right: '«Did you go to the cinema yesterday?» / «I didn’t see him.»',
        why: 'Never put two past markers together: DID already shows past tense!',
      },
    },
    {
      id: 'eng-t3',
      number: 'Unit 3',
      title: 'Comparatives, Superlatives & Countable / Uncountable Nouns',
      spanishTitle: 'Comparativos, superlativos y nombres contables/incontables',
      summary:
        'Compare two things with Comparatives (-er / more ... than) and pick the #1 in a group with Superlatives (the -est / the most ...).',
      spanishSummary:
        'Comparamos dos elementos con comparativos (-er / more... than) y destacamos el máximo con superlativos (the -est / the most...).',
      keyPoints: [
        'Short adjectives (1 syllable): tall → taller than / the tallest; big → bigger than / the biggest (CVC doubles the final consonant!).',
        'Adjectives ending in -y: happy → happier than / the happiest; easy → easier / the easiest.',
        'Long adjectives (2+ syllables): interesting → more interesting than / the most interesting.',
        '3 Must-Know Irregulars: good → better / the best | bad → worse / the worst | far → farther / the farthest.',
        'Countable vs. Uncountable: How MANY apples? (a few / some / any) vs. How MUCH water? (a little / some / any).',
      ],
      examples: [
        {
          highlight: 'Comparison Trio',
          content: 'Gorbeia is TALLER THAN Pagasarri, and Aitxuri is THE TALLEST peak in the Basque Country.',
          note: 'Use THAN after comparatives and THE before superlatives.',
        },
      ],
      trick:
        'Short word = short ending (-er / -est). Long word = extra helper word (more / the most)!',
      examTrap: {
        wrong: '«English is more easy than Maths» / «This is the most good game.»',
        right: '«English is easier than Maths» / «This is the best game.»',
        why: '«Easy» ends in -y (easier) and «good» is irregular (better / the best).',
      },
    },
    {
      id: 'eng-t4',
      number: 'Unit 4',
      title: 'Future Plans, Modals & Intercultural Communication',
      spanishTitle: 'Futuro (be going to / will), modales y comunicación intercultural',
      summary:
        'Talk about your weekend plans using «be going to», make predictions with «will», give advice with modals, and communicate politely across English-speaking cultures.',
      spanishSummary:
        'Usamos «be going to» para planes decididos, «will» para predicciones, modales para consejos/normas y expresiones educadas de comunicación intercultural.',
      keyPoints: [
        'BE GOING TO + infinitive (Plans & intentions): I am going to visit my cousins this weekend. Are you going to study tonight?',
        'WILL / WON’T + infinitive (Predictions & instant decisions): I think it will rain tomorrow. I’ll help you with your bag!',
        'Modal verbs for rules & advice: MUST / MUSTN’T (obligation/prohibition), SHOULD / SHOULDN’T (advice), CAN / CAN’T (ability/permission).',
        'Intercultural politeness & mediation: «Could I have...?», «Excuse me, how do I get to...?», «Please» & «Thank you» are essential across the UK, Ireland, USA, Canada, and Australia.',
      ],
      examples: [
        {
          highlight: 'Plan vs. Prediction',
          content: 'We are going to play basketball at 6:00 (plan). I think our team will win! (prediction).',
          note: 'After will, must, should, and can, ALWAYS use the base verb without «to».',
        },
      ],
      trick:
        'Never forget the verb TO BE inside «going to»: «She IS going to travel» (NOT «She going to travel»).',
      examTrap: {
        wrong: '«I will to go tomorrow» / «She shoulds study more.»',
        right: '«I will go tomorrow» / «She should study more.»',
        why: 'Modal verbs (will, can, must, should) NEVER take «to» after them and NEVER add -s in he/she/it!',
      },
    },
  ],
  flashcards: [
    {
      id: 'eng-fc-1',
      category: 'Present',
      front: 'Complete: «She usually ___ (go) to dance class on Tuesdays.»',
      hint: 'Routine + She → add -es.',
      back: 'goes. («She usually goes to dance class on Tuesdays.»)',
    },
    {
      id: 'eng-fc-2',
      category: 'Present',
      front: 'Complete: «Look! The dog ___ (run) in the park right now!»',
      hint: 'Happening right now → Present Continuous.',
      back: 'is running. (Remember to double the «n» in running!)',
    },
    {
      id: 'eng-fc-3',
      category: 'Irregulars',
      front: 'What is the Past Simple of: GO, SEE, BUY, WRITE?',
      hint: 'Four high-frequency irregular verbs.',
      back: 'went · saw · bought · wrote.',
    },
    {
      id: 'eng-fc-4',
      category: 'Past Simple',
      front: 'Make negative: «They ate pizza yesterday.»',
      hint: 'Use didn’t + base verb.',
      back: 'They didn’t eat pizza yesterday.',
    },
    {
      id: 'eng-fc-5',
      category: 'Comparatives',
      front: 'What are the comparative and superlative forms of GOOD and BAD?',
      hint: 'Both are irregular!',
      back: 'good → better / the best | bad → worse / the worst.',
    },
    {
      id: 'eng-fc-6',
      category: 'Quantifiers',
      front: 'How ___ milk is in the fridge? / How ___ oranges do we need?',
      hint: 'Milk is uncountable; oranges are countable.',
      back: 'How MUCH milk / How MANY oranges.',
    },
    {
      id: 'eng-fc-7',
      category: 'Future',
      front: 'Complete the plan: «We ___ (visit) the Guggenheim Museum next Saturday.»',
      hint: 'Use «be going to».',
      back: 'are going to visit.',
    },
    {
      id: 'eng-fc-8',
      category: 'Modals',
      front: 'Give good exam advice using SHOULD: «You ___ (sleep) 8 hours before an exam.»',
      hint: 'Modal verb SHOULD + base verb without «to».',
      back: 'You should sleep 8 hours before an exam.',
    },
  ],
  practices: [
    {
      id: 'eng-p1',
      topicTitle: 'Present Simple vs Continuous',
      prompt: 'Choose the correct option: «Be quiet! The baby ___ at the moment.»',
      hint: '«At the moment» means right now.',
      options: ['sleeps', 'is sleeping', 'slept', 'are sleeping'],
      correctIndex: 1,
      explanation: 'Actions happening right now use Present Continuous: The baby (he/she) + is sleeping.',
    },
    {
      id: 'eng-p2',
      topicTitle: 'Present Simple Questions',
      prompt: 'Complete the question: «___ your brother play the guitar?»',
      hint: '«Your brother» = he.',
      options: ['Do', 'Does', 'Is', 'Are'],
      correctIndex: 1,
      explanation: 'With he/she/it in Present Simple questions, we use DOES + base verb.',
    },
    {
      id: 'eng-p3',
      topicTitle: 'Past Simple',
      prompt: 'Choose the correct sentence in Past Simple:',
      hint: 'Remember: DIDN’T takes the base verb!',
      options: [
        'I didn’t went to the beach.',
        'I didn’t go to the beach.',
        'I not went to the beach.',
        'I wasn’t go to the beach.',
      ],
      correctIndex: 1,
      explanation: 'Negative Past Simple is always subject + didn’t + base verb (didn’t go).',
    },
    {
      id: 'eng-p4',
      topicTitle: 'Comparatives & Superlatives',
      prompt: 'Complete: «That comedy film was ___ than the thriller!»',
      hint: 'Funny ends in -y.',
      options: ['more funny', 'funnier', 'the funniest', 'funnyer'],
      correctIndex: 1,
      explanation: 'Adjectives ending in consonant + y change -y to -ier: funny → funnier than.',
    },
    {
      id: 'eng-p5',
      topicTitle: 'Countable vs Uncountable',
      prompt: 'Complete: «There isn’t ___ sugar left for the cake.»',
      hint: 'Sugar is uncountable and the sentence is negative.',
      options: ['many', 'some', 'any', 'a'],
      correctIndex: 2,
      explanation: 'In negative sentences and questions, we use ANY with uncountable and plural nouns.',
    },
    {
      id: 'eng-p6',
      topicTitle: 'Future Plans',
      prompt: 'Complete: «Next summer, I ___ learn how to surf in Zarautz.»',
      hint: 'It is a decided plan → am going to.',
      options: ['going to', 'am going to', 'will to', 'is going to'],
      correctIndex: 1,
      explanation: 'Always include the verb «be»: I + am going to + base verb.',
    },
  ],
  quiz: [
    {
      id: 'eng-q1',
      prompt: 'My sister ___ to music every evening.',
      options: ['listen', 'listens', 'is listening', 'listening'],
      correctIndex: 1,
      explanation: '«Every evening» is a routine (Present Simple) and «my sister» = she → listens.',
    },
    {
      id: 'eng-q2',
      prompt: 'Where ___ you yesterday afternoon?',
      options: ['was', 'were', 'did', 'are'],
      correctIndex: 1,
      explanation: 'Past Simple of TO BE with «you» is WERE (never use did with be!).',
    },
    {
      id: 'eng-q3',
      prompt: 'Last weekend we ___ a delicious cake.',
      options: ['make', 'maked', 'made', 'making'],
      correctIndex: 2,
      explanation: 'Make is an irregular verb: make → made.',
    },
    {
      id: 'eng-q4',
      prompt: 'Mount Everest is ___ mountain in the world.',
      options: ['higher than', 'the most high', 'the highest', 'highest'],
      correctIndex: 2,
      explanation: 'Superlative of a short 1-syllable adjective: the + adj-est → the highest.',
    },
    {
      id: 'eng-q5',
      prompt: 'How ___ students are there in your class?',
      options: ['much', 'many', 'any', 'a little'],
      correctIndex: 1,
      explanation: '«Students» is plural countable → How MANY.',
    },
    {
      id: 'eng-q6',
      prompt: 'You ___ use your phone during the exam. It is forbidden!',
      options: ['mustn’t', 'should', 'can', 'doesn’t have to'],
      correctIndex: 0,
      explanation: 'Prohibition is expressed with MUSTN’T.',
    },
    {
      id: 'eng-q7',
      prompt: 'Choose the word that completes this neutral statement about a regular habit: «She is ___ late for class.»',
      options: ['yesterday', 'always', 'tomorrow', 'last week'],
      correctIndex: 1,
      explanation: 'Always tells us how often something happens. In a neutral statement it normally follows the verb be: She is always late. The other options point to particular times, not a regular habit.',
    },
    {
      id: 'eng-q8',
      prompt: '«Look at those dark clouds! It ___ rain.»',
      options: ['is going to', 'going to', 'will to', 'rains'],
      correctIndex: 0,
      explanation: 'Predictions based on clear visual evidence use «be going to»: It is going to rain.',
    },
  ],
  quickRounds: [
    {
      id: 'eng-qr1',
      statement: '«Does she plays tennis?» is grammatically correct.',
      isTrue: false,
      explanation: 'Trap! When DOES is used, the main verb drops the -s: «Does she play tennis?»',
    },
    {
      id: 'eng-qr2',
      statement: 'The Past Simple of «buy» is «bought».',
      isTrue: true,
      explanation: 'True! Buy → bought is an essential irregular verb.',
    },
    {
      id: 'eng-qr3',
      statement: '«Better» is the comparative form of «good».',
      isTrue: true,
      explanation: 'True! Good → better → the best.',
    },
    {
      id: 'eng-qr4',
      statement: 'We say «How much apples do you want?»',
      isTrue: false,
      explanation: 'Trap! Apples are countable, so we ask «How MANY apples?»',
    },
    {
      id: 'eng-qr5',
      statement: '«We didn’t see the match» is correct in Past Simple.',
      isTrue: true,
      explanation: 'True! Didn’t + base verb (see).',
    },
    {
      id: 'eng-qr6',
      statement: 'After «should» and «will», we must add «to» (e.g. «I will to study»).',
      isTrue: false,
      explanation: 'Trap! Modal verbs are followed directly by the base verb without «to»: «I will study».',
    },
  ],
};

export const FRANCAIS_CONTENT: SubjectCourseContent = {
  id: 'francais',
  language: 'francais',
  supportsSpanishHelper: true,
  helperToggleLabel: 'Aide en espagnol',
  topics: [
    {
      id: 'fra-t1',
      number: 'Unité 1',
      title: 'Salutations, se présenter et les nombres (0–60)',
      spanishTitle: 'Saludos, presentarse y los números del 0 al 60',
      summary:
        'Apprends à saluer, dire ton nom, ton âge, où tu habites et ta nationalité en français avec une prononciation claire.',
      spanishSummary:
        'Aprende a saludar, decir tu nombre, edad, ciudad y nacionalidad en francés (nivel A1 de 1º ESO).',
      keyPoints: [
        'Saluer : Bonjour (le matin et la journée), Salut ! (entre amis), Bonsoir (le soir), Au revoir, À demain !',
        'Se présenter : Je m’appelle..., J’ai douze ans (avec le verbe AVOIR !), J’habite à Bilbao / Donostia, Je parle basque, espagnol et français.',
        'Formules de politesse : S’il te plaît (tu) / S’il vous plaît (vous), Merci beaucoup, De rien, Excusez-moi.',
        'Les nombres clés : un (1), deux (2), trois (3), quatre (4), cinq (5), dix (10), douze (12), quinze (15), vingt (20), trente (30), quarante (40), cinquante (50), soixante (60).',
      ],
      examples: [
        {
          highlight: 'Mini-présentation parfaite',
          content: 'Salut ! Je m’appelle Nahia, j’ai douze ans et j’habite à Bilbao. J’aime la musique et le sport !',
          note: 'En français, le pronom sujet (Je, Tu, Il, Elle...) est toujours obligatoire devant le verbe.',
        },
      ],
      trick:
        'En français, la dernière consonne est souvent muette (comme le -t dans «salut» ou le -s dans «trois»).',
      examTrap: {
        wrong: '«Je suis douze ans» (utiliser être pour l’âge)',
        right: '«J’ai douze ans» (verbe AVOIR obligatoire).',
        why: 'Pour exprimer l’âge en français, on utilise TOUJOURS le verbe AVOIR (J’ai, Tu as, Il/Elle a...).',
      },
    },
    {
      id: 'fra-t2',
      number: 'Unité 2',
      title: 'Être, Avoir et les verbes réguliers en -ER',
      spanishTitle: 'Verbos Être (ser/estar), Avoir (tener) y verbos regulares en -ER',
      summary:
        'Les trois piliers du français au collège : les verbes ÊTRE et AVOIR, et la règle d’or des terminaisons des verbes en -ER (-e, -es, -e, -ons, -ez, -ent).',
      spanishSummary:
        'Los tres pilares del francés de 1º ESO: être, avoir y las terminaciones de los verbos en -ER (parler, aimer, habiter).',
      keyPoints: [
        'ÊTRE : Je suis, Tu es, Il/Elle est, Nous sommes, Vous êtes, Ils/Elles sont.',
        'AVOIR : J’ai, Tu as, Il/Elle a, Nous avons, Vous avez, Ils/Elles ont.',
        'Verbes réguliers en -ER (ex. PARLER) : on enlève -er et on ajoute → Je parlE, Tu parlES, Il/Elle parlE, Nous parlONS, Vous parlEZ, Ils/Elles parlENT.',
        'La négation (le sandwich NE ... PAS) : Je ne parle pas / Je n’aime pas (devant voyelle ou h muet, «ne» devient «n’»).',
      ],
      examples: [
        {
          highlight: 'Le sandwich négatif',
          content: 'J’aime les maths → Je N’aime PAS les araignées !',
          note: 'On place «ne / n’» juste avant le verbe et «pas» juste après.',
        },
      ],
      trick:
        'Pour les verbes en -ER, les formes de Je (-e), Tu (-es), Il (-e) et Ils (-ent) se prononcent EXACTEMENT pareil à l’oral !',
      examTrap: {
        wrong: '«Nous parlez français» ou «Je pas aime»',
        right: '«Nous parlons français» et «Je n’aime pas».',
        why: 'Avec «Nous» la terminaison est toujours -ONS, avec «Vous» c’est -EZ, et la négation encadre le verbe.',
      },
    },
    {
      id: 'fra-t3',
      number: 'Unité 3',
      title: 'La famille, le collège, les articles et l’heure',
      spanishTitle: 'La familia, el instituto, los artículos y la hora',
      summary:
        'Décris ta famille, ton sac à dos, tes matières préférées et dis l’heure en français avec les articles définis (le, la, l’, les) et indéfinis (un, une, des).',
      spanishSummary:
        'Vocabulario de la familia, el instituto y la hora junto con los artículos definidos, indefinidos y posesivos.',
      keyPoints: [
        'Articles définis : le (masc. sing.), la (fém. sing.), l’ (devant voyelle/h muet), les (pluriel). Indéfinis : un, une, des.',
        'Adjectifs possessifs : mon / ma / mes, ton / ta / tes, son / sa / ses.',
        'La famille : le père, la mère, le frère, la sœur, le grand-père, la grand-mère, le cousin, la cousine.',
        'Au collège : un cahier, un stylo, une trousse, un sac à dos, un livre, les maths, le français, l’anglais, les sciences.',
        'Quelle heure est-il ? : Il est huit heures (8h00), Il est neuf heures et quart (9h15), Il est dix heures et demie (10h30), Il est midi (12h00), Il est minuit (00h00).',
      ],
      examples: [
        {
          highlight: 'Possessif devant une voyelle',
          content: '«Mon amie» (JAMAIS «ma amie») et «Mon école» (JAMAIS «ma école»).',
          note: 'Pour une meilleure liaison sonore, devant un nom féminin commençant par une voyelle ou un h muet on utilise mon/ton/son.',
        },
      ],
      trick:
        'Pour donner l’heure, commence TOUJOURS par «Il est...» (Il est trois heures), jamais au pluriel.',
      examTrap: {
        wrong: '«Ma amie s’appelle Léa» / «Les stylo»',
        right: '«Mon amie s’appelle Léa» / «Les stylos».',
        why: 'On utilise «mon» devant une voyelle féminine, et on ajoute -s au pluriel des noms.',
      },
    },
    {
      id: 'fra-t4',
      number: 'Unité 4',
      title: 'Ma ville, les loisirs (Aller / Faire) et la Francophonie',
      spanishTitle: 'Mi ciudad, el tiempo libre, pedir en un café y la Francofonía',
      summary:
        'Parle de tes activités préférées avec ALLER et FAIRE, décris ta ville avec «il y a», commande poliment au café et découvre la francophonie.',
      spanishSummary:
        'Usa «il y a» (hay), los verbos aller (ir) y faire (hacer), frases educadas en el café y cultura francófona.',
      keyPoints: [
        'ALLER : Je vais, Tu vas, Il/Elle va, Nous allons, Vous allez, Ils/Elles vont.',
        'FAIRE : Je fais, Tu fais, Il/Elle fait, Nous faisons, Vous faites, Ils/Elles font.',
        'Décrire sa ville : «Dans ma ville, il y a un parc, un musée, une bibliothèque et une plage. Il n’y a pas de métro.»',
        'Au café & Francophonie : «Bonjour ! Je voudrais un croissant et un jus d’orange, s’il vous plaît.» Le français est parlé en France, en Belgique, en Suisse, au Québec (Canada) et dans plus de 30 pays !',
      ],
      examples: [
        {
          highlight: 'Les loisirs et contractions',
          content: 'Le samedi, je vais au cinéma et je fais du vélo avec mes amis.',
          note: 'La préposition «à + le» se contracte toujours en AU (au cinéma, au parc).',
        },
      ],
      trick:
        '«Je voudrais...» est la formule magique la plus polie pour commander au café ou dans un magasin.',
      examTrap: {
        wrong: '«Je vais à le cinéma»',
        right: '«Je vais au cinéma».',
        why: 'En français, «à + le» fusionnent toujours en «au» (et «à + les» en «aux»).',
      },
    },
  ],
  flashcards: [
    {
      id: 'fra-fc-1',
      category: 'Se présenter',
      front: 'Complète avec le bon verbe pour dire ton âge : «J’___ douze ans.»',
      hint: 'Utilise le verbe AVOIR avec «Je».',
      back: 'J’ai douze ans.',
    },
    {
      id: 'fra-fc-2',
      category: 'Être',
      front: 'Conjugue ÊTRE avec «Nous» et «Vous».',
      hint: 'Nous s... / Vous ê...',
      back: 'Nous sommes · Vous êtes.',
    },
    {
      id: 'fra-fc-3',
      category: 'Verbes -ER',
      front: 'Complète : «Nous ___ (habiter) au Pays basque et vous ___ (parler) français.»',
      hint: 'Terminaisons -ons et -ez.',
      back: 'Nous habitons · Vous parlez.',
    },
    {
      id: 'fra-fc-4',
      category: 'Négation',
      front: 'Mets à la forme négative : «J’aime les épinards.»',
      hint: 'Sandwich n’ + verbe + pas.',
      back: 'Je n’aime pas les épinards.',
    },
    {
      id: 'fra-fc-5',
      category: 'Collège',
      front: 'Dans quel objet range-t-on ses stylos et sa gomme au collège ?',
      hint: 'Nom féminin : une tr...',
      back: 'Une trousse.',
    },
    {
      id: 'fra-fc-6',
      category: 'L’heure',
      front: 'Quelle heure est-il quand l’horloge indique 10h30 ?',
      hint: 'Commence par «Il est...»',
      back: 'Il est dix heures et demie.',
    },
    {
      id: 'fra-fc-7',
      category: 'Aller',
      front: 'Complète : «Je ___ (aller) au parc avec mes amis.»',
      hint: 'Verbe irrégulier ALLER.',
      back: 'Je vais au parc avec mes amis.',
    },
    {
      id: 'fra-fc-8',
      category: 'Au café',
      front: 'Comment demander poliment un croissant dans un café à Paris ?',
      hint: 'Formule magique : Je v...',
      back: 'Je voudrais un croissant, s’il vous plaît !',
    },
  ],
  practices: [
    {
      id: 'fra-p1',
      topicTitle: 'Se présenter (L’âge)',
      prompt: 'Choisis la phrase CORRECTE pour dire l’âge de Léa (13 ans) :',
      hint: 'Pour l’âge, on utilise toujours le verbe AVOIR.',
      options: ['Elle est treize ans.', 'Elle a treize ans.', 'Elle as treize ans.', 'Elle suis treize ans.'],
      correctIndex: 1,
      explanation: 'Avec «Elle», le verbe AVOIR se conjugue «a» : Elle a treize ans.',
    },
    {
      id: 'fra-p2',
      topicTitle: 'Verbe ÊTRE',
      prompt: 'Complète : «Nous ___ contents au collège !»',
      hint: 'Verbe ÊTRE avec le pronom «Nous».',
      options: ['avons', 'sommes', 'êtes', 'sont'],
      correctIndex: 1,
      explanation: 'Je suis, tu es, il/elle est, NOUS SOMMES, vous êtes, ils/elles sont.',
    },
    {
      id: 'fra-p3',
      topicTitle: 'Verbes réguliers en -ER',
      prompt: 'Complète : «Tu ___ (aimer) la musique pop ?»',
      hint: 'Avec «Tu», les verbes en -ER se terminent toujours par -es.',
      options: ['aime', 'aimes', 'aimez', 'aimons'],
      correctIndex: 1,
      explanation: 'Règle d’or des verbes en -ER : Tu + radical + -es → Tu aimes.',
    },
    {
      id: 'fra-p4',
      topicTitle: 'La négation',
      prompt: 'Transforme à la forme négative : «Il parle anglais.»',
      hint: 'Encadre le verbe avec NE ... PAS.',
      options: [
        'Il pas parle anglais.',
        'Il ne parle pas anglais.',
        'Il non parle anglais.',
        'Il ne pas parle anglais.',
      ],
      correctIndex: 1,
      explanation: 'La négation forme un sandwich autour du verbe : Il ne parle pas anglais.',
    },
    {
      id: 'fra-p5',
      topicTitle: 'Contraction à + le',
      prompt: 'Complète : «Samedi, je vais ___ cinéma.»',
      hint: '«à + le» se contracte toujours en un seul mot.',
      options: ['à le', 'au', 'aux', 'en le'],
      correctIndex: 1,
      explanation: 'Devant un nom masculin singulier, «à + le» devient toujours «au» (au cinéma).',
    },
    {
      id: 'fra-p6',
      topicTitle: 'Les possessifs',
      prompt: 'Complète : «Voici ___ amie Clara !»',
      hint: '«Amie» commence par une voyelle : choisis la forme la plus fluide.',
      options: ['ma', 'mon', 'mes', 'ta'],
      correctIndex: 1,
      explanation: 'Devant un nom féminin singulier qui commence par une voyelle, on utilise «mon» : mon amie.',
    },
  ],
  quiz: [
    {
      id: 'fra-q1',
      prompt: 'Complète la présentation : «Bonjour ! Je ___ Lucas.»',
      options: ['appelle', 'm’appelle', 'suis m’appelle', 't’appelle'],
      correctIndex: 1,
      explanation: 'Le verbe pronominal est «s’appeler» → Je m’appelle Lucas.',
    },
    {
      id: 'fra-q2',
      prompt: 'Complète avec AVOIR : «Vous ___ un chien ?»',
      options: ['êtes', 'avez', 'avons', 'ont'],
      correctIndex: 1,
      explanation: 'Verbe AVOIR : J’ai, tu as, il a, nous avons, VOUS AVEZ, ils ont.',
    },
    {
      id: 'fra-q3',
      prompt: 'Complète : «Ils ___ (habiter) à Donostia.»',
      options: ['habite', 'habites', 'habitons', 'habitent'],
      correctIndex: 3,
      explanation: 'Avec Ils/Elles, les verbes en -ER prennent -ENT (terminaison muette) : Ils habitent.',
    },
    {
      id: 'fra-q4',
      prompt: 'Quel est le féminin de «le frère» dans la famille ?',
      options: ['La mère', 'La sœur', 'La cousine', 'La grand-mère'],
      correctIndex: 1,
      explanation: 'Dans la famille : le frère ↔ la sœur ; le père ↔ la mère.',
    },
    {
      id: 'fra-q5',
      prompt: 'Quelle heure est-il ? (8h15)',
      options: [
        'Il est huit heures et demie',
        'Il est huit heures et quart',
        'Sont huit heures',
        'Il est neuf heures',
      ],
      correctIndex: 1,
      explanation: '«Et quart» indique 15 minutes après l’heure (8h15).',
    },
    {
      id: 'fra-q6',
      prompt: 'Complète avec ALLER : «Nous ___ à la piscine.»',
      options: ['vais', 'allez', 'allons', 'vont'],
      correctIndex: 2,
      explanation: 'Verbe ALLER : Je vais, tu vas, il va, NOUS ALLONS, vous allez, ils vont.',
    },
    {
      id: 'fra-q7',
      prompt: 'Complète : «Dans ma ville, ___ un grand musée.»',
      options: ['il y a', 'il est', 'ils ont', 'c’est a'],
      correctIndex: 0,
      explanation: 'On utilise la structure invariable «il y a» pour présenter ce qui existe dans un lieu.',
    },
    {
      id: 'fra-q8',
      prompt: 'Quel nombre correspond à «vingt-cinq» ?',
      options: ['15', '25', '35', '52'],
      correctIndex: 1,
      explanation: 'Vingt (20) + cinq (5) = 25.',
    },
  ],
  quickRounds: [
    {
      id: 'fra-qr1',
      statement: 'En français, on dit «J’ai douze ans» (avec AVOIR).',
      isTrue: true,
      explanation: 'Vrai ! Pour l’âge, on utilise toujours le verbe AVOIR.',
    },
    {
      id: 'fra-qr2',
      statement: '«Nous aimez le chocolat» est correct.',
      isTrue: false,
      explanation: 'Piège ! Avec «Nous», la terminaison est toujours -ONS : «Nous aimons».',
    },
    {
      id: 'fra-qr3',
      statement: '«Je vais au parc» est la contraction correcte de «à + le».',
      isTrue: true,
      explanation: 'Vrai ! «à + le» devient toujours «au».',
    },
    {
      id: 'fra-qr4',
      statement: 'Pour dire 12h00 en français, on dit «Il est midi».',
      isTrue: true,
      explanation: 'Vrai ! 12h00 = midi, et 00h00 = minuit.',
    },
    {
      id: 'fra-qr5',
      statement: 'La négation s’écrit autour du verbe : «Je ne parle pas».',
      isTrue: true,
      explanation: 'Vrai ! C’est le sandwich «ne + verbe + pas».',
    },
    {
      id: 'fra-qr6',
      statement: 'On dit «Ma amie» devant un mot féminin qui commence par une voyelle.',
      isTrue: false,
      explanation: 'Piège ! Devant une voyelle, on utilise «Mon amie» pour la fluidité.',
    },
  ],
};
