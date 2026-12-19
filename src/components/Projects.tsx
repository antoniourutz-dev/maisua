import { fromText } from '../utils/presentations';
import { Presentation } from 'lucide-react';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Download,
  Lightbulb,
  Printer,
} from 'lucide-react';
import { projects, terms, type Project } from '../data/projects';
import { lessonById, metaFor } from '../utils/learning';
import { exportText, useLearning } from './Learning';

export const imageFor = (p: Project) =>
  p.id === 'costa'
    ? metaFor('euskara').illustration
    : metaFor(lessonById.get(p.lessons[0])!.subject).illustration;

export function Projects({ id }: { id?: string }) {
  const { state, update, go, present, library, today, storageError } = useLearning();
  const [filter, setFilter] = useState('all');
  const [term, setTerm] = useState(0);
  const lang = state.language;
  const eu = lang === 'eu';
  const p = projects.find((x) => x.id === id);
  const tabs = (
    <div className="filters no-print" aria-label="Idioma del proyecto">
      {(['es', 'eu'] as const).map((l) => (
        <button key={l} aria-pressed={lang === l} onClick={() => update((s) => ({ ...s, language: l }))}>
          {l === 'eu' ? 'Euskara' : 'Castellano'}
        </button>
      ))}
    </div>
  );
  if (!p) {
    const plan = (term ? terms[term - 1] : terms.flat()).map((key) =>
      projects.find((p) => p.id === key)!,
    );
    const completed = plan.filter((p) => state.work[p.id]?.done).length;
    const visible = plan.filter(
      (x) => filter === 'all' || (filter === 'open' ? !state.work[x.id]?.done : state.work[x.id]?.done),
    );
    return (
      <div className="page" lang={lang}>
        <div className="section-title">
          <h1>{eu ? 'Proiektuak' : 'Proyectos'}</h1>
          {tabs}
        </div>
        <div className="panel stack">
          <div className="section-title">
            <h2>{eu ? 'Ikasturteko ibilbidea' : 'Ruta del curso'}</h2>
            <strong>
              {completed} / {plan.length} {eu ? 'amaituta' : 'terminados'}
            </strong>
          </div>
          <progress
            value={completed}
            max={plan.length}
            aria-label={eu ? 'Aurrerapena' : 'Progreso en proyectos'}
          />
          <p>
            {eu
              ? 'Proposatutako ordena zure ikastetxeko programara egokitu dezakezu.'
              : 'Es una propuesta de estudio. Puedes seguir el orden de tu centro y elegir los proyectos que encajen con tus materias.'}
          </p>
          <div className="filters">
            {[0, 1, 2, 3].map((i) => (
              <button key={i} aria-pressed={i === term} onClick={() => setTerm(i)}>
                {i
                  ? i + (eu ? '. hiruhilekoa' : '.º trimestre')
                  : eu
                    ? 'Ikasturte osoa'
                    : 'Curso completo'}
              </button>
            ))}
          </div>
        </div>
        <div className="filters">
          {[
            ['all', 'Todos', 'Guztiak'],
            ['open', 'Pendientes', 'Egiteko'],
            ['done', 'Terminados', 'Amaituta'],
          ].map(([key, es, basque]) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {eu ? basque : es}
            </button>
          ))}
        </div>
        {!visible.length && (
          <p>{eu ? 'Ez dago proiekturik hemen.' : 'No hay proyectos en este grupo.'}</p>
        )}
        <div className="cards projects">
          {visible.map((x) => (
            <button className="cover" key={x.id} onClick={() => go({ type: 'projects', id: x.id })}>
              <img alt="" loading="lazy" src={imageFor(x)} />
              <div>
                <small>
                  {state.work[x.id]?.done
                    ? eu
                      ? 'Amaituta'
                      : 'Terminado'
                    : state.work[x.id]?.text
                      ? eu
                        ? 'Hasita'
                        : 'En curso'
                      : x.minutes + ' min'}
                </small>
                <h2>{x[lang].title}</h2>
                <p>
                  {eu
                    ? [
                        ...new Set(
                          x.lessons.map((id) => metaFor(lessonById.get(id)!.subject).basqueName),
                        ),
                      ].join(' · ')
                    : x.tag}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }
  const brief = p[lang];
  const work = state.work[p.id] ?? { text: '', checks: [false, false, false], done: false };
  const save = (patch: Partial<typeof work>) =>
    update((s) => ({ ...s, work: { ...s.work, [p.id]: { ...work, done: false, ...patch } } }));
  const ready = !!work.text.trim() && work.checks.every(Boolean);
  const wordCount = work.text.trim().split(/\s+/).filter(Boolean).length;
  const fileTitle = brief.title.normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80).toLowerCase();
  return (
    <div className="page narrow" lang={lang}>
      <div className="section-title no-print">
        <button className="link" onClick={() => go({ type: 'projects' })}>
          <ArrowLeft />
          {eu ? 'Proiektuak' : 'Proyectos'}
        </button>
        {tabs}
      </div>
      <div className="panel stack">
        <small>
          <Clock3 />
          {p.minutes} min · {eu ? 'Proiektua' : p.tag}
        </small>
        <h1>{brief.title}</h1>
        <p>{brief.task}</p>
        <details className="tip no-print">
          <summary>
            <Lightbulb />
            {eu ? 'Pista bat' : 'Dame una pista'}
          </summary>
          <p>{brief.hint}</p>
        </details>
        <label className="no-print">
          {eu ? 'Nire erantzuna' : 'Mi propuesta'}
          <textarea
            rows={7}
            className="field mt-2"
            maxLength={8000}
            value={work.text}
            onChange={(e) => save({ text: e.target.value })}
            placeholder={
              eu
                ? 'Idatzi hemen. Ez sartu datu pertsonalik.'
                : 'Escribe aquí tu respuesta sin datos personales.'
            }
          />
        </label>
        <p className="hidden print:block whitespace-pre-wrap [overflow-wrap:anywhere]">{work.text}</p>
        <p className="fine no-print">
          {eu ? 'Nabigatzaile honetan gordetzen da.' : 'Se guarda en este navegador.'}
        </p>
        <div className="tool-line no-print">
          <button
            className="secondary"
            onClick={() => {
              const deck = fromText(
                brief.title,
                lessonById.get(p.lessons[0])!.subject,
                work.text,
                'project:' + p.id,
                eu,
              );
              deck.slides[0].notes = brief.task;
              deck.slides[1].notes = brief.criteria.join('\n');
              present(deck);
            }}
          >
            <Presentation />
            {eu ? 'Sortu aurkezpena' : 'Crear presentación'}
          </button>
          {library.decks
            .filter((d) => d.source === 'project:' + p.id)
            .map((d) => (
              <button
                key={d.id}
                className="link"
                onClick={() => go({ type: 'studio', tab: 'presentaciones', id: d.id })}
              >
                {eu ? 'Ireki' : 'Abrir'} · {d.title}
              </button>
            ))}
        </div>
        <h2>{eu ? 'Autoebaluazioa' : 'Revisa tu trabajo'}</h2>
        {brief.criteria.map((c, i) => (
          <label key={i} className="check">
            <input
              type="checkbox"
              checked={work.checks[i]}
              onChange={() => save({ checks: work.checks.map((v, j) => (i === j ? !v : v)) })}
            />
            {c}
          </label>
        ))}
        <details className="tip no-print">
          <summary>
            <BookOpen />
            {eu ? 'Konparatu ereduarekin' : 'Comparar con un ejemplo'}
          </summary>
          <p>{brief.model}</p>
        </details>
        {wordCount > 0 && wordCount < 40 && !work.done && (
          <p className="fine no-print">
            {eu
              ? 'Saiatu 40 hitz inguru idazten. Gehitu adibide bat edo azaldu zergatia. Laburragoa bada ere, amaitu dezakezu.'
              : 'Prueba a escribir unas 40 palabras. Añade un ejemplo o explica el porqué. Puedes finalizar aunque tu respuesta sea más corta.'}
          </p>
        )}
        <p role="status" className="no-print">
          {work.done && (storageError
            ? (eu ? 'Ezin izan da hemen gorde. Deskargatu kopia bat.' : 'No se pudo guardar aquí. Descarga una copia.')
            : (eu ? 'Hemen gordeta. Ez da zure ikastetxera bidali.' : 'Guardado aquí. No se ha enviado a tu centro.'))}
        </p>
        <div className="tool-line no-print">
          <button
            className="primary"
            disabled={!ready || work.done}
            onClick={() => save({ done: true })}
          >
            <CheckCircle2 />
            {work.done ? (eu ? 'Amaituta' : 'Terminado') : eu ? 'Amaitu' : 'Finalizar proyecto'}
          </button>
          <button
            className="link"
            onClick={() =>
              exportText(
                (fileTitle || p.id) + '-' + today,
                brief.title +
                  '\n\n' +
                  brief.task +
                  '\n\n' +
                  work.text +
                  '\n\n' +
                  brief.criteria.map((c, i) => (work.checks[i] ? '✓ ' : '○ ') + c).join('\n'),
              )
            }
          >
            <Download />
            {eu ? 'Deskargatu' : 'Descargar'}
          </button>
          <button className="link" onClick={() => window.print()}>
            <Printer />
            {eu ? 'Inprimatu' : 'Imprimir'}
          </button>
        </div>
        {!ready && (
          <p className="fine">
            {eu
              ? 'Amaitzeko, idatzi erantzuna eta egiaztatu hiru irizpideak.'
              : 'Para terminar, escribe tu propuesta y marca los tres criterios que has comprobado.'}
          </p>
        )}
      </div>
      <h2 className="no-print">{eu ? 'Lotutako ikasgaiak' : 'Lecciones de apoyo'}</h2>
      {p.lessons.map((key) => {
        const lesson = lessonById.get(key)!;
        return (
          <button key={key} className="no-print panel row-button" onClick={() => go(lesson.view)}>
            {lesson.title}
            <ArrowRight />
          </button>
        );
      })}
    </div>
  );
}
