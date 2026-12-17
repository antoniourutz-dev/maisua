export type SimulatorKind =
  | 'math-equation'
  | 'math-discount'
  | 'math-pythagoras'
  | 'science-particles'
  | 'science-gravity'
  | 'euskara-ergative'
  | 'natur-ecosystem'
  | 'english-verb-machine'
  | 'french-clock'
  | 'french-contractions'
  | 'geo-coordinates'
  | 'geo-scale'
  | 'valores-factcheck'
  | 'ef-backpack'
  | 'ef-pulse'
  | 'plastica-rgb'
  | 'plastica-cinema'
  | 'musica-wave'
  | 'tecno-circuit';

export function getSimulatorForTopic(topicId: string): SimulatorKind {
  switch (topicId) {
    case 'mat-t1':
    case 'mat-t3':
      return 'math-equation';
    case 'mat-t2':
    case 'mat-t5':
      return 'math-discount';
    case 'mat-t4':
      return 'math-pythagoras';
    case 'sci-t1':
    case 'sci-t2':
      return 'science-particles';
    case 'sci-t3':
    case 'sci-t4':
      return 'science-gravity';
    case 'eus-t1':
    case 'eus-t2':
    case 'eus-t3':
    case 'eus-t4':
      return 'euskara-ergative';
    case 'nat-t1':
    case 'nat-t2':
    case 'nat-t3':
    case 'nat-t4':
      return 'natur-ecosystem';
    case 'eng-t1':
    case 'eng-t2':
    case 'eng-t3':
    case 'eng-t4':
      return 'english-verb-machine';
    case 'fra-t1':
    case 'fra-t2':
    case 'fra-t3':
      return 'french-clock';
    case 'fra-t4':
      return 'french-contractions';
    case 'gh-t1':
    case 'gh-t2':
      return 'geo-coordinates';
    case 'gh-t3':
    case 'gh-t4':
      return 'geo-scale';
    case 've-t1':
    case 've-t2':
    case 've-t3':
    case 've-t4':
      return 'valores-factcheck';
    case 'ef-t2':
      return 'ef-backpack';
    case 'ef-t1':
    case 'ef-t3':
    case 'ef-t4':
      return 'ef-pulse';
    case 'pl-t4':
      return 'plastica-cinema';
    case 'pl-t1':
    case 'pl-t2':
    case 'pl-t3':
      return 'plastica-rgb';
    case 'mu-t1':
    case 'mu-t2':
    case 'mu-t3':
    case 'mu-t4':
      return 'musica-wave';
    case 'te-t1':
    case 'te-t2':
    case 'te-t3':
    case 'te-t4':
      return 'tecno-circuit';
    default:
      return 'math-equation';
  }
}

// 1. Matemáticas: Ecuación ax + b = c y balanza
export interface EquationSolution {
  equationText: string;
  rhsAfterStep1: number;
  xValue: number;
  xFormatted: string;
  step1Text: string;
  step2Text: string;
  checkText: string;
  isInteger: boolean;
}

export function solveLinearEquation(a: number, b: number, c: number): EquationSolution {
  const safeA = a === 0 ? 1 : a;
  const signB = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
  const inverseOp = b >= 0 ? `- ${b}` : `+ ${Math.abs(b)}`;
  const rhsAfterStep1 = c - b;
  const xValue = rhsAfterStep1 / safeA;
  const isInteger = Number.isInteger(xValue);
  const xFormatted = isInteger ? String(xValue) : xValue.toFixed(2).replace(/\.00$/, '');
  const coeffText = safeA === 1 ? 'x' : `${safeA}x`;
  return {
    equationText: `${coeffText} ${signB} = ${c}`,
    rhsAfterStep1,
    xValue,
    xFormatted,
    step1Text: `Aislamos ${coeffText}: ${coeffText} = ${c} ${inverseOp} = ${rhsAfterStep1}`,
    step2Text:
      safeA === 1
        ? `x = ${xFormatted}`
        : `Dividimos entre ${safeA}: x = ${rhsAfterStep1} / ${safeA} = ${xFormatted}`,
    checkText: `${safeA}·(${xFormatted}) ${signB} = ${c}`,
    isInteger,
  };
}

// 2. Matemáticas: Rebajas, porcentajes y multiplicador decimal
export interface DiscountCalculation {
  originalPrice: number;
  discountPct: number;
  savedAmount: number;
  discountedPrice: number;
  multiplier: number;
  finalPriceWithVat: number;
}

export function computeDiscountSimulation(
  originalPrice: number,
  discountPct: number,
  includeVat: boolean
): DiscountCalculation {
  const price = Math.max(1, originalPrice);
  const pct = Math.min(90, Math.max(0, discountPct));
  const multiplier = Number(((100 - pct) / 100).toFixed(2));
  const savedAmount = Number(((price * pct) / 100).toFixed(2));
  const discountedPrice = Number((price - savedAmount).toFixed(2));
  const finalPriceWithVat = includeVat
    ? Number((discountedPrice * 1.21).toFixed(2))
    : discountedPrice;
  return {
    originalPrice: price,
    discountPct: pct,
    savedAmount,
    discountedPrice,
    multiplier,
    finalPriceWithVat,
  };
}

