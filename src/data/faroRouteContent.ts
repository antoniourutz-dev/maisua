/** T16: versioned teaching content. No rendering, I/O, storage or global score. */
export type FaroLocale = 'es' | 'eu';
export type FaroStep = 'experiment' | 'game' | 'check' | 'project' | 'review';
export type FaroText = Record<FaroLocale, string>;
type FaroOption = { id: string; label: FaroText; feedback: FaroText };
type FaroChoice = {
  id: string;
  prompt: FaroText;
  options: readonly FaroOption[];
  correct: string;
};
type FaroMeasure = {
  id: string;
  prompt: FaroText;
  hint: FaroText;
  unit: 'cm' | 'm';
  value: number;
  reasoning: FaroChoice;
  explanation: FaroText;
  retry: FaroText;
};
const t = (es: string, eu: string): FaroText => ({ es, eu });

export const FARO_SCALES = [5_000, 10_000, 20_000, 25_000] as const;
export type FaroScale = (typeof FARO_SCALES)[number];

/** The map label, table cells and prediction all use this exact row. */
export function faroExperimentRow(scale: FaroScale, mapCm: number) {
  if (!FARO_SCALES.includes(scale) || !Number.isInteger(mapCm) || mapCm < 1 || mapCm > 5)
    throw new RangeError('Unexpected Faro experiment control');
  return {
    scale,
    mapCm,
    realCm: mapCm * scale,
    realM: (mapCm * scale) / 100,
    metresPerMapCm: scale / 100,
  };
}

export function evaluateFaroChoice(item: FaroChoice, option: string) {
  const match = item.options.find(entry => entry.id === option);
  return match ? { correct: option === item.correct, feedback: match.feedback } : undefined;
}

function readDistance(raw: string): number | undefined {
  const value = raw.trim();
  if (!/^\d{1,6}(?:[.,]\d{1,3})?$/.test(value)) return;
  return Number(value.replace(',', '.'));
}

/** Only call after submission. A reason is not inferred from a good number. */
export function evaluateFaroMeasure(item: FaroMeasure, raw: string, unit: string, option: string) {
  const value = readDistance(raw);
  if (value === undefined || !['cm', 'm'].includes(unit)) return;
  const reason = evaluateFaroChoice(item.reasoning, option);
  if (!reason) return;
  const valueCorrect = value === item.value && unit === item.unit;
  const toCm = (n: number, u: string) => u === 'm' ? n * 100 : n;
  const equivalent = unit !== item.unit && Math.abs(toCm(value, unit) - toCm(item.value, item.unit)) < 1e-8;
  return {
    valueCorrect,
    reasonCorrect: reason.correct,
    feedback: valueCorrect ? item.explanation : equivalent
      ? t(`La distancia es equivalente. Exprésala en la unidad pedida: ${item.unit}.`,
          `Distantzia baliokidea da. Adierazi eskatutako unitatean: ${item.unit}.`)
      : item.retry,
    reasonFeedback: reason.feedback,
    // These are dimensions of evidence, not a grade.
  };
}

