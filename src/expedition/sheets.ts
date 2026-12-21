import type { Grade, Skill } from './path';
import { clock } from './tasks';
export const forms = ['A', 'B', 'C'] as const;
export type Form = (typeof forms)[number];

// These problems are separate from the playable tasks. Use one form per observation.
export function sheet(grade: Grade, form: Form, skill: Skill) {
  const i = forms.indexOf(form);
  const choose = <T>(a: T, b: T, c: T) => [a, b, c][i];
  const pair = (es: string, eu: string) => es + '|' + eu;
  const item = (prompt: string, answer: string) => ({ prompt, answer });
  const third = grade === 3,
    eso = grade === 7;
  switch (skill) {
    case 'line': {
      if (eso) {
        const low = choose(-7, -8, -6),
          rise = choose(12, 14, 10),
          fall = choose(9, 8, 7);
        return item(
          pair(
            'A primera hora hay ' +
              low +
              ' °C. La temperatura sube ' +
              rise +
              ' grados y luego baja ' +
              fall +
              '. ¿Qué temperatura marca ahora? Sitúa los tres valores en una recta.',
            'Goizean ' +
              low +
              ' °C daude. Tenperatura ' +
              rise +
              ' gradu igo eta gero ' +
              fall +
              ' jaitsi da. Zer tenperatura dago orain? Kokatu hiru balioak zuzen batean.',
          ),
          low + ' → ' + (low + rise) + ' → ' + (low + rise - fall) + ' °C',
        );
      }
      const start = third ? choose(286, 368, 479) : choose(2865, 3684, 4796);
      const gain = third ? choose(37, 44, 35) : choose(370, 440, 350);
      const loss = third ? choose(15, 26, 18) : choose(150, 260, 180);
      return item(
        pair(
          'La biblioteca tiene ' +
            start +
            ' libros. Recibe ' +
            gain +
            ' y presta ' +
            loss +
            '. ¿Cuántos quedan? Dibuja los dos cambios en una recta.',
          'Liburutegiak ' +
            start +
            ' liburu ditu. Beste ' +
            gain +
            ' jaso eta ' +
            loss +
            ' mailegatu ditu. Zenbat geratu dira? Marraztu bi aldaketak zuzen batean.',
        ),
        start + ' + ' + gain + ' − ' + loss + ' = ' + (start + gain - loss),
      );
    }
    case 'share': {
      const den = third ? choose(3, 4, 5) : eso ? choose(4, 5, 8) : choose(5, 4, 6);
      const num = third ? 1 : eso ? choose(3, 2, 3) : choose(2, 3, 5);
      const total = den * (eso ? choose(20, 30, 10) : choose(6, 7, 5));
      const portion = eso ? ((100 * num) / den).toLocaleString('es-ES') + ' %' : num + '/' + den;
      const used = (total * num) / den;
      return item(
        pair(
          'Hay ' +
            total +
            ' hojas de papel. Usamos ' +
            portion +
            ' del total en un mural. ¿Cuántas quedan sin usar? Representa la parte usada y la libre.',
          'Paperezko ' +
            total +
            ' orri ditugu. Guztizkoaren ' +
            portion +
            ' horma-irudi baterako erabili dugu. Zenbat geratu dira erabili gabe? Irudikatu bi zatiak.',
        ),
        total +
          ' × ' +
          num +
          '/' +
          den +
          ' = ' +
          used +
          ' · ' +
          total +
          ' − ' +
          used +
          ' = ' +
          (total - used),
      );
    }
    case 'rail': {
      const end = choose(675, 855, 1020);
      const minutes = third ? choose(45, 30, 75) : eso ? choose(90, 75, 105) : choose(85, 65, 95);
      const speed = choose(16, 12, 20);
      const km = (speed * minutes) / 60;
      const es = eso
        ? 'Recorro ' + km + ' km a ' + speed + ' km/h sin parar.'
        : 'El paseo dura ' + minutes + ' minutos.';
      const eu = eso
        ? km + ' km egin ditut ' + speed + ' km/h-ko abiaduran, gelditu gabe.'
        : 'Ibilaldiak ' + minutes + ' minutu iraun du.';
      return item(
        pair(
          es +
            ' Llego a las ' +
            clock(end) +
            '. ¿A qué hora salí? Señala el recorrido en una línea de tiempo.',
          eu +
            ' ' +
            clock(end) +
            '(e)tan heldu naiz. Zer ordutan atera naiz? Adierazi ibilbidea denbora-lerro batean.',
        ),
        (eso ? km + ' ÷ ' + speed + ' × 60 = ' + minutes + ' min · ' : '') +
          clock(end) +
          ' − ' +
          minutes +
          ' min = ' +
          clock(end - minutes),
      );
    }
    case 'plot': {
      const x = choose(6, 7, 8),
        y = choose(4, 5, 3);
      const edge = 2 * (x + y),
        area = x * y;
      if (third)
        return item(
          pair(
            'Un álbum tiene ' +
              area +
              ' fotos en ' +
              y +
              ' filas iguales. ¿Cuántas fotos caben en cada fila? Dibuja el reparto.',
            'Album batek ' +
              area +
              ' argazki ditu ' +
              y +
              ' lerro berdinetan. Zenbat argazki sartzen dira lerro bakoitzean? Marraztu banaketa.',
          ),
          area + ' ÷ ' + y + ' = ' + x,
        );
      return item(
        eso
          ? pair(
              'La pista rectangular mide ' +
                edge +
                ' m de perímetro. Su largo supera al ancho en ' +
                (x - y) +
                ' m. Dibuja un plano y calcula el área.',
              'Pista laukizuzenaren perimetroa ' +
                edge +
                ' m da. Luzera zabalera baino ' +
                (x - y) +
                ' m handiagoa da. Marraztu planoa eta kalkulatu azalera.',
            )
          : pair(
              'Una alfombra rectangular mide ' +
                x +
                ' m por ' +
                y +
                ' m. ¿Cuánta cinta necesita para el borde y qué superficie cubre? Dibuja las dos medidas.',
              'Alfonbra laukizuzenak ' +
                x +
                ' m bider ' +
                y +
                ' m neurtzen du. Zenbat zinta behar du ertzean eta zer azalera estaltzen du? Marraztu bi neurriak.',
            ),
        '2 × (' + x + ' + ' + y + ') = ' + edge + ' m · ' + x + ' × ' + y + ' = ' + area + ' m²',
      );
    }
    case 'pattern': {
      const a = choose(3, 4, 5),
        b = third ? 0 : choose(2, 1, 3),
        position = third ? 6 : eso ? 12 : 8;
      const sequence = [a + b, 2 * a + b, 3 * a + b].join(' · ');
      return item(
        pair(
          'Las figuras de palillos crecen siempre en la misma cantidad. Las tres primeras usan ' +
            sequence +
            ' palillos. Explica la regla y calcula cuántos usa la figura ' +
            position +
            '.',
          'Zotzezko irudiak beti kopuru berean hazten dira. Lehen hirurek ' +
            sequence +
            ' zotz dituzte. Azaldu araua eta kalkulatu ' +
            position +
            '. irudiaren zotz kopurua.',
        ),
        a + ' × ' + position + (b ? ' + ' + b : '') + ' = ' + (a * position + b),
      );
    }
    case 'wheel': {
      const white = choose(9, 11, 13),
        black = choose(5, 6, 7);
      if (eso) {
        const total = choose(24, 30, 32),
          red = choose(9, 12, 20);
        return item(
          pair(
            'Hay ' +
              red +
              ' canicas rojas entre ' +
              total +
              ' canicas iguales salvo el color. ¿Qué probabilidad hay de sacar una que no sea roja? ¿Cambia tras devolverla y mezclar? Justifica las dos respuestas.',
            'Kolorea izan ezik berdinak diren ' +
              total +
              ' kaniketatik ' +
              red +
              ' gorriak dira. Zer probabilitate dago gorria ez den bat ateratzeko? Aldatuko al da itzuli eta nahastu ondoren? Arrazoitu bi erantzunak.',
          ),
          total -
            red +
            '/' +
            total +
            ' · ' +
            pair('No cambia porque se repone.', 'Ez da aldatzen, kanika itzuli delako.'),
        );
      }
      return item(
        pair(
          'La bolsa guarda ' +
            white +
            ' fichas blancas y ' +
            black +
            ' negras del mismo tamaño. Al sacar una al azar, ' +
            (third
              ? '¿qué color es más probable? ¿Es seguro?'
              : '¿cuántas negras debes añadir para que los dos colores tengan la misma probabilidad?') +
            ' Explica tu elección.',
          'Poltsa batean tamaina bereko ' +
            white +
            ' fitxa zuri eta ' +
            black +
            ' beltz daude. Ausaz bat ateratzean, ' +
            (third
              ? 'zein kolorek du aukera handiagoa? Ziurra al da?'
              : 'zenbat beltz gehitu behar dira bi koloreek aukera bera izateko?') +
            ' Azaldu erantzuna.',
        ),
        third
          ? pair(
              'Blanco. Hay más blancas, pero quedan negras.',
              'Zuria. Zuri gehiago daude, baina beltzak ere badaude.',
            )
          : white + ' − ' + black + ' = ' + (white - black),
      );
    }
  }
}
export type Counts = { assessed: string; alone: string; guided: string };
export function tally(c: Counts) {
  if (Object.values(c).every((v) => v === '')) return { state: 'empty' } as const;
  if (![c.assessed, c.alone, c.guided].every((v) => /^\d{1,3}$/.test(v)))
    return { state: 'incomplete' } as const;
  const total = Number(c.assessed),
    alone = Number(c.alone),
    guided = Number(c.guided);
  if (!total || alone + guided > total) return { state: 'invalid' } as const;
  return {
    state: 'ok',
    total,
    alone,
    guided,
    pending: total - alone - guided,
    rate: Math.round((100 * alone) / total),
  } as const;
}
