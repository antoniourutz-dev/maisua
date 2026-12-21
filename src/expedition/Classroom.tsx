import { useState } from 'react';
import { Printer } from 'lucide-react';
import { skills, concept, type Skill, type Grade } from './path';
import { discussion } from './support';
import { forms, sheet, tally, type Counts, type Form } from './sheets';
const empty: Counts = { assessed: '', alone: '', guided: '' };
type Translator = (s: string) => string;
export function Classroom({ grade, t }: { grade: Grade; t: Translator }) {
  const [form, setForm] = useState<Form>('A');
  const [mode, setMode] = useState<'worksheet' | 'solutions' | 'group'>('worksheet');
  const [values, set] = useState<Record<string, Counts>>({});
  const course = grade === 7 ? t('1.º ESO|DBH 1') : t(grade + '.º Primaria|LH ' + grade);
  const fields = [
    ['assessed', 'Evaluados|Ebaluatuak'],
    ['alone', 'Sin ayuda|Laguntzarik gabe'],
    ['guided', 'Con apoyo|Laguntzarekin'],
  ] as const;
  const group = mode === 'group';
  const key = mode === 'solutions';
  const title = group
    ? 'Seguimiento del grupo|Taldearen jarraipena'
    : key
      ? 'Soluciones y criterios|Ebazpenak eta irizpideak'
      : 'Ficha de aula|Gelako fitxa';
  function row(skill: Skill) {
    const id = skill + form,
      c = values[id] ?? empty,
      r = tally(c);
    const all = forms.map((f) => tally(values[skill + f] ?? empty));
    return (
      <>
        <div className="xp-tally">
          {fields.map(([field, label]) => (
            <label key={field}>
              {t(label)}
              <input
                className="field"
                inputMode="numeric"
                autoComplete="off"
                maxLength={3}
                aria-label={t(concept(grade, skill)) + ' · ' + t(label)}
                value={c[field]}
                onChange={(e) => {
                  const x = e.target.value;
                  if (/^\d{0,3}$/.test(x)) set((old) => ({ ...old, [id]: { ...c, [field]: x } }));
                }}
              />
            </label>
          ))}
        </div>
        <div role="status">
          {r.state === 'invalid' ? (
            <p className="xp-cue">
              {t(
                'Debe haber al menos una persona evaluada. La suma de los dos grupos no puede superar el total.|Gutxienez pertsona bat ebaluatu behar da. Bi taldeen baturak ezin du guztizkoa gainditu.',
              )}
            </p>
          ) : r.state === 'incomplete' ? (
            <p>
              {t(
                'Completa las tres casillas. Escribe 0 si corresponde.|Bete hiru laukiak. Idatzi 0 hala badagokio.',
              )}
            </p>
          ) : r.state === 'ok' ? (
            <p>
              {r.alone} {t('sin ayuda|laguntzarik gabe')} · {r.guided}{' '}
              {t('con apoyo|laguntzarekin')} · {r.pending} {t('pendientes|ebazteke')}
            </p>
          ) : null}
          <div className="xp-rates">
            {all.map((v, i) => (
              <div key={i}>
                {forms[i]} ·{' '}
                {v.state === 'ok' ? v.rate + ' % (' + v.alone + '/' + v.total + ')' : '—'}
                <div>
                  <span style={{ width: (v.state === 'ok' ? v.rate : 0) + '%' }} />
                </div>
              </div>
            ))}
          </div>
          {r.state === 'ok' && r.alone !== r.total && <p>{t(discussion[skill])}</p>}
        </div>
      </>
    );
  }
  return (
    <div className="xp-class">
      <div className="xp-box xp-config">
        <h2>{t('Material para el aula|Gelako materiala')}</h2>
        <p>
          {t(
            'Usa A antes de practicar, B al terminar y C una semana después. Mantén las mismas condiciones. Imprime cada ficha por separado.|Erabili A praktikatu aurretik, B amaitzean eta C astebete geroago. Mantendu baldintza berak. Inprimatu fitxa bakoitza bereizita.',
          )}
        </p>
        <div className="xp-flex">
          <label>
            {t('Modelo|Eredua')}{' '}
            <select
              className="field"
              value={form}
              onChange={(e) => setForm(e.target.value as Form)}
            >
              {forms.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
          <button
            className="secondary"
            aria-pressed={mode === 'worksheet'}
            onClick={() => setMode('worksheet')}
          >
            {t('Ficha|Fitxa')}
          </button>
          <button className="secondary" aria-pressed={key} onClick={() => setMode('solutions')}>
            {t('Soluciones|Ebazpenak')}
          </button>
          <button className="secondary" aria-pressed={group} onClick={() => setMode('group')}>
            {t('Grupo|Taldea')}
          </button>
          <button className="primary" onClick={() => window.print()}>
            <Printer />
            {t('Imprimir|Inprimatu')}
          </button>
        </div>
      </div>
      <div className="xp-box xp-sheet">
        <small>
          Maisua · {course} · {form}
        </small>
        <h1>{t(title)}</h1>
        {group ? (
          <p>
            {t(
              'Escribe solo recuentos, sin nombres. Se pierden al salir. Clasifica cada respuesta una vez. Los porcentajes muestran quién resuelve y justifica sin apoyo. Una raya indica que faltan datos.|Idatzi kopuruak soilik, izenik gabe. Irtetean galduko dira. Sailkatu erantzun bakoitza behin. Ehunekoek laguntzarik gabe ebatzi eta arrazoitu dutenen proportzioa erakusten dute. Marrak daturik ez dagoela esan nahi du.',
            )}
          </p>
        ) : key ? (
          <p>
            {t(
              'Sin ayuda si resuelve y justifica en el primer intento. Con apoyo si lo hace tras una pista o corrección. Pendiente si aún no puede justificarlo. Acepta estrategias y representaciones equivalentes.|Laguntzarik gabe, lehen saioan ebatzi eta arrazoitzen badu. Laguntzarekin, pista edo zuzenketa baten ondoren egiten badu. Ebazteke, oraindik ezin badu arrazoitu. Onartu estrategia eta irudikapen baliokideak.',
            )}
          </p>
        ) : (
          <p>
            {t(
              'Explica cada respuesta con palabras, dibujos u operaciones. Utiliza el reverso si necesitas más espacio.|Azaldu erantzun bakoitza hitzekin, marrazkiekin edo eragiketekin. Erabili atzealdea leku gehiago behar baduzu.',
            )}
          </p>
        )}
        {skills.map((s, i) => {
          const problem = sheet(grade, form, s);
          return (
            <section key={s} className="xp-item">
              <h3>
                {i + 1}. {t(concept(grade, s))}
              </h3>
              {group ? (
                row(s)
              ) : key ? (
                <>
                  <p>
                    <b>{t(problem.answer)}</b>
                  </p>
                  <p>{t(discussion[s])}</p>
                </>
              ) : (
                <>
                  <p>{t(problem.prompt)}</p>
                  <div className="xp-write" />
                </>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
