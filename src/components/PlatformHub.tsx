import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Flame,
  Layers,
  Lightbulb,
  NotebookPen,
  Palette,
  Presentation,
  Plus,
  Search,
  Star,
  Trophy,
} from 'lucide-react';
import type { CourseProgress } from '../types/course';
import type { PlatformSubjectsProgress, SubjectAreaId, SubjectId } from '../types/subjects';
import type { StudyStudioState } from '../types/studio';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import { projects } from '../data/projects';
import {
  getDailyMissions,
  getGlobalAchievements,
  type DailyEngagementState,
  type DailyMissionItem,
} from '../utils/engagementEngine';
import { dueQuestions, lessonById, lessons, metaFor } from '../utils/learning';
import { useLearning } from './Learning';
import { imageFor } from './Projects';
import { TrailLink } from '../expedition/Entry';
import './entry.css';

interface Props {
  page: 'hub' | 'catalog' | 'achievements';
  lenguaProgress: CourseProgress;
  subjectsProgress: PlatformSubjectsProgress;
  dailyEngagement: DailyEngagementState;
  onClaimMission: (id: DailyMissionItem['id'], reward: number) => void;
  onOpenSubject: (id: SubjectId) => void;
  studio: StudyStudioState;
  search: () => void;
  reset: () => void;
}

const catalogFilters: { id: 'all' | 'recent' | 'electives' | SubjectAreaId; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'recent', label: 'Vistas recientemente' },
  { id: 'lenguas', label: 'Lenguas' },
  { id: 'ciencias', label: 'Ciencias y tecnología' },
  { id: 'sociales', label: 'Sociales y ética' },
  { id: 'artes', label: 'Artes y deporte' },
  { id: 'electives', label: 'Optativas' },
];

