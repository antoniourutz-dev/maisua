import type { Grade, Language } from '../course';
import { tr } from '../course';

export const stations = {
  sail: [
    'Correo a vela|Belaontziko posta',
    'Programación y orientación|Programazioa eta orientazioa',
    'patron map camino loops robot route directions',
  ],
  garden: [
    'Huertas de la ría|Itsasadarreko baratzeak',
    'Superficie y perímetro|Azalera eta perimetroa',
    'rows shapes medir tiles cubes partir',
  ],
  glass: [
    'Vidrieras del faro|Itsasargiko beirateak',
    'Simetría y traslación|Simetria eta translazioa',
    'mirror traslado print stamp line',
  ],
  shop: [
    'La lonja|Arrain azoka',
    'Monedas y cambio|Txanponak eta kanbioa',
    'market monedas budget jobs fairtrade lunch',
  ],
  bridge: [
    'El embarcadero|Ontziralekua',
    'Fracciones equivalentes|Zatiki baliokideak',
    'parts share fractions fractionline',
  ],
  crane: [
    'Carga a bordo|Zama ontzian',
    'Equilibrio e incógnitas|Oreka eta ezezagunak',
    'igual tablas canje quotient machine',
  ],
  birds: [
    'El observatorio|Behatokia',
    'Datos y gráficos|Datuak eta grafikoak',
    'conteo mode data life refuge meteo chain',
  ],
  mail: [
    'La dirección secreta|Helbide sekretua',
    'Leer pistas en tres lenguas|Pistak hiru hizkuntzatan',
    'hello house room plaza ordua tabla inferir notices',
  ],
} as const;
export type Station = keyof typeof stations;
export const keys = Object.keys(stations) as Station[];
export const stages = 8;
export function stationFor(slug: string) {
  return keys.find((k) => stations[k][2].split(' ').includes(slug));
}
export type Log = Partial<
  Record<Station, Record<number, { solved: boolean; guided: boolean; misses: number }>>
>;
export function record(log: Log, k: Station, level: number, ok: boolean, hint: boolean): Log {
  const prior = log[k]?.[level];
  // First solution stays independent of later replays. Hints survive a reload.
  if (prior?.solved) return log;
  const entry = {
    solved: ok,
    guided: hint || !!prior?.guided,
    misses: (prior?.misses ?? 0) + Number(!ok && !hint),
  };
  return { ...log, [k]: { ...log[k], [level]: entry } };
}
export const completed = (log: Log, k: Station) =>
  Object.values(log[k] ?? {}).filter((x) => x.solved).length;