// 3. Matemáticas: Teorema de Pitágoras
export interface PythagorasResult {
  a: number;
  b: number;
  aSquared: number;
  bSquared: number;
  cSquared: number;
  c: number;
  cFormatted: string;
  isExactTriple: boolean;
}

export function computePythagoras(a: number, b: number): PythagorasResult {
  const safeA = Math.max(1, Math.round(a));
  const safeB = Math.max(1, Math.round(b));
  const aSquared = safeA * safeA;
  const bSquared = safeB * safeB;
  const cSquared = aSquared + bSquared;
  const c = Math.sqrt(cSquared);
  const isExactTriple = Number.isInteger(c);
  return {
    a: safeA,
    b: safeB,
    aSquared,
    bSquared,
    cSquared,
    c,
    cFormatted: isExactTriple ? String(c) : c.toFixed(2),
    isExactTriple,
  };
}

// 4. Science CLIL (English): Kinetic Particle State Lab
export interface ParticleStateResult {
  tempC: number;
  state: 'solid' | 'liquid' | 'gas';
  stateLabel: string;
  phaseNote: string;
  speedLabel: string;
  arrangement: string;
}

export function evaluateWaterParticleState(tempC: number): ParticleStateResult {
  if (tempC < 0) {
    return {
      tempC,
      state: 'solid',
      stateLabel: 'SOLID (Ice)',
      phaseNote: 'Below 0 °C: particles vibrate in fixed positions inside a crystal lattice.',
      speedLabel: 'Low vibration',
      arrangement: 'Fixed shape & fixed volume',
    };
  }
  if (tempC === 0) {
    return {
      tempC,
      state: 'solid',
      stateLabel: 'MELTING / FREEZING POINT (0 °C)',
      phaseNote: 'At 0 °C heat breaks rigid bonds while temperature stays constant.',
      speedLabel: 'Breaking lattice',
      arrangement: 'Solid ↔ Liquid transition',
    };
  }
  if (tempC < 100) {
    return {
      tempC,
      state: 'liquid',
      stateLabel: 'LIQUID (Water)',
      phaseNote: 'Between 1 °C and 99 °C: particles stay close but slide smoothly past each other.',
      speedLabel: 'Medium sliding',
      arrangement: 'Takes container shape, fixed volume',
    };
  }
  if (tempC === 100) {
    return {
      tempC,
      state: 'gas',
      stateLabel: 'BOILING POINT (100 °C)',
      phaseNote: 'At 100 °C liquid water gains enough energy to escape into steam.',
      speedLabel: 'Escaping fast',
      arrangement: 'Liquid ↔ Gas transition',
    };
  }
  return {
    tempC,
    state: 'gas',
    stateLabel: 'GAS (Water Vapour)',
    phaseNote: 'Above 100 °C: particles move rapidly in all directions and fill the whole container.',
    speedLabel: 'Very fast & free',
    arrangement: 'No fixed shape, no fixed volume',
  };
}

// 5. Science CLIL (English): Planet Gravity & Mass vs Weight
export type PlanetId = 'moon' | 'mars' | 'earth' | 'jupiter';

export interface PlanetGravityResult {
  planetId: PlanetId;
  planetName: string;
  gravityMs2: number;
  massKg: number;
  weightNewtons: number;
  jumpHeightMeters: number;
  fact: string;
}

const PLANET_GRAVITY_DATA: Record<
  PlanetId,
  { name: string; g: number; fact: string }
> = {
  moon: {
    name: 'The Moon',
    g: 1.62,
    fact: 'Gravity is 6× weaker than Earth — you could dunk on a 3-metre hoop with ease!',
  },
  mars: {
    name: 'Mars',
    g: 3.72,
    fact: 'Mars pulls with ~38% of Earth gravity, making every step feel bouncy.',
  },
  earth: {
    name: 'Earth',
    g: 9.8,
    fact: 'Our home reference gravity (9.8 m/s²). A normal vertical jump is about 0.45 m.',
  },
  jupiter: {
    name: 'Jupiter',
    g: 24.79,
    fact: 'Huge mass creates 2.5× Earth gravity — lifting your backpack would feel exhausting!',
  },
};

export function simulatePlanetGravity(
  massKg: number,
  planetId: PlanetId
): PlanetGravityResult {
  const safeMass = Math.max(20, Math.min(120, massKg));
  const planet = PLANET_GRAVITY_DATA[planetId];
  const weightNewtons = Number((safeMass * planet.g).toFixed(1));
  const earthJump = 0.45;
  const jumpHeightMeters = Number(((earthJump * 9.8) / planet.g).toFixed(2));
  return {
    planetId,
    planetName: planet.name,
    gravityMs2: planet.g,
    massKg: safeMass,
    weightNewtons,
    jumpHeightMeters,
    fact: planet.fact,
  };
}