const check: FaroMeasure = {
  id: 'scale-check-1-v1',
  prompt: t(
    'Un tramo real mide 750 m. En un plano a escala 1:10 000, ¿cuántos centímetros mide ese tramo? Escribe la medida y elige una justificación.',
    'Bide-zati batek 750 m neurtzen du errealitatean. 1:10 000 eskalako plano batean, zenbat zentimetro ditu zati horrek? Idatzi neurria eta aukeratu arrazoia.',
  ),
  hint: t('Escribe primero a cuántos metros reales equivale 1 cm del plano.', 'Idatzi lehenik zenbat metro diren planoaren 1 cm errealitatean.'),
  unit: 'cm',
  value: 7.5,
  reasoning: {
    id: 'scale-check-1-reason-v1',
    prompt: t('¿Qué relación has usado?', 'Zer erlazio erabili duzu?'),
    options: [
      { id: 'same-units', label: t('Cada centímetro del plano representa 100 m; busco cuántos grupos de 100 m hay.', 'Planoko zentimetro bakoitzak 100 m adierazten ditu; 100 metroko zenbat multzo dauden bilatzen dut.'), feedback: t('Exacto: dividir los metros reales por los metros que representa 1 cm da centímetros de plano.', 'Hori da: zatitu benetako metroak 1 cm-k adierazten dituen metroez; emaitza planoko zentimetrotan dago.') },
      { id: 'wrong-way', label: t('Cada centímetro del plano representa 100 m; multiplico la distancia real por 100.', 'Planoko zentimetro bakoitzak 100 m adierazten ditu; benetako distantzia 100ez biderkatzen dut.'), feedback: t('Multiplicar los centímetros del plano por 100 da metros en el terreno. Aquí vas al revés: ya tienes los metros reales.', 'Planoko zentimetroak 100ez biderkatuta, benetako metroak lortzen dituzu. Hemen alderantzizkoa egin behar da: metroak emanda daude.') },
      { id: 'no-conversion', label: t('Divido 750 entre 10 000 sin convertir unidades: la escala ya las tiene en cuenta.', '750 zati 10 000 egiten dut unitateak aldatu gabe: eskalak dagoeneko kontuan hartzen ditu.'), feedback: t('La escala 1:10 000 compara medidas con la misma unidad. El dato está en metros; antes de usar 10 000 hay que igualar unidades.', '1:10 000 eskalak unitate bereko neurriak alderatzen ditu. Datua metrotan dago; 10 000 erabili aurretik, berdindu unitateak.') },
    ],
    correct: 'same-units',
  },
  explanation: t('1 cm representa 10 000 cm, o 100 m. En 750 m hay 7,5 grupos de 100 m: el tramo mide 7,5 cm en el plano.', '1 cm-k 10 000 cm adierazten ditu, hau da, 100 m. 750 metrotan 100 metroko 7,5 multzo daude: zatiak 7,5 cm ditu planoan.'),
  retry: t('Estás buscando una medida del plano. Comprueba que has usado 100 m por cada centímetro de plano y que tu unidad final es cm.', 'Planoko neurri bat bilatzen ari zara. Egiaztatu planoko zentimetro bakoitzeko 100 m erabili dituzula eta amaierako unitatea cm dela.'),
};

const review: FaroMeasure = {
  id: 'scale-review-1-v1',
  prompt: t(
    'La barra de escala de otro mapa indica «2 cm = 300 m». El paseo real mide 1 200 m. ¿Cuánto mide el paseo en el mapa? Escribe la medida y elige una justificación.',
    'Beste mapa bateko eskala-barrak «2 cm = 300 m» dio. Ibilbideak 1 200 m ditu errealitatean. Zenbat neurtzen du mapan? Idatzi neurria eta aukeratu arrazoia.',
  ),
  hint: t('Averigua cuántas veces aparece el tramo de 300 m dentro del paseo completo.', 'Kalkulatu ibilbide osoan 300 metroko zenbat tarte dauden.'),
  unit: 'cm',
  value: 8,
  reasoning: {
    id: 'scale-review-1-reason-v1',
    prompt: t('¿Cómo has usado la barra de escala?', 'Nola erabili duzu eskala-barra?'),
    options: [
      { id: 'one-cm', label: t('Tomo cada tramo de 300 m como si fuera 1 cm del mapa.', '300 metroko tarte bakoitza mapako 1 cm balitz bezala hartzen dut.'), feedback: t('La barra completa representa 300 m, pero mide 2 cm, no 1 cm.', 'Barra osoak 300 m adierazten ditu, baina 2 cm neurtzen du, ez 1 cm.') },
      { id: 'four-bars', label: t('El paseo equivale a cuatro barras completas; cada barra mide 2 cm.', 'Ibilbidea lau barra osoren parekoa da; barra bakoitzak 2 cm ditu.'), feedback: t('Correcto: cada grupo de 300 m ocupa dos centímetros en el mapa.', 'Zuzena: 300 metroko multzo bakoitzak bi zentimetro hartzen ditu mapan.') },
      { id: 'add-map-length', label: t('Sumo la longitud de una barra una sola vez al llegar a 1 200 m.', 'Barra baten luzera behin bakarrik gehitzen dut 1 200 metrora iristean.'), feedback: t('Para pasar de una barra al paseo repites la misma relación; no sumes centímetros a metros.', 'Barratik ibilbidera pasatzeko erlazio bera errepikatu behar duzu; ez batu zentimetroak eta metroak.') },
    ],
    correct: 'four-bars',
  },
  explanation: t('1 200 ÷ 300 = 4 barras. Cuatro barras de 2 cm son 8 cm en el mapa.', '1 200 ÷ 300 = 4 barra. Bi zentimetroko lau barrak 8 cm dira mapan.'),
  retry: t('Separa el número de barras de la longitud de cada barra. La pregunta pide centímetros en el mapa.', 'Bereizi barra kopurua eta barra bakoitzaren luzera. Galderak mapako zentimetroak eskatzen ditu.'),
};