export function nextLevel(log: Log, k: Station) {
  const first = Array.from({ length: stages }, (_, i) => i).find((i) => !log[k]?.[i]?.solved);
  return first ?? 0;
}
export const coins = [200, 100, 50, 20, 10, 5, 2, 1];
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const money = (n: number) => (n / 100).toFixed(2).replace('.', ',') + ' €';
export function change(n: number) {
  const used: number[] = [];
  for (const c of coins)
    while (n >= c) {
      used.push(c);
      n -= c;
    }
  return used;
}
export const range = (n: number) => Array.from({ length: n }, (_, i) => i);
export function adjacent(a: number, b: number, w: number) {
  return Math.abs((a % w) - (b % w)) + Math.abs(Math.floor(a / w) - Math.floor(b / w)) === 1;
}
export function beds(cells: number[], width: number) {
  const sides = cells.map((i) => cells.filter((j) => adjacent(i, j, width)));
  const seen = new Set(cells.slice(0, 1));
  for (const i of seen) sides[cells.indexOf(i)].forEach((j) => seen.add(j));
  return { perimeter: sum(sides.map((a) => 4 - a.length)), connected: seen.size === cells.length };
}
export const arrows = ['↑', '→', '↓', '←'];
// Each instruction encodes its heading and repetition count. Repetitions cost one block.
export const steps = (cmd: number) => Math.floor(cmd / 4) + 1;
export const block = (heading: number, count: number) => heading + 4 * (count - 1);
export function sailPlan(stage: number, grade: Grade) {
  const n = grade === 3 ? 5 : 6,
    end = n - 1;
  const a = 1 + (stage % (n - 2)),
    b = 1 + ((stage + 1) % (n - 2));
  const turns = [
    [block(1, end), block(0, end)],
    [block(0, end), block(1, end)],
    [block(1, a), block(0, end), block(1, end - a)],
    [block(0, b), block(1, end), block(0, end - b)],
    [block(0, b), block(1, a), block(0, end - b), block(1, end - a)],
    [block(1, a), block(0, b), block(1, end - a), block(0, end - b)],
    [block(0, 1), block(1, end), block(0, 2), block(3, 2), block(0, end - 3), block(1, 2)],
    [block(1, end - 1), block(0, 2), block(3, end - 2), block(0, end - 2), block(1, end - 1)],
  ][stage];
  const start = n * end,
    port = end;
  const path = [start],
    mail: number[] = [];
  for (const cmd of turns) {
    for (let i = 0; i < steps(cmd); i++) path.push(path.at(-1)! + [-n, 1, n, -1][cmd % 4]);
    mail.push(path.at(-1)!);
  }
  mail.pop();
  const rocks = range(n * n).filter(
    (i) => !path.includes(i) && (i * 7 + stage) % 11 < stage + 2 + (grade - 3),
  );
  return {
    kind: 'sail' as const,
    n,
    port,
    start,
    mail,
    rocks,
    limit: turns.length + (stage < 2 && grade === 3 ? 6 : grade === 3 ? 1 : 0),
  };
}
export type Sea = ReturnType<typeof sailPlan>;
export function voyage(m: Sea, commands: number[]) {
  const path = [m.start],
    blocks = [-1];
  for (const [j, cmd] of commands.entries()) {
    for (let i = 0; i < steps(cmd); i++) {
      const p = path.at(-1)!,
        q = p + [-m.n, 1, m.n, -1][cmd % 4];
      if (q < 0 || q >= m.n * m.n || !adjacent(p, q, m.n))
        return { path, blocks, error: 'edge', at: j };
      if (m.rocks.includes(q)) return { path, blocks, error: 'rock', at: j };
      path.push(q);
      blocks.push(j);
    }
  }
  return {
    path,
    blocks,
    error: m.mail.some((i) => !path.includes(i)) ? 'mail' : path.at(-1) !== m.port ? 'port' : '',
    at: -1,
  };
}
export function mission(k: Station, grade: Grade, stage: number) {
  const hard = grade === 4;
  const i = stage + (hard ? 8 : 0);
  switch (k) {
    case 'sail':
      return sailPlan(stage, grade);
    case 'garden': {
      const [area, edge] = [
        [4, 8],
        [6, 10],
        [5, 12],
        [8, 12],
        [7, 14],
        [9, 12],
        [10, 14],
        [12, 16],
        [6, 12],
        [8, 14],
        [9, 14],
        [11, 16],
        [12, 14],
        [13, 16],
        [14, 18],
        [16, 18],
      ][i];
      return { kind: k, n: hard ? 6 : 5, area, edge };
    }
    case 'glass': {
      const n = 6,
        slide = stage % 3 === 2 || (hard && stage === 7);
      const left = range(18)
        .filter(
          (p) =>
            (p * 11 + i * 7 + Math.floor(p / 3) * 3) % 19 < (hard ? 8 : 4) + Math.floor(stage / 2),
        )
        .map((p) => Math.floor(p / 3) * 6 + (p % 3));
      const reflect = (p: number) => (slide ? p + 3 : p + 5 - 2 * (p % 6));
      return { kind: k, n, slide, left, target: left.map(reflect) };
    }
    case 'shop': {
      const price = [60, 135, 210, 325, 455, 242, 368, 427, 185, 365, 635, 754, 878, 529, 643, 807][
        i
      ];
      const paid = price <= 100 ? 100 : price <= 200 ? 200 : price < 500 ? 500 : 1000;
      const target = paid - price;
      return {
        kind: k,
        price,
        paid,
        target,
        minimal: hard || stage >= 4,
        limit: change(target).length,
      };
    }
    case 'bridge': {
      const [top, bottom, parts] = [
        [1, 2, 4],
        [1, 3, 6],
        [1, 2, 6],
        [3, 4, 8],
        [2, 3, 6],
        [2, 4, 8],
        [3, 6, 4],
        [4, 6, 3],
        [2, 5, 10],
        [3, 4, 8],
        [4, 8, 2],
        [6, 9, 6],
        [6, 10, 5],
        [2, 3, 9],
        [8, 10, 5],
        [3, 9, 6],
      ][i];
      return { kind: k, top, bottom, parts };
    }
    case 'crane': {
      const count = 1 + Math.floor(stage / 2) + (hard ? 1 : 0),
        ballast = hard ? 5 + stage * 3 : stage + 2;
      const unit = [4, 8, 5, 6, 3, 9, 7, 10, 13, 16, 12, 15, 18, 14, 19, 17][i];
      return { kind: k, count, ballast, total: unit * count + ballast };
    }
    case 'birds': {
      const amount = hard && stage >= 3 ? 2 : 1;
      const bins = [1 + ((i * 3) % 5), 1 + ((i * 2 + 2) % 6), 1 + ((i * 3 + 1) % 4)];
      if (hard) bins.push(1 + ((i * 5) % 4));
      const flock = bins.flatMap((v, j) => range(v).map(() => j));
      // Stable scatter so toggling the interface language never changes a puzzle.
      for (let j = flock.length - 1; j > 0; j--) {
        const to = (i * 17 + j * 11 + j * j) % (j + 1);
        [flock[j], flock[to]] = [flock[to], flock[j]];
      }
      return { kind: k, flock, amount, bins: bins.map((v) => v * amount) };
    }
    case 'mail': {
      const houses = hard ? 5 : 4;
      const order = range(houses).map((j) => (j + stage + (stage === 3 ? 1 : 0)) % houses);
      const left = stage % 2 === 0 ? 0 : houses - 1,
        right = houses - 1 - left;
      const answer = order.slice();
      for (let j = houses - 1; j > 0; j--) {
        const p = (stage * 13 + j * 3 + 5) % (j + 1);
        [answer[j], answer[p]] = [answer[p], answer[j]];
      }
      return {
        kind: k,
        houses,
        answer,
        left,
        right,
        english: stage % 3 === 1,
        basque: stage % 3 === 2,
      };
    }
  }
}
export type Mission = ReturnType<typeof mission>;
export const animals = [
  'Nutria|Igaraba',
  'Zorro|Azeria',
  'Búho|Hontza',
  'Liebre|Erbia',
  'Oso|Hartza',
];
const mailEn = ['Otter', 'Fox', 'Owl', 'Hare', 'Bear'];
export function clues(m: Extract<Mission, { kind: 'mail' }>, lang: Language) {
  const loc = (s: string) => tr(s, m.english ? 'es' : m.basque ? 'eu' : lang);
  const animal = (j: number) => (m.english ? mailEn[m.answer[j]] : loc(animals[m.answer[j]]));
  const line = (i: number, j: number) =>
    m.english
      ? animal(i) + ' lives just ' + (i < j ? 'left' : 'right') + ' of ' + animal(j) + '.'
      : loc(
          animal(i) +
            ' vive justo a la ' +
            (i < j ? 'izquierda' : 'derecha') +
            ' de ' +
            animal(j) +
            '.|' +
            animal(i) +
            ' ' +
            animal(j) +
            'ren ' +
            (i < j ? 'ezkerrean' : 'eskuinean') +
            ' bizi da, ondoan.',
        );
  const edge = m.english
    ? animal(m.left) + ' lives at the ' + (m.left === 0 ? 'left' : 'right') + ' end.'
    : loc(
        animal(m.left) +
          ' vive en el extremo ' +
          (m.left === 0 ? 'izquierdo' : 'derecho') +
          '.|' +
          animal(m.left) +
          ' ' +
          (m.left === 0 ? 'ezkerreko' : 'eskuineko') +
          ' muturrean bizi da.',
      );
  const d = m.left === 0 ? 1 : -1;
  const links = range(m.houses - 2).map((j) => line(m.right - j * d, m.right - (j + 1) * d));
  return [links[0], edge, ...links.slice(1).reverse()];
}

