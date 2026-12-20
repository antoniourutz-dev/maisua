import { useLearning } from './Learning';
import { masterySummary } from '../utils/masteryPoints';
import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Gamepad2,
  Lock,
  RotateCcw,
  Search,
  Star,
} from 'lucide-react';
import type { AppView, CourseProgress, CurriculumBlockId, UnitId } from '../types/course';
import type { SubjectId } from '../types/subjects';
import { CURRICULUM_COVERAGE_BY_SUBJECT } from '../data/curriculumCoverage';
import { UNIT1_META } from '../data/unit1Morphology';
import { UNIT2_META } from '../data/unit2Verbs';
import { UNIT3_META } from '../data/unit3Syntax';
import { UNIT4_META } from '../data/unit4Accentuation';
import { UNIT5_META } from '../data/unit5LanguagesEuskadi';
import { UNIT6_META } from '../data/unit6Communication';
import { UNIT7_META } from '../data/unit7Literature';
import {
  calculateCourseCompletion,
  calculateTotalStars,
  calculateUnitStars,
  getStudentRank,
  MAX_COURSE_STARS,
} from '../utils/courseEngine';
import { getUnlockedAchievements } from '../utils/gamesEngine';

import { SubjectSwitcherPopover } from './SubjectSwitcherPopover';

interface HomeDashboardProps {
  progress: CourseProgress;
  onOpenUnit: (unitId: UnitId) => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onNavigate: (view: AppView) => void;
  onBackToHub: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onResetProgress: () => void;
}

interface HomeUnitCardData {
  id: UnitId;
  number: string;
  blockId: CurriculumBlockId;
  blockLabel: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  topics: string;
  illustration?: string;
  illustrationAlt?: string;
}

const UNITS_LIST: HomeUnitCardData[] = [
  {
    ...UNIT1_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Determinantes · Sustantivos · Adjetivos · Pronombres · 23 preposiciones · Formación de palabras y semántica',
  },
  {
    ...UNIT2_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Amar, temer y partir · 10 tiempos de Indicativo · Subjuntivo · Imperativo · Voz pasiva · Plantilla de 8 datos',
  },
  {
    ...UNIT3_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'SN, SV, SAdj, SAdv, SPrep · Sujeto expreso, omitido e impersonal · PV y PN · Atributo, CD, CI, CC y CPvo',
  },
  {
    ...UNIT4_META,
    blockId: 'bloque4',
    blockLabel: 'Bloque 4 · Reflexión lingüística',
    topics:
      'Diptongo, hiato y triptongo · Agudas, llanas y esdrújulas · Tilde diacrítica · Ortografía b/v, g/j, h y puntuación',
  },
  {
    ...UNIT5_META,
    topics:
      'Bilingüismo en Euskadi · Origen del euskera · Euskaltzaindia · Lenguas cooficiales · Vasquismos y condicional vasco',
    illustrationAlt:
      'Ilustración pastel de las colinas verdes de Euskadi con un faro costero, ovejas latxas y libros abiertos',
  },
  {
    ...UNIT6_META,
    topics:
      '6 elementos de comunicación · Adecuación, coherencia y cohesión · Conectores · 5 modalidades · Noticias 6W y bulos',
    illustrationAlt:
      'Ilustración pastel de un micrófono de pódcast, aviones de papel, revista escolar y lupa para verificar noticias',
  },
  {
    ...UNIT7_META,
    topics:
      'Narrativa, lírica y teatro · Medir versos con sinalefa · Rima asonante y consonante · 7 figuras retóricas de 1º ESO',
    illustrationAlt:
      'Ilustración pastel de un libro de cuentos abierto con castillos mágicos, luna creciente, máscaras de teatro y pluma',
  },
];

const BLOCK_FILTERS: { id: 'all' | CurriculumBlockId; label: string }[] = [
  { id: 'all', label: 'Todas (7)' },
  { id: 'bloque4', label: 'Bloque 4 · Lengua (4)' },
  { id: 'bloque1', label: 'Bloque 1 · Euskadi' },
  { id: 'bloque2', label: 'Bloque 2 · Comunicación' },
  { id: 'bloque3', label: 'Bloque 3 · Literatura' },
];