const game: readonly FaroChoice[] = [
  {
    id: 'scale-game-distance-v1',
    prompt: t('Un camino mide 4 cm en un mapa a escala 1:5 000. ¿Cuánto mide en el terreno?', 'Bide batek 4 cm neurtzen du 1:5 000 eskalako mapa batean. Zenbat neurtzen du errealitatean?'),
    options: [
      { id: '20m', label: t('20 m', '20 m'), feedback: t('Falta un factor de diez. De centímetros a metros se divide entre 100, no entre 1 000.', 'Hamarreko faktore bat falta da. Zentimetroetatik metroetara pasatzeko, zatitu 100ez, ez 1 000z.') },
      { id: '2000m', label: t('2 000 m', '2 000 m'), feedback: t('Has convertido una potencia de diez de menos. 5 000 cm son 50 m por centímetro de mapa.', 'Hamarreko faktore bat soberan geratu da. 5 000 cm 50 m dira mapako zentimetro bakoitzeko.') },
      { id: '200m', label: t('200 m', '200 m'), feedback: t('4 × 5 000 = 20 000 cm reales. Dividir entre 100 da 200 m.', '4 × 5 000 = 20 000 cm errealitatean. 100ez zatituta, 200 m dira.') },
    ],
    correct: '200m',
  },
  {
    id: 'scale-game-same-path-v1',
    prompt: t('El mismo camino mide 2 cm en un mapa a 1:20 000. ¿Cuánto medirá en un mapa a 1:10 000?', 'Bide berak 2 cm neurtzen du 1:20 000 eskalako mapan. Zenbat neurtuko du 1:10 000 eskalako mapan?'),
    options: [
      { id: '4cm', label: t('4 cm', '4 cm'), feedback: t('El camino mide 400 m reales. En el segundo mapa 1 cm representa 100 m, así que hacen falta 4 cm.', 'Bideak 400 m ditu errealitatean. Bigarren mapan, 1 cm-k 100 m adierazten ditu; beraz, 4 cm behar dira.') },
      { id: '2cm', label: t('2 cm', '2 cm'), feedback: t('Lo que no cambia es la distancia real. Cada mapa representa una distancia distinta por centímetro.', 'Benetako distantzia ez da aldatzen. Mapa bakoitzak distantzia desberdina adierazten du zentimetroko.') },
      { id: '1cm', label: t('1 cm', '1 cm'), feedback: t('En el segundo mapa, cada centímetro representa menos terreno. Para el mismo camino necesitas más centímetros, no menos.', 'Bigarren mapan, zentimetro bakoitzak lur-eremu txikiagoa adierazten du. Bide bererako zentimetro gehiago behar dira, ez gutxiago.') },
    ],
    correct: '4cm',
  },
  {
    id: 'scale-game-fixed-stop-v1',
    prompt: t('Andas 900 m de ida y 900 m de vuelta a 3 km/h y haces una sola parada de 12 min. Si duplicas la distancia de cada tramo, mantienes la velocidad y haces la misma parada, ¿cuántos minutos dura el nuevo plan?', '900 m egiten dituzu joatean eta beste 900 m itzultzean, 3 km/h-ko abiaduran, eta 12 minutuko geldialdi bakarra egiten duzu. Tarte bakoitzaren distantzia bikoizten baduzu, abiadura eta geldialdia aldatu gabe, zenbat minutu iraungo du plan berriak?'),
    options: [
      { id: '72min', label: t('72 min', '72 min'), feedback: t('72 min es lo que tardas andando. Aún falta la parada de 12 min.', '72 min oinez emandako denbora da. 12 minutuko geldialdia falta da.') },
      { id: '84min', label: t('84 min', '84 min'), feedback: t('El nuevo recorrido de 3,6 km tarda 72 min. Añade 12 min una sola vez: 84 min.', '3,6 km-ko ibilbide berria egiteko 72 minutu behar dira. Gehitu 12 minutu behin bakarrik: 84 minutu.') },
      { id: '96min', label: t('96 min', '96 min'), feedback: t('Has duplicado también la parada. Solo se duplica el tiempo de caminar; la parada se suma una vez.', 'Geldialdia ere bikoiztu duzu. Oinez emandako denbora baino ez da bikoizten; geldialdia behin gehitzen da.') },
    ],
    correct: '84min',
  },
];