// 6. Euskara (100% Euskera): NOR / NOR-NORK (-K Ergative) Sentence Machine
export type BasqueSubjectId = 'ni' | 'zu' | 'maddi' | 'lagunak';
export type BasqueVerbMode = 'nor' | 'nor-nork';
export type BasqueObjectId = 'liburua' | 'sagarra' | 'baloia';

export interface BasqueSentenceResult {
  subjectForm: string;
  ergativeSuffix: string;
  objectForm: string;
  verbPhrase: string;
  fullSentence: string;
  grammarRule: string;
}

const BASQUE_SUBJECTS: Record<
  BasqueSubjectId,
  { nor: string; nork: string; suffix: string; auxNor: string; auxNork: string }
> = {
  ni: { nor: 'Ni', nork: 'Nik', suffix: '-k', auxNor: 'naiz', auxNork: 'dut' },
  zu: { nor: 'Zu', nork: 'Zuk', suffix: '-k', auxNor: 'zara', auxNork: 'duzu' },
  maddi: { nor: 'Maddi', nork: 'Maddik', suffix: '-k', auxNor: 'da', auxNork: 'du' },
  lagunak: { nor: 'Lagunak', nork: 'Lagunek', suffix: '-ek', auxNor: 'dira', auxNork: 'dute' },
};

const BASQUE_OBJECTS: Record<BasqueObjectId, { word: string; participle: string }> = {
  liburua: { word: 'liburua', participle: 'irakurtzen' },
  sagarra: { word: 'sagarra', participle: 'jaten' },
  baloia: { word: 'baloia', participle: 'ekartzen' },
};

export function buildBasqueSentence(
  subjectId: BasqueSubjectId,
  mode: BasqueVerbMode,
  objectId: BasqueObjectId
): BasqueSentenceResult {
  const s = BASQUE_SUBJECTS[subjectId];
  if (mode === 'nor') {
    return {
      subjectForm: s.nor,
      ergativeSuffix: 'Ø (gabe)',
      objectForm: 'eskolan',
      verbPhrase: `egoten ${s.auxNor}`,
      fullSentence: `${s.nor} eskolan egoten ${s.auxNor}.`,
      grammarRule:
        'NOR aditza (iragangaitza): subjektuak EZ darama -k atzizkirik, ez dagoelako objektu zuzenik.',
    };
  }
  const obj = BASQUE_OBJECTS[objectId];
  return {
    subjectForm: s.nork,
    ergativeSuffix: s.suffix,
    objectForm: obj.word,
    verbPhrase: `${obj.participle} ${s.auxNork}`,
    fullSentence: `${s.nork} ${obj.word} ${obj.participle} ${s.auxNork}.`,
    grammarRule: `NOR-NORK aditza (iragankorra): "${obj.word}" objektua dagoenez, subjektuak ezinbestean darama ${s.suffix} ergatiboa.`,
  };
}

// 7. Natur Zientziak (100% Euskera): Gorbeia Ecosystem Trophic Balance
export interface EcosystemResult {
  producers: number;
  herbivores: number;
  predators: number;
  status: 'balanced' | 'overgrazing' | 'predator-crash' | 'producer-collapse';
  statusTitle: string;
  explanation: string;
  stabilityScore: number;
}

export function simulateGorbeiaEcosystem(
  producers: number,
  herbivores: number,
  predators: number
): EcosystemResult {
  const p = Math.max(10, Math.min(100, producers));
  const h = Math.max(10, Math.min(100, herbivores));
  const pr = Math.max(5, Math.min(100, predators));

  if (p < 35) {
    return {
      producers: p,
      herbivores: h,
      predators: pr,
      status: 'producer-collapse',
      statusTitle: 'Oinarriaren kolapsoa (Ekoizle gutxiegi)',
      explanation:
        'Haritz eta belar gutxiegi dago fotosintesia egiteko: oreinek janaririk gabe geratu eta kate osoa erortzen da.',
      stabilityScore: Math.max(15, Math.round(p * 0.9)),
    };
  }
  if (h > p * 0.78) {
    return {
      producers: p,
      herbivores: h,
      predators: pr,
      status: 'overgrazing',
      statusTitle: 'Gehiegizko belarjaleak (Basoa arriskuan)',
      explanation:
        'Orein eta untxi gehiegi dago ekoizleekin alderatuta: kimu gazte guztiak jango dituzte eta basoa ezin da birsortu.',
      stabilityScore: 42,
    };
  }
  if (pr > h * 0.75) {
    return {
      producers: p,
      herbivores: h,
      predators: pr,
      status: 'predator-crash',
      statusTitle: 'Harrapari gehiegi piramidearen puntan',
      explanation:
        'Azeri eta arrano gehiegi dago harrapakinekin alderatuta: laster janaririk gabe geratuko dira (%10eko energia-araua).',
      stabilityScore: 48,
    };
  }
  const idealRatioBonus = p >= h && h >= pr ? 94 : 80;
  return {
    producers: p,
    herbivores: h,
    predators: pr,
    status: 'balanced',
    statusTitle: 'Ekosistema orekatua (Piramide osasuntsua)',
    explanation:
      'Ekoizleak oinarri zabalena dira, belarjaleak tarteko mailan daude eta harrapariak puntan: energia-fluxua egonkorra da!',
    stabilityScore: idealRatioBonus,
  };
}

