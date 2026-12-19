import { useState, type ReactNode } from 'react';
import { sciencePractice, scienceTitles, type ScienceTopic } from '../data/scienceReasoning';
import { useLearning } from './Learning';
import { shuffled } from '../utils/play';

export function ScienceReasoningPractice({ initialTopic = 'sci-t2', completed, onComplete, legacy }: {
  initialTopic?: ScienceTopic;
  completed: string[];
  onComplete: (id: string) => void;
  legacy: ReactNode;
}) {
  const [topic, setTopic] = useState<ScienceTopic | 'legacy'>(initialTopic);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [orders] = useState(() => Object.fromEntries(sciencePractice.map(q => [q.id, shuffled(q.options.map((_, i) => i))])));
  const { answer } = useLearning();
  const questions = sciencePractice.filter(q => q.topicId === topic);
  const q = questions[idx];
  function move(next: number) { setIdx(next); setPicked(null); setShowHint(false); }
  return <section lang="en" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6" aria-label="Science reasoning practice">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="text-sm font-bold text-teal-800">Science CLIL · Guided practice</p>
        <h2 className="font-display text-2xl font-bold text-slate-950">Think with the evidence</h2>
      </div>
      <label className="grid max-w-full gap-1 text-sm font-semibold">
        Choose a topic
        <select value={topic} onChange={e => { setTopic(e.target.value as typeof topic); move(0); }} className="min-h-11 rounded-lg border border-teal-200 bg-white px-2">
          <option value="sci-t2">{scienceTitles['sci-t2']}</option>
          <option value="sci-t3">{scienceTitles['sci-t3']}</option>
          <option value="legacy">Original practice</option>
        </select>
      </label>
    </div>
    {!q ? legacy : <article className="space-y-4 rounded-xl border border-teal-200 bg-teal-50/50 p-4" key={q.id}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-700">{q.skill} · {questions.filter(item => completed.includes(item.id)).length}/{questions.length} completed</p>
        <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">
          Choose a question
          <select value={idx} onChange={e => move(Number(e.target.value))} className="min-h-11 rounded-lg border border-teal-200 bg-white px-2">
            {questions.map((item, i) => <option key={item.id} value={i}>{i + 1} of {questions.length}{completed.includes(item.id) ? ' · done' : ''}</option>)}
          </select>
        </label>
      </div>
      <p className="rounded-lg bg-white p-3 text-sm leading-relaxed text-slate-800">{q.context}</p>
      <h3 className="font-display text-xl font-bold text-slate-950">{q.prompt}</h3>
      <details className="text-sm text-teal-950">
        <summary className="cursor-pointer font-semibold">Understand the English</summary>
        <p className="mt-1">{q.languageHelp}</p>
      </details>
      {picked === null && <div>
        <button type="button" className="min-h-11 font-semibold text-teal-900 underline" aria-expanded={showHint} onClick={() => setShowHint(!showHint)}>{showHint ? 'Hide reasoning hint' : 'Show reasoning hint'}</button>
        {showHint && <p className="text-sm text-slate-800">{q.hint}</p>}
      </div>}
      <div className="grid gap-2" role="group" aria-label="Answer options">
        {orders[q.id].map(i => <button key={i} type="button" disabled={picked !== null}
          className={'min-h-12 rounded-lg border bg-white p-3 text-left text-sm font-semibold ' +
            (picked !== null && i === q.correctIndex ? 'border-emerald-500 text-emerald-900' :
             picked === i ? 'border-rose-500 text-rose-900' : 'border-slate-200 hover:border-teal-500')}
          onClick={() => { if (picked !== null) return; answer('science/practice/' + q.id, i); setPicked(i); if (i === q.correctIndex) onComplete(q.id); }}>
          {q.options[i]}
        </button>)}
      </div>
      {picked !== null && <p role="status" className="rounded-lg border border-teal-200 bg-white p-3 text-sm leading-relaxed">
        <strong>{picked === q.correctIndex ? 'Correct. ' : 'Not quite. '}</strong>{q.explanation}
      </p>}
      <div className="flex flex-wrap gap-3">
        <button type="button" className="min-h-11 rounded-lg border border-teal-200 bg-white px-3 text-sm font-bold disabled:opacity-40" disabled={idx === 0} onClick={() => move(idx - 1)}>Previous</button>
        {picked !== null && picked !== q.correctIndex &&
          <button type="button" className="min-h-11 rounded-lg border border-teal-200 bg-white px-3 text-sm font-bold" onClick={() => move(idx)}>Try again</button>}
        <button type="button" className="min-h-11 rounded-lg bg-teal-800 px-3 text-sm font-bold text-white disabled:opacity-40" disabled={idx === questions.length - 1} onClick={() => move(idx + 1)}>Next</button>
      </div>
    </article>}
  </section>;
}
