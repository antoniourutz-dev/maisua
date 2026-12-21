import { TrailLink } from '../expedition/Entry';
import { related, type Skill } from '../expedition/path';
import { NumberLab, Rubric } from './DeepPractice';
import { variants } from './numbers';
import { Banner, BayReport, Gallery, Game } from './bay/Bay';
import { stationFor, stations, type Station } from './bay/engine';
import { useState, useEffect, lazy, Suspense, useRef } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  ClipboardCheck,
  Compass,
  Gamepad2,
  House,
  Layers,
  NotebookPen,
  PencilRuler,
  Play,
  Presentation,
  Printer,
  Search,
  Star,
  Trophy,
} from 'lucide-react';
import { FocusClock } from '../components/FocusClock';
import { CourseBar } from '../CourseBar';
import { areaName, subjects, tr, imageFor, type Area, type Grade, type Lesson } from './course';
import {
  lessonsFor,
  activities,
  initial,
  mark,
  mix,
  nextLesson,
  progress,
  reviewQueue,
  termCheck,
  practiceLanguage,
  type Personal,
} from './engine';
import { projectsFor, projectLessons } from './projects';
import { LabContent, labs, names, type Lab } from './Labs';
import { Practice, Reading, type Session } from './Practice';
import { formatLocalDateKey, shiftDateKey } from '../utils/studioEngine';
import type { StudyStudioState, StudioTabId } from '../types/studio';
import type { WorkshopView } from '../components/WorkshopContext';
import { useWorkshop } from '../utils/useWorkshop';
import { fromText, type Deck } from '../utils/presentations';
import './primary.css';