// 8. English (100% English): Verb & DID-Gate Transformer
export type EnglishSubject = 'I' | 'She' | 'They';
export type EnglishVerbKey = 'go' | 'play' | 'eat' | 'study';
export type EnglishTense = 'present' | 'past' | 'future';
export type EnglishForm = 'affirmative' | 'negative' | 'question';

export interface EnglishTransformResult {
  sentence: string;
  auxiliaryUsed: string;
  mainVerbShown: string;
  grammarHint: string;
}

const ENGLISH_VERBS: Record<
  EnglishVerbKey,
  { base: string; third: string; past: string; object: string }
> = {
  go: { base: 'go', third: 'goes', past: 'went', object: 'to Bilbao' },
  play: { base: 'play', third: 'plays', past: 'played', object: 'basketball' },
  eat: { base: 'eat', third: 'eats', past: 'ate', object: 'pintxos' },
  study: { base: 'study', third: 'studies', past: 'studied', object: 'Science' },
};

export function transformEnglishSentence(
  subject: EnglishSubject,
  verbKey: EnglishVerbKey,
  tense: EnglishTense,
  form: EnglishForm
): EnglishTransformResult {
  const v = ENGLISH_VERBS[verbKey];
  const isThird = subject === 'She';
  const beForm = subject === 'I' ? 'am' : isThird ? 'is' : 'are';

  if (tense === 'present') {
    if (form === 'affirmative') {
      const main = isThird ? v.third : v.base;
      return {
        sentence: `${subject} ${main} ${v.object} every week.`,
        auxiliaryUsed: 'None',
        mainVerbShown: main,
        grammarHint: isThird
          ? 'He / She / It adds -s or -es in Present Simple affirmative!'
          : 'With I / You / We / They, keep the base form.',
      };
    }
    if (form === 'negative') {
      const aux = isThird ? "doesn't" : "don't";
      return {
        sentence: `${subject} ${aux} ${v.base} ${v.object} every week.`,
        auxiliaryUsed: aux,
        mainVerbShown: v.base,
        grammarHint: isThird
          ? `DOESN'T already carries the -s, so "${v.base}" returns to base form!`
          : `Use DON'T + base form ("${v.base}").`,
      };
    }
    const aux = isThird ? 'Does' : 'Do';
    return {
      sentence: `${aux} ${subject === 'I' ? 'I' : subject.toLowerCase()} ${v.base} ${v.object} every week?`,
      auxiliaryUsed: aux,
      mainVerbShown: v.base,
      grammarHint: `Questions start with ${aux.toUpperCase()} + subject + base verb ("${v.base}").`,
    };
  }

  if (tense === 'past') {
    if (form === 'affirmative') {
      return {
        sentence: `${subject} ${v.past} ${v.object} yesterday.`,
        auxiliaryUsed: 'None',
        mainVerbShown: v.past,
        grammarHint: `Past Simple affirmative uses the past form ("${v.past}") for ALL subjects.`,
      };
    }
    if (form === 'negative') {
      return {
        sentence: `${subject} didn't ${v.base} ${v.object} yesterday.`,
        auxiliaryUsed: "didn't",
        mainVerbShown: v.base,
        grammarHint: `DID-GATE RULE: "didn't" steals the past tense, so "${v.past}" switches back to "${v.base}"!`,
      };
    }
    return {
      sentence: `Did ${subject === 'I' ? 'I' : subject.toLowerCase()} ${v.base} ${v.object} yesterday?`,
      auxiliaryUsed: 'Did',
      mainVerbShown: v.base,
      grammarHint: `DID-GATE RULE: Never say "Did ${subject.toLowerCase()} ${v.past}"! Always use Did + base "${v.base}".`,
    };
  }

  // Future: be going to
  if (form === 'affirmative') {
    return {
      sentence: `${subject} ${beForm} going to ${v.base} ${v.object} tomorrow.`,
      auxiliaryUsed: `${beForm} going to`,
      mainVerbShown: v.base,
      grammarHint: 'Use BE + GOING TO + base verb for plans you already decided.',
    };
  }
  if (form === 'negative') {
    const negBe = subject === 'I' ? 'am not' : isThird ? "isn't" : "aren't";
    return {
      sentence: `${subject} ${negBe} going to ${v.base} ${v.object} tomorrow.`,
      auxiliaryUsed: `${negBe} going to`,
      mainVerbShown: v.base,
      grammarHint: 'Make BE negative (am not / isn’t / aren’t) + going to + base verb.',
    };
  }
  const capBe = beForm.charAt(0).toUpperCase() + beForm.slice(1);
  return {
    sentence: `${capBe} ${subject === 'I' ? 'I' : subject.toLowerCase()} going to ${v.base} ${v.object} tomorrow?`,
    auxiliaryUsed: `${capBe} ... going to`,
    mainVerbShown: v.base,
    grammarHint: 'Invert BE and the subject to ask about future plans!',
  };
}

