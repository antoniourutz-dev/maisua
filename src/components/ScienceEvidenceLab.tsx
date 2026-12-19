import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import type { ScienceTopic } from '../data/scienceReasoning';

type Scenario = { label: string; readings: number[][]; correct: number; feedback: string };
type Lab = {
  title: string; intro: string; question: string; times: number[]; timeLabel: string; axis: string;
  units: string; keys: string[]; ticks: number[]; options: string[]; scenes: [Scenario, Scenario];
};

export const scienceLabs: Record<ScienceTopic, Lab> = {
  'sci-t2': {
    title: 'Evidence lab · Follow the thermometer',
    intro: 'Model data, not a practical experiment. A heater stays on while a sensor measures a pure water sample at normal air pressure.',
    question: 'What is the best explanation from minute 2 to minute 4?',
    times: [0, 2, 4, 6], timeLabel: 'Time (min)', axis: 'Temperature', units: '°C',
    keys: ['Sample'], ticks: [-10, 0, 10, 20, 30, 40],
    options: ['Ice melts at a steady temperature.', 'Liquid water warms without boiling.', 'The heater transfers no energy.'],
    scenes: [
      { label: 'Sample A', readings: [[-10, 0, 0, 10]], correct: 0,
        feedback: 'The graph stays at 0 °C from minute 2 to 4 even with the heater on. For pure water at this pressure and on this heating path, that is the melting interval.' },
      { label: 'Sample B', readings: [[10, 20, 30, 40]], correct: 1,
        feedback: 'From minute 2 to 4 the temperature rises from 20 °C to 30 °C. Both readings are between the melting and boiling points at normal air pressure.' },
    ],
  },
  'sci-t3': {
    title: 'Evidence lab · The twenty-second trip',
    intro: 'Model data for two robots on separate straight tracks. Distance is cumulative. Both clocks run for 20 s, even when a robot stops.',
    question: 'Who has the higher average speed over the full 20 s?',
    times: [0, 5, 10, 15, 20], timeLabel: 'Time (s)', axis: 'Distance', units: 'm',
    keys: ['Robot A', 'Robot B'], ticks: [0, 10, 20, 30, 40],
    options: ['Robot A', 'Robot B', 'They have the same average speed.'],
    scenes: [
      { label: 'Run 1', readings: [[0, 20, 40, 40, 40], [0, 10, 20, 30, 40]], correct: 2,
        feedback: 'Both travel 40 m in 20 s: 2 m/s. A is faster while moving, but it stops at 10 s. The flat section still counts toward elapsed time.' },
      { label: 'Run 2', readings: [[0, 15, 30, 30, 30], [0, 10, 20, 30, 40]], correct: 1,
        feedback: 'A travels 30 m in 20 s, or 1.5 m/s. B travels 40 m in 20 s, or 2 m/s. A is faster at first, but B has the higher average over the full trip.' },
    ],
  },
};

