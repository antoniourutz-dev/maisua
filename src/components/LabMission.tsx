import { useOptionOrder } from '../utils/useOptionOrder';
import { useState } from 'react';
import { RotateCcw, Lightbulb, Check, Layers } from 'lucide-react';
import { type LabId, missions } from '../data/labMissions';
import { lessonById, metaFor } from '../utils/learning';
import { useLearning } from './Learning';
import { uid } from '../utils/presentations';

export function LabMission({ id }: { id: LabId }) {
  const { studio, answer, updateStudio, questionHelp } = useLearning();
  const [chosen, pick] = useState<number>();
  const [show, hint] = useState(false);
  const m = missions[id];
  const ordering = useOptionOrder([m]);
  const subject = lessonById.get(m.topic)!.subject;
  const language = metaFor(subject).language;
  const labels = {
    castellano: ['Predice y comprueba', 'Qué probar', 'Repetir', 'Crear tarjeta', 'En mis tarjetas'],
    euskera: [
      'Aurreikusi eta egiaztatu',
      'Zer probatu',
      'Berriro',
      'Sortu txartela',
      'Nire txarteletan',
    ],
    english: ['Predict and check', 'What to try', 'Retry', 'Create flashcard', 'In my cards'],
    francais: ['Prévois et vérifie', 'À essayer', 'Réessayer', 'Créer une fiche', 'Dans mes fiches'],
  }[language];
  const saved = studio.flashcards.some((c) => c.front === m.prompt);
  return (
    <section className="sheet lab-mission">
      <div className="section-title">
        <strong>{labels[0]}</strong>
        <button className="link" aria-expanded={show} onClick={() => { if (!show) questionHelp('lab/' + id); hint(!show); }}>
          <Lightbulb />
          {labels[1]}
        </button>
      </div>
      <h3>{m.prompt}</h3>
      {show && <p>{m.experiment}</p>}
      <div className="answers">
        {ordering.options[0].map(({ text: o, originalIndex: i }) => (
          <button
            key={i}
            disabled={chosen !== undefined}
            className={
              chosen === undefined ? '' : i === m.correctIndex ? 'correct' : chosen === i ? 'miss' : ''
            }
            onClick={() => {
              pick(i);
              answer('lab/' + id, i);
            }}
          >
            {o}
            {chosen !== undefined && i === m.correctIndex && <Check size={18} />}
          </button>
        ))}
      </div>
      {chosen !== undefined && (
        <div role="status" className="feedback">
          <strong>
            {chosen === m.correctIndex ? '✓' : '→'} {m.options[m.correctIndex]}
          </strong>
          <p>{m.explanation}</p>
          <div className="actions">
            <button
              onClick={() => {
                ordering.reshuffle();
                pick(undefined);
                hint(true);
              }}
            >
              <RotateCcw />
              {labels[2]}
            </button>
            <button
              disabled={saved}
              onClick={() =>
                updateStudio((s) => ({
                  ...s,
                  flashcards: [
                    {
                      id: uid(),
                      box: 1 as const,
                      createdAt: Date.now(),
                      subjectId: subject,
                      front: m.prompt,
                      back: m.options[m.correctIndex] + '\n' + m.explanation,
                    },
                    ...s.flashcards,
                  ],
                }))
              }
            >
              <Layers />
              {labels[saved ? 4 : 3]}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
