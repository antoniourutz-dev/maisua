import type { Board, Task } from './tasks';
import { sum } from './tasks';

// The follow-up depends on the pupil's actual construction, including alternative valid solutions.
export function extension(q: Task, m: Board, t: (s: string) => string) {
  const { a, b, c, grade } = q,
    [x, y] = m;
  const recall = q.stage === 'recall';
  const build = (prompt: string, answer: number, formula: string, tip: string) => ({
    prompt: t(prompt),
    answer,
    formula: formula + ' = ' + answer,
    tip: t(tip),
  });
  switch (q.skill) {
    case 'line': {
      const goal = a + sum(m),
        d = recall ? b : c;
      const target = goal + (recall ? d : -d);
      return build(
        'Desde el destino hasta la marca ' +
          target +
          ', ¿qué distancia hay en unidades, sin contar el sentido?|Helmugatik ' +
          target +
          ' markara, zenbateko distantzia dago unitatetan, noranzkoa kontuan hartu gabe?',
        d,
        Math.max(goal, target) + ' − (' + Math.min(goal, target) + ')',
        'Resta la marca menor de la mayor.|Kendu marka txikiena handienari.',
      );
    }
    case 'share': {
      const k = recall ? 3 : 2;
      return build(
        'Si hubiera ' +
          a * k +
          ' plazas y se reservara la misma proporción, ¿cuántas quedarían libres?|' +
          a * k +
          ' toki egonda proportzio bera erreserbatuz gero, zenbat geratuko lirateke libre?',
        x * k,
        x + ' × ' + k,
        '¿Por cuánto se ha multiplicado el total? Usa el mismo factor para las plazas libres.|Zer zenbakiz biderkatu da guztizkoa? Erabili biderkatzaile bera toki libreetarako.',
      );
    }
    case 'rail': {
      const delay = recall ? 10 : 15;
      return build(
        'Si se añade una parada de ' +
          delay +
          ' minutos, ¿cuánto dura ahora el recorrido en minutos?|' +
          delay +
          ' minutuko geldialdi bat gehituz gero, zenbat minutu irauten du orain ibilbideak?',
        b + delay,
        b + ' + ' + delay,
        'Suma la parada a la duración, no a la hora del reloj.|Gehitu geldialdia iraupenari, ez erlojuko orduari.',
      );
    }
    case 'plot': {
      const width = x + (recall ? 2 : 1);
      return grade === 3
        ? build(
            'Si ahora hay ' +
              width +
              ' columnas con las mismas filas, ¿cuántos cuadrados necesitas en total?|Orain ' +
              width +
              ' zutabe badaude eta lerro kopurua mantentzen bada, zenbat karratu behar dira guztira?',
            width * y,
            width + ' × ' + y,
            'Mantén la altura y cambia solo la base.|Mantendu altuera eta aldatu oinarria soilik.',
          )
        : build(
            'Con la misma altura y una base nueva de ' +
              width +
              ' m, ¿cuántos metros mide ahora el borde completo?|Altuera berdinarekin eta ' +
              width +
              ' m-ko oinarri berriarekin, zenbat metro neurtzen du ertz osoak?',
            2 * (width + y),
            '2 × (' + width + ' + ' + y + ')',
            'Suma las cuatro longitudes nuevas.|Batu lau luzera berriak.',
          );
    }
    case 'pattern': {
      const term = c + (recall ? 3 : 2);
      return build(
        'Si la regla continúa, ¿cuántas luces tendrá la fila ' +
          term +
          '?|Arauak jarraituz gero, zenbat argi izango ditu ' +
          term +
          '. lerroak?',
        a * term + b,
        a + ' × ' + term + ' + ' + b,
        'Cada fila gana el mismo número de luces.|Lerro bakoitzak argi kopuru bera irabazten du.',
      );
    }
    case 'wheel': {
      const k = recall ? 3 : 2;
      return build(
        'Al hacer ' +
          k +
          ' copias de todo el reparto, ¿cuántos círculos hay entre las copias?|Banaketa osoaren ' +
          k +
          ' kopia eginda, zenbat zirkulu daude kopietan guztira?',
        (a - x) * k,
        '(' + a + ' − ' + x + ') × ' + k,
        'Separa los círculos de las estrellas antes de multiplicar.|Bereizi zirkuluak izarretatik biderkatu aurretik.',
      );
    }
  }
}
