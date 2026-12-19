import type { SubjectLessonEnrichment } from '../types/subjects';

export const ENGLISH_AND_FRENCH_LESSONS: SubjectLessonEnrichment[] = [
  /* ============================================================
     ENGLISH (100% IMMERSION — 1st ESO A1+ / A2)
     ============================================================ */
  {
    topicId: 'eng-t1',
    objectives: [
      'Choose accurately between Present Simple (habits, routines, facts) and Present Continuous (actions happening right now).',
      'Apply third-person singular spelling rules (-s, -es, -ies) and build negatives and questions with do/does or am/is/are.',
      'Place adverbs of frequency (always, usually, often, sometimes, never) in the exact natural position.',
    ],
    sections: [
      {
        heading: '1. Present Simple: habits, schedules, and permanent facts',
        paragraphs: [
          'Use the Present Simple for actions that happen regularly, daily routines, timetables, and general truths that do not change from minute to minute. For example: "I walk to school every morning" or "Water boils at 100 °C."',
          'In affirmative sentences, the base verb stays the same for I, you, we, and they, but for he, she, and it you MUST add -s, -es, or -ies. Add -es after -ch, -sh, -ss, -x, or -o (watch → watches, go → goes). When a verb ends in consonant + y, change y to -ies (study → studies, try → tries), whereas vowel + y simply adds -s (play → plays).',
          'To make negatives and questions, bring in the auxiliary do (I/you/we/they) or does (he/she/it). Once does carries the third-person mark, the main verb returns to its bare base form: "She does not play tennis" and "Does he study French?"—never "Does he studies?".',
        ],
        callout: {
          label: 'Golden Rule of Auxiliaries',
          text: 'One "s" is enough! If DOES appears in a negative or question, the main verb drops its -s immediately: "He watches TV" → "Does he watch TV?"',
        },
      },
      {
        heading: '2. Present Continuous: actions in progress right now',
        paragraphs: [
          'Use the Present Continuous to describe an action happening at the exact moment of speaking, or a temporary situation around now. Form it with two mandatory pieces: the right form of BE (am / is / are) + the main verb ending in -ing.',
          'Check spelling before adding -ing: drop a silent final -e (make → making, write → writing), and double the final consonant in short one-syllable consonant-vowel-consonant verbs (run → running, swim → swimming, sit → sitting).',
          'Watch out for stative verbs (know, like, love, hate, want, need, believe, understand). They express thoughts, feelings, or possession rather than physical actions, so we normally use them in the Present Simple even when speaking about right now: "I know the answer", not "I am knowing the answer."',
        ],
      },
      {
        heading: '3. Signal words and adverbs of frequency',
        paragraphs: [
          'Time expressions are your best exam clues. Words like every day, on Mondays, twice a week, always, usually, often, sometimes, and never point straight to the Present Simple. Expressions like now, right now, at the moment, today, and Look! or Listen! signal the Present Continuous.',
          'Adverbs of frequency go BEFORE a normal main verb ("We usually eat lunch at two"), but AFTER the verb be ("She is always friendly").',
        ],
      },
    ],
    referenceTable: {
      title: 'Present Simple vs. Present Continuous at a Glance',
      caption: 'Compare affirmative, negative, question forms, and signal words side by side.',
      headers: ['Tense', 'Affirmative', 'Negative & Question', 'Key Signal Words'],
      rows: [
        [
          'Present Simple (I/you/we/they)',
          'I play / They study',
          'don’t play · Do you play?',
          'every day, on Fridays, usually',
        ],
        [
          'Present Simple (he/she/it)',
          'He plays / She studies / It goes',
          'doesn’t play · Does she study?',
          'always, often, sometimes, never',
        ],
        [
          'Present Continuous (I)',
          'I am reading (I’m reading)',
          'I’m not reading · Am I reading?',
          'now, right now, at the moment',
        ],
        [
          'Present Continuous (he/she/it)',
          'She is running (She’s running)',
          'She isn’t running · Is he running?',
          'Look!, Listen!, today, this week',
        ],
        [
          'Present Continuous (you/we/they)',
          'We are writing (We’re writing)',
          'They aren’t writing · Are you writing?',
          'currently, right now',
        ],
      ],
    },
    workedExample: {
      title: 'Choosing the right tense in a two-part sentence',
      problem:
        'Complete with the correct form of the verbs in brackets: "Ainhoa usually ______ (ride) her bike to school, but today she ______ (take) the bus because it ______ (rain)."',
      steps: [
        {
          label: 'Step 1 — Inspect the first signal word ("usually")',
          explanation:
            '"Usually" describes a regular habit, so we need the Present Simple. The subject "Ainhoa" equals "she" (third-person singular), so we add -s.',
          result: 'rides',
        },
        {
          label: 'Step 2 — Inspect the contrast ("but today")',
          explanation:
            '"But today" introduces a temporary exception happening now, so we switch to Present Continuous: is + take (drop silent -e) + -ing.',
          result: 'is taking',
        },
        {
          label: 'Step 3 — Check the background action happening now',
          explanation:
            'The rain is falling at this very moment, so use Present Continuous with "it": is + rain + -ing.',
          result: 'is raining',
        },
      ],
      finalAnswer: 'Ainhoa usually rides her bike to school, but today she is taking the bus because it is raining.',
    },
    glossary: [
      {
        term: 'Auxiliary verb',
        definition: 'A helping verb (do, does, am, is, are) used to build negatives and questions.',
      },
      {
        term: 'Adverb of frequency',
        definition: 'A word telling how often something happens: always (100%) down to never (0%).',
      },
      {
        term: 'Stative verb',
        definition: 'A verb of feeling, thought, or state (like, know, want) rarely used with -ing.',
      },
      {
        term: 'Third-person singular',
        definition: 'The subjects he, she, it, or any singular noun/name that requires -s/-es/-ies in Present Simple.',
      },
    ],
    quickCheck: {
      question: 'Choose the grammatically correct sentence:',
      options: [
        'Does your brother plays basketball every Saturday?',
        'Listen! Someone is playing the piano upstairs.',
        'I am knowing all the irregular verbs now.',
        'She always is late for music class.',
      ],
      correctIndex: 1,
      explanation:
        '"Listen!" signals an action happening right now, so Present Continuous ("is playing") is exact. With "does", use "play", not "plays". We normally say "I know", not "I am knowing", and place "always" after "is".',
    },
  },
  {
    topicId: 'eng-t2',
    objectives: [
      'Form affirmative, negative, and question sentences in the Past Simple using regular (-ed) and high-frequency irregular verbs.',
      'Use was and were accurately without ever combining them with did.',
      'Narrate a short sequence of past events clearly using yesterday, last week, and ago.',
    ],
    sections: [
      {
        heading: '1. Talking about finished past actions',
        paragraphs: [
          'The Past Simple describes actions that started and finished at a specific time in the past. Common time markers include yesterday, last night, last summer, in 2022, and two days ago. Unlike the Present Simple, the Past Simple form is the SAME for every subject (I, you, he, she, it, we, they).',
          'For regular verbs, add -ed to the base form (walk → walked, visit → visited). Spelling check: if the verb ends in -e, just add -d (live → lived); if it ends in consonant + y, change y to -ied (study → studied, carry → carried); if it is a short stressed CVC verb, double the final consonant (stop → stopped, plan → planned).',
          'Irregular verbs do not take -ed—they have their own unique second-column past form that you learn by heart: go → went, see → saw, buy → bought, eat → ate, have → had, make → made, take → took, write → wrote.',
        ],
        callout: {
          label: 'The Golden Rule of DID',
          text: 'In negatives (didn’t) and questions (Did...?), the auxiliary DID already puts the whole sentence in the past. Therefore, the main verb ALWAYS returns to the base form: "Did you go?" and "I didn’t see him" — NEVER "Did you went?".',
        },
      },
      {
        heading: '2. The special case of BE: was and were',
        paragraphs: [
          'The verb BE is completely independent and NEVER uses did or didn’t. Use WAS with I, he, she, it, and WERE with you, we, they.',
          'To make negatives, simply add not (wasn’t / weren’t): "The exam wasn’t difficult." To ask a question, invert the subject and verb: "Were you at the stadium yesterday?" Short answers match the verb: "Yes, I was." / "No, they weren’t."',
        ],
      },
      {
        heading: '3. Linking your story in the past',
        paragraphs: [
          'When writing a diary entry or short story in 1st ESO, connect your Past Simple sentences with time sequencers: First, Next, Then, After that, and Finally. This turns a list of isolated sentences into natural, high-scoring writing.',
        ],
      },
    ],
    referenceTable: {
      title: 'Essential Irregular Verbs & Past Simple Structures',
      caption: 'Memorise the base form and Past Simple (2nd column) of these core exam verbs.',
      headers: ['Base Form', 'Past Simple (+)', 'Negative (didn’t + base)', 'Question (Did + subj + base?)'],
      rows: [
        ['be', 'was / were', 'wasn’t / weren’t (NO didn’t!)', 'Was he...? / Were you...?'],
        ['go', 'went', 'didn’t go', 'Did you go?'],
        ['have', 'had', 'didn’t have', 'Did she have?'],
        ['see', 'saw', 'didn’t see', 'Did they see?'],
        ['buy', 'bought', 'didn’t buy', 'Did he buy?'],
        ['make / do', 'made / did', 'didn’t make / didn’t do', 'Did you do?'],
        ['eat / drink', 'ate / drank', 'didn’t eat / didn’t drink', 'Did we eat?'],
        ['write / read', 'wrote / read (/red/)', 'didn’t write / didn’t read', 'Did she write?'],
      ],
    },
    workedExample: {
      title: 'Transforming a Past Simple statement into negative and question',
      problem: 'Take the affirmative sentence: "Markel bought a comic book and was very happy." Write (a) the negative form of both clauses and (b) a Yes/No question for the first clause.',
      steps: [
        {
          label: 'Step 1 — Identify both past verbs',
          explanation:
            '"bought" is the irregular past of "buy" (a normal verb). "was" is the past of "be" (an independent verb).',
        },
        {
          label: 'Step 2 — Negate each verb with its own rule',
          explanation:
            'Normal verb → use didn’t + base form ("didn’t buy"). Verb BE → use wasn’t (never "didn’t be").',
          result: 'Markel didn’t buy a comic book and wasn’t very happy.',
        },
        {
          label: 'Step 3 — Build the question for the first clause',
          explanation:
            'Start with Did + subject (Markel) + base verb (buy) + rest of sentence.',
          result: 'Did Markel buy a comic book?',
        },
      ],
      finalAnswer: '(a) Markel didn’t buy a comic book and wasn’t very happy. · (b) Did Markel buy a comic book?',
    },
    glossary: [
      {
        term: 'Regular verb',
        definition: 'A verb whose Past Simple ends in -ed, -d, or -ied (played, lived, studied).',
      },
      {
        term: 'Irregular verb',
        definition: 'A verb with a special past form that does not end in -ed (went, saw, bought).',
      },
      {
        term: 'Time marker',
        definition: 'A word or phrase placing an action in finished past time (yesterday, last week, two hours ago).',
      },
      {
        term: 'Sequencers',
        definition: 'Connectors that order events clearly in a narrative: First, Then, After that, Finally.',
      },
    ],
    quickCheck: {
      question: 'Which question is 100% grammatically accurate in the Past Simple?',
      options: [
        'Did you went to Donostia last weekend?',
        'Did she was tired after the match?',
        'Where did your friends go on Saturday?',
        'Were you study for the Science test?',
      ],
      correctIndex: 2,
      explanation:
        'Wh-word + did + subject + base verb ("Where did your friends go...?") follows the exact rule. After "did", use "go", not "went". Ask "Was she tired?" rather than "Did she was tired?", and use "Did you study?" rather than "Were you study?".',
    },
  },
  {
    topicId: 'eng-t3',
    objectives: [
      'Form regular and irregular comparative and superlative adjectives accurately without mixing -er and more.',
      'Distinguish countable from uncountable nouns and pair them with a/an, some, any, much, many, and a lot of.',
      'Use How much...? and How many...? correctly in everyday shopping and food dialogues.',
    ],
    sections: [
      {
        heading: '1. Comparatives and Superlatives: comparing two vs. a whole group',
        paragraphs: [
          'Use a comparative adjective + than when you compare TWO people, places, or things ("Bilbao is bigger than Tolosa"). Use the + superlative adjective when ONE item stands out in a group of three or more ("Gorbeia is the highest mountain in Bizkaia and Araba").',
          'Short adjectives (1 syllable, and 2-syllable adjectives ending in -y) add -er / -est: tall → taller / the tallest; happy → happier / the happiest; big → bigger / the biggest (double the final consonant in CVC adjectives).',
          'Long adjectives (2+ syllables not ending in -y, like interesting, comfortable, expensive) NEVER take -er/-est. Instead, place more / the most in front: more expensive than, the most interesting film. And never double up ("more bigger" is always wrong!).',
        ],
        callout: {
          label: 'Three Must-Know Irregular Adjectives',
          text: 'good → better → the best · bad → worse → the worst · far → farther/further → the farthest/furthest.',
        },
      },
      {
        heading: '2. Countable vs. Uncountable nouns',
        paragraphs: [
          'Countable nouns are individual items you can count one by one, so they have singular and plural forms (an apple / three apples, a book / ten books). Uncountable nouns are substances, liquids, or abstract ideas treated as a single mass (water, rice, bread, money, homework, information). They NEVER take a/an and NEVER take a plural -s.',
          'To measure an uncountable noun, add a container or unit: a bottle of water, two slices of bread, a piece of advice.',
        ],
      },
      {
        heading: '3. Quantifiers: some, any, much, many, a lot of',
        paragraphs: [
          'Use some in affirmative sentences (and polite offers/requests like "Would you like some tea?"), and use any in negatives and standard questions ("There isn’t any milk. Are there any eggs?").',
          'Use How many + plural countable noun ("How many brothers have you got?") and How much + uncountable noun ("How much sugar do you need?"). In affirmative sentences, a lot of works safely with both countable and uncountable nouns.',
        ],
      },
    ],
    referenceTable: {
      title: 'Adjective Comparison & Quantifier Matrix',
      caption: 'Check syllable length for adjectives and noun type for quantifiers.',
      headers: ['Category', 'Rule / Form', 'Correct Example', 'Common Mistake to Avoid'],
      rows: [
        ['Short adj (1 syl.)', 'adj + -er than / the + adj + -est', 'faster than / the fastest', 'more fast / the most fast'],
        ['CVC short adj', 'double consonant + -er / -est', 'hotter than / the hottest', 'hoter / the hotest'],
        ['Ends in -y', '-y → -ier than / the -iest', 'easier than / the easiest', 'easyer / more easy'],
        ['Long adj (2+ syl.)', 'more + adj than / the most + adj', 'more modern / the most modern', 'moderner / mostest'],
        ['Countable plural', 'some (+), any (-/?), many, How many', 'How many apples are there?', 'How much apples?'],
        ['Uncountable', 'some (+), any (-/?), much, How much', 'There isn’t much water left.', 'There aren’t many waters.'],
      ],
    },
    workedExample: {
      title: 'Fixing a café dialogue with comparatives and quantifiers',
      problem: 'Fill in the gaps: "This smoothie is ______ (good) than the soda! How ______ (much/many) strawberries are in it, and is there ______ (some/any) sugar?"',
      steps: [
        {
          label: 'Step 1 — Check the adjective and "than"',
          explanation:
            '"than" calls for a comparative. "good" is irregular, so its comparative is "better" (never "gooder").',
          result: 'better',
        },
        {
          label: 'Step 2 — Test if "strawberries" is countable',
          explanation:
            'You can count 1 strawberry, 2 strawberries (plural countable), so pair it with "How many".',
          result: 'many',
        },
        {
          label: 'Step 3 — Check sentence type for some/any',
          explanation:
            '"Is there...?" is a standard yes/no question asking about existence, so use "any".',
          result: 'any',
        },
      ],
      finalAnswer: 'This smoothie is better than the soda! How many strawberries are in it, and is there any sugar?',
    },
    glossary: [
      {
        term: 'Comparative',
        definition: 'Form of an adjective comparing two items, usually followed by "than".',
      },
      {
        term: 'Superlative',
        definition: 'Form showing the highest degree in a group of three or more, preceded by "the".',
      },
      {
        term: 'Uncountable noun',
        definition: 'A noun like water, money, or homework that has no plural -s and uses singular verbs.',
      },
      {
        term: 'Quantifier',
        definition: 'A word placed before a noun to express quantity (some, any, much, many, a lot of).',
      },
    ],
    quickCheck: {
      question: 'Which sentence uses BOTH the superlative and quantifier correctly?',
      options: [
        'That is the most big pizza, and there aren’t some olives on it.',
        'This is the funniest film of the year, and we don’t have much time left.',
        'She is the goodest player, and she drinks many water.',
        'It is the more expensive phone, and there is any battery left.',
      ],
      correctIndex: 1,
      explanation:
        '"funniest" changes -y to -iest with "the", and "time" (uncountable) pairs naturally with "much" in a negative sentence.',
    },
  },
  {
    topicId: 'eng-t4',
    objectives: [
      'Distinguish between be going to (plans and intentions) and will (predictions and spontaneous decisions).',
      'Use core modal verbs (can, must, mustn’t, should) followed by bare infinitives to express ability, obligation, prohibition, and advice.',
      'Apply polite everyday formulas for ordering, suggesting, and intercultural mediation.',
    ],
    sections: [
      {
        heading: '1. Talking about the future: be going to vs. will',
        paragraphs: [
          'English does not have a single future verb ending; instead, we choose the structure that matches our intention. Use BE GOING TO + base verb for plans you have already decided before speaking ("I am going to visit my cousins in Gasteiz this weekend") and for predictions backed by clear visible evidence ("Look at those dark clouds—it’s going to rain!").',
          'Use WILL (’ll) / WON’T + base verb for quick decisions made at the exact moment of speaking ("Oh, the phone is ringing—I’ll answer it!"), promises ("I won’t tell anyone"), and general opinions about the future ("I think robots will help doctors").',
        ],
      },
      {
        heading: '2. Modal verbs: ability, rules, prohibition, and advice',
        paragraphs: [
          'Modal verbs (can, could, must, should) follow two rock-solid grammar rules: (1) they NEVER add -s in he/she/it ("She can swim", not "She cans"), and (2) they are ALWAYS followed directly by a bare infinitive WITHOUT "to" ("You must listen", never "You must to listen").',
          'Choose the modal by meaning: CAN expresses ability or informal permission ("Can I borrow a pen?"). MUST expresses strong obligation ("You must wear a helmet"). MUSTN’T expresses strict prohibition ("You mustn’t use your phone during the exam"). SHOULD / SHOULDN’T gives friendly advice ("You should sleep eight hours before a test").',
        ],
        callout: {
          label: 'Zero "to" After Modals',
          text: 'Subject + can / must / should / will + BASE VERB. Never put "to" or "-s" on the verb after a modal!',
        },
      },
      {
        heading: '3. Polite intercultural communication',
        paragraphs: [
          'In English-speaking cultures, politeness relies heavily on indirect phrases rather than bare imperatives. Say "Could you pass the salt, please?" instead of "Give me the salt", or "Would you like to join us?" instead of "Come with us."',
          'To make suggestions with friends, use "Let’s + base verb" ("Let’s go to the cinema!") or "Why don’t we + base verb?" ("Why don’t we study together?").',
        ],
      },
    ],
    referenceTable: {
      title: 'Future Forms & Core Modal Verbs Cheat Sheet',
      caption: 'Every modal and future auxiliary takes the bare infinitive (base verb without "to").',
      headers: ['Structure', 'Main Function', 'Affirmative Example', 'Negative Example'],
      rows: [
        ['be going to + verb', 'Decided plans / visual evidence', 'We are going to travel in July.', 'He isn’t going to play today.'],
        ['will + verb', 'Instant decisions / predictions', 'I’ll help you carry that bag!', 'It won’t snow tomorrow.'],
        ['can + verb', 'Ability / permission', 'She can speak three languages.', 'I can’t find my keys.'],
        ['must / mustn’t + verb', 'Rule (must) / Prohibition (mustn’t)', 'You must arrive on time.', 'You mustn’t run in the corridor.'],
        ['should / shouldn’t', 'Helpful advice', 'You should drink more water.', 'You shouldn’t stay up late.'],
      ],
    },
    workedExample: {
      title: 'Selecting future forms and modals in real situations',
      problem:
        'Choose the best structure for each gap: (1) "I already bought the tickets! We ______ (see) the concert on Friday." (2) "It’s a library rule: you ______ (talk) loudly." (3) "You look tired; you ______ (rest) a bit."',
      steps: [
        {
          label: 'Step 1 — Already decided plan (tickets bought)',
          explanation: 'Because the decision happened earlier, use be going to + see.',
          result: 'are going to see',
        },
        {
          label: 'Step 2 — Strict prohibition (library rule)',
          explanation: 'Prohibition requires mustn’t + bare verb (no "to").',
          result: 'mustn’t talk',
        },
        {
          label: 'Step 3 — Friendly advice',
          explanation: 'Giving helpful advice uses should + bare verb.',
          result: 'should rest',
        },
      ],
      finalAnswer: '(1) are going to see · (2) mustn’t talk · (3) should rest.',
    },
    glossary: [
      {
        term: 'Bare infinitive',
        definition: 'The base form of a verb without "to" (go, play, study), required after modals and will.',
      },
      {
        term: 'Modal verb',
        definition: 'A special auxiliary (can, must, should) that expresses attitude like ability, rule, or advice.',
      },
      {
        term: 'Prohibition',
        definition: 'Something strictly forbidden by a rule, expressed in English with mustn’t.',
      },
      {
        term: 'Spontaneous decision',
        definition: 'A choice made right at the moment of speaking, expressed with will (’ll).',
      },
    ],
    quickCheck: {
      question: 'Which sentence is completely correct?',
      options: [
        'He musts to finish his project tonight.',
        'You shouldn’t eat too much fast food.',
        'She can plays the guitar very well.',
        'We going to visit London next summer.',
      ],
      correctIndex: 1,
      explanation:
        '"shouldn’t + eat" follows the modal rule with zero -s and zero "to". Use "must finish" and "can play" not "musts to finish" or "can plays". For plans with "going to", include the form of "be": "We are going to visit".',
    },
  },

  /* ============================================================
     FRANÇAIS (100% IMMERSION — 1re ESO A1)
     ============================================================ */
  {
    topicId: 'fra-t1',
    objectives: [
      'Saluer correctement selon le moment de la journée et distinguer le registre familier (tu) du registre poli (vous).',
      'Se présenter complètement : prénom, âge (avec le verbe avoir), ville, nationalité et langues parlées.',
      'Compter, lire et écrire les nombres de 0 à 60 ainsi que les jours de la semaine et les mois.',
    ],
    sections: [
      {
        heading: '1. Saluer et choisir entre « tu » et « vous »',
        paragraphs: [
          'En français, on adapte toujours sa salutation à la personne et au moment de la journée. Avec un professeur ou un adulte qu’on ne connaît pas, on dit « Bonjour, Monsieur / Madame » (le matin et l’après-midi) ou « Bonsoir » (à partir de 18 heures) et on utilise « vous » : « Comment allez-vous ? ».',
          'Avec un ami ou un camarade de classe, on utilise « Salut ! » ou « Coucou ! » et le pronom « tu » : « Salut ! Ça va ? — Oui, ça va très bien, merci, et toi ? ». Pour prendre congé, on peut dire « Au revoir », « À demain », « À bientôt » ou « Bonne journée ! ».',
        ],
        callout: {
          label: 'Attention à l’âge en français !',
          text: 'Pour dire son âge, on utilise TOUJOURS le verbe AVOIR, jamais « être » : « J’ai douze ans », « Tu as quel âge ? ».',
        },
      },
      {
        heading: '2. Se présenter en cinq phrases simples',
        paragraphs: [
          'Une présentation claire en 1re ESO suit un ordre logique : (1) le nom avec « Je m’appelle... », (2) l’âge avec « J’ai douze ans », (3) la ville avec « J’habite à Bilbao / Donostia / Vitoria », (4) la nationalité avec « Je suis basque / espagnol(e) / français(e) », et (5) les langues avec « Je parle basque, espagnol, anglais et un peu français ».',
          'Remarque l’élision : devant une voyelle ou un h muet, « je » devient « j’ » : j’ai, j’habite, j’aime. Et devant le nom d’une ville, on utilise toujours la préposition « à » (à Paris, à Bayonne).',
        ],
      },
      {
        heading: '3. Maîtriser les nombres de 0 à 60',
        paragraphs: [
          'Les nombres de 0 à 16 ont chacun une forme unique à mémoriser (zéro, un, deux... onze, douze, treize, quatorze, quinze, seize). À partir de 17, on combine : dix-sept, dix-huit, dix-neuf.',
          'Pour les dizaines (vingt = 20, trente = 30, quarante = 40, cinquante = 50, soixante = 60), on ajoute « et un » pour le chiffre 1 (vingt et un, trente et un) et un trait d’union pour les autres unités (vingt-deux, quarante-cinq, cinquante-neuf).',
        ],
      },
    ],
    referenceTable: {
      title: 'Guide de présentation et nombres essentiels (0–60)',
      caption: 'Révise les formules de dialogue et les dizaines clés avant l’oral.',
      headers: ['Thème', 'Question utile', 'Réponse modèle', 'Point de vigilance'],
      rows: [
        ['Identité', 'Comment tu t’appelles ?', 'Je m’appelle Ane.', 'Deux « p » et deux « l » à m’appelle'],
        ['Âge', 'Quel âge as-tu ?', 'J’ai douze ans.', 'Verbe AVOIR (j’ai), jamais « je suis »'],
        ['Ville', 'Où habites-tu ?', 'J’habite à Bilbao.', 'Élision j’habite + préposition « à »'],
        ['État', 'Comment ça va ?', 'Ça va très bien, merci !', 'Cédille sous le c : ç devant a'],
        ['Dizaines 20–60', 'Combien ? (20, 30, 40, 50, 60)', 'vingt, trente, quarante, cinquante, soixante', '21 = vingt et un · 22 = vingt-deux'],
      ],
    },
    workedExample: {
      title: 'Rédiger une carte de présentation complète en français',
      problem:
        'Un correspondant de Bordeaux t’écrit. Rédige ta présentation avec : salutations, prénom (Iker), âge (12), ville (Getxo) et une question finale polie pour un camarade.',
      steps: [
        {
          label: 'Étape 1 — Choisir le registre adapté',
          explanation: 'C’est un correspondant de ton âge : on utilise le tutoiement (tu) et « Salut ! » ou « Bonjour ! ».',
          result: 'Salut !',
        },
        {
          label: 'Étape 2 — Donner le prénom, l’âge et la ville',
          explanation: 'On enchaîne Je m’appelle + J’ai (verbe avoir) + J’habite à (avec élision et préposition à).',
          result: 'Je m’appelle Iker, j’ai douze ans et j’habite à Getxo.',
        },
        {
          label: 'Étape 3 — Relancer la conversation',
          explanation: 'On termine par une question directe et sympathique avec « tu ».',
          result: 'Et toi, comment tu t’appelles et quel âge as-tu ?',
        },
      ],
      finalAnswer: 'Salut ! Je m’appelle Iker, j’ai douze ans et j’habite à Getxo. Et toi, comment tu t’appelles et quel âge as-tu ?',
    },
    glossary: [
      {
        term: 'Tutoiement (tu)',
        definition: 'Façon familière de s’adresser à un ami, un enfant ou un membre de la famille.',
      },
      {
        term: 'Vouvoiement (vous)',
        definition: 'Formule de politesse utilisée avec un professeur, un inconnu ou un adulte.',
      },
      {
        term: 'Élision (j’, l’)',
        definition: 'Suppression de la voyelle finale de je, le, la devant une voyelle ou un h muet (j’habite).',
      },
      {
        term: 'Cédille (ç)',
        definition: 'Petit signe sous la lettre c devant a, o, u pour prononcer le son [s] : ça va, français, garçon.',
      },
    ],
    quickCheck: {
      question: 'Quelle phrase est parfaitement correcte en français ?',
      options: [
        'Je suis douze ans et je habite en Bilbao.',
        'J’ai douze ans et j’habite à Bilbao.',
        'J’ai douze ans et j’habite en Bilbao.',
        'Je m’apele Maite et ça va bien.',
      ],
      correctIndex: 1,
      explanation:
        'On utilise le verbe avoir pour l’âge (« j’ai douze ans »), l’élision devant h muet (« j’habite ») et la préposition « à » devant une ville (« à Bilbao »).',
    },
  },
  {
    topicId: 'fra-t2',
    objectives: [
      'Conjuguer sans erreur au présent les deux verbes piliers : ÊTRE et AVOIR.',
      'Appliquer la règle de conjugaison des verbes réguliers du 1er groupe en -ER (-e, -es, -e, -ons, -ez, -ent).',
      'Construire une phrase négative avec le sandwich « ne ... pas » (ou « n’ ... pas »).',
    ],
    sections: [
      {
        heading: '1. Les pronoms sujets et les deux verbes piliers : ÊTRE et AVOIR',
        paragraphs: [
          'En français, le pronom sujet est OBLIGATOIRE devant le verbe (contrairement à l’espagnol) : je, tu, il / elle / on, nous, vous, ils / elles. Note que le pronom « on » se conjugue toujours comme « il/elle » au singulier, même quand il signifie « nous » à l’oral (« On est prêts ! »).',
          'ÊTRE sert à décrire qui on est, sa nationalité ou son état (« Je suis curieux, nous sommes au collège »). AVOIR sert à exprimer la possession, l’âge et certaines sensations (« J’ai un sac bleu, tu as faim, ils ont douze ans »). Comme ils sont irréguliers, il faut les connaître par cœur.',
        ],
      },
      {
        heading: '2. Les verbes réguliers en -ER (1er groupe)',
        paragraphs: [
          'Plus de 80 % des verbes français se terminent par -ER (parler, aimer, écouter, jouer, habiter, travailler). Pour les conjuguer au présent, on retire -ER pour obtenir le radical (parl-) puis on ajoute toujours les six mêmes terminaisons : -e, -es, -e, -ons, -ez, -ent.',
          'Astuce de prononciation capitale : les terminaisons -e, -es, -e et -ent sont MUETTES ! Donc je parle, tu parles, il parle et ils parlent se prononcent exactement de la même manière [paʁl]. Attention : ne prononce jamais le « -ent » final !',
        ],
        callout: {
          label: 'Le sandwich de la négation : NE ... PAS',
          text: 'Pour dire non, on encadre le verbe conjugué avec NE (ou N’ devant voyelle/h muet) et PAS : « Je parle » → « Je ne parle pas » · « J’aime » → « Je n’aime pas ».',
        },
      },
    ],
    referenceTable: {
      title: 'Tableau complet au présent : ÊTRE, AVOIR et PARLER (-ER)',
      caption: 'Vérifie l’orthographe exacte des terminaisons à chaque personne.',
      headers: ['Pronom', 'ÊTRE', 'AVOIR', 'PARLER (1er groupe -ER)'],
      rows: [
        ['Je / J’', 'je suis', 'j’ai', 'je parle (-e)'],
        ['Tu', 'tu es', 'tu as', 'tu parles (-es)'],
        ['Il / Elle / On', 'il / elle / on est', 'il / elle / on a', 'il / elle / on parle (-e)'],
        ['Nous', 'nous sommes', 'nous avons', 'nous parlons (-ons)'],
        ['Vous', 'vous êtes', 'vous avez', 'vous parlez (-ez)'],
        ['Ils / Elles', 'ils / elles sont', 'ils / elles ont', 'ils / elles parlent (-ent)'],
      ],
    },
    workedExample: {
      title: 'Conjuguer et mettre à la forme négative',
      problem:
        'Complète au présent puis transforme la deuxième phrase à la forme négative : (1) « Nous ______ (être) en classe et nous ______ (écouter) le professeur. » (2) « Elles ______ (aimer) la pluie. »',
      steps: [
        {
          label: 'Étape 1 — Conjuguer « être » et « écouter » avec NOUS',
          explanation:
            'Être à la 1re personne du pluriel = sommes. Écouter est un verbe en -ER : radical écout- + terminaison -ons.',
          result: 'Nous sommes en classe et nous écoutons le professeur.',
        },
        {
          label: 'Étape 2 — Conjuguer « aimer » avec ELLES',
          explanation: 'Radical aim- + terminaison -ent (muette à l’oral).',
          result: 'Elles aiment la pluie.',
        },
        {
          label: 'Étape 3 — Appliquer le sandwich « n’ ... pas »',
          explanation:
            '« aiment » commence par une voyelle (a), donc « ne » s’élide en « n’ » devant le verbe, et « pas » se place juste après.',
          result: 'Elles n’aiment pas la pluie.',
        },
      ],
      finalAnswer: '(1) Nous sommes / nous écoutons · (2) Elles n’aiment pas la pluie.',
    },
    glossary: [
      {
        term: 'Radical',
        definition: 'Partie stable du verbe obtenue en enlevant -ER à l’infinitif (aim-er → aim-).',
      },
      {
        term: 'Terminaison muette',
        definition: 'Finale écrite mais non prononcée à l’oral : -e, -es, -ent dans les verbes en -ER.',
      },
      {
        term: 'Pronom sujet',
        definition: 'Mot obligatoire devant le verbe français : je, tu, il, elle, on, nous, vous, ils, elles.',
      },
      {
        term: 'Négation (ne...pas)',
        definition: 'Double mot qui encadre le verbe conjugué (devient n’...pas devant voyelle ou h muet).',
      },
    ],
    quickCheck: {
      question: 'Quelle phrase est correctement conjuguée et orthographiée ?',
      options: [
        'Vous êtes sympathiques et ils parlent très bien français.',
        'Vous sommes sympathiques et ils parles très bien français.',
        'Nous avons un chien et je ne aime pas les chats.',
        'Tu as content et elles ont douze ans.',
      ],
      correctIndex: 0,
      explanation:
        '« Vous êtes » (être) et « ils parlent » (-ent) sont exacts. En C il manque l’élision (« je n’aime pas »), et en D on dit « tu es content » (être, pas avoir).',
    },
  },
  {
    topicId: 'fra-t3',
    objectives: [
      'Utiliser les articles définis (le, la, l’, les) et indéfinis (un, une, des) selon le genre et le nombre.',
      'Décrire sa famille avec les adjectifs possessifs (mon, ma, mes / ton, ta, tes / son, sa, ses) et parler de son emploi du temps scolaire.',
      'Demander et dire l’heure exacte en français (et quart, et demie, moins le quart, midi, minuit).',
    ],
    sections: [
      {
        heading: '1. Articles définis, indéfinis et pluriel',
        paragraphs: [
          'En français, presque tous les noms sont précédés d’un article qui indique le genre (masculin/féminin) et le nombre (singulier/pluriel). Les articles définis désignent un élément précis : le (masculin singulier), la (féminin singulier), l’ (devant voyelle ou h muet : l’école, l’ordinateur) et les (pluriel pour les deux genres).',
          'Les articles indéfinis présentent un élément non précisé : un (masculin), une (féminin), des (pluriel : des cahiers, des trousses). Attention : « des » n’existe pas de la même façon en espagnol, mais il est indispensable en français !',
        ],
      },
      {
        heading: '2. La famille et les adjectifs possessifs',
        paragraphs: [
          'Pour présenter ta famille (le père, la mère, le frère, la sœur, le grand-père, la grand-mère, l’oncle, la tante, le cousin, la cousine), choisis l’adjectif possessif en fonction du NOM qui suit : mon / ton / son devant un masculin singulier (mon frère), ma / ta / sa devant un féminin singulier (ma sœur), et mes / tes / ses devant un pluriel (mes parents).',
          'Piège d’examen très célèbre : devant un nom féminin qui commence par une voyelle ou un h muet, on remplace ma/ta/sa par mon/ton/son pour éviter le choc de voyelles : « mon amie » (et JAMAIS « ma amie »), « son école » !',
        ],
        callout: {
          label: 'Règle d’euphonie : MON AMIE',
          text: 'Même si « amie » et « école » sont féminins, on écrit « mon amie », « ton école », « son histoire » devant une voyelle.',
        },
      },
      {
        heading: '3. Dire l’heure et parler du collège',
        paragraphs: [
          'Pour demander l’heure, on demande : « Quelle heure est-il ? ». On répond toujours avec « Il est... » suivi du chiffre et du mot « heure(s) » : Il est une heure (singulier), Il est neuf heures (pluriel). Pour 12h00 on dit « Il est midi » et pour 00h00 « Il est minuit ».',
          'Les fractions clés sont : « et quart » (:15), « et demie » (:30 — avec un e à demie après heure, mais « midi et demi » sans e !) et « moins le quart » (:45 de l’heure suivante).',
        ],
      },
    ],
    referenceTable: {
      title: 'Articles, possessifs et heures essentielles',
      caption: 'Consulte ce mémo pour éviter les accords erronés.',
      headers: ['Catégorie', 'Masculin sing.', 'Féminin sing.', 'Pluriel (M/F)'],
      rows: [
        ['Article défini', 'le livre / l’ami', 'la règle / l’école', 'les livres / les écoles'],
        ['Article indéfini', 'un stylo', 'une trousse', 'des stylos / des trousses'],
        ['Possessif (je)', 'mon père / mon ami', 'ma mère / mon amie*', 'mes cousins'],
        ['Possessif (tu)', 'ton frère', 'ta sœur / ton école*', 'tes cahiers'],
        ['Possessif (il/elle)', 'son sac', 'sa gomme / son histoire*', 'ses professeurs'],
      ],
    },
    workedExample: {
      title: 'Décrire sa matinée au collège avec articles, possessifs et heures',
      problem:
        'Complète le texte : « À ______ (8h15), je vais à ______ (le/la/l’) école avec ______ (mon/ma) amie Nora. Dans ______ (mon/ma) sac, j’ai ______ (un/une/des) cahiers et ______ (un/une) trousse. »',
      steps: [
        {
          label: 'Étape 1 — Écrire 8h15 en toutes lettres',
          explanation: '8 est pluriel (heures avec -s) et :15 se dit « et quart ».',
          result: 'huit heures et quart',
        },
        {
          label: 'Étape 2 — Choisir l’article devant « école » et le possessif devant « amie »',
          explanation:
            '« école » commence par une voyelle → l’école. « amie » est féminin mais commence par une voyelle → mon amie.',
          result: 'l’école · mon amie',
        },
        {
          label: 'Étape 3 — Accorder les fournitures scolaires',
          explanation: '« sac » est masculin singulier (mon sac), « cahiers » est pluriel (des cahiers), « trousse » est féminin singulier (une trousse).',
          result: 'mon sac · des cahiers · une trousse',
        },
      ],
      finalAnswer: 'À huit heures et quart, je vais à l’école avec mon amie Nora. Dans mon sac, j’ai des cahiers et une trousse.',
    },
    glossary: [
      {
        term: 'Article indéfini pluriel (des)',
        definition: 'Article obligatoire devant un nom pluriel indéterminé : J’ai des amis.',
      },
      {
        term: 'Emploi du temps',
        definition: 'Planning hebdomadaire des cours au collège (maths, histoire, SVT, EPS, musique...).',
      },
      {
        term: 'Et quart / moins le quart',
        definition: 'Expressions horaires pour +15 minutes (neuf heures et quart) et -15 minutes (dix heures moins le quart).',
      },
      {
        term: 'Adjectif possessif',
        definition: 'Mot qui indique à qui appartient une chose ou une personne (mon, ma, mes...).',
      },
    ],
    quickCheck: {
      question: 'Complète correctement : « ______ 10h30, je retrouve ______ amie devant ______ collège. »',
      options: [
        'Il est dix heures et demie / ma / la',
        'À dix heures et demie / mon / le',
        'À dix heure et demi / mon / le',
        'À dix heures et quart / ma / l’',
      ],
      correctIndex: 1,
      explanation:
        '10h30 se dit « dix heures et demie » (pluriel + féminin), « amie » prend « mon » devant voyelle, et « collège » est masculin (« le collège »).',
    },
  },
  {
    topicId: 'fra-t4',
    objectives: [
      'Conjuguer les deux verbes irréguliers indispensables ALLER et FAIRE au présent.',
      'Former correctement les articles contractés avec « à » (au, à la, à l’, aux) et « de » (du, de la, de l’, des) pour parler des lieux et des loisirs.',
      'Localiser un lieu dans la ville et situer les grands pays de la Francophonie.',
    ],
    sections: [
      {
        heading: '1. ALLER + lieu : les articles contractés (au, à la, à l’, aux)',
        paragraphs: [
          'Le verbe ALLER (je vais, tu vas, il va, nous allons, vous allez, ils vont) est irrégulier malgré sa terminaison en -er. Pour dire vers quel lieu de la ville on se dirige, on utilise « aller + à + article défini ».',
          'Mais attention : en français, « à + le » et « à + les » sont INTERDITS ! Ils fusionnent obligatoirement : à + le = AU (Je vais au cinéma, au parc, au stade) ; à + les = AUX (Nous allons aux toilettes). En revanche, « à la » (à la piscine, à la bibliothèque) et « à l’ » (à l’hôpital, à l’école) ne changent pas.',
        ],
        callout: {
          label: 'Double contrat magique : AU et DU',
          text: 'à + le = AU · à + les = AUX (lieux avec ALLER). de + le = DU · de + les = DES (sports/loisirs avec FAIRE).',
        },
      },
      {
        heading: '2. FAIRE + sport ou activité (du, de la, de l’, des)',
        paragraphs: [
          'Pour parler de tes loisirs et sports, tu peux utiliser FAIRE (je fais, tu fais, il fait, nous faisons, vous faites, ils font) suivi de « de + article » : de + le = DU (Je fais du foot, du vélo, du skate), de la (Elle fait de la natation, de la danse), de l’ (Il fait de l’escalade), et de + les = DES (Nous faisons des photos).',
          'Note la forme spéciale de « vous faites » (pas « faisez » !) et « ils font ». Pour un sport collectif ou un jeu, tu peux aussi employer JOUER AU (jouer au basket, jouer aux jeux vidéo).',
        ],
      },
      {
        heading: '3. Se repérer en ville et découvrir la Francophonie',
        paragraphs: [
          'Pour indiquer un itinéraire simple, utilise les verbes à l’impératif : « Allez tout droit », « Tournez à gauche / à droite », « Traversez la place ». Les prépositions de lieu aident à situer un bâtiment : devant, derrière, à côté de, en face de, entre.',
          'Le français est parlé sur les cinq continents : en Europe (France, Belgique, Suisse, Luxembourg), en Amérique (Québec au Canada, Haïti), en Afrique (Sénégal, Maroc, Côte d’Ivoire, Madagascar) et en Océanie (Nouvelle-Calédonie). Plus de 300 millions de personnes forment la Francophonie !',
        ],
      },
    ],
    referenceTable: {
      title: 'ALLER, FAIRE et articles contractés pour la ville et les loisirs',
      caption: 'Vérifie la fusion de la préposition avec le masculin singulier et le pluriel.',
      headers: ['Pronom', 'ALLER (lieux)', 'FAIRE (loisirs)', 'Contractions clés'],
      rows: [
        ['Je', 'je vais', 'je fais', 'à + le = au (au cinéma)'],
        ['Tu', 'tu vas', 'tu fais', 'à + la = à la (à la piscine)'],
        ['Il / Elle / On', 'il va', 'il fait', 'à + l’ = à l’ (à l’école)'],
        ['Nous', 'nous allons', 'nous faisons', 'à + les = aux (aux halles)'],
        ['Vous', 'vous allez', 'vous faites', 'de + le = du (du vélo)'],
        ['Ils / Elles', 'ils vont', 'ils font', 'de + la = de la (de la guitare)'],
      ],
    },
    workedExample: {
      title: 'Parler de son week-end avec ALLER et FAIRE',
      problem:
        'Complète : « Le samedi matin, nous ______ (aller) ______ (à + le) stade et vous ______ (faire) ______ (de + la) natation. Le soir, mes amis ______ (aller) ______ (à + le) cinéma. »',
      steps: [
        {
          label: 'Étape 1 — Conjuguer ALLER avec nous + contracter à + le',
          explanation: 'Nous allons. « stade » est masculin singulier : à + le devient obligatoirement « au ».',
          result: 'nous allons au stade',
        },
        {
          label: 'Étape 2 — Conjuguer FAIRE avec vous + accorder natation',
          explanation: 'Attention à la forme irrégulière « vous faites ». « natation » est féminin : de la.',
          result: 'vous faites de la natation',
        },
        {
          label: 'Étape 3 — Conjuguer ALLER avec mes amis (= ils)',
          explanation: 'Ils vont + à + le = au cinéma.',
          result: 'mes amis vont au cinéma',
        },
      ],
      finalAnswer: 'Le samedi matin, nous allons au stade et vous faites de la natation. Le soir, mes amis vont au cinéma.',
    },
    glossary: [
      {
        term: 'Article contracté',
        definition: 'Fusion obligatoire d’une préposition (à, de) avec le ou les : au, aux, du, des.',
      },
      {
        term: 'Francophonie',
        definition: 'Ensemble des pays et des personnes qui parlent français sur les cinq continents.',
      },
      {
        term: 'Itinéraire',
        definition: 'Chemin à suivre dans une ville (tout droit, à gauche, à droite, en face de).',
      },
      {
        term: 'Loisirs',
        definition: 'Activités pratiquées pendant le temps libre : sport, musique, lecture, cinéma.',
      },
    ],
    quickCheck: {
      question: 'Quelle phrase est 100 % juste en français ?',
      options: [
        'Je vais à le parc et vous faisez de le vélo.',
        'Je vais au parc et vous faites du vélo.',
        'Je vas au parc et vous faites de la vélo.',
        'Nous allons à la cinéma et ils font du natation.',
      ],
      correctIndex: 1,
      explanation:
        '« Je vais » + « au parc » (à + le), « vous faites » (forme irrégulière exacte) + « du vélo » (de + le).',
    },
  },
];
