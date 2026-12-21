import { useState } from 'react';
import { ArrowRight, Check, Lightbulb, PencilLine } from 'lucide-react';
import { type Area, type Language, type Lesson, tr } from './course';
import { problem, variants } from './numbers';

export type NumberTrack = { done: number; independent: number; helped?: boolean };
const blank: NumberTrack = { done: 0, independent: 0 };
export function NumberLab({
  lesson,
  lang,
  track = blank,
  save,
}: {
  lesson: Lesson;
  lang: Language;
  track?: NumberTrack;
  save: (track: NumberTrack) => void;
}) {
  const t = (s: string) => tr(s, lang);
  const [i, move] = useState(track.done % variants);
  const [input, write] = useState('');
  const [errors, miss] = useState(0);
  const [guided, guide] = useState(false);
  const [solved, solve] = useState(false);
  const q = problem(lesson.slug, i);
  const hint = () => {
    guide(true);
    if (track.done < variants) save({ ...track, helped: true });
  };
  return (
    <div className="lh-number">
      <small>
        <PencilLine />
        {t('Sin opciones|Aukerarik gabe')} · {i + 1}/{variants}
      </small>
      <h3>{t(q.prompt)}</h3>
      {!solved && (
        <form
          className="lh-row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!/^\d{1,5}$/.test(input)) return;
            if (Number(input) === q.answer) {
              solve(true);
              if (track.done < variants)
                save({
                  done: track.done + 1,
                  independent: track.independent + Number(!track.helped && !guided && !errors),
                });
            } else {
              miss((n) => n + 1);
              hint();
              write('');
            }
          }}
        >
          <input
            aria-label={t('Resultado numérico|Zenbakizko emaitza')}
            inputMode="numeric"
            autoComplete="off"
            maxLength={5}
            value={input}
            onChange={(e) => write(e.target.value.replace(/[^0-9]/g, ''))}
          />
          <button className="secondary" disabled={!input}>
            {t('Comprobar|Egiaztatu')}
          </button>
          {!guided && (
            <button type="button" className="link" onClick={hint}>
              <Lightbulb />
              {t('Ver estrategia|Estrategia ikusi')}
            </button>
          )}
        </form>
      )}
      <div role="status">
        {solved ? (
          <p className="lh-tip right">
            <b>
              {t('¡Lo tienes!|Lortu duzu!')} {q.answer}
            </b>
            <br />
            {t('Estrategia|Estrategia')} · {q.work}
          </p>
        ) : (
          guided && (
            <p className="lh-tip">
              {errors > 0 ? t('Revisa el cálculo. |Berrikusi kalkulua. ') : ''}
              {t('Prueba este camino|Probatu bide hau')}
              <br />
              <strong>{q.work}</strong>
              {errors >= 2 && (
                <>
                  <br />
                  {t('Resultado|Emaitza')} · {q.answer}
                </>
              )}
            </p>
          )
        )}
      </div>
      {solved && (
        <button
          className="secondary"
          onClick={() => {
            move((i + 1) % variants);
            solve(false);
            write('');
            miss(0);
            guide(false);
          }}
        >
          {t(
            i + 1 === variants
              ? 'Volver a entrenar|Berriz entrenatu'
              : 'Otro problema|Beste problema bat',
          )}{' '}
          <ArrowRight />
        </button>
      )}
      <span>
        {t('Resueltos|Ebatzita')} {track.done}/{variants} ·{' '}
        {t('A la primera sin ayuda|Lehenengoan laguntzarik gabe')} {track.independent}
      </span>
    </div>
  );
}

const writing = [
  'Mi texto tiene un destinatario y una intención claros.|Testuaren hartzailea eta asmoa argiak dira.',
  'He comprobado el orden, la puntuación y la concordancia al leerlo en voz alta.|Ordena, puntuazioa eta komunztadura egiaztatu ditut ozen irakurrita.',
  'Puedo explicar una mejora a partir de lo que ha entendido otra persona.|Besteak ulertutakotik abiatuta hobekuntza bat azal dezaket.',
];
const criteria: Record<Area, string[]> = {
  matematicas: [
    'He dibujado los datos o los he organizado en una tabla.|Datuak marraztu edo taula batean antolatu ditut.',
    'Explico por qué elegí esa estrategia y qué representa cada número.|Azaldu dut zergatik aukeratu dudan estrategia hori eta zer den zenbaki bakoitza.',
    'Compruebo las unidades y contrasto el resultado con una estimación u otro método.|Unitateak egiaztatu eta emaitza estimazio edo beste metodo batekin alderatu dut.',
  ],
  euskara: writing,
  lengua: writing,
  english: [
    'Se entiende mi mensaje y uso expresiones de la unidad.|Nire mezua ulertzen da eta unitateko esamoldeak erabili ditut.',
    'He escuchado el modelo y practicado el ritmo o la pronunciación.|Eredua entzun eta erritmoa edo ahoskera landu dut.',
    'Puedo explicar la idea principal en otra lengua.|Ideia nagusia beste hizkuntza batean azal dezaket.',
  ],
  'natur-zientziak': [
    'Distingo lo observado de lo que imagino.|Behatutakoa eta irudikatutakoa bereizi ditut.',
    'Apoyo mi explicación en un dato, una fuente identificada o una prueba.|Nire azalpena datu, iturri ezagun edo froga batean oinarritu dut.',
    'Indico qué falta saber y cómo podría averiguarlo.|Zer jakin falta den eta nola iker dezakedan adierazi dut.',
  ],
  plastica: [
    'Identifico la idea o emoción que quería comunicar.|Adierazi nahi nuen ideia edo emozioa identifikatu dut.',
    'He probado dos técnicas o variaciones y puedo comparar sus efectos.|Bi teknika edo aldaera probatu ditut eta eraginak konpara ditzaket.',
    'He cambiado un detalle tras escuchar una opinión respetuosa.|Xehetasun bat aldatu dut iritzi adeitsua entzun ondoren.',
  ],
  'educacion-fisica': [
    'He revisado el espacio y acordado una adaptación con mi docente.|Espazioa aztertu eta egokitzapen bat adostu dut irakaslearekin.',
    'He respetado las señales, los turnos y los límites de cada persona.|Seinaleak, txandak eta bakoitzaren mugak errespetatu ditut.',
    'Puedo mostrar qué cambió al ajustar un gesto o una regla.|Keinu edo arau bat moldatzean zer aldatu den erakuts dezaket.',
  ],
};
export function Rubric({
  lesson,
  lang,
  checks = [],
  save,
}: {
  lesson: Lesson;
  lang: Language;
  checks?: boolean[];
  save: (checks: boolean[]) => void;
}) {
  const t = (s: string) => tr(s, lang);
  return (
    <details className="lh-rubric">
      <summary>
        {t('Reviso mi trabajo|Nire lana berrikusi')} · {checks.filter(Boolean).length}/3
      </summary>
      {criteria[lesson.subject].map((line, i) => (
        <label className="lh-step" key={line}>
          <input
            type="checkbox"
            checked={!!checks[i]}
            onChange={(e) => {
              const next = [...checks];
              next[i] = e.target.checked;
              save(next);
            }}
          />
          {t(line)}
        </label>
      ))}
      <p className="fine">
        <Check />
        {t(
          'Autoevaluación. Enseña el trabajo a tu docente para recibir comentarios.|Autoebaluazioa. Erakutsi lana irakasleari iruzkinak jasotzeko.',
        )}
      </p>
    </details>
  );
}
