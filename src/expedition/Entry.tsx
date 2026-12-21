import { ArrowRight, ChartNoAxesColumn, MountainSnow } from 'lucide-react';
import { tr } from '../primary/course';
import {
  concept,
  dueCount,
  skills,
  track,
  type Grade,
  type Language,
  type Journey,
  type Skill,
} from './path';
import './entry.css';
export function TrailLink({
  grade,
  lang,
  today,
  j,
  open,
  focus,
  report = false,
}: {
  grade: Grade;
  lang: Language;
  today: string;
  j?: Journey;
  open: () => void;
  focus?: Skill;
  report?: boolean;
}) {
  const t = (s: string) => tr(s, lang);
  const due = dueCount(j, today);
  const done = skills.filter((s) => track(j, s).count).length;
  return (
    <button className="xp-entry" lang={lang} onClick={open}>
      <span>{report ? <ChartNoAxesColumn /> : <MountainSnow />}</span>
      <span>
        <b>
          {report
            ? t('Informe de la expedición|Espedizioaren txostena')
            : t('Expedición matemática|Matematika espedizioa')}
        </b>
        <span>
          {focus
            ? t(concept(grade, focus))
            : due
              ? due + ' ' + t('para repasar|berrikusteko')
              : done
                ? done + '/6 ' + t('estaciones exploradas|geltoki aztertuta')
                : t(
                    '6 estaciones · Construye, prueba y explica|6 geltoki · Eraiki, probatu eta azaldu',
                  )}
        </span>
      </span>
      <ArrowRight />
    </button>
  );
}