// 9. Français (100% Français): Horloge Parlante & Contractions
const FRENCH_HOURS: Record<number, string> = {
  1: 'une heure',
  2: 'deux heures',
  3: 'trois heures',
  4: 'quatre heures',
  5: 'cinq heures',
  6: 'six heures',
  7: 'sept heures',
  8: 'huit heures',
  9: 'neuf heures',
  10: 'dix heures',
  11: 'onze heures',
};

const FRENCH_MINUTES: Record<number, string> = {
  5: 'cinq',
  10: 'dix',
  15: 'et quart',
  20: 'vingt',
  25: 'vingt-cinq',
  30: 'et demie',
  35: 'moins vingt-cinq',
  40: 'moins vingt',
  45: 'moins le quart',
  50: 'moins dix',
  55: 'moins cinq',
};

export interface FrenchClockResult {
  digital: string;
  frenchText: string;
  hourAngleDeg: number;
  minuteAngleDeg: number;
  tip: string;
}

export function formatFrenchClock(hour24: number, minuteStep: number): FrenchClockResult {
  const h = ((Math.floor(hour24) % 24) + 24) % 24;
  const m = Math.max(0, Math.min(55, Math.round(minuteStep / 5) * 5));
  const digital = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;

  const useNextHour = m >= 35;
  const displayHour24 = useNextHour ? (h + 1) % 24 : h;

  let hourWord: string;
  if (displayHour24 === 0) {
    hourWord = 'minuit';
  } else if (displayHour24 === 12) {
    hourWord = 'midi';
  } else {
    const h12 = displayHour24 % 12 === 0 ? 12 : displayHour24 % 12;
    hourWord = FRENCH_HOURS[h12] ?? `${h12} heures`;
  }

  let frenchText = `Il est ${hourWord}`;
  if (m > 0) {
    let minWord = FRENCH_MINUTES[m] ?? String(m);
    if (m === 30 && (displayHour24 === 0 || displayHour24 === 12)) {
      minWord = 'et demi';
    }
    frenchText = `Il est ${hourWord} ${minWord}`;
  }

  const periodNote =
    h === 12
      ? 'À 12h00 on dit toujours « midi » (jamais douze heures).'
      : h === 0
      ? 'À 00h00 on dit toujours « minuit ».'
      : m === 45
      ? 'Pour :45 on passe à l’heure suivante + « moins le quart » !'
      : m === 15
      ? 'Pour :15 on ajoute « et quart ».'
      : m === 30
      ? 'Pour :30 on ajoute « et demie » (ou « et demi » après midi/minuit).'
      : h < 12
      ? 'C’est le matin.'
      : h < 18
      ? 'C’est l’après-midi.'
      : 'C’est le soir.';

  const minuteAngleDeg = m * 6;
  const hourAngleDeg = (h % 12) * 30 + m * 0.5;

  return {
    digital,
    frenchText: `${frenchText}.`,
    hourAngleDeg,
    minuteAngleDeg,
    tip: periodNote,
  };
}

export type FrenchPlaceId =
  | 'cinema'
  | 'plage'
  | 'ecole'
  | 'stade'
  | 'piscine'
  | 'toilettes';

export interface FrenchContractionResult {
  rawFormula: string;
  contracted: string;
  fullSentence: string;
  rule: string;
}

const FRENCH_PLACES: Record<
  FrenchPlaceId,
  { article: string; noun: string; contracted: string; rule: string }
> = {
  cinema: {
    article: 'le',
    noun: 'cinéma',
    contracted: 'au cinéma',
    rule: 'Masculin singulier : à + le fusionne OBLIGATOIREMENT en « au » !',
  },
  stade: {
    article: 'le',
    noun: 'stade',
    contracted: 'au stade',
    rule: 'Masculin singulier : à + le → « au » (jamais « à le »).',
  },
  plage: {
    article: 'la',
    noun: 'plage',
    contracted: 'à la plage',
    rule: 'Féminin singulier avec consonne : « à la » reste intact.',
  },
  piscine: {
    article: 'la',
    noun: 'piscine',
    contracted: 'à la piscine',
    rule: 'Féminin singulier : on garde « à la ».',
  },
  ecole: {
    article: "l'",
    noun: 'école',
    contracted: "à l'école",
    rule: 'Devant une voyelle (a, e, i, o, u, h muet) : on utilise « à l’ ».',
  },
  toilettes: {
    article: 'les',
    noun: 'toilettes',
    contracted: 'aux toilettes',
    rule: 'Pluriel (masculin ou féminin) : à + les fusionne en « aux » !',
  },
};

export function buildFrenchAllerSentence(
  pronoun: 'Je' | 'Tu' | 'Nous',
  placeId: FrenchPlaceId
): FrenchContractionResult {
  const verb = pronoun === 'Je' ? 'vais' : pronoun === 'Tu' ? 'vas' : 'allons';
  const p = FRENCH_PLACES[placeId];
  return {
    rawFormula: `à + ${p.article} ${p.noun}`,
    contracted: p.contracted,
    fullSentence: `${pronoun} ${verb} ${p.contracted}.`,
    rule: p.rule,
  };
}