const dateText = (key: string) =>
  new Date(key + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
const highlights = ['costa', 'salburua', 'radio', 'azoka'];

export function PlatformHub({
  page,
  lenguaProgress,
  subjectsProgress,
  dailyEngagement,
  onClaimMission,
  onOpenSubject,
  studio,
  search,
  reset,
}: Props) {
  const { state, go, today, library } = useLearning();
  const [filter, setFilter] = useState<(typeof catalogFilters)[number]['id']>('all');
  const [slide, setSlide] = useState(() =>
    Math.max(
      0,
      highlights.findIndex((id) => !state.work[id]?.done),
    ),
  );
  const feature = projects.find((p) => p.id === highlights[slide])!;
  const brief = feature[state.language];
  const due = dueQuestions(state.results, today);
  const recent = state.recent.map((id) => lessonById.get(id)).find(Boolean);
  const agenda = [
    ...studio.exams.filter((e) => e.date >= today).map((e) => ({ ...e, kind: 'Examen' })),
    ...studio.tasks.filter((t) => !t.done).map((t) => ({ ...t, kind: 'Tarea' })),
  ].sort((a, b) => a.date.localeCompare(b.date));
  const next = agenda[0];
  const agendaLesson =
    next && 'lessonId' in next && next.lessonId ? lessonById.get(next.lessonId) : undefined;
  const agendaSuggestion = next
    ? lessons.find((l) => l.subject === next.subjectId && !state.recent.includes(l.id))
    : undefined;
  const suggested =
    lessons.find((l) => l.subject === 'matematicas' && !state.recent.includes(l.id)) ?? lessons[0];
  const resume = recent ?? agendaLesson ?? agendaSuggestion ?? suggested;
  const entryLabel = recent ? 'ÚLTIMO TEMA ABIERTO' : agendaLesson ? 'SEGÚN TU AGENDA' :
    agendaSuggestion ? 'TEMA SUGERIDO' : 'PRIMER PASO';
  const entryHint = recent ? 'Vuelve al mismo tema y sigue a tu ritmo.' :
    agendaLesson ? 'Abre el tema enlazado desde tu agenda.' :
    agendaSuggestion ? 'Una sugerencia de la materia que tienes en la agenda.' :
    'Una lección para empezar. También puedes elegir cualquier materia.';
  const catalog = page === 'catalog';
  const all = ALL_SUBJECTS_CATALOG.filter((m) =>
    filter === 'all' ||
    (filter === 'recent' && state.recent.some((id) => lessonById.get(id)?.subject === m.id)) ||
    (filter === 'electives' && m.isOptativa) ||
    m.area === filter,
  );
  const missions = getDailyMissions(dailyEngagement);
  const badges = getGlobalAchievements(lenguaProgress, subjectsProgress);
  if (page === 'achievements')
    return (
      <div className="page narrow">
        <h1>Mi progreso</h1>
        <div className="panel stack">
          <h2>
            {lenguaProgress.points + subjectsProgress.points} puntos · {dailyEngagement.streakDays} días
            de racha
          </h2>
          {!!dailyEngagement.previousStreakDays && (
            <p>{dailyEngagement.previousStreakDays} días de racha anterior a la corrección.</p>
          )}
          <p>
            {Object.values(state.work).filter((w) => w.done).length} proyectos terminados ·{' '}
            {state.recent.length} lecciones abiertas
          </p>
          <button className="link" onClick={() => go({ type: 'review' })}>
            Ver resultados por materia <ArrowRight />
          </button>
        </div>
        <TrailLink grade={7} lang={state.language} j={state.expedition} today={today} report
          open={() => go({type: 'expedition', report: true})} />
        <h2>Misiones de hoy</h2>
        {missions.map((m) => (
          <div key={m.id} className="panel section-title">
            <div>
              <strong>{m.title}</strong>
              <p>
                {m.current}/{m.target} · {m.rewardPoints} puntos
              </p>
            </div>
            {m.completed ? (
              <button
                className="primary"
                disabled={m.claimed}
                onClick={() => onClaimMission(m.id, m.rewardPoints)}
              >
                {m.claimed ? 'Recogido' : 'Recoger'}
              </button>
            ) : (
              <button
                className="link"
                onClick={() =>
                  go(
                    m.id === 'play-game'
                      ? { type: 'games' }
                      : m.id === 'master-cards'
                        ? { type: 'subject', subjectId: 'matematicas', tab: 'flashcards' }
                        : { type: 'review' },
                  )
                }
              >
                Empezar <ArrowRight />
              </button>
            )}
          </div>
        ))}
        <h2>
          Logros · {badges.filter((b) => b.unlocked).length}/{badges.length}
        </h2>
        <div className="pair">
          {badges.map((b) => (
            <div className="panel" key={b.id}>
              <small>
                {b.unlocked ? (
                  <>
                    <Trophy />
                    Conseguido
                  </>
                ) : (
                  <>
                    <Star />
                    Por conseguir
                  </>
                )}
              </small>
              <h3>{b.title}</h3>
              <p>{b.description}</p>
            </div>
          ))}
        </div>
        <button className="link" onClick={reset}>
          Reiniciar progreso
        </button>
      </div>
    );
  return (
    <div className="page">
      {!catalog ? (
        <>
          <div className="section-title welcome">
            <div>
              <small>
                1.º ESO <i /> EUSKADI
              </small>
              <h1>Kaixo, ¿qué vamos a aprender hoy?</h1>
            </div>
            <button className="streak" onClick={() => go({ type: 'achievements' })}>
              <Flame />
              {dailyEngagement.streakDays ? dailyEngagement.streakDays + ' días de racha' : 'Mis retos'}
              <ChevronRight />
            </button>
          </div>
          <section aria-label="Tu próxima actividad" className="entry-start">
            <div className="entry-start-copy">
              <small><BookOpen aria-hidden="true" /> {entryLabel}</small>
              <p className="entry-kicker">{metaFor(resume.subject).shortTitle}</p>
              <h2>{resume.title}</h2>
              <p>{entryHint}</p>
              <div className="entry-actions">
                <button className="primary" onClick={() => go(resume.view)}>
                  {recent ? 'Retomar tema' : 'Empezar tema'} <ArrowRight aria-hidden="true" />
                </button>
                <button className="secondary" onClick={() => go({ type: 'catalog' })}>
                  Ver las 13 materias
                </button>
              </div>
            </div>
            <div className="entry-quick" aria-label="Accesos de estudio">
              <button onClick={() => go({ type: 'review', subject: due.length ? undefined : next?.subjectId })}>
                <Layers aria-hidden="true" />
                <span><strong>Repaso</strong><small>{due.length ? due.length + ' preguntas pendientes' : 'Prueba rápida de 5 preguntas'}</small></span>
                <ChevronRight aria-hidden="true" />
              </button>
              <button onClick={() => go({ type: 'studio', tab: 'calendario', date: next?.date })}>
                <CalendarDays aria-hidden="true" />
                <span><strong>{next ? next.kind + ' · ' + dateText(next.date) : 'Mi agenda'}</strong><small>{next?.title ?? 'Organiza tu semana'}</small></span>
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </section>
          <div className="entry-feature">
            <section className="feature" lang={state.language}>
              <img alt="" loading="lazy" src={imageFor(feature)} />
              <div className="feature-copy" aria-live="polite">
                <small>
                  <Compass />
                  {state.language === 'eu' ? 'PROIEKTUA' : 'PROYECTO DESTACADO'}
                </small>
                <h2>{brief.title}</h2>
                <p>
                  {state.language === 'eu'
                    ? [
                        'Erabili eskalako mapa bat euskal kostaldean ibilaldi bat antolatzeko.',
                        'Ikertu zaratak hegaztiei eragiten dien, datu simulatuak erabiliz.',
                        'Alderatu bi mezu eta prestatu albiste bat eskolako irratirako.',
                        'Kalkulatu deskontuak eta hitz egin euskaraz azokako bezeroekin.',
                      ][slide]
                    : [
                        'Usa un mapa a escala para planear una excursión por la costa vasca.',
                        'Investiga si el ruido afecta a las aves del humedal con datos de campo simulados.',
                        'Contrasta dos mensajes y prepara una noticia para la radio escolar.',
                        'Calcula descuentos y atiende en euskera en la feria de tu instituto.',
                      ][slide]}
                </p>
                <div className="tool-line">
                  <button className="primary" onClick={() => go({ type: 'projects', id: feature.id })}>
                    {state.language === 'eu'
                      ? 'Ireki proiektua'
                      : state.work[feature.id]?.done
                        ? 'Ver proyecto'
                        : state.work[feature.id]?.text
                          ? 'Continuar'
                          : 'Empezar proyecto'}
                    <ArrowRight />
                  </button>
                  <span>
                    <Clock3 />
                    {feature.minutes} min
                  </span>
                </div>
              </div>
              <div className="slide-controls">
                <button
                  aria-label="Proyecto anterior"
                  onClick={() => setSlide((slide + highlights.length - 1) % highlights.length)}
                >
                  <ChevronLeft />
                </button>
                <button
                  aria-label="Proyecto siguiente"
                  onClick={() => setSlide((slide + 1) % highlights.length)}
                >
                  <ChevronRight />
                </button>
              </div>
            </section>
          </div>
          {!!library.decks.length && (
            <button
              className="resume-deck"
              onClick={() => go({ type: 'studio', tab: 'presentaciones', id: library.decks[0].id })}
            >
              <Presentation />
              <span>Seguir editando</span>
              <strong>{library.decks[0].title || 'Sin título'}</strong>
              <ArrowRight />
            </button>
          )}
          {!!agenda.length && (
            <section className="panel">
              <div className="section-title">
                <h2>Mi agenda</h2>
                <button className="link" onClick={() => go({ type: 'studio', tab: 'calendario' })}>
                  Calendario <ArrowRight />
                </button>
              </div>
              {agenda.slice(0, 4).map((e) => {
                const lesson = 'lessonId' in e && e.lessonId ? lessonById.get(e.lessonId) : undefined;
                return (
                  <button
                    key={e.id}
                    className="progress-row"
                    onClick={() =>
                      go(
                        'deckId' in e && e.deckId
                          ? { type: 'studio', tab: 'presentaciones', id: e.deckId }
                          : (lesson?.view ?? { type: 'review', subject: e.subjectId }),
                      )
                    }
                  >
                    <strong>
                      {dateText(e.date)} · {metaFor(e.subjectId).shortTitle}
                    </strong>
                    <span>{e.title}</span>
                    <b>{lesson ? 'Abrir tema' : 'deckId' in e && e.deckId ? 'Ensayar' : 'Repasar'}</b>
                    <ChevronRight />
                  </button>
                );
              })}
            </section>
          )}
        </>
      ) : (
        <div className="section-title">
          <h1>Materias de 1.º de ESO</h1>
          <button className="secondary" onClick={search}>
            <Search />
            Buscar tema
          </button>
        </div>
      )}
      <TrailLink grade={7} lang={state.language} j={state.expedition} today={today}
        open={() => go({type: 'expedition'})} />
      <section className="subjects">
        {!catalog && (
          <div className="section-title">
            <h2>Mis materias</h2>
            <button className="link" onClick={() => go({ type: 'catalog' })}>
              Ver todas <ArrowRight />
            </button>
          </div>
        )}
        {catalog && (
          <>
            <p>
              En Ciencias de la Naturaleza puedes estudiar Biología y Geología en euskera y Física y
              Química en inglés. En las artísticas, tu centro organiza Música y/o Plástica. Consulta con
              tu tutor qué optativas cursas.
            </p>
            <div className="filters entry-filters" role="group" aria-label="Filtrar materias">
              {catalogFilters.map(({ id, label }) => (
                <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
                  {label}
                </button>
              ))}
            </div>
            <p className="fine" role="status">{all.length} de {ALL_SUBJECTS_CATALOG.length} materias</p>
          </>
        )}
        <div className="cards">
          {(catalog
            ? all
            : [...all]
                .sort((a, b) => {
                  const rank = (id: SubjectId) =>
                    state.recent.findIndex((x) => lessonById.get(x)?.subject === id);
                  const order = (id: SubjectId) => (rank(id) < 0 ? 100 : rank(id));
                  return order(a.id) - order(b.id);
                })
                .slice(0, 4)
          ).map((m) => {
            const units = lessons.filter((l) => l.subject === m.id);
            const read = units.filter((l) => state.recent.includes(l.id)).length;
            const name =
              m.id === 'lengua'
                ? 'Lengua Castellana'
                : m.id === 'geografia-historia'
                  ? m.title
                  : m.shortTitle;
            return (
              <button className="cover" onClick={() => onOpenSubject(m.id)} key={m.id}>
                <img
                  src={m.illustration}
                  loading="lazy"
                  alt=""
                />
                <div>
                  <h3>
                    {name}
                    <ChevronRight />
                  </h3>
                  {catalog && (
                    <p>
                      {m.id === 'science' || m.id === 'natur-zientziak'
                        ? 'Ciencias de la Naturaleza · '
                        : ''}
                      {m.subtitle}
                    </p>
                  )}
                  <span>
                    {read ? read + ' de ' + units.length + ' temas abiertos' : units.length + ' temas'}
                    <i />
                    {m.languageLabel.replace('En Castellano', 'Castellano')}
                  </span>
                  {read > 0 && <progress value={read} max={units.length} aria-label="Temas abiertos" />}
                </div>
              </button>
            );
          })}
          {catalog && (filter === 'all' || filter === 'electives') && (
            <button className="cover" onClick={() => go({ type: 'projects', id: 'bienestar' })}>
              <img src="/src/assets/images/mascot_study_hero_1797485759954.jpg" loading="lazy" alt="" />
              <div>
                <h3>
                  Bienestar físico y emocional <ChevronRight />
                </h3>
                <p>Ensaya una presentación y pide ayuda. Actividad introductoria de la optativa.</p>
                <span>
                  1 proyecto <i /> ES / EU
                </span>
              </div>
            </button>
          )}
        </div>
        {catalog && filter === 'recent' && !all.length && (
          <button className="secondary" onClick={() => setFilter('all')}>Todavía no has abierto ningún tema. Ver todas las materias</button>
        )}
      </section>
      {!catalog && (
        <section className="subjects">
          <h2>Herramientas de estudio</h2>
          <div className="cards shortcuts">
            <button onClick={() => go({ type: 'studio', tab: 'presentaciones' })}>
              <Presentation />
              Mis diseños
            </button>
            <button onClick={() => go({ type: 'notebook' })}>
              <NotebookPen />
              Mi cuaderno
            </button>
            <button onClick={() => go({ type: 'studio', tab: 'tarjetas' })}>
              <Layers />
              Mis tarjetas
            </button>
            <button onClick={() => go({ type: 'studio', tab: 'esquemas' })}>
              <Lightbulb />
              Esquemas
            </button>
            <button onClick={() => go({ type: 'studio', tab: 'pizarra' })}>
              <Palette />
              Pizarra
            </button>
          </div>
        </section>
      )}
      <footer>
        Maisua · Material de apoyo. Las pruebas son de práctica. Tu trabajo se guarda en este navegador.{' '}
        <a
          href="https://www.euskadi.eus/bopv2/datos/2023/06/2302729a.pdf#page=13"
          target="_blank"
          rel="noreferrer"
        >
          Decreto 77/2023, art. 13 ↗
        </a>
      </footer>
    </div>
  );
}