export const faroRouteContent = {
  id: 'mat-escala-faro-v1',
  projectId: 'costa',
  title: t('Del mapa al faro', 'Mapatik itsasargira'),
  promise: t('En unos 8 min: calcula y explica una distancia usando la escala de un mapa.', '8 minutu inguruan: kalkulatu eta azaldu distantzia bat mapako eskala erabilita.'),
  steps: {
    experiment: t('Entiende la escala', 'Ulertu eskala'),
    game: t('Juega con la escala', 'Jolastu eskalarekin'),
    check: t('Comprueba sin pistas', 'Egiaztatu pistarik gabe'),
    project: t('Aplica: Rumbo al faro', 'Aplikatu: Itsasargirantz'),
    review: t('Repasa con otro mapa', 'Errepasatu beste mapa batekin'),
  } satisfies Record<FaroStep, FaroText>,
  evidenceLabels: {
    assisted: t('Práctica con ayuda', 'Laguntzarekin egindako praktika'),
    first: t('Primer intento sin ayuda', 'Laguntzarik gabeko lehen saiakera'),
    review: t('Repaso con un caso nuevo', 'Errepasoa, beste kasu batekin'),
    missing: t('Aún no comprobado', 'Oraindik egiaztatu gabe'),
  },
  experiment: {
    id: 'scale-experiment-v1',
    intro: t('Elige el mapa y la longitud de la línea. El dibujo y la tabla muestran la misma distancia. Cambia una cosa cada vez: ¿qué pasa al duplicar la longitud?', 'Aukeratu mapa eta marraren luzera. Marrazkiak eta taulak distantzia bera erakusten dute. Aldatu gauza bakarra aldi bakoitzean: zer gertatzen da luzera bikoiztean?'),
    columns: { scale: t('Escala del mapa', 'Maparen eskala'), mapCm: t('En el mapa (cm)', 'Mapan (cm)'), realCm: t('En el terreno (cm)', 'Errealitatean (cm)'), realM: t('En el terreno (m)', 'Errealitatean (m)') },
    worked: t('Con la escala 1:20 000, 1 cm representa 20 000 cm, es decir, 200 m. Una línea de 3 cm representa 600 m en el terreno.', '1:20 000 eskalan, 1 cm-k 20 000 cm adierazten ditu, hau da, 200 m. 3 cm-ko marra batek 600 m adierazten ditu errealitatean.'),
    prediction: t('Predice una distancia antes de mirar el resultado. Después, explica qué cambió y qué se mantuvo.', 'Aurreikusi distantzia bat emaitza ikusi aurretik. Gero azaldu zer aldatu den eta zer mantendu den.'),
    initial: { scale: 20_000 as FaroScale, mapCm: 3 },
  },
  game, check, review,
  project: {
    intro: t('Ahora usa lo aprendido para explicar un plan de ida y vuelta. El ejemplo y la lista de revisión son ayudas, no un examen.', 'Erabili ikasitakoa joan-etorriko plana azaltzeko. Adibidea eta berrikusteko zerrenda laguntzak dira, ez azterketa bat.'),
    draft: t('Borrador guardado en este navegador. No se envía al centro.', 'Zirriborroa arakatzaile honetan gorde da. Ez da ikastetxera bidaltzen.'),
    cta: t('Abrir el Taller del faro', 'Ireki itsasargiaren lantegia'),
  },
  assessmentNote: t('No es una nota oficial. La medida y el razonamiento se revisan por separado.', 'Ez da nota ofiziala. Neurria eta arrazoibidea bereizita berrikusten dira.'),
  curriculum: {
    framework: 'Decreto 77/2023, Anexo III corregido · Matemáticas 1.º–2.º ESO',
    content: 'A.5 (escala y proporcionalidad), B.1 (unidades)',
    criteria: '1.4 solución razonada; 1.2 solo si se elabora una representación propia',
    contentUrl: 'https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf#page=178',
    criteriaUrl: 'https://www.euskadi.eus/bopv2/datos/2023/07/2303691a.pdf#page=173',
  },
} as const;