// 10. Geografía e Historia: Coordenadas y Escala de Mapas
export interface GeoCoordinateResult {
  lat: number;
  lon: number;
  latLabel: string;
  lonLabel: string;
  hemisphereNS: 'Hemisferio Norte' | 'Ecuador (0°)' | 'Hemisferio Sur';
  hemisphereEW: 'Hemisferio Este' | 'Meridiano de Greenwich (0°)' | 'Hemisferio Oeste';
  climateZone: 'Zona Cálida (Intertropical)' | 'Zona Templada' | 'Zona Fría (Polar)';
}

export function analyzeGeoCoordinates(lat: number, lon: number): GeoCoordinateResult {
  const clampedLat = Math.max(-90, Math.min(90, Math.round(lat)));
  const clampedLon = Math.max(-180, Math.min(180, Math.round(lon)));
  const absLat = Math.abs(clampedLat);

  const latLabel =
    clampedLat === 0 ? '0° (Ecuador)' : `${absLat}° ${clampedLat > 0 ? 'N' : 'S'}`;
  const lonLabel =
    clampedLon === 0
      ? '0° (Greenwich)'
      : `${Math.abs(clampedLon)}° ${clampedLon > 0 ? 'E' : 'O'}`;

  const hemisphereNS =
    clampedLat > 0
      ? 'Hemisferio Norte'
      : clampedLat < 0
      ? 'Hemisferio Sur'
      : 'Ecuador (0°)';
  const hemisphereEW =
    clampedLon > 0
      ? 'Hemisferio Este'
      : clampedLon < 0
      ? 'Hemisferio Oeste'
      : 'Meridiano de Greenwich (0°)';

  const climateZone =
    absLat < 23.5
      ? 'Zona Cálida (Intertropical)'
      : absLat < 66.5
      ? 'Zona Templada'
      : 'Zona Fría (Polar)';

  return {
    lat: clampedLat,
    lon: clampedLon,
    latLabel,
    lonLabel,
    hemisphereNS,
    hemisphereEW,
    climateZone,
  };
}

export interface MapScaleResult {
  cmOnMap: number;
  scaleDenominator: number;
  realMeters: number;
  realKm: number;
  bilbaoDonostiaRatio: string;
}

export function convertMapScale(
  cmOnMap: number,
  scaleDenominator: number
): MapScaleResult {
  const cm = Math.max(1, cmOnMap);
  const scale = Math.max(1000, scaleDenominator);
  const realCm = cm * scale;
  const realMeters = realCm / 100;
  const realKm = Number((realMeters / 1000).toFixed(2));
  const ratio = realKm / 100;
  const bilbaoDonostiaRatio =
    realKm < 10
      ? 'Como un paseo o ruta corta por tu municipio.'
      : ratio < 0.8
      ? `Aproximadamente un ${Math.round(ratio * 100)}% del trayecto Bilbao–Donostia (100 km).`
      : ratio <= 1.2
      ? '¡Casi igual que la distancia de Bilbao a Donostia (100 km)!'
      : `Equivale a ${ratio.toFixed(1)} veces el viaje Bilbao–Donostia.`;
  return {
    cmOnMap: cm,
    scaleDenominator: scale,
    realMeters,
    realKm,
    bilbaoDonostiaRatio,
  };
}

// 11. Valores Éticos: Radar Anti-Bulos / Escudo Digital
export interface FactCheckResult {
  foundCount: number;
  totalFlags: number;
  shieldPercent: number;
  verdict: string;
}

export function evaluateDigitalFactCheck(
  foundFlags: boolean[]
): FactCheckResult {
  const totalFlags = Math.max(1, foundFlags.length);
  const foundCount = foundFlags.filter(Boolean).length;
  const shieldPercent = Math.round((foundCount / totalFlags) * 100);
  const verdict =
    shieldPercent === 100
      ? '¡Escudo Crítico al 100%! Has detectado todas las señales de bulo y privacidad antes de reenviar.'
      : shieldPercent >= 50
      ? 'Buen ojo crítico, pero todavía queda alguna señal de alerta oculta en la publicación.'
      : '¡Cuidado! Toca los elementos sospechosos del post para comprobar si es fiable antes de compartir.';
  return { foundCount, totalFlags, shieldPercent, verdict };
}

// 12. Educación Física: Mochila Escolar & Pulsaciones 15s
export interface BackpackCheckResult {
  studentKg: number;
  backpackKg: number;
  percentOfBody: number;
  maxRecommendedKg: number;
  level: 'safe' | 'caution' | 'overload';
  label: string;
  advice: string;
}

