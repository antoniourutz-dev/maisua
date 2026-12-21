import { Classroom } from './Classroom';
import { extension } from './extension';
import { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  Compass,
  Lightbulb,
  Map,
  Printer,
  Route,
  ChartNoAxesColumn,
  Flag,
} from 'lucide-react';
import { tr } from '../primary/course';
import {
  clean,
  concept,
  names,
  complete,
  fresh,
  lessons,
  phaseLabel,
  recommendation,
  skills,
  stageFor,
  stages,
  track,
  type Grade,
  type Issue,
  type Journey,
  type Language,
  type Results,
  type Skill,
  type Stage,
  type Support,
  type Track,
} from './path';
import { createTask, type Board } from './tasks';
import { Workbench } from './Board';
import { Scene } from './Scene';
import { cues, discussion, proofs } from './support';
import './expedition.css';

type Props = {
  grade: Grade;
  lang: Language;
  today: string;
  journey?: Journey;
  results: Results;
  save: (s: Skill, v: Track) => void;
  leave: () => void;
  read: (id: string) => void;
  language: () => void;
  start?: Skill;
  report?: boolean;
};
type Play = { skill: Skill; stage: Stage; before: Track; route: Skill[] };
function play(j: Journey | undefined, today: string, skill: Skill, route: Skill[] = []): Play {
  const before = track(j, skill);
  const stage = stageFor(before, today);
  return {
    skill,
    stage,
    before: before.pending?.stage === stage ? before : { ...before, pending: undefined },
    route,
  };
}
const stats = (v: [number, number]) => (v[1] ? v[0] + ' / ' + v[1] : '—');
function Report({
  grade,
  lang,
  today,
  journey,
  go,
}: {
  grade: Grade;
  lang: Language;
  today: string;
  journey?: Journey;
  go: (s: Skill) => void;
}) {
  const t = (s: string) => tr(s, lang);
  return (
    <section className="xp-report">
      <div className="xp-between">
        <div>
          <small>
            {grade === 7 ? t('1.º ESO|DBH 1') : t(grade + '.º Primaria|LH ' + grade)} · {today}
          </small>
          <h1>{t('Informe de la expedición|Espedizioaren txostena')}</h1>
        </div>
        <button className="secondary" onClick={() => window.print()}>
          <Printer />
          {t('Imprimir|Inprimatu')}
        </button>
      </div>
      <p>
        {t(
          'Para resolver de forma autónoma hay que acertar la construcción y la pregunta final a la primera, sin pistas. El segundo reto cambia la situación. El repaso llega como mínimo siete días después de resolver ese reto sin apoyo. Una raya indica que falta evidencia.|Zeure kabuz ebazteko, eraikuntza eta azken galdera lehenengoan asmatu behar dituzu, pistarik gabe. Bigarren erronkak egoera aldatzen du. Laguntzarik gabe ebatzi eta gutxienez zazpi egunera dator berrikuspena. Marrak datuak falta direla adierazten du.',
        )}
      </p>
      <div className="xp-grid xp-reports">
        {skills.map((skill) => {
          const v = track(journey, skill),
            issue = v.pending?.issue ?? v.recent.find((e) => e.support.issue)?.support.issue;
          return (
            <article key={skill} className="xp-box">
              <h2>{t(concept(grade, skill))}</h2>
              <dl>
                {[
                  [
                    t('Inicio|Hasiera'),
                    v.first === undefined
                      ? '—'
                      : v.first
                        ? t('Sin ayuda|Laguntzarik gabe')
                        : t('Con apoyo|Laguntzarekin'),
                  ],
                  [t('Autónomos|Autonomoak'), v.count ? v.independent + ' / ' + v.count : '—'],
                  [t('Otro contexto|Beste egoera'), stats(v.transfer)],
                  [t('Repaso diferido|Berrikuspen geroratua'), stats(v.recall)],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {v.pending && (
                <small>
                  {t('En curso|Abian')} · {v.pending.errors} {t('errores|akats')} ·{' '}
                  {v.pending.hints} {t('ayudas|laguntza')}
                </small>
              )}
              {issue && cues[issue] && (
                <p>
                  <b>{t('Última dificultad|Azken zailtasuna')} · </b>
                  {t(cues[issue])}
                </p>
              )}
              <p>
                <b>{t('En pareja|Binaka')} · </b>
                {t(discussion[skill])}
              </p>
              {v.recent.length > 0 && (
                <details>
                  <summary>{t('Últimos retos|Azken erronkak')}</summary>
                  {v.recent.map((e, i) => (
                    <div className="xp-event" key={i}>
                      {e.date} · {t(stages[e.stage])} ·{' '}
                      {e.independent
                        ? t('Sin ayuda|Laguntzarik gabe')
                        : e.support.errors +
                          ' ' +
                          t('errores|akats') +
                          ' · ' +
                          e.support.hints +
                          ' ' +
                          t('ayudas|laguntza')}
                    </div>
                  ))}
                </details>
              )}
              <button className="link" onClick={() => go(skill)}>
                {t(phaseLabel(v, today))} <ArrowRight />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Challenge({
  props,
  session,
  close,
  next,
}: {
  props: Props;
  session: Play;
  close: () => void;
  next: (skill: Skill, route: Skill[]) => void;
}) {
  const { grade, lang, today, journey, results, save, read } = props;
  const { skill, stage, before, route } = session;
  const t = (s: string) => tr(s, lang);
  const q = createTask(grade, skill, before.count, stage, lang);
  const [m, move] = useState<Board>(before.pending?.hints === 3 ? q.solution : q.initial);
  const [written, write] = useState('');
  const extra = stage === 'transfer' || stage === 'recall' ? extension(q, m, t) : undefined;
  const [support, update] = useState<Support>(() => {
    const { errors, hints, issue } = before.pending ?? fresh();
    return { errors, hints, issue };
  });
  const [issue, warn] = useState<Issue | undefined>(
    before.pending?.issue === 'reason' ? undefined : before.pending?.issue,
  );
  const [mode, show] = useState<'build' | 'proof' | 'done'>('build');
  const [rejected, reject] = useState<number[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  function focus() {
    requestAnimationFrame(() => {
      const el = panel.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      if (el.getBoundingClientRect().top < 80 || el.getBoundingClientRect().top > innerHeight * 0.6)
        el.scrollIntoView({ block: 'start' });
    });
  }
  const record = (s: Support) => {
    update(s);
    save(skill, { ...before, pending: { ...s, stage } });
  };
  const miss = (reason: Issue) => {
    warn(reason);
    record({ ...support, errors: support.errors + 1, issue: reason });
  };
  function check() {
    const reason = q.check(m);
    if (reason) {
      miss(reason);
      return;
    }
    warn(undefined);
    show('proof');
    focus();
  }
  function choose(i: number) {
    if (i !== q.correct) {
      reject([...rejected, i]);
      miss('reason');
      return;
    }
    save(skill, complete(before, stage, today, support));
    warn(undefined);
    show('done');
    focus();
  }
  const independent = clean(support);
  const v = track(journey, skill);
  const more = route.length > 0 && route.length < 3;
  const suggested = recommendation(grade, journey, today, results, route);
  const followup =
    stage !== 'extra' &&
    (!independent || stage === 'bridge' || stage === 'solo' || stage === 'entry');
  const target = more ? (followup ? skill : suggested.skill) : skill;
  return (
    <section className="xp-challenge">
      <div className="xp-between">
        <div>
          <small>
            {t(names[skill])} · {t(stages[stage])}
          </small>
          <h1>{t(concept(grade, skill))}</h1>
        </div>
        {route.length > 0 && (
          <div className="xp-route">
            <Route />
            {t('Ruta|Ibilbidea')} {route.length} / 3
          </div>
        )}
      </div>
      <div className="xp-work">
        <div className="xp-box xp-problem">
          <h2>{q.prompt}</h2>
          <Workbench
            q={q}
            m={m}
            set={(b) => {
              move(b);
              warn(undefined);
            }}
            t={t}
            locked={mode !== 'build'}
          />
        </div>
        <div className="xp-box xp-action" ref={panel} tabIndex={-1}>
          {mode === 'build' ? (
            <>
              <small>1 / 2 · {t('Construye|Eraiki')}</small>
              {stage === 'bridge' && (
                <p>
                  {t(
                    'Vamos a probar con datos más sencillos. Después volverás a intentarlo sin apoyo.|Datu errazagoekin egingo dugu. Gero laguntzarik gabe saiatuko zara berriro.',
                  )}
                </p>
              )}
              {support.hints >= 1 && <p className="xp-note">{q.hints[0]}</p>}
              {support.hints >= 2 && <p className="xp-note">{q.hints[1]}</p>}
              {support.hints === 3 && <p className="xp-note">{q.explain(q.solution)}</p>}
              {issue && (
                <div role="alert" className="xp-cue">
                  {t(cues[issue])}
                </div>
              )}
              <button className="primary" onClick={check} disabled={m.join() === q.initial.join()}>
                <Check />
                {t('Comprobar|Egiaztatu')}
              </button>
              {support.hints < 3 && (
                <button
                  className="secondary"
                  onClick={() => {
                    const hints = support.hints + 1;
                    record({ ...support, hints });
                    warn(undefined);
                    if (hints === 3) move(q.solution);
                  }}
                >
                  <Lightbulb />
                  {support.hints === 2
                    ? t('Ver un modelo resuelto|Ikusi adibide ebatzia')
                    : t('Pedir pista|Eskatu pista') + ' ' + (support.hints + 1) + '/2'}
                </button>
              )}
              {support.hints === 3 && (
                <button className="link" onClick={() => move(q.initial)}>
                  {t('Reconstruir desde cero|Berreraiki hasieratik')}
                </button>
              )}
              <p className="fine">
                {independent
                  ? t(
                      'Puedes experimentar antes de comprobar. Las pistas y las correcciones cuentan como apoyo.|Egiaztatu aurretik probak egin ditzakezu. Pistak eta zuzenketak laguntza dira.',
                    )
                  : t(
                      'Reto con apoyo. Después podrás demostrarlo con otros datos.|Erronka laguntzarekin. Gero beste datu batzuekin erakutsi ahal izango duzu.',
                    )}
              </p>
            </>
          ) : mode === 'proof' ? (
            <>
              <small>2 / 2 · {t('Explica|Azaldu')}</small>
              <p className="xp-note">{q.explain(m)}</p>
              {extra ? (
                <form
                  className="xp-answer"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!/^\d+$/.test(written)) return;
                    if (Number(written) !== extra.answer) {
                      reject([...rejected, -1]);
                      miss('reason');
                      return;
                    }
                    choose(q.correct);
                  }}
                >
                  <label htmlFor="xp-number">{extra.prompt}</label>
                  <input
                    id="xp-number"
                    className="field"
                    inputMode="numeric"
                    pattern="[0-9]+"
                    autoComplete="off"
                    maxLength={6}
                    value={written}
                    onChange={(e) => {
                      write(e.target.value);
                      warn(undefined);
                    }}
                  />
                  <button className="primary" disabled={!/^\d+$/.test(written)}>
                    {t('Comprobar respuesta|Egiaztatu erantzuna')}
                  </button>
                </form>
              ) : (
                <>
                  <h2>{q.why}</h2>
                  {q.options.map((o, i) => (
                    <button
                      className="secondary xp-option"
                      key={i}
                      disabled={rejected.includes(i)}
                      onClick={() => choose(i)}
                    >
                      {o}
                    </button>
                  ))}
                </>
              )}
              {issue && (
                <div role="alert" className="xp-cue">
                  {t(cues[issue])} {extra ? extra.tip : t(proofs[skill])}{' '}
                  {extra && rejected.length >= 2 && extra.formula}
                </div>
              )}
            </>
          ) : (
            <>
              <small>
                <Flag />
                {route.length === 3
                  ? t('Ruta completa|Ibilbidea osatuta')
                  : t('Estación completada|Geltokia osatuta')}
              </small>
              <h2>
                {independent
                  ? t('Lo has resuelto sin ayuda|Laguntzarik gabe ebatzi duzu')
                  : t('Lo has resuelto con apoyo|Laguntzarekin ebatzi duzu')}
              </h2>
              <p className="xp-note">
                <b>{extra?.formula ?? q.options[q.correct]} · </b>
                {extra?.tip ?? t(proofs[skill])}
              </p>
              {v.due ? (
                <p>
                  {t('Próximo repaso|Hurrengo berrikuspena')} · {v.due}
                </p>
              ) : (
                <p>
                  {t('Siguiente paso|Hurrengo urratsa')} · {t(stages[v.step])}
                </p>
              )}
              {route.length !== 3 && (
                <button
                  className="primary"
                  onClick={() => next(target, more ? [...route, target] : [])}
                >
                  {more ? t('Continuar ruta|Jarraitu ibilbidea') : t('Otro reto|Beste erronka bat')}
                  <ArrowRight />
                </button>
              )}
              <button className="secondary" onClick={close}>
                <Map />
                {t('Ver estaciones|Ikusi geltokiak')}
              </button>
              <details>
                <summary>{t('Reto en pareja|Binakako erronka')}</summary>
                <p>{t(discussion[skill])}</p>
              </details>
            </>
          )}
          {mode !== 'proof' && (
            <button className="link" onClick={() => read(lessons(grade, skill)[0])}>
              <BookOpen />
              {t('Consultar la lección|Ikusi ikasgaia')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
export default function Expedition(props: Props) {
  const { grade, lang, today, journey, results, start, report, language, leave } = props;
  const t = (s: string) => tr(s, lang);
  const [session, set] = useState<Play | undefined>(() =>
    start ? play(journey, today, start) : undefined,
  );
  const [showReport, toggle] = useState(!!report);
  const [classroom, teach] = useState(false);
  const rec = recommendation(grade, journey, today, results);
  const v = track(journey, rec.skill);
  const count = skills.filter((s) => track(journey, s).count > 0).length;
  const go = (s: Skill, route: Skill[] = []) => {
    toggle(false);
    set(play(journey, today, s, route));
  };
  const close = () => {
    set(undefined);
    toggle(false);
    teach(false);
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [session, showReport, classroom]);
  return (
    <div className="xp" lang={lang}>
      <div className="xp-between xp-top">
        <button className="link" onClick={session || showReport || classroom ? close : leave}>
          <ChevronLeft />
          {session || showReport || classroom ? t('Estaciones|Geltokiak') : t('Inicio|Hasiera')}
        </button>
        <div className="xp-flex">
          {!session && !classroom && (
            <button className="secondary" onClick={() => teach(true)}>
              <BookOpen />
              {t('Aula|Gela')}
            </button>
          )}
          {!session && !showReport && !classroom && (
            <button className="secondary" onClick={() => toggle(true)}>
              <ChartNoAxesColumn />
              {t('Ver informe|Ikusi txostena')}
            </button>
          )}
          {grade === 7 && (
            <button className="secondary" onClick={language}>
              {lang === 'es' ? 'Euskara' : 'Castellano'}
            </button>
          )}
        </div>
      </div>
      {classroom ? (
        <Classroom grade={grade} t={t} />
      ) : session ? (
        <Challenge
          key={session.skill + '-' + session.before.count}
          props={props}
          session={session}
          close={close}
          next={go}
        />
      ) : showReport ? (
        <Report {...{ grade, lang, today, journey }} go={go} />
      ) : (
        <>
          <section className="xp-hero">
            <div>
              <small>
                <Compass />
                {t('Ruta de tres retos|Hiru erronkako ibilbidea')}
              </small>
              <h1>{t('Expedición matemática|Matematika espedizioa')}</h1>
              <p>
                {t(
                  'Construye una solución, explica por qué funciona y ponla a prueba en otra situación.|Eraiki soluzio bat, azaldu zergatik dabilen eta probatu beste egoera batean.',
                )}
              </p>
              <button onClick={() => go(rec.skill, [rec.skill])}>
                {t('Empezar ruta|Hasi ibilbidea')}
                <ArrowRight />
              </button>
            </div>
            <div className="xp-suggest">
              <small>
                {t('Primera parada|Lehen geldialdia')} · {t(stages[rec.stage])}
              </small>
              <h2>{t(concept(grade, rec.skill))}</h2>
              <p>
                {v.pending?.stage === rec.stage
                  ? t(
                      'Se conservan los errores y las ayudas de este reto.|Erronka honetako akatsak eta laguntzak gordeta daude.',
                    )
                  : rec.stage === 'recall'
                    ? t(
                        'Ha pasado una semana o más. Comprueba qué recuerdas.|Astebete edo gehiago igaro da. Egiaztatu zer gogoratzen duzun.',
                      )
                    : rec.stage === 'entry' && rec.relatedError
                      ? t(
                          'En la lección quedó una dificultad. Vamos a verla con otro material.|Ikasgaian zailtasun bat geratu da. Beste material batekin ikusiko dugu.',
                        )
                      : t(
                          {
                            entry:
                              'Probamos algo nuevo para saber por dónde seguir.|Zerbait berria probatuko dugu nondik jarraitu jakiteko.',
                            bridge:
                              'Prueba con números más sencillos antes de volver al reto.|Saiatu zenbaki errazagoekin erronkara itzuli aurretik.',
                            solo: 'Prueba otra vez con datos nuevos y sin pistas.|Saiatu berriro beste datu batzuekin eta pistarik gabe.',
                            transfer:
                              'Usa la misma idea en una situación distinta.|Erabili ideia bera beste egoera batean.',
                            extra:
                              'Tus repasos están al día. Puedes seguir practicando.|Berrikuspenak egunean dituzu. Praktikatzen jarrai dezakezu.',
                          }[rec.stage],
                        )}
              </p>
            </div>
          </section>
          <div className="xp-between">
            <h2>{t('Elige tu estación|Aukeratu zure geltokia')}</h2>
            <small>
              {count} / 6 {t('exploradas|aztertuta')}
            </small>
          </div>
          <div className="xp-grid">
            {skills.map((s, i) => {
              const v = track(journey, s);
              return (
                <button className="xp-card" key={s} onClick={() => go(s)}>
                  <Scene skill={s} />
                  <span className="xp-cardname">
                    0{i + 1} · {t(names[s])}
                  </span>
                  <b>{t(concept(grade, s))}</b>
                  <span className="xp-tail">
                    {t(phaseLabel(v, today))} <ArrowRight />
                  </span>
                </button>
              );
            })}
          </div>
          <p className="fine">
            {t(
              'Tu progreso se guarda por curso en este navegador. Los tiempos de viaje y los datos de las historias son ejemplos.|Aurrerapena ikasturteka gordetzen da nabigatzaile honetan. Bidaien iraupenak eta istorioetako datuak adibideak dira.',
            )}
          </p>
        </>
      )}
    </div>
  );
}
