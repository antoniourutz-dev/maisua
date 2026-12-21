import { useCourseWorkshop } from '../components/WorkshopContext';
import type { SubjectId } from '../types/subjects';
export function SubjectPicker({
  value,
  change,
}: {
  value: SubjectId;
  change: (value: SubjectId) => void;
}) {
  const { catalog } = useCourseWorkshop();
  return (
    <select
      className="field"
      aria-label="Materia del diseño"
      value={value}
      onChange={(e) => change(e.target.value as SubjectId)}
    >
      {catalog.map((s) => (
        <option key={s.id} value={s.id}>
          {s.shortTitle}
        </option>
      ))}
    </select>
  );
}