const Expedition = lazy(() => import('../expedition/Expedition'));
const Workshop = lazy(() => import('./Workshop').then((m) => ({ default: m.Workshop })));
const pages = [
  ['home', 'Inicio|Hasiera', House],
  ['areas', 'Materias|Arloak', BookOpen],
  ['projects', 'Proyectos|Proiektuak', Compass],
  ['review', 'Repaso|Berrikusi', Layers],
  ['studio', 'Mi taller|Tailerra', PencilRuler],
  ['games', 'Juegos|Jolasak', Gamepad2],
] as const;
type Page = (typeof pages)[number][0] | 'expedition' | 'notebook' | 'report' | 'lesson' | 'subject' | 'search';
interface Screen {
  page: Page;
  id?: string;
  tab?: StudioTabId;
  date?: string;
  lab?: Lab;
  station?: Station;
  skill?: Skill;
  report?: boolean;
}
const cleanStudio: StudyStudioState = {
  tasks: [],
  exams: [],
  whiteboards: [],
  flashcards: [],
  mindMaps: [],
  dateStickers: {},
  pomodoroSessionsCompleted: 0,
};
function useStored<T extends object>(key: string, fallback: T) {
  const invalid = useRef(false);
  const [failed, warn] = useState(false);
  const [value, set] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const saved = JSON.parse(raw);
      for (const k of Object.keys(fallback) as (keyof T)[]) {
        if (
          saved[k] == null ||
          typeof saved[k] !== typeof fallback[k] ||
          Array.isArray(saved[k]) !== Array.isArray(fallback[k])
        )
          throw Error();
      }
      return saved;
    } catch {
      invalid.current = true;
      return fallback;
    }
  });
  useEffect(() => {
    try {
      if (invalid.current) throw Error();
      localStorage.setItem(key, JSON.stringify(value));
      warn(false);
    } catch {
      warn(true);
    }
  }, [value, key]);
  return [value, set, failed] as const;
}
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
const labFor: Record<string, Lab> = {
  rows: 'array',
  share: 'fractions',
  shapes: 'array',
  tiles: 'array',
  fractions: 'fractions',
  map: 'compass',
  route: 'compass',
  directions: 'compass',
  pulse: 'rhythm',
  dance: 'rhythm',
  rhythm: 'rhythm',
  composition: 'rhythm',
};
export default function Primary({ grade }: { grade: Grade }) {
  const scope = 'maisua.lh' + grade;
  const [s, update, failed] = useStored<Personal>(scope + '.learning.v1', initial);
  const [studio, updateStudio, studioError] = useStored(scope + '.studio.v1', cleanStudio);
  const library = useWorkshop('-lh' + grade);
  const lang = s.language,
    eu = lang === 'eu',
    t = (text: string) => tr(text, lang);
  const gradeName = eu ? 'LH ' + grade : grade + '.º de Primaria';
  const lessons = lessonsFor(grade),
    projects = projectsFor(grade);
  const pool = lessons.flatMap(activities);
  const [today, day] = useState(() => formatLocalDateKey(new Date()));
  const [screen, view] = useState<Screen>(
    () =>
      history.state?.[scope] ?? {
        page: new URLSearchParams(location.search).get('modo') === 'expedicion'
          ? 'expedition'
          : new URLSearchParams(location.search).get('modo') === 'juegos' ? 'games' : 'home',
      },
  );
  const [session, start] = useState<Session>();
  const [round, again] = useState(0);
  const [query, search] = useState('');
  const [term, filter] = useState(0);
  const { page, id } = screen;
  const setScreen = (v: Screen) => {
    view(v);
    start(undefined);
    filter(0);
    search('');
    window.scrollTo(0, 0);
  };
  function go(page: Page, params: Omit<Screen, 'page'> = {}) {
    const v = { page, ...params };
    history.pushState({ [scope]: v }, '');
    setScreen(v);
  }
  useEffect(() => {
    history.replaceState({ [scope]: screen }, '');
    const back = (e: PopStateEvent) => setScreen(e.state?.[scope] ?? { page: 'home' });
    const timer = setInterval(() => day(formatLocalDateKey(new Date())), 30000);
    window.addEventListener('popstate', back);
    return () => {
      clearInterval(timer);
      window.removeEventListener('popstate', back);
    };
  }, []);
  useEffect(() => {
    document.title = 'Maisua · ' + gradeName;
    document.documentElement.lang = lang;
  }, [lang, gradeName]);
  const area = (a: Area) => areaName(a, lang),
    inArea = (a: Area) => lessons.filter((l) => l.subject === a);
  const active = lessons.find((l) => l.id === id) ?? lessons[0];
  const subject = subjects.find((a) => a === id) ?? active.subject;
  const project = projects.find((p) => p.id === id);
  const work = project && s.portfolio[project.id];
  const done = (lesson: Lesson) => progress(lesson, s.results) === 3;
  const due = pool.filter((a) => s.results[a.id]?.due <= today);
  const resume = nextLesson(lessons, s);
  const stars = pool.filter((a) => s.results[a.id]?.first).length;
  const open = (l: Lesson) => {
    update((prev) => ({ ...prev, recent: [l.id, ...prev.recent.filter((x) => x !== l.id)] }));
    go('lesson', { id: l.id });
  };
  const workshop = (tab: StudioTabId = 'inicio', id?: string, date?: string) =>
    go('studio', { tab, id, date });
  function present(deck: Deck) {
    library.save(deck);
    workshop('presentaciones', deck.id);
  }
  const forward = (v: WorkshopView) => {
    if (v.type === 'studio') workshop(v.tab, v.id, v.date);
    else if (v.type === 'primaryLesson') {
      const l = lessons.find((x) => x.id === v.lessonId);
      if (l) open(l);
    } else if (v.type === 'review') go('review', { id: v.subject });
    else if (v.type === 'projects') go('projects', { id: v.id });
    else go('notebook');
  };
  function run(set: Session) {
    start(set);
    again((v) => v + 1);
    window.scrollTo(0, 0);
  }
  const pending = studio.tasks
    .filter((task) => !task.done)
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  const addTask = (l: Lesson, date: string) => {
    const task = {
      id: l.id + date,
      date,
      minutes: 10,
      subjectId: l.subject,
      lessonId: l.id,
      title: t(l.title),
      done: false,
    };
    updateStudio((old) => ({
      ...old,
      tasks: [...old.tasks.filter((v) => v.id !== task.id), task],
    }));
  };
  function lessonRow(l: Lesson) {
    return (
      <button className="lh-rowcard" key={l.id} onClick={() => open(l)}>
        <span className="lh-index">{done(l) ? <Check /> : l.number}</span>
        <span>
          <small>
            {area(l.subject)} · T{l.term}
          </small>
          <strong>{t(l.title)}</strong>
        </span>
        <b>{progress(l, s.results)}/3</b>
        <ChevronRight />
      </button>
    );
  }
  const back = (name: string, action: () => void) => (
    <button className="link lh-back" onClick={action}>
      <ChevronLeft />
      {name}
    </button>
  );
  const termBar = (
    <div className="lh-row lh-filters">
      {[0, 1, 2, 3].map((i) => (
        <button key={i} className="secondary" aria-pressed={term === i} onClick={() => filter(i)}>
          {i ? i + t('.º trimestre|. hiruhilekoa') : t('Todo|Dena')}
        </button>
      ))}
    </div>
  );
  const catalog = (
    <div className="lh-grid">
      {subjects.map((a) => {
        const units = inArea(a);
        return (
          <button className="lh-area" key={a} onClick={() => go('subject', { id: a })}>
            <img src={imageFor(a)} alt="" />
            <div>
              <h3>{area(a)}</h3>
              <span>
                {units.filter(done).length}/{units.length} {t('unidades|unitate')}
                <ArrowRight />
              </span>
              <progress value={units.filter(done).length} max={units.length} />
            </div>
          </button>
        );
      })}
      <button className="lh-area lh-extra" onClick={() => go('games')}>
        <Gamepad2 />
        <h3>{t('Juegos y laboratorios|Jolasak eta laborategiak')}</h3>
        <span>
          {t('Explorar|Arakatu')} <ArrowRight />
        </span>
      </button>
    </div>
  );
  const tasks = (l: Lesson) => {
    const date = shiftDateKey(today, 1);
    const existing = studio.tasks.find((task) => task.lessonId === l.id && !task.done);
    return (
      <button
        className="secondary"
        onClick={() =>
          existing ? workshop('calendario', undefined, existing.date) : addTask(l, date)
        }
      >
        <CalendarDays />
        {existing ? t('Ver en agenda|Ikusi agendan') : t('Repasar mañana|Bihar berrikusi')}
      </button>
    );
  };
  const lessonProject = projects.find((p) =>
    projectLessons[grade][p.index - 1].includes(active.slug),
  );
  const chapterLab =
    labFor[active.slug] ??
    (active.subject === 'english'
      ? 'pairs'
      : active.subject === 'matematicas'
        ? 'mental'
        : undefined);
  const station = stationFor(active.slug);
  const bay = {
    lang,
    log: s.bay ?? {},
    visit: (station: Station) => go('games', { station }),
  };
  const note = s.notes[active.id] ?? '';
  const noteCard = studio.flashcards.find(
    (c) => c.front === t(active.title) && c.back === note.trim(),
  );
  function makeCard() {
    const card = {
      id: 'note-' + active.id + '-' + Date.now(),
      subjectId: active.subject,
      front: t(active.title),
      back: note.trim(),
      box: 1 as const,
      createdAt: Date.now(),
    };
    if (!noteCard) updateStudio((old) => ({ ...old, flashcards: [card, ...old.flashcards] }));
    workshop('tarjetas', noteCard?.id ?? card.id);
  }
  const saved = s.bookmarks.includes(active.id);
  const matched = lessons.filter((l) =>
    normalize(
      [area(l.subject), l.title, l.guide, l.example, l.create, s.notes[l.id] ?? ''].join(' '),
    ).includes(normalize(query)),
  );

  const trail = (skill?: Skill, report = false) => (
    <TrailLink {...{grade, lang, today, report}} j={s.expedition} focus={skill}
      open={() => go('expedition', { skill, report })} />
  );
  const focus = page === 'expedition' ? 'games' : page === 'lesson' || page === 'subject' ? 'areas' : page;
  const selectedReview = subjects.find((a) => a === id);
  const review = reviewQueue(
    pool.filter((a) => !selectedReview || a.lesson.subject === selectedReview),
    s.results,
    today,
  );
  const projectDone = (p: (typeof projects)[number]) =>
    p.steps.every((_, j) => s.portfolio[p.id]?.checks[j]) && !!s.portfolio[p.id]?.text.trim();
  const setWork = (text: string, checks: boolean[]) => {
    if (project)
      update((old) => ({
        ...old,
        portfolio: { ...old.portfolio, [project.id]: { text, checks } },
      }));
  };
  return (
    <>
      <CourseBar grade={grade === 3 ? 'lh3' : 'lh4'} eu={eu} />
      <header className="main-head">
        <div className="mast lh-head">
          <button className="brand" aria-label="Maisua" onClick={() => go('home')}>
            <span>
              <BookOpen />
              <i />
            </span>
            Maisua
          </button>
          <nav aria-label={t('Navegación principal|Nabigazio nagusia')}>
            {pages.map(([key, label, Icon]) => (
              <button
                key={key}
                aria-current={key === focus && !session ? 'page' : undefined}
                onClick={() => go(key)}
              >
                <Icon />
                {t(label)}
              </button>
            ))}
          </nav>
          <div className="head-tools">
            <button aria-label={t('Buscar|Bilatu')} onClick={() => go('search')}>
              <Search />
            </button>
            <button aria-label={t('Mi cuaderno|Nire koadernoa')} onClick={() => go('notebook')}>
              <NotebookPen />
            </button>
            <button
              aria-label={eu ? 'Castellano' : 'Euskara'}
              onClick={() => update((prev) => ({ ...prev, language: eu ? 'es' : 'eu' }))}
            >
              {eu ? 'ES' : 'EU'}
            </button>
            <button
              className="score"
              aria-label={t('Mi informe|Nire txostena')}
              onClick={() => go('report')}
            >
              <Star />
              {stars}
            </button>
          </div>
        </div>
      </header>
      {(failed || studioError || library.failed) && (
        <p className="page lh-warning" role="alert">
          {t(
            'Hay cambios sin guardar. Copia tu trabajo antes de salir.|Aldaketa batzuk gorde gabe daude. Kopiatu lana irten aurretik.',
          )}
          {library.failed && (
            <button onClick={library.retry}>{t('Reintentar|Saiatu berriro')}</button>
          )}
        </p>
      )}
      <FocusClock
        studioOpen={page === 'studio'}
        scope={scope}
        onComplete={() =>
          updateStudio((old) => ({
            ...old,
            pomodoroSessionsCompleted: old.pomodoroSessionsCompleted + 1,
          }))
        }
      />
      <main className="flex-1 pb-24 lg:pb-0">
        {page === 'studio' && !session ? (
          <Suspense fallback={<div className="page">Maisua…</div>}>
            <Workshop
              {...{ studio, updateStudio, library, present, lessons, today }}
              personal={s}
              go={forward}
              tab={screen.tab ?? 'inicio'}
              id={id}
              date={screen.date}
            />
          </Suspense>
        ) : (
          <div className="page lh">
            {session ? (
              <Practice
                key={round}
                lang={lang}
                session={session}
                answer={(a, picked, ok, hint) =>
                  update((prev) => ({
                    ...prev,
                    results: mark(
                      prev.results,
                      a.id,
                      picked,
                      ok,
                      today,
                      hint || !!prev.helped?.[a.id],
                    ),
                  }))
                }
                onHint={(key) => update((p) => ({ ...p, helped: { ...p.helped, [key]: true } }))}
                onFinish={(hits) =>
                  update((p) => ({
                    ...p,
                    checks: [
                      { name: session.name, day: today, hits, total: session.items.length },
                      ...(p.checks ?? []),
                    ].slice(0, 20),
                  }))
                }
                close={() => {
                  start(undefined);
                  window.scrollTo(0, 0);
                }}
                repeat={() => run(session)}
                revisit={open}
              />
            ) : (
              <>
                {page === 'expedition' && (
                  <Suspense fallback={<p role="status">Maisua…</p>}>
                    <Expedition
                      {...{grade, lang, today}}
                      journey={s.expedition}
                      results={s.results}
                      start={screen.skill}
                      report={screen.report}
                      save={(skill, value) => update((prev) => ({
                        ...prev, expedition: { ...prev.expedition, [skill]: value },
                      }))}
                      leave={() => go('home')}
                      language={() => update((prev) => ({...prev, language: eu ? 'es' : 'eu'}))}
                      read={(key) => open(lessons.find((l) => l.id === key)!)}
                    />
                  </Suspense>
                )}
                {page === 'home' && (
                  <>
                    <div className="lh-landing">
                      <section
                        className="lh-hero"
                        style={{ backgroundImage: 'url(' + imageFor(resume.subject) + ')' }}
                      >
                        <div>
                          <small>
                            {gradeName} · {t('Trimestre|Hiruhilekoa')} {resume.term}
                          </small>
                          <h1>{t(resume.title)}</h1>
                          <p>
                            {area(resume.subject)} · {t('Unidad|Unitatea')} {resume.number}
                          </p>
                          <button className="primary" onClick={() => open(resume)}>
                            {s.recent.includes(resume.id)
                              ? t('Continuar|Jarraitu')
                              : t('Empezar|Hasi')}{' '}
                            <ArrowRight />
                          </button>
                        </div>
                      </section>
                      <div className="lh-box lh-today">
                        <h2>{t('Mi día|Nire eguna')}</h2>
                        <button onClick={() => go('report')}>
                          <Trophy />
                          <span>
                            {lessons.filter(done).length} / {lessons.length}{' '}
                            {t('unidades resueltas|unitate ebatzita')}
                          </span>
                          <ChevronRight />
                        </button>
                        <button onClick={() => go('review')}>
                          <Layers />
                          <span>
                            {due.length
                              ? due.length + ' ' + t('para repasar|berrikusteko')
                              : t('Reto de 6 preguntas|6 galderako erronka')}
                          </span>
                          <ChevronRight />
                        </button>
                        <button onClick={() => workshop('calendario', undefined, pending?.date)}>
                          <CalendarDays />
                          <span>
                            {pending ? (
                              <>
                                <small>{pending.date}</small>
                                {pending.title}
                              </>
                            ) : (
                              t('Planificar mi semana|Nire astea antolatu')
                            )}
                          </span>
                          <ChevronRight />
                        </button>
                      </div>
                    </div>
                    {trail()}
                    <div className="section-title">
                      <h2>{t('Mis materias|Nire arloak')}</h2>
                      <button className="link" onClick={() => go('notebook')}>
                        <NotebookPen />
                        {t('Mi cuaderno|Koadernoa')}
                      </button>
                    </div>
                    {catalog}
                    <Banner lang={lang} log={bay.log} open={() => go('games')} />
                    <footer>
                      {t(
                        'Los avances y trabajos de este curso se guardan en este navegador. Descarga una copia de tus trabajos antes de cambiar de dispositivo.|Ikasturte honetako aurrerapenak eta lanak nabigatzaile honetan gordetzen dira. Deskargatu kopia gailuz aldatu aurretik.',
                      )}
                    </footer>
                  </>
                )}
                {page === 'areas' && (
                  <>
                    <small>{gradeName}</small>
                    <h1>{t('Materias|Arloak')}</h1>
                    {catalog}
                  </>
                )}
                {page === 'subject' && (
                  <>
                    {back(t('Materias|Arloak'), () => go('areas'))}
                    <div className="lh-columns">
                      <section className="lh-stack">
                        <h1>{area(subject)}</h1>
                        {subject === 'matematicas' && trail()}
                        {termBar}
                        {inArea(subject)
                          .filter((l) => !term || l.term === term)
                          .map(lessonRow)}
                      </section>
                      <aside className="lh-box lh-stack">
                        <img src={imageFor(subject)} alt="" />
                        <h2>{t('Ponte a prueba|Jarri zeure burua proban')}</h2>
                        <p>
                          {t(
                            'Una pregunta y una secuencia por unidad, sin pistas. El resultado te orienta para repasar.|Galdera bat eta segida bat unitateko, pistarik gabe. Emaitzak berrikusten lagunduko dizu.',
                          )}
                        </p>
                        <button
                          className="primary"
                          onClick={() =>
                            run({
                              kind: 'challenge',
                              name: area(subject) + (term ? ' · T' + term : ''),
                              items: mix(
                                inArea(subject)
                                  .filter((l) => !term || l.term === term)
                                  .flatMap((l) => {
                                    const set = activities(l);
                                    return [set[Math.floor(Math.random() * 2)], set[2]];
                                  }),
                              ),
                            })
                          }
                        >
                          <ClipboardCheck />
                          {t('Hacer el reto|Erronka egin')}
                        </button>
                        <button className="secondary" onClick={() => go('review', { id: subject })}>
                          {t('Repasar esta materia|Arloa berrikusi')}
                        </button>
                      </aside>
                    </div>
                  </>
                )}
                {page === 'lesson' && (
                  <>
                    {back(area(active.subject), () => go('subject', { id: active.subject }))}
                    <div className="lh-columns" key={active.id}>
                      <article className="lh-box lh-stack lh-reader">
                        <small>
                          {gradeName} · T{active.term} · {active.number}/
                          {inArea(active.subject).length}
                        </small>
                        <h1>{t(active.title)}</h1>
                        <p>{t(active.guide)}</p>
                        <blockquote lang={practiceLanguage(active, lang)}>
                          {t(active.example)}
                        </blockquote>
                        <Reading lesson={active} lang={lang} key={lang} />
                        {active.subject === 'matematicas' && trail(related(grade, active.id))}
                        <div className="lh-row">
                          <button
                            className="primary"
                            onClick={() =>
                              run({
                                items: activities(active),
                                kind: 'lesson',
                                name: t(active.title),
                              })
                            }
                          >
                            <Play />
                            {t('Practicar|Praktikatu')} · {progress(active, s.results)}/3
                          </button>
                          {station && (
                            <button
                              className="secondary"
                              onClick={() => go('games', { station, id: active.id })}
                            >
                              <Gamepad2 />
                              {t(stations[station][0])}
                            </button>
                          )}
                          {chapterLab && (
                            <button
                              className="secondary"
                              onClick={() => go('games', { lab: chapterLab, id: active.id })}
                            >
                              <Gamepad2 />
                              {t(names[chapterLab])}
                            </button>
                          )}
                          {done(active) && (
                            <button
                              className="link"
                              onClick={() =>
                                active.number < inArea(active.subject).length
                                  ? open(inArea(active.subject)[active.number])
                                  : go('subject', { id: active.subject })
                              }
                            >
                              {t(
                                active.number < inArea(active.subject).length
                                  ? 'Siguiente unidad|Hurrengo unitatea'
                                  : 'Ver materia|Arloa ikusi',
                              )}
                              <ArrowRight />
                            </button>
                          )}
                        </div>
                        {active.subject === 'matematicas' && (
                          <NumberLab
                            lesson={active}
                            lang={lang}
                            track={s.numberLab?.[active.id]}
                            save={(track) =>
                              update((old) => ({
                                ...old,
                                numberLab: { ...old.numberLab, [active.id]: track },
                              }))
                            }
                          />
                        )}
                      </article>
                      <aside className="lh-box lh-stack">
                        <h2>{t('Ahora te toca|Zure txanda')}</h2>
                        <p>{t(active.create)}</p>
                        <Rubric
                          lesson={active}
                          lang={lang}
                          checks={s.rubrics?.[active.id]}
                          save={(checks) =>
                            update((old) => ({
                              ...old,
                              rubrics: { ...old.rubrics, [active.id]: checks },
                            }))
                          }
                        />
                        <label>
                          {t('Mi cuaderno|Nire koadernoa')}
                          <textarea
                            value={note}
                            rows={4}
                            maxLength={4000}
                            onChange={(e) =>
                              update({ ...s, notes: { ...s.notes, [active.id]: e.target.value } })
                            }
                          />
                        </label>
                        <div className="lh-row">
                          <button
                            className="secondary"
                            aria-pressed={saved}
                            onClick={() =>
                              update({
                                ...s,
                                bookmarks: saved
                                  ? s.bookmarks.filter((k) => k !== id)
                                  : [...s.bookmarks, active.id],
                              })
                            }
                          >
                            <Bookmark />
                            {t(saved ? 'En favoritos|Gogokoetan' : 'Favorito|Gogokoa')}
                          </button>
                          {tasks(active)}
                          <button className="secondary" onClick={() => workshop('pizarra')}>
                            <PencilRuler />
                            {t('Pizarra|Arbela')}
                          </button>
                          {note.trim() && note.trim().length <= 220 && (
                            <button className="secondary" onClick={makeCard}>
                              <Layers />
                              {t(
                                noteCard
                                  ? 'Ver tarjeta|Ikusi txartela'
                                  : 'Crear tarjeta|Sortu txartela',
                              )}
                            </button>
                          )}
                          {note.trim() && (
                            <button
                              className="secondary"
                              onClick={() =>
                                present(
                                  fromText(t(active.title), active.subject, note, undefined, eu),
                                )
                              }
                            >
                              <Presentation />
                              {t('Crear presentación|Sortu aurkezpena')}
                            </button>
                          )}
                        </div>
                        <button
                          className="link"
                          onClick={() => go('projects', { id: lessonProject?.id })}
                        >
                          <Compass />
                          {t(lessonProject?.title ?? 'Ver proyectos|Ikusi proiektuak')}
                          <ChevronRight />
                        </button>
                      </aside>
                    </div>
                  </>
                )}

                {page === 'projects' &&
                  (project ? (
                    <>
                      {back(t('Proyectos|Proiektuak'), () => go('projects'))}
                      <div className="lh-columns">
                        <article className="lh-stack lh-box">
                          <small>
                            {gradeName} · T{project.term}
                          </small>
                          <h1>{t(project.title)}</h1>
                          <p>
                            {t(
                              'Escribe tu borrador y marca los pasos que has comprobado. Tú revisas el trabajo final.|Idatzi zirriborroa eta markatu egiaztatu dituzun urratsak. Zuk berrikusi azken lana.',
                            )}
                          </p>
                          {project.steps.map((step, i) => (
                            <label className="lh-step" key={i}>
                              <input
                                type="checkbox"
                                checked={!!work?.checks[i]}
                                onChange={(e) => {
                                  const checks = [...(work?.checks ?? [])];
                                  checks[i] = e.target.checked;
                                  setWork(work?.text ?? '', checks);
                                }}
                              />
                              {t(step)}
                            </label>
                          ))}
                          <label>
                            {t('Mi trabajo|Nire lana')}
                            <textarea
                              rows={7}
                              maxLength={5000}
                              value={work?.text ?? ''}
                              onChange={(e) => setWork(e.target.value, work?.checks ?? [])}
                            />
                          </label>
                          {projectDone(project) && (
                            <p className="lh-tip" role="status">
                              {t('Revisión personal terminada|Norberaren berrikuspena amaituta')}
                            </p>
                          )}
                          <div className="lh-row">
                            <button
                              className="primary"
                              disabled={!work?.text.trim()}
                              onClick={() =>
                                present(
                                  fromText(
                                    t(project.title),
                                    project.area,
                                    work!.text,
                                    'project:' + project.id,
                                    eu,
                                  ),
                                )
                              }
                            >
                              <Presentation />
                              {t('Crear presentación|Sortu aurkezpena')}
                            </button>
                            <button className="secondary" onClick={() => workshop('pizarra')}>
                              {t('Pizarra|Arbela')}
                            </button>
                            <button className="link" onClick={() => workshop('esquemas')}>
                              {t('Esquemas|Eskemak')}
                            </button>
                          </div>
                        </article>
                        <aside className="lh-stack">
                          <h2>{t('Unidades de apoyo|Laguntzeko unitateak')}</h2>
                          {projectLessons[grade][project.index - 1]
                            .map((slug) => lessons.find((l) => l.slug === slug))
                            .filter((l): l is Lesson => !!l)
                            .map(lessonRow)}
                        </aside>
                      </div>
                    </>
                  ) : (
                    <>
                      <small>{gradeName}</small>
                      <h1>{t('Proyectos|Proiektuak')}</h1>
                      {termBar}
                      <div className="lh-grid">
                        {projects
                          .filter((p) => !term || p.term === term)
                          .map((p) => (
                            <button
                              className="lh-area"
                              key={p.id}
                              onClick={() => go('projects', { id: p.id })}
                            >
                              <img src={imageFor(p.area)} alt="" />
                              <div>
                                <small>
                                  T{p.term} ·{' '}
                                  {projectDone(p)
                                    ? t('Revisado|Berrikusita')
                                    : t('Proyecto|Proiektua') + ' ' + p.index}
                                </small>
                                <h3>{t(p.title)}</h3>
                                <span>
                                  {s.portfolio[p.id]?.checks.filter(Boolean).length ?? 0}/3{' '}
                                  {t('pasos|urrats')}
                                  <ArrowRight />
                                </span>
                              </div>
                            </button>
                          ))}
                      </div>
                    </>
                  ))}
                {page === 'review' && (
                  <>
                    <small>{gradeName}</small>
                    <h1>{t('Repaso|Berrikusi')}</h1>
                    {(!selectedReview || selectedReview === 'matematicas') && trail()}
                    <div className="lh-columns">
                      <div className="lh-box lh-stack">
                        <label>
                          {t('Materia|Arloa')}
                          <select
                            value={selectedReview ?? ''}
                            onChange={(e) => go('review', { id: e.target.value })}
                          >
                            <option value="">{t('Todas|Guztiak')}</option>
                            {subjects.map((a) => (
                              <option key={a} value={a}>
                                {area(a)}
                              </option>
                            ))}
                          </select>
                        </label>
                        <h2>
                          {review.length}{' '}
                          {t(review.length === 1 ? 'actividad|jarduera' : 'actividades|jarduera')}
                        </h2>
                        <p>
                          {t(
                            'Empieza por los errores y los repasos pendientes. Tras un acierto, la pregunta vuelve otro día. Si estás al día, practica una selección nueva.|Hasi akatsekin eta egiteko dauden berrikuspenekin. Asmatu ondoren, galdera beste egun batean itzuliko da. Egunean bazaude, praktikatu beste aukeraketa batekin.',
                          )}
                        </p>
                        <button
                          className="primary"
                          onClick={() =>
                            run({ kind: 'review', items: review, name: t('Repaso|Berrikusi') })
                          }
                        >
                          {t('Empezar repaso|Hasi berrikusten')}
                          <ArrowRight />
                        </button>
                        <button className="link" onClick={() => workshop('tarjetas')}>
                          {t('Estudiar con tarjetas|Ikasi txartelekin')}
                        </button>
                        <hr />
                        <h2>{t('Reto de las siete áreas|Zazpi arloen erronka')}</h2>
                        <p>
                          {t(
                            'Resuelve 14 actividades sin pistas. Elige un trimestre o combina el curso entero. El resultado se guarda en tu informe.|Egin 14 jarduera pistarik gabe. Aukeratu hiruhileko bat edo ikasturte osoa. Emaitza zure txostenean gordeko da.',
                          )}
                        </p>
                        <div className="lh-row">
                          {[1, 2, 3, 0].map((n) => {
                            const name = n
                              ? n + t('.º trimestre|. hiruhilekoa')
                              : t('Curso completo|Ikasturte osoa');
                            return (
                              <button
                                className="secondary"
                                key={n}
                                onClick={() =>
                                  run({ kind: 'challenge', items: termCheck(lessons, n), name })
                                }
                              >
                                {name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <aside className="lh-stack">
                        <h2>{t('Para reforzar|Sendotzeko')}</h2>
                        {lessons
                          .filter(
                            (l) =>
                              (!selectedReview || selectedReview === l.subject) &&
                              activities(l).some((a) => s.results[a.id]?.streak === 0),
                          )
                          .map(lessonRow)}
                        {!pool.some(
                          (a) =>
                            (!selectedReview || a.lesson.subject === selectedReview) &&
                            s.results[a.id]?.streak === 0,
                        ) && <p>{t('Sin errores pendientes.|Ez dago zuzendu gabeko akatsik.')}</p>}
                        <button className="link" onClick={() => go('report')}>
                          {t('Mi informe|Nire txostena')} <ArrowRight />
                        </button>
                      </aside>
                    </div>
                  </>
                )}
                {page === 'games' &&
                  (screen.station ? (
                    <Game
                      {...bay}
                      key={screen.station}
                      station={screen.station}
                      grade={grade}
                      save={(log) => update((old) => ({ ...old, bay: log }))}
                      back={() => (id ? open(active) : go('games'))}
                    />
                  ) : screen.lab ? (
                    <>
                      {back(
                        id ? t('Volver a la unidad|Itzuli unitatera') : t('Juegos|Jolasak'),
                        () => (id ? open(active) : go('games')),
                      )}
                      <LabContent key={round} lab={screen.lab} grade={grade} lang={lang} />
                      <button className="link lh-back" onClick={() => again((v) => v + 1)}>
                        <Play />
                        {t('Otra partida|Beste partida bat')}
                      </button>
                    </>
                  ) : (
                    <>
                      <small>{gradeName}</small>
                      <h1>{t('Juegos y laboratorios|Jolasak eta laborategiak')}</h1>
                      {trail()}
                      <Gallery {...bay} />
                      <h2>{t('Laboratorios y práctica libre|Laborategiak eta praktika librea')}</h2>
                      <div className="lh-grid">
                        {labs.map((lab, i) => (
                          <button
                            className="lh-area"
                            key={lab}
                            onClick={() => go('games', { lab })}
                          >
                            <img
                              alt=""
                              src={imageFor(
                                (
                                  [
                                    'matematicas',
                                    'plastica',
                                    'natur-zientziak',
                                    'educacion-fisica',
                                    'english',
                                    'matematicas',
                                  ] as const
                                )[i],
                              )}
                            />
                            <div>
                              <h3>{t(names[lab])}</h3>
                              <span>
                                {t('Jugar|Jokatu')} <Play />
                              </span>
                            </div>
                          </button>
                        ))}
                        {(['quiz', 'order'] as const).map((g, i) => (
                          <button
                            key={g}
                            className="lh-area lh-extra"
                            onClick={() =>
                              run({
                                kind: 'game',
                                items: mix(pool.filter((a) => a.sort === !!i)).slice(0, 6),
                                name: t('Juegos|Jolasak'),
                              })
                            }
                          >
                            <Gamepad2 />
                            <h3>
                              {t(
                                i
                                  ? 'Ordena las piezas|Ordenatu piezak'
                                  : 'Trivial de clase|Gelako galderak',
                              )}
                            </h3>
                            <span>
                              {t('6 rondas|6 txanda')}
                              <Play />
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  ))}
                {page === 'notebook' && (
                  <>
                    <div className="section-title">
                      <h1>{t('Mi cuaderno|Nire koadernoa')}</h1>
                      <button className="secondary" onClick={() => go('report')}>
                        <Trophy />
                        {t('Mi informe|Nire txostena')}
                      </button>
                    </div>
                    <p>
                      {t(
                        'Aquí aparecen tus notas y unidades favoritas. Se guardan en este navegador.|Hemen zure oharrak eta gogoko unitateak agertzen dira. Nabigatzaile honetan gordetzen dira.',
                      )}
                    </p>
                    <div className="lh-grid">
                      {lessons
                        .filter((l) => s.bookmarks.includes(l.id) || s.notes[l.id]?.trim())
                        .map((l) => (
                          <article key={l.id} className="lh-box lh-stack">
                            <small>{area(l.subject)}</small>
                            <h3>{t(l.title)}</h3>
                            <p>{s.notes[l.id]}</p>
                            <button className="link" onClick={() => open(l)}>
                              {t('Abrir unidad|Ireki unitatea')}
                              <ArrowRight />
                            </button>
                          </article>
                        ))}
                    </div>
                    {projects
                      .filter((p) => s.portfolio[p.id]?.text.trim())
                      .map((p) => (
                        <button
                          key={p.id}
                          className="lh-rowcard"
                          onClick={() => go('projects', { id: p.id })}
                        >
                          <Compass />
                          {t(p.title)}
                          <ChevronRight />
                        </button>
                      ))}
                    <button className="link" onClick={() => go('areas')}>
                      {t('Ir a materias|Joan arloetara')}
                      <ArrowRight />
                    </button>
                  </>
                )}
                {page === 'search' && (
                  <>
                    <h1>
                      {t('Buscar en|Bilatu')} {gradeName}
                    </h1>
                    <input
                      type="search"
                      className="field"
                      placeholder={t('Temas, ejemplos y apuntes|Gaiak, adibideak eta oharrak')}
                      aria-label={t('Buscar en el curso|Bilatu ikasturtean')}
                      value={query}
                      autoFocus
                      onChange={(e) => search(e.target.value)}
                    />
                    {projects
                      .filter(
                        (p) =>
                          query.trim() &&
                          normalize(p.title + ' ' + (s.portfolio[p.id]?.text ?? '')).includes(
                            normalize(query),
                          ),
                      )
                      .map((p) => (
                        <button
                          key={p.id}
                          className="link"
                          onClick={() => go('projects', { id: p.id })}
                        >
                          <Compass />
                          {t(p.title)}
                        </button>
                      ))}
                    <div className="lh-stack">
                      {matched.length ? (
                        matched.map(lessonRow)
                      ) : (
                        <p>
                          {t('No hay unidades con ese texto.|Ez dago testu hori duen unitaterik.')}
                        </p>
                      )}
                    </div>
                  </>
                )}
                {page === 'report' && (
                  <section className="lh-stack lh-report">
                    <small>
                      {gradeName} · {today}
                    </small>
                    <div className="section-title">
                      <h1>{t('Mi informe|Nire txostena')}</h1>
                      <button className="secondary" onClick={() => window.print()}>
                        <Printer />
                        {t('Imprimir|Inprimatu')}
                      </button>
                    </div>
                    {trail(undefined, true)}
                    <p>
                      {t(
                        'Una estrella por actividad acertada a la primera sin pista. Una unidad se considera resuelta al acertar sus tres actividades, incluso tras practicar. Las visitas y las tareas abiertas no dan estrellas.|Izar bat lehenengoan pistarik gabe asmatutako jarduera bakoitzeko. Hiru jarduerak asmatuta unitatea ebatzita dago, praktikatu ondoren ere. Bisitek eta lan irekiek ez dute izarrik ematen.',
                      )}
                    </p>
                    <div className="lh-box lh-stack">
                      {subjects.map((a) => {
                        const qs = pool.filter((x) => x.lesson.subject === a);
                        return (
                          <div key={a} className="lh-stat">
                            <strong>{area(a)}</strong>
                            <span>
                              {inArea(a).filter(done).length}/{inArea(a).length}{' '}
                              {t('unidades|unitate')}
                            </span>
                            <span>
                              ★ {qs.filter((x) => s.results[x.id]?.first).length}/{qs.length}
                            </span>
                            <span>
                              {qs.filter((x) => s.results[x.id]?.streak === 0).length}{' '}
                              {t('errores pendientes|akats zuzentzeko')}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <section className="lh-box lh-stack">
                      <h2>{t('Más práctica|Praktika gehiago')}</h2>
                      <p>
                        {t('Problemas de respuesta numérica|Zenbakizko erantzuna duten problemak')}{' '}
                        · {Object.values(s.numberLab ?? {}).reduce((a, r) => a + r.done, 0)} /{' '}
                        {inArea('matematicas').length * variants}
                        {' · '}
                        {t('A la primera sin ayuda|Lehenengoan laguntzarik gabe')} ·{' '}
                        {Object.values(s.numberLab ?? {}).reduce((a, r) => a + r.independent, 0)}
                      </p>
                      <p>
                        {t('Autoevaluaciones completas|Autoebaluazio osatuak')} ·{' '}
                        {
                          Object.values(s.rubrics ?? {}).filter(
                            (c) => c.filter(Boolean).length === 3,
                          ).length
                        }{' '}
                        / {lessons.length}
                      </p>
                    </section>
                    <BayReport {...bay} />
                    {!!s.checks?.length && (
                      <>
                        <h2>{t('Últimos retos sin pistas|Pistarik gabeko azken erronkak')}</h2>
                        {s.checks.slice(0, 6).map((v, i) => (
                          <div className="lh-stat" key={i}>
                            <strong>{v.name}</strong>
                            <span>{v.day}</span>
                            <b>
                              {v.hits}/{v.total}
                            </b>
                          </div>
                        ))}
                      </>
                    )}
                    <h2>
                      {t('Proyectos revisados por mí|Nik berrikusitako proiektuak')} ·{' '}
                      {projects.filter(projectDone).length}/{projects.length}
                    </h2>
                    {projects.filter(projectDone).map((p) => (
                      <p key={p.id}>{t(p.title)}</p>
                    ))}
                    <button className="link" onClick={() => go('review')}>
                      {t('Ir a repaso|Joan berrikustera')}
                      <ArrowRight />
                    </button>
                  </section>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </>
  );
}