export function HomeDashboard({
  progress,
  onOpenUnit,
  onOpenSubject,
  onNavigate,
  onBackToHub,
  onOpenSearch,
  onResetProgress,
}: HomeDashboardProps) {
  const [activeBlock, setActiveBlock] = useState<'all' | CurriculumBlockId>('all');

  const lenguaCoverage = CURRICULUM_COVERAGE_BY_SUBJECT.lengua;

  const totalStars = calculateTotalStars(progress);
  const completionPct = calculateCourseCompletion(progress);
  const { state } = useLearning();
  const studentRank = getStudentRank(totalStars, masterySummary(state.mastery, 'lengua').points);
  const achievements = getUnlockedAchievements(progress);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const recommendedUnit =
    UNITS_LIST.find((u) => calculateUnitStars(progress.units[u.id]) < 3)?.id ?? 'u1';

  const visibleUnits =
    activeBlock === 'all' ? UNITS_LIST : UNITS_LIST.filter((u) => u.blockId === activeBlock);

  return (
    <section className="page lengua">
      <div className="section-title">
        <button className="link" onClick={onBackToHub}>
          <ArrowLeft />
          Materias
        </button>
        <SubjectSwitcherPopover
          currentSubjectId="lengua"
          language="castellano"
          onSelectSubject={onOpenSubject}
        />
      </div>
      <div className="subject-title">
        <div>
          <small>1.º ESO · 7 unidades · {completionPct}%</small>
          <h1>Lengua Castellana y Literatura</h1>
        </div>
        <button className="primary" onClick={() => onOpenUnit(recommendedUnit)}>
          {totalStars ? 'Continuar' : 'Empezar'} · Unidad {recommendedUnit.slice(1)}
          <ArrowRight />
        </button>
      </div>
      <div className="actions">
        <button onClick={() => onOpenSearch()}>
          <Search />
          Buscar tema
        </button>
        <button onClick={() => onNavigate({ type: 'games', subject: 'lengua' })}>
          <Gamepad2 />
          Juegos
        </button>
        <button onClick={() => onNavigate({ type: 'summary' })}>
          <BookOpen />
          Resumen visual
        </button>
        <button onClick={() => onNavigate({ type: 'review', subject: 'lengua' })}>
          <RotateCcw />
          Repasar
        </button>
        <button onClick={() => onNavigate({ type: 'exam' })}>
          Simulacro · 28 preguntas{' '}
          {progress.bestExam && ' · ' + progress.bestExam.gradeOver10.toFixed(1) + '/10'}
        </button>
      </div>
      <div className="section-title">
        <h2>Unidades</h2>
        <select
          className="compact"
          value={activeBlock}
          onChange={(e) => setActiveBlock(e.target.value as typeof activeBlock)}
          aria-label="Filtrar por bloque"
        >
          {BLOCK_FILTERS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
      <div className="course-grid">
        {visibleUnits.map((u) => {
          const current = progress.units[u.id];
          return (
            <button key={u.id} className="sheet" onClick={() => onOpenUnit(u.id)}>
              <div className="section-title">
                <small>
                  {u.number} · {u.estimatedMinutes} min
                </small>
                <small>
                  <Star />
                  {calculateUnitStars(current)}/3
                </small>
              </div>
              <h3>{u.title}</h3>
              <p>{u.subtitle}</p>
              <span>
                {current.bestTestScore !== null
                  ? 'Prueba · ' + current.bestTestScore + '/' + current.testTotal +
                    (current.bestTestBeforeOptionCorrection ? ' · anterior a la corrección' : '')
                  : 'Abrir unidad'}
                <ArrowRight />
              </span>
            </button>
          );
        })}
      </div>
      <details className="sheet">
        <summary>
          Progreso · {totalStars}/{MAX_COURSE_STARS} estrellas · {unlockedCount} de {achievements.length}{' '}
          medallas
        </summary>
        <h3>{studentRank.title}</h3>
        <p>{studentRank.nextMilestone}</p>
        {achievements.map((a) => (
          <div key={a.title} className="work-row">
            {a.unlocked ? <Award /> : <Lock />}
            <div>
              {a.title}
              <p>{a.requirement}</p>
            </div>
          </div>
        ))}
      </details>
      <details className="sheet">
        <summary>
          {lenguaCoverage.blocksTitle} · {lenguaCoverage.decreeRef}
        </summary>
        {lenguaCoverage.blocks.map((b) => (
          <p key={b}>{b}</p>
        ))}
        <p>{lenguaCoverage.scopeNote}</p>
      </details>
      <footer>
        <button className="link" onClick={onResetProgress}>
          Reiniciar progreso de todas las materias
        </button>
      </footer>
    </section>
  );
}