export function evaluateSchoolBackpack(
  studentKg: number,
  backpackKg: number
): BackpackCheckResult {
  const sKg = Math.max(25, Math.min(90, studentKg));
  const bKg = Math.max(1, Math.min(18, backpackKg));
  const percentOfBody = Number(((bKg / sKg) * 100).toFixed(1));
  const maxRecommendedKg = Number((sKg * 0.1).toFixed(1));

  if (percentOfBody <= 10) {
    return {
      studentKg: sKg,
      backpackKg: bKg,
      percentOfBody,
      maxRecommendedKg,
      level: 'safe',
      label: 'Peso saludable (≤ 10%)',
      advice:
        'Tu espalda va protegida. Recuerda llevar siempre las dos asas ajustadas y lo más pesado pegado al respaldo.',
    };
  }
  if (percentOfBody <= 15) {
    return {
      studentKg: sKg,
      backpackKg: bKg,
      percentOfBody,
      maxRecommendedKg,
      level: 'caution',
      label: 'Límite de precaución (10% – 15%)',
      advice:
        'Empieza a cargar los hombros. Revisa si llevas libros que hoy no tocan según el horario.',
    };
  }
  return {
    studentKg: sKg,
    backpackKg: bKg,
    percentOfBody,
    maxRecommendedKg,
    level: 'overload',
    label: 'Sobrecarga peligrosa (> 15%)',
    advice: `Supera el 15% de tu peso corporal. Para cuidar tu columna deberías bajar de ${maxRecommendedKg} kg.`,
  };
}

export interface PulseCheckResult {
  beatsIn15s: number;
  bpm: number;
  maxBpm: number;
  intensityPct: number;
  zone: 'rest' | 'warmup' | 'aerobic' | 'vigorous';
  zoneLabel: string;
  advice: string;
}

export function evaluatePulse15Seconds(
  beatsIn15s: number,
  age = 12
): PulseCheckResult {
  const beats = Math.max(12, Math.min(52, Math.round(beatsIn15s)));
  const bpm = beats * 4;
  const maxBpm = 220 - age;
  const intensityPct = Math.round((bpm / maxBpm) * 100);

  if (bpm < 90) {
    return {
      beatsIn15s: beats,
      bpm,
      maxBpm,
      intensityPct,
      zone: 'rest',
      zoneLabel: 'Zona de Reposo',
      advice: 'Corazón tranquilo. Antes de hacer deporte, dedica 8–10 min al calentamiento.',
    };
  }
  if (bpm < 125) {
    return {
      beatsIn15s: beats,
      bpm,
      maxBpm,
      intensityPct,
      zone: 'warmup',
      zoneLabel: 'Zona de Calentamiento (50–60%)',
      advice: 'Ritmo perfecto para activar músculos, articulaciones y subir la temperatura corporal.',
    };
  }
  if (bpm <= 165) {
    return {
      beatsIn15s: beats,
      bpm,
      maxBpm,
      intensityPct,
      zone: 'aerobic',
      zoneLabel: 'Zona Aeróbica Saludable (60–80%)',
      advice: '¡Ideal para mejorar tu resistencia! Puedes correr o ir en bici hablando frases cortas.',
    };
  }
  return {
    beatsIn15s: beats,
    bpm,
    maxBpm,
    intensityPct,
    zone: 'vigorous',
    zoneLabel: 'Zona de Esfuerzo Máximo (> 80%)',
    advice: 'Intensidad muy alta (sprints). Mantenla solo unos segundos y recupera caminando.',
  };
}

// 13. Plástica: Color Luz (RGB)
export interface RgbMixResult {
  r: number;
  g: number;
  b: number;
  hex: string;
  colorName: string;
  isAdditiveWhite: boolean;
}

export function computeRgbLightMix(r: number, g: number, b: number): RgbMixResult {
  const cr = Math.max(0, Math.min(255, Math.round(r)));
  const cg = Math.max(0, Math.min(255, Math.round(g)));
  const cb = Math.max(0, Math.min(255, Math.round(b)));
  const toHex = (n: number) => n.toString(16).padStart(2, '0').toUpperCase();
  const hex = `#${toHex(cr)}${toHex(cg)}${toHex(cb)}`;

  const highR = cr >= 180;
  const highG = cg >= 180;
  const highB = cb >= 180;
  const lowR = cr <= 70;
  const lowG = cg <= 70;
  const lowB = cb <= 70;

  let colorName = 'Mezcla luminosa personalizada';
  if (highR && highG && highB) colorName = 'Blanco luz (suma total RGB)';
  else if (lowR && lowG && lowB) colorName = 'Negro (ausencia de luz)';
  else if (highR && highG && lowB) colorName = 'Amarillo luz (Rojo + Verde)';
  else if (highR && lowG && highB) colorName = 'Magenta luz (Rojo + Azul)';
  else if (lowR && highG && highB) colorName = 'Cian luz (Verde + Azul)';
  else if (highR && lowG && lowB) colorName = 'Rojo primario luz';
  else if (lowR && highG && lowB) colorName = 'Verde primario luz';
  else if (lowR && lowG && highB) colorName = 'Azul primario luz';

  return {
    r: cr,
    g: cg,
    b: cb,
    hex,
    colorName,
    isAdditiveWhite: highR && highG && highB,
  };
}

// 14. Música: Ondas Sonoras (Altura en Hz & Intensidad en dB)
export interface SoundWaveResult {
  freqHz: number;
  volumeDb: number;
  pitchLabel: string;
  closestNote: string;
  hearingSafety: 'safe' | 'caution' | 'danger';
  hearingLabel: string;
}

