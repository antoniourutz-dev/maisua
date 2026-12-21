import type { Grade, Issue, Language, Skill, Stage } from './path';
export type Board = number[];
export const sum = (m: number[]) => m.reduce((v, n) => v + n, 0);
export const clock = (minutes: number) =>
  String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
export const signed = (n: number) => (n > 0 ? '+' + n : String(n));
export type Task = {
  grade: Grade;
  skill: Skill;
  stage: Stage;
  prompt: string;
  label: string;
  initial: Board;
  solution: Board;
  a: number;
  b: number;
  c: number;
  min: number;
  max: number;
  step: number;
  check: (board: Board) => Issue | undefined;
  hints: [string, string];
  explain: (board: Board) => string;
  why: string;
  options: string[];
  correct: number;
};
export function createTask(
  grade: Grade,
  skill: Skill,
  round: number,
  stage: Stage,
  language: Language,
): Task {
  const t = (es: string, eu: string) => (language === 'es' ? es : eu);
  const recall = stage === 'recall',
    easy = stage === 'bridge',
    changed = stage === 'transfer' || stage === 'recall' || (stage === 'extra' && round % 2 === 1);
  const eso = grade === 7,
    third = grade === 3;
  const n = round + grade * 3;
  const base = { grade, skill, stage, min: 0, max: 100, step: 1, initial: [0] };
  const reason = (why: string, right: string, wrong: string, alsoWrong: string) => {
    const correct = (Math.floor(n / 3) + round * 2 + skill.length) % 3;
    const options = round % 2 ? [wrong, alsoWrong] : [alsoWrong, wrong];
    options.splice(correct, 0, right);
    return { why, options, correct };
  };
  switch (skill) {
    case 'line': {
      const a = eso
        ? (n % 2 === 0 ? -1 : 1) * (1 + (n % 5))
        : third
          ? 120 + ((n * 17) % 650)
          : 1500 + ((n * 113) % 6000);
      const b = eso ? 5 : third ? 10 : 100,
        c = eso ? 2 : third ? 1 : 10;
      const sign = eso ? (a < 0 ? 1 : -1) : changed ? -1 : 1;
      const big = easy ? 1 : eso ? 2 : 1 + (n % 3),
        small = easy ? 1 : 1 + (n % 2);
      const offset = sign * (big * b + (easy || n % 4 < 2 ? 1 : -1) * small * c);
      const goal = a + offset;
      // Find a shortest combination, including routes that deliberately overshoot.
      let solution: Board = [];
      for (let i = -6; i <= 6; i++) {
        const j = (offset - b * i) / c;
        if (!Number.isInteger(j) || Math.abs(i) + Math.abs(j) > 6) continue;
        const route = [
          ...Array(Math.abs(i)).fill(Math.sign(i) * b),
          ...Array(Math.abs(j)).fill(Math.sign(j) * c),
        ];
        if (!solution.length || route.length < solution.length) solution = route;
      }
      const max = solution.length;
      const route = t(
        'Lleva el globo de la marca ' + a + ' a la ' + goal + '.',
        'Eraman globoa ' + a + ' markatik ' + goal + ' markara.',
      );
      const cargo = t(
        'El marcador del puerto indica ' + a + '. Ajusta la carga hasta que marque ' + goal + '.',
        'Portuko markagailuak ' + a + ' adierazten du. Egokitu zama ' + goal + ' adierazi arte.',
      );
      return {
        ...base,
        a,
        b,
        c,
        initial: [],
        solution,
        max,
        label: t('Posición', 'Kokapena'),
        prompt:
          (recall
            ? t(
                'El robot está en la marca ' + a + '. Guíalo hasta ' + goal + '.',
                'Robota ' + a + ' markan dago. Gidatu ' + goal + ' markaraino.',
              )
            : changed
              ? cargo
              : route) + t(' Tienes ' + max + ' saltos.', ' ' + max + ' jauzi dituzu.'),
        check: (m) =>
          m.length > max
            ? 'limit'
            : a + sum(m) === goal
              ? undefined
              : m.length === max
                ? 'limit'
                : 'direction',
        hints: [
          t(
            'Compara el destino con tu posición. Avanzar suma y retroceder resta.',
            'Konparatu helmuga eta zure kokapena. Aurrera egitea batzea da eta atzera egitea kentzea.',
          ),
          t(
            'El cambio total es ' +
              signed(offset) +
              '. Prueba a empezar con ' +
              signed(solution[0]) +
              '. Puedes pasarte y volver.',
            'Aldaketa osoa ' +
              signed(offset) +
              ' da. Hasi ' +
              signed(solution[0]) +
              ' jauziarekin. Aurrera gehiegi egin eta itzul zaitezke.',
          ),
        ],
        explain: (m) =>
          a +
          ' ' +
          m.map(signed).join(' ') +
          ' = ' +
          (a + sum(m)) +
          '. ' +
          t(
            'Importa la suma de los saltos, aunque cambies su orden.',
            'Jauzien batura da gakoa, ordena aldatuta ere.',
          ),
        ...reason(
          t(
            'Si inviertes cada salto y vuelves por el mismo camino, ¿cuál es el cambio total de vuelta?',
            'Jauzi bakoitza alderantzikatu eta bide beretik itzuliz gero, zein da itzulerako aldaketa osoa?',
          ),
          signed(-offset),
          signed(offset),
          '0',
        ),
      };
    }
    case 'share': {
      const b = easy
        ? 2
        : eso
          ? [4, 5, 8, 10][n % 4]
          : third
            ? [2, 3, 4][n % 3]
            : [3, 4, 5, 6, 8][n % 5];
      const c = third || easy ? 1 : 1 + ((n + 1) % (b - 1));
      const unit = easy ? 3 : 2 + (n % 5);
      const a = b * unit;
      const part = eso
        ? ((c * 100) / b).toLocaleString('es-ES', { maximumFractionDigits: 2 }) + ' %'
        : c + '/' + b;
      const wanted = (changed ? b - c : c) * unit;
      const prompt = recall
        ? t(
            'En un cine de ' +
              a +
              ' plazas se ha reservado ' +
              part +
              ' del aforo. Señala las plazas libres.',
            'Zinema bateko ' +
              a +
              ' tokietatik ' +
              part +
              ' erreserbatu dute. Adierazi toki libreak.',
          )
        : changed
          ? t(
              'Hay ' +
                a +
                ' plazas en el barco. Se ha reservado ' +
                part +
                ' del total. Marca las plazas libres.',
              'Itsasontziak ' +
                a +
                ' toki ditu. Guztizkoaren ' +
                part +
                ' erreserbatu dute. Markatu libre dauden tokiak.',
            )
          : t(
              'De ' +
                a +
                ' plantas del vivero, ' +
                part +
                ' del total irá al bosque. Marca las que van al bosque.',
              'Mintegiko ' +
                a +
                ' landareetatik guztizkoaren ' +
                part +
                ' basora eramango dute. Markatu basora doazenak.',
            );
      const factor = changed ? b - c : c;
      return {
        ...base,
        a,
        b,
        c,
        max: a,
        solution: [wanted],
        prompt,
        label: changed ? t('Libres', 'Libre') : t('Al bosque', 'Basora'),
        check: ([x]) =>
          x === wanted ? undefined : changed && x === unit * c ? 'complement' : 'unit',
        hints: [
          t(
            'Reparte el total en ' +
              b +
              ' grupos iguales. ' +
              part +
              ' equivale a tomar ' +
              c +
              ' de esos grupos.',
            'Banatu guztizkoa ' +
              b +
              ' multzo berdinetan. ' +
              part +
              ' hartzea multzo horietatik ' +
              c +
              ' hartzea da.',
          ),
          t(
            'Cada grupo tiene ' + unit + '. Te interesan ' + factor + ' grupos.',
            'Multzo bakoitzean ' + unit + ' daude. ' + factor + ' multzo behar dituzu.',
          ),
        ],
        explain: () =>
          a +
          ' ÷ ' +
          b +
          ' = ' +
          unit +
          ' · ' +
          factor +
          ' × ' +
          unit +
          ' = ' +
          wanted +
          '. ' +
          (changed
            ? t(
                'Descuenta las reservas para hallar las plazas libres.',
                'Kendu erreserbak toki libreak kalkulatzeko.',
              )
            : t(
                'Cuenta grupos completos del mismo tamaño.',
                'Zenbatu neurri bereko multzo osoak.',
              )),
        ...reason(
          t(
            'Con el doble de elementos y la misma proporción, ¿cuántos marcarías?',
            'Elementu kopurua bikoiztuta eta proportzio berarekin, zenbat markatuko zenituzke?',
          ),
          String(wanted * 2),
          String(wanted),
          String(wanted * 2 + unit),
        ),
      };
    }
    case 'rail': {
      const interval = third ? 15 : 5;
      const a = 60 * (8 + (n % 8)) + (easy ? 0 : third ? 45 : 35 + (n % 5) * 5);
      const c = eso ? (n % 2 === 0 ? 60 : 120) : 0;
      const b = easy
        ? 30
        : third
          ? 30 + 15 * (n % 4)
          : eso
            ? 15 * (2 + (n % 6))
            : 35 + 5 * (n % 15);
      const start = changed ? a + b : a;
      const wanted = changed ? a : a + b;
      const duration = eso
        ? t(
            (b * c) / 60 + ' km a ' + c + ' km/h',
            (b * c) / 60 + ' km, ' + c + ' km/h-ko abiaduran',
          )
        : b + ' min';
      return {
        ...base,
        a,
        b,
        c,
        initial: [start],
        solution: [wanted],
        step: interval,
        min: 360,
        max: 1200,
        prompt: recall
          ? t(
              'El autobús llega a las ' +
                clock(start) +
                '. Trayecto sin paradas de ' +
                duration +
                '. Ajusta la hora de salida.',
              'Autobusa ' +
                clock(start) +
                '(e)tan iritsiko da. Ibilbidea geldialdirik gabe, ' +
                duration +
                '. Ezarri irteera-ordua.',
            )
          : changed
            ? t(
                'La carrera termina a las ' +
                  clock(start) +
                  '. Recorrido sin paradas de ' +
                  duration +
                  '. Ajusta la hora de salida.',
                'Lasterketa ' +
                  clock(start) +
                  '(e)tan amaitu da. Ibilbidea geldialdirik gabe, ' +
                  duration +
                  '. Ezarri irteera-ordua.',
              )
            : t(
                'El tren sale a las ' +
                  clock(start) +
                  '. Viaje sin paradas de ' +
                  duration +
                  '. Ajusta la hora de llegada.',
                'Trena ' +
                  clock(start) +
                  '(e)tan aterako da. Bidaia geldialdirik gabe, ' +
                  duration +
                  '. Ezarri iritsiera-ordua.',
              ),
        label: changed ? t('Salida', 'Irteera') : t('Llegada', 'Iritsiera'),
        check: ([x]) => (x === wanted ? undefined : x % 60 === wanted % 60 ? 'hour' : 'duration'),
        hints: [
          eso
            ? t(
                'Divide los kilómetros entre los que recorre en un minuto.',
                'Zatitu kilometroak minutuko egiten dituen kilometroen artean.',
              )
            : t(
                'Una vuelta del minutero son 60 minutos. Divide el viaje al pasar por una hora en punto.',
                'Minutu-orratzaren bira bat 60 minutu dira. Banatu bidaia ordu-orduan.',
              ),
          t(
            'Desde ' +
              clock(start) +
              (changed ? ' retrocede ' : ' avanza ') +
              b +
              ' minutos en bloques de 60 y después de ' +
              interval +
              '.',
            clock(start) +
              '(e)tatik ' +
              b +
              ' minutu egin ' +
              (changed ? 'atzera' : 'aurrera') +
              ', lehenik 60ko multzotan eta gero ' +
              interval +
              'ekoetan.',
          ),
        ],
        explain: () =>
          (eso ? (b * c) / 60 + ' ÷ ' + c / 60 + ' = ' + b + ' min. ' : '') +
          clock(a) +
          ' + ' +
          b +
          ' min = ' +
          clock(a + b) +
          '. ' +
          t('Una hora tiene 60 minutos.', 'Ordubetean 60 minutu daude.'),
        ...reason(
          t(
            'Si la actividad durase 15 minutos más y empezase a la misma hora, ¿cuándo terminaría?',
            'Irteera-ordu berean hasi eta 15 minutu gehiago iraunez gero, noiz amaituko litzateke?',
          ),
          clock(a + b + 15),
          clock(a + b - 15),
          clock(a + b + 60),
        ),
      };
    }
    case 'plot': {
      const a = easy ? 3 : 2 + (n % 5),
        b = easy ? 2 : 2 + (Math.floor(n / 3) % 5);
      const area = a * b,
        perimeter = 2 * (a + b),
        difference = Math.abs(a - b);
      const target = third
        ? t(
            'Usa ' + area + ' cuadrados en ' + b + ' filas.',
            'Erabili ' + area + ' karratu ' + b + ' lerrotan.',
          )
        : eso
          ? changed
            ? t(
                'El área mide ' + area + ' m² y un lado mide ' + difference + ' m más que el otro.',
                'Azalera ' +
                  area +
                  ' m² da eta alde bat bestea baino ' +
                  difference +
                  ' m luzeagoa da.',
              )
            : t(
                'Tienes ' +
                  perimeter +
                  ' m de valla para todo el borde. La diferencia entre los lados es de ' +
                  difference +
                  ' m.',
                'Ertz osorako ' +
                  perimeter +
                  ' m-ko hesia duzu. Aldeen arteko aldea ' +
                  difference +
                  ' m da.',
              )
          : t(
              'Cubre ' + area + ' m² con un borde de ' + perimeter + ' m.',
              'Bete ' + area + ' m² guztira ' + perimeter + ' m-ko ertzarekin.',
            );
      return {
        ...base,
        a,
        b,
        c: area,
        min: 1,
        max: 8,
        initial: [1, 1],
        solution: [a, b],
        prompt:
          (recall
            ? t('Construye la pista de baile. ', 'Eraiki dantzalekua. ')
            : changed
              ? t('Diseña el escenario. ', 'Diseinatu agertokia. ')
              : t('Cerca el huerto. ', 'Hesitu baratzea. ')) +
          target +
          t(' Cada cuadrado mide 1 m de lado.', 'Karratu bakoitzaren aldea 1 m da.'),
        label: t('Base × altura', 'Oinarria × altuera'),
        check: ([x, y]) =>
          third
            ? y !== b
              ? 'index'
              : x * y !== area
                ? 'area'
                : undefined
            : eso && !changed
              ? 2 * (x + y) !== perimeter
                ? 'edge'
                : Math.abs(x - y) !== difference
                  ? 'compare'
                  : undefined
              : x * y !== area
                ? 'area'
                : eso
                  ? Math.abs(x - y) === difference
                    ? undefined
                    : 'compare'
                  : 2 * (x + y) === perimeter
                    ? undefined
                    : 'edge',
        hints: [
          third
            ? t(
                'Haz primero las filas y añade la misma cantidad en cada una.',
                'Egin lehenengo lerroak eta gehitu kopuru bera bakoitzean.',
              )
            : t(
                'Multiplica los lados para el interior. Suma los cuatro para el borde.',
                'Biderkatu aldeak barrualdea kalkulatzeko. Batu laurak ertza kalkulatzeko.',
              ),
          eso && !changed
            ? t(
                'Dos lados vecinos suman ' +
                  (a + b) +
                  ' m. Separa esa suma en dos números cuya diferencia sea ' +
                  difference +
                  '.',
                'Elkarren ondoko bi alderen batura ' +
                  (a + b) +
                  ' m da. Bilatu ' +
                  difference +
                  '-ko aldea duten bi zenbaki, batura hori emateko.',
              )
            : t(
                'Prueba con ' +
                  b +
                  ' filas. Reparte los ' +
                  area +
                  ' cuadrados sin que sobre ninguno.',
                'Saiatu ' + b + ' lerrorekin. Banatu ' + area + ' karratuak soberakinik gabe.',
              ),
        ],
        explain: ([x, y]) =>
          x +
          ' × ' +
          y +
          ' = ' +
          x * y +
          ' m². ' +
          x +
          ' + ' +
          y +
          ' + ' +
          x +
          ' + ' +
          y +
          ' = ' +
          (x + y) * 2 +
          ' m. ' +
          t(
            'El giro conserva el área y el perímetro.',
            'Biraketak azalera eta perimetroa mantentzen ditu.',
          ),
        ...reason(
          third
            ? t(
                'En el modelo con ' + b + ' filas, ¿cuántas casillas añade una columna nueva?',
                'Lerro kopurua ' + b + ' bada, zenbat lauki gehitzen ditu zutabe berri batek?',
              )
            : t(
                'Si alargas solo la base 1 m, ¿cuánto aumenta el perímetro?',
                'Oinarria soilik 1 m luzatuz gero, zenbat handituko da perimetroa?',
              ),
          third ? String(b) : '2 m',
          third ? String(b + 1) : '1 m',
          third ? String(area) : '4 m',
        ),
      };
    }
    case 'pattern': {
      const a = easy ? 2 : 2 + (n % (third ? 3 : 5)),
        b = third ? 0 : 1 + (Math.floor(n / 2) % 3);
      const c = easy ? 4 : eso ? 9 + (n % 8) : 4 + (n % (third ? 3 : 5));
      const value = (i: number) => a * i + b;
      const inverse = changed && !third;
      const start = [1, 2, 3].map(value).join(' · ');
      const story = recall
        ? t(
            'Las tres primeras filas de una pantalla tienen estas luces. ',
            'Pantaila baten lehen hiru lerroetan argi hauek daude. ',
          )
        : changed
          ? t(
              'En el teatro, las tres primeras filas tienen estas luces. ',
              'Antzokian, lehen hiru lerroetan argi hauek daude. ',
            )
          : t(
              'El faro suma la misma cantidad de luces en cada señal. ',
              'Itsasargiak argi kopuru bera gehitzen du seinale bakoitzean. ',
            );
      const prompt =
        story +
        start +
        '. ' +
        (inverse
          ? t(
              'Si el aumento es constante, ¿en qué fila habrá ' + value(c) + ' luces?',
              'Hazkundea konstantea bada, zein lerrotan egongo dira ' + value(c) + ' argi?',
            )
          : changed
            ? t(
                'Añade las mismas luces en cada paso. ¿Cuántas hay en la fila ' + c + '?',
                'Gehitu argi kopuru bera urrats bakoitzean. Zenbat daude ' + c + '. lerroan?',
              )
            : t('Construye la señal ' + c + '.', 'Osatu ' + c + '. seinalea.'));
      const wanted = inverse ? c : value(c);
      const formula = a + ' × n' + (b ? ' + ' + b : '');
      return {
        ...base,
        a,
        b,
        c,
        max: inverse ? 20 : eso ? 105 : third ? 30 : 60,
        solution: [wanted],
        prompt,
        label: inverse ? t('Fila', 'Lerroa') : t('Luces', 'Argiak'),
        check: ([x]) => (x === wanted ? undefined : b && x === a * c ? 'constant' : 'index'),
        hints: [
          t(
            'Compara dos pasos consecutivos. ¿Qué cantidad se repite y qué parte queda fija?',
            'Konparatu ondoz ondoko bi urrats. Zer kopuru errepikatzen da eta zer geratzen da finko?',
          ),
          inverse
            ? t(
                'Quita las ' +
                  b +
                  ' luces fijas a ' +
                  value(c) +
                  ' y reparte el resto en grupos de ' +
                  a +
                  '.',
                'Kendu ' +
                  b +
                  ' argi finkoak ' +
                  value(c) +
                  ' argiei eta banatu gainerakoak ' +
                  a +
                  'ko multzotan.',
              )
            : t(
                'Haz ' + c + ' grupos de ' + a + ' y añade ' + b + ' luces fijas.',
                'Egin ' + a + 'ko ' + c + ' multzo eta gehitu ' + b + ' argi finko.',
              ),
        ],
        explain: () =>
          a +
          ' × ' +
          c +
          ' + ' +
          b +
          ' = ' +
          value(c) +
          '. ' +
          t(
            'Hay un grupo por paso y la parte fija se suma una vez.',
            'Urrats bakoitzeko multzo bat dago eta zati finkoa behin gehitzen da.',
          ),
        ...reason(
          eso
            ? t(
                '¿Qué regla da las luces del paso n?',
                'Zein arauk ematen du n urratseko argi kopurua?',
              )
            : t(
                'Si avanzas dos pasos, ¿cuántas luces se añaden en total?',
                'Bi urrats aurrera eginez gero, zenbat argi gehituko dira guztira?',
              ),
          eso ? formula : String(2 * a),
          eso ? b + ' × n + ' + (a + 1) : String(a),
          eso ? a + ' × (n + ' + (b + 1) + ')' : String(2 * a + 1),
        ),
      };
    }
    case 'wheel': {
      const a = easy ? 6 : eso ? [8, 10, 12, 16, 20][n % 5] : 6 + 2 * (n % 5);
      const b = eso ? ([8, 12, 16].includes(a) ? 4 : a === 6 ? 3 : 5) : 2;
      const c = eso ? 1 + (n % (b - 1)) : 1;
      const wanted = third
        ? a / 2 + (changed ? -1 : 1)
        : eso
          ? ((changed ? b - c : c) * a) / b
          : a / 2;
      const target = third
        ? changed
          ? t(
              'Haz que la estrella sea menos probable que el círculo. Deben aparecer ambos.',
              'Izarrak zirkuluak baino aukera txikiagoa izan behar du. Biak agertu behar dira.',
            )
          : t(
              'Haz que la estrella sea más probable que el círculo. Deben aparecer ambos.',
              'Izarrak zirkuluak baino aukera handiagoa izan behar du. Biak agertu behar dira.',
            )
        : eso
          ? t(
              'La probabilidad de sacar ' +
                (changed ? 'círculo' : 'estrella') +
                ' debe ser ' +
                c +
                '/' +
                b +
                '.',
              (changed ? 'Zirkulua' : 'Izarra') +
                ' ateratzeko probabilitatea ' +
                c +
                '/' +
                b +
                ' izan behar da.',
            )
          : changed
            ? t(
                'Debe haber tantas papeletas con círculo como con estrella.',
                'Zirkuludun txartelak eta izardunak kopuru berean egon behar dira.',
              )
            : t(
                'Haz que los dos símbolos tengan la misma probabilidad.',
                'Bi ikurrek probabilitate bera izan behar dute.',
              );
      return {
        ...base,
        a,
        b,
        c,
        max: a,
        solution: [wanted],
        prompt:
          (recall
            ? t(
                'Una bolsa con ' + a + ' fichas iguales salvo el símbolo. ',
                'Poltsa batean ikurra bakarrik desberdina duten ' + a + ' fitxa daude. ',
              )
            : changed
              ? t(
                  'Sorteo de ' + a + ' papeletas con la misma oportunidad. ',
                  'Zozketan aukera bereko ' + a + ' txartel daude. ',
                )
              : t(
                  'Ruleta de ' + a + ' sectores iguales. ',
                  'Tamaina bereko ' + a + ' atal ditu erruletak. ',
                )) + target,
        label: t('Estrellas', 'Izarrak'),
        check: ([x]) =>
          third
            ? x === 0 || x === a
              ? 'whole'
              : (changed ? x < a - x : x > a - x)
                ? undefined
                : 'compare'
            : x === wanted
              ? undefined
              : eso && changed && x === a - wanted
                ? 'complement'
                : 'compare',
        hints: [
          t(
            'Cada resultado elemental tiene la misma posibilidad. Compara los recuentos, aunque en diez sorteos salga otra cosa.',
            'Oinarrizko emaitza bakoitzak aukera bera du. Konparatu kopuruak, hamar zozketatan beste emaitza bat atera arren.',
          ),
          eso
            ? t(
                'Reparte ' +
                  a +
                  ' en ' +
                  b +
                  ' lotes. Reserva ' +
                  c +
                  ' lotes para el símbolo pedido.',
                'Banatu ' +
                  a +
                  ' guztira ' +
                  b +
                  ' multzotan. Gorde ' +
                  c +
                  ' multzo eskatutako ikurrerako.',
              )
            : t(
                'La mitad es ' + a / 2 + '. Parte de ahí y compara los dos símbolos.',
                'Erdia ' + a / 2 + ' da. Hasi hortik eta konparatu bi ikurrak.',
              ),
        ],
        explain: ([x]) =>
          '★ ' +
          x +
          ' / ' +
          a +
          ' · ● ' +
          (a - x) +
          ' / ' +
          a +
          '. ' +
          t(
            'Al repetir con devolución, las probabilidades se mantienen. Los resultados pueden variar.',
            'Txartela itzulita errepikatzean, probabilitateak mantentzen dira. Emaitzak alda daitezke.',
          ),
        ...reason(
          t(
            'Tras tres estrellas seguidas, sin cambiar nada y devolviendo cada papeleta, la probabilidad de estrella…',
            'Hiru izar jarraian atera ondoren, ezer aldatu gabe eta txartel bakoitza itzulita, izarraren probabilitatea…',
          ),
          t('Sigue igual', 'Berdina da'),
          t('Aumenta', 'Handitu da'),
          t('Disminuye', 'Txikitu da'),
        ),
      };
    }
  }
}
