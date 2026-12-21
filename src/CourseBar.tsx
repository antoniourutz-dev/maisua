import { GraduationCap, Check } from 'lucide-react';
import './course-bar.css';

const grades = ['lh3', 'lh4', 'eso1'] as const;
export type Level = (typeof grades)[number];
export function currentLevel(): Level {
  const requested = new URLSearchParams(location.search).get('curso');
  try {
    const level = grades.find((g) => g === (requested ?? localStorage.getItem('maisua.course')));
    if (level) {
      localStorage.setItem('maisua.course', level);
      return level;
    }
  } catch {
    /* URLs remain usable without persistent storage. */
  }
  return grades.find((g) => g === requested) ?? 'eso1';
}

export function CourseBar({ grade, eu = false }: { grade: Level; eu?: boolean }) {
  return (
    <div className="course-strip">
      <div>
        <strong>
          <GraduationCap size={19} />
          {eu ? 'Nire ikasturtea' : 'Mi curso'}
        </strong>
        <nav aria-label={eu ? 'Aldatu ikasturtea' : 'Cambiar de curso'}>
          {grades.map((g, i) => (
            <a key={g} href={'?curso=' + g} aria-current={g === grade ? 'page' : undefined}>
              {g === grade && <Check size={15} />}
              {(eu ? ['LH 3', 'LH 4', 'DBH 1'] : ['3.º Primaria', '4.º Primaria', '1.º ESO'])[i]}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
