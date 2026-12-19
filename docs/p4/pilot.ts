import { bank, type Question } from '../../src/utils/learning.ts';

type Option = { id: string; label: string; feedback: string; linkedLesson?: string };
type Pilot = {
  legacyKey: string;
  key: string;
  prompt: string;
  correct: string;
  options: readonly Option[];
};

export const pilot: readonly Pilot[] = [
  {
    legacyKey: 'term/nat-t1/0',
    key: 'term-v2/nat-t1/mitokondrioa',
    prompt: 'Muskulu-zelula bat uzkurtzeko, zelulak glukosaren energia eskuratu behar du. Oxigenoa badu, zein egituratan eskuratzen du erabil dezakeen energiaren zatirik handiena?',
    correct: 'mitokondrioa',
    options: [
      { id: 'kloroplastoa', label: 'Kloroplastoa', feedback: 'Argia erabiliz materia organikoa sortzen laguntzen du. Muskulu-zelulek ez dute kloroplastorik.', linkedLesson: 'nat-t4' },
      { id: 'mitokondrioa', label: 'Mitokondrioa', feedback: 'Mitokondrioan, arnasketa zelularraren bidez, zelulak glukosatik lor dezakeen energiaren zati handiena eskuratzen du.' },
      { id: 'erribosoma', label: 'Erribosoma', feedback: 'Proteinak egiten ditu. Horretarako energia erabiltzen du, baina ez du glukosaren energia eskuratzen.' },
      { id: 'nukleoa', label: 'Nukleoa', feedback: 'DNA gordetzen du. Ez da arnasketa zelularrean energia gehiena eskuratzen den egitura.' },
    ],
  },
  {
    legacyKey: 'term/nat-t2/2',
    key: 'term-v2/nat-t2/angiospermoa',
    prompt: 'Lehenengo lorea ikusi duzu. Handik aste batzuetara, lorearen obulutegitik garatutako fruitua ireki eta barruan haziak ikusi dituzu. Zein taldekoa da landarea?',
    correct: 'angiospermoa',
    options: [
      { id: 'angiospermoa', label: 'Angiospermoa', feedback: 'Haziak lorearen obulutegitik garatutako fruituaren barruan daude.' },
      { id: 'gimnospermoa', label: 'Gimnospermoa', feedback: 'Haziak ditu, baina ez daude obulutegitik garatutako fruitu baten barruan.' },
      { id: 'iratzea', label: 'Iratzea', feedback: 'Esporak sortzen ditu, ez hazia duen fruiturik.' },
      { id: 'goroldioa', label: 'Goroldioa', feedback: 'Esporen bidez ugaltzen da. Ez du lore edo fruiturik.' },
    ],
  },
  {
    legacyKey: 'term/nat-t3/3',
    key: 'term-v2/nat-t3/metamorfismoa',
    prompt: 'Mendikate bat sortu bitartean, kareharria lur azpian geratu da. Presioaren eta beroaren eraginez marmol bihurtu da, urtu gabe. Zein prozesu gertatu da?',
    correct: 'metamorfismoa',
    options: [
      { id: 'higadura', label: 'Higadura', feedback: 'Kanpoko eragileek materiala higatzen eta kentzen dute. Ez du azaltzen kareharriaren barne-aldaketa.' },
      { id: 'sedimentazioa', label: 'Sedimentazioa', feedback: 'Garraiatutako materiala pilatzen da. Hemen aurretik zegoen harri bat aldatu da.' },
      { id: 'solidotzea', label: 'Solidotzea', feedback: 'Likido bat solido bihurtzen da. Kareharria ez da urtu, eta ez da fase likidotik igaro.', linkedLesson: 'sci-t2' },
      { id: 'metamorfismoa', label: 'Metamorfismoa', feedback: 'Presioak eta beroak aurretik zegoen harria eraldatu dute, urtu gabe.' },
    ],
  },
  {
    legacyKey: 'term/nat-t4/0',
    key: 'term-v2/nat-t4/biotopoa',
    prompt: 'Putzu bateko uraren sakonera, argia, tenperatura eta hondoko materiala aztertu ditugu. Ez dugu izaki bizidunik zenbatu. Ekosistemaren zein osagai deskribatu dugu?',
    correct: 'biotopoa',
    options: [
      { id: 'biozenosia', label: 'Biozenosia', feedback: 'Putzuan bizi diren espezie guztien komunitatea da, ez baldintza fisikoen multzoa.' },
      { id: 'populazioa', label: 'Populazioa', feedback: 'Leku jakin bateko espezie bereko banakoen multzoa da. Ikusi espeziearen kontzeptua.', linkedLesson: 'nat-t2' },
      { id: 'biotopoa', label: 'Biotopoa', feedback: 'Ekosistemaren ingurune bizigabea da. Egindako neurketek baldintza fisikoak deskribatzen dituzte.' },
      { id: 'ekosistema', label: 'Ekosistema', feedback: 'Multzo osoak ingurune bizigabea, komunitate biziduna eta bien arteko harremanak hartzen ditu.' },
    ],
  },
];

export function proposal(active: boolean) {
  const historical = new Map(bank.map(q => [q.key, q]));
  const retired = new Set(pilot.map(q => q.legacyKey));
  const candidates = pilot.map((item): Question => {
    const base = historical.get(item.legacyKey);
    if (!base) throw new Error('Legacy key not found');
    return {
      ...base,
      key: item.key,
      id: item.key,
      prompt: item.prompt,
      options: item.options.map(o => o.label),
      correctIndex: item.options.findIndex(o => o.id === item.correct),
      explanation: item.options.find(o => o.id === item.correct)!.feedback,
    };
  });
  return {
    historical: new Map([...historical, ...candidates.map(q => [q.key, q] as const)]),
    eligible: active ? [...bank.filter(q => !retired.has(q.key)), ...candidates] : bank,
  };
}

// Reference permutation only; production can reuse P1's existing display-order
// component. Persistent indices always refer to the unshuffled option archive.
export function render(item: Pilot, order: readonly number[]) {
  if (order.length !== item.options.length || [...order].sort((a, b) => a - b).some((n, i) => n !== i))
    throw new Error('Invalid display permutation');
  return order.map(canonicalIndex => ({ ...item.options[canonicalIndex], canonicalIndex }));
}