export function ScienceEvidenceLab({ topicId }: { topicId: ScienceTopic }) {
  const lab = scienceLabs[topicId];
  const [scene, setScene] = useState(0);
  const [prediction, setPrediction] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const run = lab.scenes[scene];
  const x = (n: number) => 51 + n * 283 / (lab.times.length - 1);
  const min = lab.ticks[0], max = lab.ticks[lab.ticks.length - 1];
  const y = (n: number) => 147 - (n - min) * 114 / (max - min);
  const colours = ['#0f766e', '#6d28d9'];
  return (
    <section aria-label={lab.title} lang="en" className="space-y-4 rounded-2xl border border-teal-200 bg-teal-50/60 p-4 sm:p-6">
      <header>
        <p className="flex items-center gap-2 text-sm font-bold text-teal-800"><FlaskConical size={18} aria-hidden="true" /> Read · Predict · Check</p>
        <h3 className="font-display text-xl font-bold text-slate-950">{lab.title}</h3>
        <p className="mt-1 text-sm text-slate-700">{lab.intro}</p>
      </header>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="mb-1 text-sm font-semibold">Choose a data set</legend>
        {lab.scenes.map(({ label }, i) => <label key={label} className="flex min-h-11 items-center gap-2 rounded-lg border border-teal-200 bg-white px-3 text-sm">
          <input type="radio" name={'lab-' + topicId} checked={scene === i} onChange={() => { setScene(i); setPrediction(null); setRevealed(false); }} />
          {label}
        </label>)}
      </fieldset>
      <figure className="max-w-xl rounded-xl bg-white p-2">
        <svg viewBox="0 0 360 184" aria-hidden="true" className="w-full">
          <text x="54" y="21" fontSize="12" fontWeight="bold">{lab.axis} ({lab.units})</text>
          {lab.ticks.map(n => <g key={n}>
            <line x1="51" y1={y(n)} x2="334" y2={y(n)} stroke="#cbd5e1" />
            <text x="43" y={y(n) + 4} textAnchor="end" fontSize="11">{n}</text>
          </g>)}
          <path d="M51 33 V147 H334" fill="none" stroke="#334155" />
          {lab.times.map((n, i) => <text key={n} x={x(i)} y="163" textAnchor="middle" fontSize="11">{n}</text>)}
          <text x="193" y="179" textAnchor="middle" fontSize="12" fontWeight="bold">{lab.timeLabel}</text>
          {run.readings.map((line, i) => <g key={lab.keys[i]}>
            <polyline points={line.map((n, j) => x(j) + ',' + y(n)).join(' ')} fill="none" stroke={colours[i]} strokeWidth="3" strokeDasharray={i ? '7 4' : undefined} />
            {line.map((n, j) => i ? <rect key={j} x={x(j) - 2} y={y(n) - 2} width="4" height="4" fill={colours[i]} /> : <circle key={j} cx={x(j)} cy={y(n)} r="3" fill={colours[i]} />)}
          </g>)}
        </svg>
        <figcaption className="px-2 text-xs text-slate-700">
          {lab.keys.join(' (solid) · ')}{lab.keys.length > 1 ? ' (dashed)' : ' (solid)'}
        </figcaption>
        <details className="px-2 pt-2">
          <summary className="cursor-pointer text-sm font-semibold text-teal-900">Read the same data as a table</summary>
          <table className="mt-2 w-full text-left text-xs sm:text-sm">
            <thead><tr><th scope="col">{lab.timeLabel}</th>{lab.keys.map(k => <th key={k} scope="col">{k} ({lab.units})</th>)}</tr></thead>
            <tbody>{lab.times.map((n, i) => <tr key={n}><th className="font-normal" scope="row">{n}</th>
              {run.readings.map((series, j) => <td key={lab.keys[j]}>{series[i]}</td>)}</tr>)}</tbody>
          </table>
        </details>
      </figure>
      <div className="flex flex-wrap items-end gap-3">
        <label className="grid min-w-0 gap-1 text-sm font-semibold">
          {lab.question}
          <select className="min-h-11 w-full rounded-lg border border-teal-300 bg-white px-2 font-normal" value={prediction ?? ''} onChange={e => { setPrediction(e.target.value === '' ? null : Number(e.target.value)); setRevealed(false); }}>
            <option value="">Choose a prediction</option>
            {lab.options.map((o, i) => <option value={i} key={o}>{o}</option>)}
          </select>
        </label>
        <button type="button" className="min-h-11 rounded-lg bg-teal-800 px-3 text-sm font-bold text-white disabled:opacity-50" onClick={() => setRevealed(true)} disabled={prediction === null}>Check the evidence</button>
      </div>
      {revealed && <p role="status" className="rounded-lg border border-teal-200 bg-white p-3 text-sm">
        <strong>{prediction === run.correct ? 'The data support your prediction. ' : 'Compare your prediction with the readings. '}</strong>{run.feedback}
      </p>}
    </section>
  );
}
