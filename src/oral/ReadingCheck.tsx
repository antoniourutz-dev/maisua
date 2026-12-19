import { useOptionOrder } from '../utils/useOptionOrder';
import type { Challenge } from './challenges';
import type { Voice } from './useVoice';
import { Check, X } from 'lucide-react';

export type Answers = Record<number, number[]>;

export function ReadingCheck({
  voice: v,
  index,
  tasks,
  answers,
  choose,
}: {
  voice: Voice;
  index: number;
  tasks: Challenge[];
  answers: Answers;
  choose: (i: number) => void;
}) {
  const { language, locale, t } = v;
  const task = tasks[index];
  const ordering = useOptionOrder(tasks.map((task) => ({ options: task.options, correctIndex: task.answer })));
  const attempts = answers[index] ?? [];
  const solved = attempts.includes(task.answer);
  const firstTry = tasks.filter((entry, i) => answers[i]?.[0] === entry.answer).length;
  return (
    <div className="oralQuiz">
      <div className="oralRow">
        <small>{t.understand}</small>
        <small>
          {t.firstTry} · {firstTry} / {tasks.length}
        </small>
      </div>
      <strong>{task.question[language]}</strong>
      <div className="oralButtons" lang={locale}>
        {ordering.options[index].map(({ text: option, originalIndex: i }) => {
          const picked = attempts.includes(i);
          return (
            <button
              key={i}
              disabled={v.busy || solved || picked}
              className={picked ? (i === task.answer ? 'right' : 'wrong') : ''}
              onClick={() => choose(i)}
            >
              {picked && (i === task.answer ? <Check /> : <X />)}
              {option}
            </button>
          );
        })}
      </div>
      <div role="status">
        {attempts.length > 0 && (
          <p>
            {solved ? t.correct : t.incorrect} <strong lang={locale}>«{task.evidence}»</strong>
          </p>
        )}
      </div>
    </div>
  );
}