export function initialBoard(m: Mission) {
  switch (m.kind) {
    case 'birds':
      return m.bins.map(() => 0);
    case 'crane':
      return [1];
    case 'mail':
      return range(m.houses).map(() => -1);
    default:
      return [];
  }
}
export function instruction(m: Mission) {
  switch (m.kind) {
    case 'sail':
      return (
        'Recoge todas las cartas y llega al faro. Programa hasta ' +
        m.limit +
        ' bloques. Cada flecha puede repetirse.|Bildu gutun guztiak eta iritsi itsasargira. Programatu gehienez ' +
        m.limit +
        ' bloke. Gezi bakoitza errepika daiteke.'
      );
    case 'garden':
      return (
        'Planta ' +
        m.area +
        ' parcelas unidas por lados con ' +
        m.edge +
        ' tramos de valla en total.|Landatu ' +
        m.area +
        ' lursail aldeetatik lotuta, guztira ' +
        m.edge +
        ' hesi zatirekin.'
      );
    case 'glass':
      return m.slide
        ? 'Copia el dibujo tres casillas a la derecha sin girarlo.|Kopiatu irudia hiru lauki eskuinera biratu gabe.'
        : 'Completa el reflejo al otro lado de la línea dorada.|Osatu isla urrezko lerroaren beste aldean.';
    case 'shop':
      return m.minimal
        ? 'Devuelve el cambio exacto con el menor número de monedas.|Eman kanbio zehatza ahalik eta txanpon gutxienekin.'
        : 'Devuelve el cambio exacto. Toca una moneda de la bandeja para retirarla.|Eman kanbio zehatza. Ukitu erretiluko txanpona kentzeko.';
    case 'bridge':
      return (
        'Construye un muelle que llegue justo hasta la boya. Usa piezas de 1/' +
        m.parts +
        '.|Eraiki buiaraino zehazki iristen den kaia. Erabili 1/' +
        m.parts +
        ' neurriko piezak.'
      );
    case 'crane':
      return 'Cada caja pesa lo mismo. Ajusta los kilos por caja hasta equilibrar la carga.|Kutxa bakoitzak pisu bera du. Egokitu kutxa bakoitzaren kiloak zama orekatu arte.';
    case 'birds':
      return (
        'Construye el gráfico del censo. Cada dibujo representa ' +
        m.amount +
        (m.amount === 1 ? ' ave.' : ' aves.') +
        '|Osatu erroldaren grafikoa. Irudi bakoitzak ' +
        m.amount +
        ' hegazti adierazten du.'
      );
    case 'mail':
      return 'Asigna una casa a cada animal. Selecciona un animal y después su casa.|Eman etxe bat animalia bakoitzari. Hautatu animalia eta gero etxea.';
  }
}
export function hint(m: Mission) {
  switch (m.kind) {
    case 'sail':
      return 'Traza primero el camino con el dedo. Para varios pasos seguidos elige cuántos y después la flecha.|Marraztu bidea hatzarekin. Urrats jarraituetarako aukeratu kopurua eta gero gezia.';
    case 'garden':
      return 'Un cuadrado suelto tiene cuatro lados. Si comparte uno con otro, se ahorran dos tramos de valla.|Lauki solte batek lau alde ditu. Beste batekin alde bat partekatuz gero, bi hesi zati aurrezten dira.';
    case 'glass':
      return m.slide
        ? 'Conserva el orden de cada fila de izquierda a derecha.|Gorde ilara bakoitzaren ordena ezkerretik eskuinera.'
        : 'Empieza junto al eje. Cuenta los huecos desde el centro, no desde el borde izquierdo.|Hasi ardatzean. Zenbatu hutsuneak erditik, ez ezkerretik.';
    case 'shop':
      return (
        'Calcula en céntimos. Resta ' +
        m.price +
        ' a ' +
        m.paid +
        ' y empieza con la mayor moneda que quepa.|Kalkulatu zentimotan. Egin ' +
        m.paid +
        ' − ' +
        m.price +
        ' eta hasi erabil daitekeen txanpon handienarekin.'
      );
    case 'bridge':
      return (
        'Mira la longitud, no solo el número de piezas. Divide la barra inferior en ' +
        m.bottom +
        ' grupos iguales si puedes.|Begiratu luzerari, ez bakarrik pieza kopuruari. Banatu beheko barra ' +
        m.bottom +
        ' talde berdinetan ahal baduzu.'
      );
    case 'crane':
      return (
        'Aparta primero los ' +
        m.ballast +
        ' kg sueltos del total. Reparte el resto entre las cajas.|Kendu lehenik ' +
        m.ballast +
        ' kilo solteak guztizkotik. Banatu gainerakoa kutxen artean.'
      );
    case 'birds':
      return (
        'Toca cada ave para marcarla al contar. Multiplica las marcas de cada tipo por ' +
        m.amount +
        '.|Ukitu hegazti bakoitza zenbatzean markatzeko. Biderkatu mota bakoitzeko markak ' +
        m.amount +
        ' zenbakiaz.'
      );
    case 'mail':
      return 'Busca primero la pista del extremo. Just left of significa justo a la izquierda. Right indica la derecha.|Bilatu lehenik muturreko pista. Just left of esapideak ondoan ezkerrean esan nahi du. Right eskuina da.';
  }
}
// An empty diagnosis means the construction satisfies the full task.
export function diagnose(m: Mission, x: number[]) {
  switch (m.kind) {
    case 'sail': {
      const { error, at } = voyage(m, x);
      if (x.length > m.limit) return 'Agrupa las flechas.|Elkartu geziak.';
      if (error === 'edge')
        return (
          'El bloque ' +
          (at + 1) +
          ' sale del mapa. Acorta el recorrido.|' +
          (at + 1) +
          '. blokea mapatik atera da. Laburtu bidea.'
        );
      if (error === 'rock')
        return (
          'Roca en el bloque ' +
          (at + 1) +
          '. Gira antes.|Arroka ' +
          (at + 1) +
          '. blokean. Biratu lehenago.'
        );
      if (error === 'mail')
        return 'Queda correo por recoger. Pasa por cada sobre.|Posta falta da. Pasa gutun guztietatik.';
      if (error === 'port')
        return 'Ya tienes el correo. Termina en el faro.|Posta baduzu. Amaitu itsasargian.';
      return '';
    }
    case 'garden': {
      const { perimeter, connected } = beds(x, m.n);
      if (!connected)
        return 'Une las islas por un lado. Las esquinas no cuentan.|Elkartu uharteak alde batetik. Erpinek ez dute balio.';
      if (x.length !== m.area)
        return x.length < m.area
          ? 'Faltan parcelas. Cuenta las casillas plantadas.|Lursailak falta dira. Zenbatu landatutako laukiak.'
          : 'Sobran parcelas. Toca una para quitarla.|Lursail gehiegi. Ukitu bat kentzeko.';
      if (perimeter !== m.edge)
        return perimeter > m.edge
          ? 'Área correcta. Junta más lados para acortar la valla.|Azalera zuzena. Elkartu alde gehiago hesia laburtzeko.'
          : 'Área correcta. Mueve una parcela hacia fuera para alargar la valla.|Azalera zuzena. Mugitu lursail bat kanporantz hesia luzatzeko.';
      return '';
    }
    case 'glass': {
      const off = range(36).find((i) => m.target.includes(i) !== x.includes(i));
      if (off === undefined) return '';
      const row = Math.floor(off / 6) + 1;
      return (
        'Revisa la fila ' +
        row +
        ' desde arriba. ' +
        (x.includes(off) ? 'Sobra una pieza.' : 'Falta una pieza.') +
        '|Berrikusi goitik ' +
        row +
        '. ilara. ' +
        (x.includes(off) ? 'Pieza bat soberan.' : 'Pieza bat falta da.')
      );
    }
    case 'shop': {
      const diff = m.target - sum(x);
      if (diff)
        return diff > 0
          ? 'Faltan ' +
              diff +
              ' céntimos. Prueba otra moneda.|' +
              diff +
              ' zentimo falta dira. Probatu beste txanpon bat.'
          : 'Sobran ' +
              -diff +
              ' céntimos. Quita una moneda de la bandeja.|' +
              -diff +
              ' zentimo soberan. Kendu txanpon bat erretilutik.';
      return m.minimal && x.length !== m.limit
        ? 'El valor es exacto. Cambia varias pequeñas por una grande.|Balioa zuzena da. Trukatu txiki batzuk handi batekin.'
        : '';
    }
    case 'bridge': {
      const d = x.length * m.bottom - m.top * m.parts;
      return !d
        ? ''
        : d > 0
          ? 'Te pasaste de la boya. Retira un tablón.|Buia gainditu duzu. Kendu ohol bat.'
          : 'Todavía hay agua entre el muelle y la boya.|Oraindik ura dago kaiaren eta buiaren artean.';
    }
    case 'crane': {
      const diff = m.total - (x[0] * m.count + m.ballast);
      return !diff
        ? ''
        : diff > 0
          ? 'Faltan ' +
            diff +
            ' kg en total. Repártelos entre las cajas.|Guztira ' +
            diff +
            ' kg falta dira. Banatu kutxetan.'
          : 'Sobran ' +
            -diff +
            ' kg entre todas las cajas.|Kutxa guztien artean ' +
            -diff +
            ' kg soberan daude.';
    }
    case 'birds': {
      const j = m.bins.findIndex((v, i) => v !== x[i]);
      return j < 0
        ? ''
        : 'Mira la barra ' +
            (j + 1) +
            '. ' +
            (x[j] < m.bins[j] ? 'Está baja.' : 'Está alta.') +
            '|Begiratu ' +
            (j + 1) +
            '. barrari. ' +
            (x[j] < m.bins[j] ? 'Baxuegia da.' : 'Altuegia da.');
    }
    case 'mail': {
      if (x.includes(-1)) return 'Quedan casas vacías.|Etxe hutsak geratzen dira.';
      if (x[m.left] !== m.answer[m.left])
        return 'Revisa la segunda pista. El extremo es la última casa de ese lado.|Berrikusi bigarren pista. Muturra alde horretako azken etxea da.';
      const d = m.left === 0 ? 1 : -1;
      const j = range(m.houses - 2).find((n) => {
        const i = m.right - n * d;
        return x.indexOf(m.answer[i]) - x.indexOf(m.answer[i - d]) !== d;
      });
      if (j === undefined) return '';
      const clue = j === 0 ? 1 : m.houses - j;
      return (
        'Revisa la pista ' +
        clue +
        '. Las casas deben ser vecinas y estar en ese orden.|Berrikusi ' +
        clue +
        '. pista. Etxeek elkarren ondoan eta ordena horretan egon behar dute.'
      );
    }
  }
}
export function discovery(m: Mission, x: number[]) {
  switch (m.kind) {
    case 'sail':
      return (
        x.length +
        ' bloques → ' +
        sum(x.map(steps)) +
        ' pasos. ¿Qué tramo has repetido?|' +
        x.length +
        ' bloke → ' +
        sum(x.map(steps)) +
        ' pauso. Zer tarte errepikatu duzu?'
      );
    case 'glass':
      return m.slide
        ? 'Cada pieza avanzó tres columnas sin cambiar de fila.|Pieza bakoitzak hiru zutabe egin ditu ilaraz aldatu gabe.'
        : 'Cada pareja está a la misma distancia del eje.|Bikote bakoitza ardatzetik distantzia berera dago.';
    case 'garden':
      return (
        'Área ' +
        m.area +
        ' · Perímetro ' +
        m.edge +
        '. ¿Qué otra forma serviría?|Azalera ' +
        m.area +
        ' · Perimetroa ' +
        m.edge +
        '. Zer beste formak balioko luke?'
      );
    case 'crane':
      return '(' + m.total + ' − ' + m.ballast + ') ÷ ' + m.count + ' = ' + x[0] + ' kg';
    case 'shop':
      return money(m.price) + ' + ' + money(sum(x)) + ' = ' + money(m.paid);
    case 'bridge':
      return (
        m.top +
        '/' +
        m.bottom +
        ' = ' +
        x.length +
        '/' +
        m.parts +
        '. Distintas piezas, misma longitud.|' +
        m.top +
        '/' +
        m.bottom +
        ' = ' +
        x.length +
        '/' +
        m.parts +
        '. Pieza desberdinak, luzera bera.'
      );
    case 'birds':
      return (
        m.flock.length +
        ' × ' +
        m.amount +
        ' = ' +
        sum(m.bins) +
        ' aves. ¿Qué barra es la más alta?|' +
        m.flock.length +
        ' × ' +
        m.amount +
        ' = ' +
        sum(m.bins) +
        ' hegazti. Zein da barrarik altuena?'
      );
    case 'mail':
      return 'Cada pista encaja. Explica cuál te permitió empezar.|Pista guztiak bat datoz. Azaldu zeinek lagundu dizun hasten.';
  }
}
