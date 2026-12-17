import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
export function SubjectPicker({
  value,
  change,
}: {
  value: SubjectId;
  change: (value: SubjectId) => void;
}) {
  return (
    <select
      className="field"
      aria-label="Materia del diseño"
      value={value}
      onChange={(e) => change(e.target.value as SubjectId)}
    >
      {ALL_SUBJECTS_CATALOG.map((s) => (
        <option key={s.id} value={s.id}>
          {s.shortTitle}
        </option>
      ))}
    </select>
  );
}