export function analyzeSoundWave(freqHz: number, volumeDb: number): SoundWaveResult {
  const f = Math.max(110, Math.min(880, Math.round(freqHz)));
  const db = Math.max(30, Math.min(110, Math.round(volumeDb)));

  const pitchLabel =
    f < 260
      ? 'Sonido GRAVE (pocas vibraciones/s)'
      : f <= 520
      ? 'Sonido MEDIO (registro central)'
      : 'Sonido AGUDO (muchas vibraciones/s)';

  const notes: Array<[number, string]> = [
    [131, 'Do 3'],
    [196, 'Sol 3'],
    [262, 'Do 4 (central)'],
    [330, 'Mi 4'],
    [392, 'Sol 4'],
    [440, 'La 4 (diapasón)'],
    [523, 'Do 5'],
    [659, 'Mi 5'],
    [880, 'La 5'],
  ];
  let closestNote = notes[0][1];
  let bestDiff = Infinity;
  for (const [nf, name] of notes) {
    const diff = Math.abs(nf - f);
    if (diff < bestDiff) {
      bestDiff = diff;
      closestNote = name;
    }
  }

  const hearingSafety = db < 75 ? 'safe' : db <= 85 ? 'caution' : 'danger';
  const hearingLabel =
    hearingSafety === 'safe'
      ? 'Volumen seguro para tus oídos (< 75 dB)'
      : hearingSafety === 'caution'
      ? 'Límite de atención (75–85 dB): descansa cada hora'
      : '¡Peligro auditivo (> 85 dB)! Baja el volumen de los auriculares';

  return {
    freqHz: f,
    volumeDb: db,
    pitchLabel,
    closestNote,
    hearingSafety,
    hearingLabel,
  };
}

// 15. Tecnología: Circuito Serie vs. Paralelo + Ley de Ohm
export interface CircuitSimulationResult {
  mode: 'serie' | 'paralelo';
  voltageV: number;
  switchClosed: boolean;
  bulb1Broken: boolean;
  bulb1Lit: boolean;
  bulb2Lit: boolean;
  brightnessLevel: 'off' | 'dim' | 'bright';
  equivalentResistanceOhm: number | null;
  currentAmps: number;
  explanation: string;
}

export function simulateCircuitSandbox(
  mode: 'serie' | 'paralelo',
  voltageV: number,
  switchClosed: boolean,
  bulb1Broken: boolean,
  bulbResistanceOhm = 6
): CircuitSimulationResult {
  const v = Math.max(3, Math.min(12, voltageV));

  if (!switchClosed) {
    return {
      mode,
      voltageV: v,
      switchClosed: false,
      bulb1Broken,
      bulb1Lit: false,
      bulb2Lit: false,
      brightnessLevel: 'off',
      equivalentResistanceOhm: null,
      currentAmps: 0,
      explanation: 'Interruptor abierto: el circuito está cortado y los electrones no circulan (I = 0 A).',
    };
  }

  if (mode === 'serie') {
    if (bulb1Broken) {
      return {
        mode,
        voltageV: v,
        switchClosed: true,
        bulb1Broken: true,
        bulb1Lit: false,
        bulb2Lit: false,
        brightnessLevel: 'off',
        equivalentResistanceOhm: null,
        currentAmps: 0,
        explanation:
          '¡En SERIE solo hay 1 camino! Al fundirse la Bombilla 1, el circuito se abre y la Bombilla 2 también se apaga.',
      };
    }
    const rEq = bulbResistanceOhm * 2;
    const currentAmps = Number((v / rEq).toFixed(2));
    return {
      mode,
      voltageV: v,
      switchClosed: true,
      bulb1Broken: false,
      bulb1Lit: true,
      bulb2Lit: true,
      brightnessLevel: 'dim',
      equivalentResistanceOhm: rEq,
      currentAmps,
      explanation: `En SERIE se reparten el voltaje (${v / 2} V cada una) y la resistencia se suma (R = ${rEq} Ω), así que brillan menos.`,
    };
  }

  // Paralelo
  if (bulb1Broken) {
    const rEq = bulbResistanceOhm;
    const currentAmps = Number((v / rEq).toFixed(2));
    return {
      mode,
      voltageV: v,
      switchClosed: true,
      bulb1Broken: true,
      bulb1Lit: false,
      bulb2Lit: true,
      brightnessLevel: 'bright',
      equivalentResistanceOhm: rEq,
      currentAmps,
      explanation: `¡Magia del PARALELO! Aunque la Bombilla 1 se funda, la rama 2 sigue recibiendo los ${v} V completos y sigue encendida (como en tu casa).`,
    };
  }

  const rEq = bulbResistanceOhm / 2;
  const currentAmps = Number((v / rEq).toFixed(2));
  return {
    mode,
    voltageV: v,
    switchClosed: true,
    bulb1Broken: false,
    bulb1Lit: true,
    bulb2Lit: true,
    brightnessLevel: 'bright',
    equivalentResistanceOhm: rEq,
    currentAmps,
    explanation: `En PARALELO ambas bombillas reciben los ${v} V enteros y brillan al máximo. Por eso todas las habitaciones de tu casa van en paralelo.`,
  };
}
