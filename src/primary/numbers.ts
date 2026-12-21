// Eight cases per mathematical investigation. All expected answers are whole numbers.
// The worked route is separate from the prompt, so a learner can try before revealing it.
export const variants = 8;
export function problem(slug: string, index: number) {
  const a = 2 + index,
    b = [3, 6, 4, 8, 7, 5, 9, 10][index],
    c = 10 + a;
  const pair = (es: string, eu: string, data?: string | number) => {
    const suffix = data === undefined ? '' : ' · ' + data;
    return es + suffix + '|' + eu + suffix;
  };
  const solve = (prompt: string, answer: number, work: string) => ({ prompt, answer, work });
  const product = (a: number, b: number) => a + ' × ' + b;
  const plus = (a: number, b: number) => a + ' + ' + b;
  const minus = (a: number, b: number) => a + ' − ' + b;
  const div = (a: number, b: number) => a + ' ÷ ' + b;
  switch (slug) {
    case 'places': {
      const n = a * 100 + (b % 10) * 10 + 1;
      return solve(
        pair(
          '¿Cuánto vale la cifra de las centenas en ' + n + '?',
          n + ' zenbakian zenbat balio du ehunekoen zifrak?',
        ),
        a * 100,
        product(a, 100),
      );
    }
    case 'linea': {
      const start = a * 100;
      return solve(
        pair(
          'Cuatro saltos iguales de ' +
            start +
            ' a ' +
            (start + 4 * c) +
            '. ¿Cuánto mide cada salto?',
          'Lau jauzi berdin ' +
            start +
            ' eta ' +
            (start + 4 * c) +
            ' artean. Zenbat neurtzen du bakoitzak?',
        ),
        c,
        '(' + minus(start + 4 * c, start) + ') ÷ 4',
      );
    }
    case 'market':
      return solve(
        pair(
          'Pagas ' + (a * b + 7) + ' € con 100 €. ¿Cuántos euros te devuelven?',
          a * b + 7 + ' € ordaindu dituzu 100 € emanda. Zenbat euro itzuliko dizkizute?',
        ),
        93 - a * b,
        minus(100, a * b + 7),
      );
    case 'canje':
      return solve(
        minus(a * 100, b * 10 - 1) + ' = □',
        a * 100 - b * 10 + 1,
        minus(a * 100, b * 10) + ' + 1',
      );
    case 'monedas':
      return solve(
        pair(
          a + ' € y ' + b + ' monedas de 5 c. ¿Cuántos céntimos en total?',
          a + ' € eta 5 zentimoko ' + b + ' txanpon. Zenbat zentimo guztira?',
        ),
        a * 100 + b * 5,
        product(a, 100) + ' + ' + product(b, 5),
      );
    case 'patron':
      return solve(
        [a, a + b, a + 2 * b, a + 3 * b, '□'].join(' → '),
        a + 4 * b,
        plus(a + 3 * b, b),
      );
    case 'rows':
      return solve(
        pair(
          a + ' filas de ' + b + ' sillas. ¿Cuántas sillas?',
          b + ' aulkiko ' + a + ' ilara. Zenbat aulki?',
        ),
        a * b,
        product(a, b),
      );
    case 'tablas':
      return solve(product(a, 8) + ' = □', 8 * a, product(a, 4) + ' × 2');
    case 'share':
      return solve(
        pair(
          'Reparte ' + a * b + ' fresas por igual en ' + b + ' platos. ¿Cuántas en cada uno?',
          'Banatu ' + a * b + ' marrubi berdin ' + b + ' plateretan. Zenbat bakoitzean?',
        ),
        a,
        div(a * b, b),
      );
    case 'resto':
      return solve(
        pair(
          a * b + 1 + ' viajeros. Caben ' + b + ' por coche. ¿Cuántos coches como mínimo?',
          a * b + 1 + ' bidaiari. Auto bakoitzean ' + b + ' sartzen dira. Zenbat auto gutxienez?',
        ),
        a + 1,
        product(a, b) + ' + 1 = ' + (a * b + 1) + ' → ' + a + ' + 1',
      );
    case 'parts':
      return solve(
        pair(
          'Pintas dos de ' + (a + 1) + ' partes iguales. ¿Cuántas quedan sin pintar?',
          a + 1 + ' zati berdinetatik bi margotu dituzu. Zenbat geratu dira margotu gabe?',
        ),
        a - 1,
        minus(a + 1, 2),
      );
    case 'medir':
      return solve(
        pair(
          'La cinta empieza en ' + a + ' cm y termina en ' + (a + b) + ' cm. ¿Cuántos mm mide?',
          'Zinta ' + a + ' cm-tik ' + (a + b) + ' cm-ra doa. Zenbat mm neurtzen du?',
        ),
        10 * b,
        '(' + minus(a + b, a) + ') × 10',
      );
    case 'time':
    case 'duration': {
      const fourth = slug === 'duration',
        end = a * 3,
        start = 60 - b * 2;
      return solve(
        pair(
          'Minutos de viaje',
          'Bidaiaren minutuak',
          '9:' + start + ' → ' + (fourth ? 11 : 10) + ':' + String(end).padStart(2, '0'),
        ),
        2 * b + end + (fourth ? 60 : 0),
        minus(60, start) + (fourth ? ' + 60' : '') + ' + ' + end,
      );
    }
    case 'shapes':
      return solve(
        pair(
          'Valla de un rectángulo de ' + a + ' m por ' + b + ' m. ¿Cuántos metros?',
          a + ' m × ' + b + ' m laukizuzenaren hesia. Zenbat metro?',
        ),
        2 * (a + b),
        '2 × (' + plus(a, b) + ')',
      );
    case 'mirar':
      return solve(
        pair(
          a + ' cuartos de vuelta. ¿Cuántos grados recorres?',
          a + ' bira laurden. Zenbat gradu egin dituzu?',
        ),
        a * 90,
        product(a, 90),
      );
    case 'mirror':
      return solve(
        pair(
          'Un punto está a ' + a + ' cm del espejo. ¿Cuántos cm lo separan de su reflejo?',
          'Puntua ispilutik ' + a + ' cm-ra dago. Zenbat cm daude puntutik islazko irudira?',
        ),
        a * 2,
        plus(a, a),
      );
    case 'conteo':
      return solve(
        pair(
          'Cada icono vale ' + a + ' votos. Hay ' + b + ' iconos. ¿Cuántos votos?',
          'Ikur bakoitzak ' + a + ' boto adierazten ditu. ' + b + ' ikur daude. Zenbat boto?',
        ),
        a * b,
        product(b, a),
      );
    case 'azar':
      return solve(
        pair(
          'Hay ' +
            a +
            ' bolas azules y ' +
            (a + b) +
            ' verdes. ¿Cuántas azules añadirías para igualar las opciones?',
          a +
            ' bola urdin eta ' +
            (a + b) +
            ' berde daude. Zenbat urdin gehitu aukerak berdintzeko?',
        ),
        b,
        minus(a + b, a),
      );
    case 'round': {
      const n = a * 1000 + b * 43,
        nearest = Math.round(n / 100) * 100;
      return solve(
        pair('Redondea a la centena más próxima', 'Biribildu hurbileneko ehunekora', n),
        nearest,
        Math.floor(n / 100) * 100 +
          ' < ' +
          n +
          ' < ' +
          Math.ceil(n / 100) * 100 +
          ' → ' +
          Math.abs(nearest - n) +
          ' < ' +
          (100 - Math.abs(nearest - n)) +
          ' → ' +
          nearest,
      );
    }
    case 'miles':
      return solve(
        pair('¿Cuántas decenas completas?', 'Zenbat hamarreko oso?', a * 1000 + b * 10 + 7),
        100 * a + b,
        div(a * 1000 + b * 10, 10),
      );
    case 'coach':
      return solve(
        pair(
          a + ' grupos de ' + c + ' y ' + b + ' docentes. ¿Cuántas personas viajan?',
          c + ' laguneko ' + a + ' talde eta ' + b + ' irakasle. Zenbat pertsona doaz?',
        ),
        a * c + b,
        product(a, c) + ' + ' + b,
      );
    case 'partir':
      return solve(
        product(20 + a, b) + ' = □',
        (20 + a) * b,
        product(20, b) + ' + ' + product(a, b),
      );
    case 'igual':
      return solve(
        b + ' × □ + ' + a + ' = ' + (b * c + a),
        c,
        '(' + minus(b * c + a, a) + ') ÷ ' + b,
      );
    case 'budget':
      return solve(
        pair(
          'Tienes ' +
            c +
            ' €. Reservas ' +
            (a - 1) +
            ' € y gastas ' +
            b +
            ' €. ¿Cuántos euros quedan libres?',
          c +
            ' € dituzu. ' +
            (a - 1) +
            ' € gorde eta ' +
            b +
            ' € gastatu dituzu. Zenbat euro libre?',
        ),
        11 - b,
        minus(c, a - 1) + ' − ' + b,
      );
    case 'quotient':
      return solve(
        pair(
          'Agrupa ' + (a * c + a - 1) + ' libros en lotes de ' + c + '. ¿Cuántos quedan sueltos?',
          'Bildu ' + (a * c + a - 1) + ' liburu ' + c + 'ko sortetan. Zenbat geratu dira solte?',
        ),
        a - 1,
        minus(a * c + a - 1, a * c) + '  (' + product(a, c) + ' = ' + a * c + ')',
      );
    case 'fractionline':
      return solve(
        pair(
          '¿Cuántos décimos faltan para completar la unidad?',
          'Zenbat hamarren falta dira unitatea osatzeko?',
          a + '/10',
        ),
        10 - a,
        minus(10, a),
      );
    case 'fractions':
      return solve(
        pair(
          'Reparte en partes iguales. ¿Cuánto corresponde a la fracción?',
          'Banatu zati berdinetan. Zenbat dagokio zatikiari?',
          a - 1 + '/' + a + ' × ' + a * b,
        ),
        (a - 1) * b,
        '(' + div(a * b, a) + ') × ' + (a - 1),
      );
    case 'units': {
      const mass = index % 2 === 0;
      return solve(
        a + (mass ? ' kg + ' : ' l + ') + b * 25 + (mass ? ' g = □ g' : ' ml = □ ml'),
        a * 1000 + b * 25,
        product(a, 1000) + ' + ' + b * 25,
      );
    }
    case 'cubes':
      return solve(
        pair(
          'Una caja de cubos tiene ' + a + ' capas de ' + b + ' × 3. ¿Cuántos cubos contiene?',
          'Kutxa batek ' + b + ' × 3 kuboko ' + a + ' geruza ditu. Zenbat kubo guztira?',
        ),
        a * b * 3,
        product(b, 3) + ' × ' + a,
      );
    case 'tiles':
      return solve(
        pair(
          'De un suelo de ' + a + ' por ' + c + ' baldosas se quitan ' + b + '. ¿Cuántas quedan?',
          a + ' × ' + c + ' lauzako zorutik ' + b + ' kendu dira. Zenbat geratu dira?',
        ),
        a * c - b,
        product(a, c) + ' − ' + b,
      );
    case 'traslado':
      return solve(
        pair(
          'Desde (' +
            a +
            ', 3) avanzas ' +
            b +
            ' al este y 2 al norte. ¿Cuál es la primera coordenada?',
          '(' + a + ', 3) puntutik ' + b + ' ekialdera eta 2 iparrera. Zein da lehen koordenatua?',
        ),
        a + b,
        plus(a, b),
      );
    case 'loops':
      return solve(
        pair(
          'Repite ' + a + ' veces [avanza ' + b + ', retrocede 2]. ¿Cuánto avanzas en total?',
          'Errepikatu ' +
            a +
            ' aldiz [aurrera ' +
            b +
            ', atzera 2]. Zenbat aurreratu duzu guztira?',
        ),
        a * (b - 2),
        a + ' × (' + minus(b, 2) + ')',
      );
    case 'mode':
      return solve(
        pair('Busca la moda', 'Bilatu moda', [a + 1, a, a + 3, a - 1, a, a + 1, a].join(', ')),
        a,
        [a, a, a].join(' · ') + ' → ' + a,
      );
    case 'data':
      return solve(
        pair(
          'En dos clases de ' +
            c +
            ' estudiantes hay ' +
            a +
            ' y ' +
            b +
            ' ciclistas. ¿Cuántos estudiantes no van en bici?',
          c +
            ' ikasleko bi gelatan ' +
            a +
            ' eta ' +
            b +
            ' txirrindulari daude. Zenbat ikasle ez doaz bizikletaz?',
        ),
        2 * c - a - b,
        product(2, c) + ' − (' + plus(a, b) + ')',
      );
    case 'chips':
      return solve(
        pair(
          'Hay ' +
            2 * a +
            ' soles y ' +
            (3 * a + 1) +
            ' lunas. ¿Cuántas lunas hay que retirar para que sea justo?',
          2 * a +
            ' eguzki eta ' +
            (3 * a + 1) +
            ' ilargi daude. Zenbat ilargi kendu bidezkoa izateko?',
        ),
        a + 1,
        minus(3 * a + 1, 2 * a),
      );
    default:
      throw Error('Missing number challenge for ' + slug);
  }
}
