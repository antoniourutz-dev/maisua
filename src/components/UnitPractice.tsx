import { useLearning } from './Learning';
import { useOptionOrder } from '../utils/useOptionOrder';
import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type {
  MorphWordItem,
  SyntaxChunk,
  UnitId,
  VerbTemplateFields,
} from '../types/course';
import { UNIT1_PRACTICE } from '../data/unit1Morphology';
import { UNIT2_PRACTICE, VERB_TIME_OPTIONS } from '../data/unit2Verbs';
import { UNIT3_PRACTICE } from '../data/unit3Syntax';
import {
  UNIT4_SYLLABLE_PRACTICE,
  UNIT4_TILDE_PRACTICE,
} from '../data/unit4Accentuation';
import { UNIT5_PRACTICE } from '../data/unit5LanguagesEuskadi';
import { UNIT6_PRACTICE } from '../data/unit6Communication';
import { UNIT7_PRACTICE } from '../data/unit7Literature';
import {
  checkSyllableAnswer,
  checkVerbTemplateAnswer,
} from '../utils/courseEngine';
import { EuskadiUnitPractice } from './EuskadiUnitPractice';

interface UnitPracticeProps {
  unitId: UnitId;
  completedIds: string[];
  onCompleteExercise: (unitId: UnitId, exerciseId: string, pointsEarned: number) => void;
}

export function UnitPractice({
  unitId,
  completedIds,
  onCompleteExercise,
}: UnitPracticeProps) {
  if (unitId === 'u1') {
    return (
      <Unit1MorphologyPractice
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u1', id, pts)}
      />
    );
  }
  if (unitId === 'u2') {
    return (
      <Unit2VerbPractice
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u2', id, pts)}
      />
    );
  }
  if (unitId === 'u3') {
    return (
      <Unit3SyntaxPractice
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u3', id, pts)}
      />
    );
  }
  if (unitId === 'u4') {
    return (
      <Unit4AccentPractice
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u4', id, pts)}
      />
    );
  }
  if (unitId === 'u5') {
    return (
      <EuskadiUnitPractice
        title="Práctica interactiva: Lenguas de Euskadi y España"
        subtitle="Pon a prueba tu dominio del plurilingüismo, los vasquismos y la norma del «si» condicional."
        accentTone="emerald"
        exercises={UNIT5_PRACTICE}
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u5', id, pts)}
      />
    );
  }
  if (unitId === 'u6') {
    return (
      <EuskadiUnitPractice
        title="Práctica interactiva: Comunicación, textos y antibulos"
        subtitle="Distingue código y canal, elige conectores de 10 y detecta noticias falsas."
        accentTone="sky"
        exercises={UNIT6_PRACTICE}
        completedIds={completedIds}
        onComplete={(id, pts) => onCompleteExercise('u6', id, pts)}
      />
    );
  }
  return (
    <EuskadiUnitPractice
      title="Práctica interactiva: Géneros literarios, métrica y figuras"
      subtitle="Mide versos con sinalefa, clasifica rimas e identifica recursos literarios."
      accentTone="fuchsia"
      exercises={UNIT7_PRACTICE}
      completedIds={completedIds}
      onComplete={(id, pts) => onCompleteExercise('u7', id, pts)}
    />
  );
}

/* ---------------- UNIT 1: WORD-BY-WORD MORPHOLOGY ---------------- */
const MORPH_CATEGORIES: MorphWordItem['category'][] = [
  'Determinante',
  'Sustantivo',
  'Adjetivo',
  'Pronombre',
  'Verbo',
  'Adverbio',
  'Preposición',
  'Conjunción',
  'Interjección',
];

function Unit1MorphologyPractice({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const { masteryAttempt } = useLearning();
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [selectedWordIdx, setSelectedWordIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, MorphWordItem['category']>>({});

  const exercise = UNIT1_PRACTICE[sentenceIdx];
  const wordItem = exercise.words[selectedWordIdx];
  const answerKey = `${exercise.id}-${selectedWordIdx}`;
  const chosen = answers[answerKey];
  const isCorrect = chosen === wordItem.category;

  const solvedInSentence = exercise.words.filter(
    (w, i) => answers[`${exercise.id}-${i}`] === w.category
  ).length;

  const handleChoose = (cat: MorphWordItem['category']) => {
    masteryAttempt('unit/u1/' + answerKey, 'lengua', 'practice',
      completedIds.includes(exercise.id) ? 'prior' : cat === wordItem.category ? 'first-correct' : 'first-miss');
    const next = { ...answers, [answerKey]: cat };
    setAnswers(next);

    const allSolved = exercise.words.every(
      (w, i) => next[`${exercise.id}-${i}`] === w.category
    );
    if (allSolved) {
      onComplete(exercise.id, 30);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {UNIT1_PRACTICE.map((ex, idx) => {
          const done = completedIds.includes(ex.id);
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setSentenceIdx(idx);
                setSelectedWordIdx(0);
              }}
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                idx === sentenceIdx
                  ? 'bg-violet-700 text-white border-violet-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-violet-50/60'
              }`}
            >
              {done ? '✓ ' : ''}
              {ex.title}
            </button>
          );
        })}
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <p className="text-sm text-slate-500">
              Nivel: {exercise.level} · Pulsa cada palabra y elige su categoría gramatical
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Análisis morfológico completo palabra por palabra
            </h3>
          </div>
          <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
            {solvedInSentence}/{exercise.words.length} palabras acertadas
          </span>
        </div>

        {/* Clickable words in sentence */}
        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Palabras de la oración">
          {exercise.words.map((w, idx) => {
            const key = `${exercise.id}-${idx}`;
            const userCat = answers[key];
            const right = userCat === w.category;
            const active = idx === selectedWordIdx;

            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedWordIdx(idx)}
                className={`px-4 py-3 rounded-xl border text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : right
                    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                    : userCat
                    ? 'bg-rose-50 text-rose-900 border-rose-300'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-blue-400'
                }`}
              >
                <span>{w.word}</span>
                {right && <span className="ml-2 text-xs font-mono">✓</span>}
              </button>
            );
          })}
        </div>

        {/* Active word classification */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 sm:p-6 space-y-5">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <span className="text-sm text-slate-500">Palabra seleccionada:</span>
              <div className="font-display text-3xl font-bold text-slate-900 mt-0.5">
                «{wordItem.word}»
              </div>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Palabra {selectedWordIdx + 1} de {exercise.words.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {MORPH_CATEGORIES.map((cat) => {
              const isSelected = chosen === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleChoose(cat)}
                  className={`px-4 py-3 rounded-xl border text-sm sm:text-base font-semibold text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isSelected && isCorrect
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : isSelected && !isCorrect
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white text-slate-800 border-slate-200 hover:border-blue-500 hover:bg-blue-50/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {chosen && (
            <div
              role="status"
              className={`rounded-xl border p-4 space-y-1.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>
                      ¡Correcto! «{wordItem.word}» es {wordItem.category} ({wordItem.subcategory}).
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                    <span>
                      No es {chosen}. Pista: fíjate en la función que cumple en la oración y vuelve a intentarlo.
                    </span>
                  </>
                )}
              </div>
              <p className="text-sm sm:text-base leading-relaxed">
                {isCorrect
                  ? wordItem.explanation
                  : `Pista sin spoiler: «${wordItem.word}» pertenece al equipo de las palabras ${
                      ['Determinante', 'Sustantivo', 'Adjetivo', 'Pronombre', 'Verbo'].includes(
                        wordItem.category
                      )
                        ? 'VARIABLES (cambian de género, número o persona)'
                        : 'INVARIABLES (siempre se escriben igual)'
                    }. Fíjate en la palabra que tiene al lado y vuelve a probar.`}
              </p>
              {isCorrect && selectedWordIdx < exercise.words.length - 1 && (
                <button
                  type="button"
                  onClick={() => setSelectedWordIdx((i) => i + 1)}
                  className="mt-2 inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800"
                >
                  Siguiente palabra →
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ---------------- UNIT 2: 8-FIELD VERB TEMPLATE ANALYZER ---------------- */
const EMPTY_VERB_FORM: VerbTemplateFields = {
  infinitivo: '',
  conjugacion: '1ª (-ar)',
  persona: '1ª',
  numero: 'Singular',
  tiempo: 'Presente',
  modo: 'Indicativo',
  forma: 'Personal',
  voz: 'Activa',
};

function Unit2VerbPractice({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const { masteryAttempt } = useLearning();
  const [exIdx, setExIdx] = useState(0);
  const [form, setForm] = useState<VerbTemplateFields>(EMPTY_VERB_FORM);
  const [checked, setChecked] = useState<ReturnType<typeof checkVerbTemplateAnswer> | null>(null);

  const exercise = UNIT2_PRACTICE[exIdx];

  const selectExercise = (idx: number) => {
    setExIdx(idx);
    setForm(EMPTY_VERB_FORM);
    setChecked(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkVerbTemplateAnswer(form, exercise);
    masteryAttempt('unit/u2/' + exercise.id, 'lengua', 'practice',
      completedIds.includes(exercise.id) ? 'prior' : res.isAllCorrect ? 'first-correct' : 'first-miss');
    setChecked(res);
    if (res.isAllCorrect) {
      onComplete(exercise.id, 35);
    }
  };

  const fieldStatusClass = (field: keyof VerbTemplateFields) => {
    if (!checked) return 'border-slate-300 bg-white';
    return checked.fieldResults[field]
      ? 'border-emerald-500 bg-emerald-50/50'
      : 'border-rose-500 bg-rose-50/60';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {UNIT2_PRACTICE.map((ex, idx) => {
          const done = completedIds.includes(ex.id);
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => selectExercise(idx)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors ${
                idx === exIdx
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {done ? '✓ ' : ''}
              {ex.verbForm}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="border-b border-slate-200 pb-5 space-y-1.5">
          <p className="text-sm text-slate-500">
            Completa la plantilla oficial de 8 datos ({exIdx + 1} de {UNIT2_PRACTICE.length})
          </p>
          <h3 className="font-display text-3xl font-bold text-slate-900">{exercise.verbForm}</h3>
          {exercise.contextSentence && (
            <p className="text-base text-slate-600">
              En contexto: <span className="font-medium text-slate-900">«{exercise.contextSentence}»</span>
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">1. Infinitivo</span>
            <input
              type="text"
              required
              placeholder="Ej.: recuperar"
              value={form.infinitivo}
              onChange={(e) => setForm({ ...form, infinitivo: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('infinitivo')}`}
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">2. Conjugación</span>
            <select
              value={form.conjugacion}
              onChange={(e) =>
                setForm({
                  ...form,
                  conjugacion: e.target.value as VerbTemplateFields['conjugacion'],
                })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('conjugacion')}`}
            >
              <option value="1ª (-ar)">1ª (-ar)</option>
              <option value="2ª (-er)">2ª (-er)</option>
              <option value="3ª (-ir)">3ª (-ir)</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">3. Persona</span>
            <select
              value={form.persona}
              onChange={(e) =>
                setForm({
                  ...form,
                  persona: e.target.value as VerbTemplateFields['persona'],
                })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('persona')}`}
            >
              <option value="1ª">1ª</option>
              <option value="2ª">2ª</option>
              <option value="3ª">3ª</option>
              <option value="No tiene">No tiene (no personal)</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">4. Número</span>
            <select
              value={form.numero}
              onChange={(e) =>
                setForm({
                  ...form,
                  numero: e.target.value as VerbTemplateFields['numero'],
                })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('numero')}`}
            >
              <option value="Singular">Singular</option>
              <option value="Plural">Plural</option>
              <option value="No tiene">No tiene (no personal)</option>
            </select>
          </label>

          <label className="block space-y-1.5 sm:col-span-2">
            <span className="text-sm font-semibold text-slate-700">5. Tiempo</span>
            <select
              value={form.tiempo}
              onChange={(e) => setForm({ ...form, tiempo: e.target.value })}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('tiempo')}`}
            >
              {VERB_TIME_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">6. Modo</span>
            <select
              value={form.modo}
              onChange={(e) =>
                setForm({ ...form, modo: e.target.value as VerbTemplateFields['modo'] })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('modo')}`}
            >
              <option value="Indicativo">Indicativo</option>
              <option value="Subjuntivo">Subjuntivo</option>
              <option value="Imperativo">Imperativo</option>
              <option value="Forma no personal">Forma no personal</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">7. Forma</span>
            <select
              value={form.forma}
              onChange={(e) => {
                const nextForma = e.target.value as VerbTemplateFields['forma'];
                if (nextForma === 'No personal') {
                  setForm({
                    ...form,
                    forma: nextForma,
                    persona: 'No tiene',
                    numero: 'No tiene',
                    modo: 'Forma no personal',
                  });
                } else {
                  setForm({
                    ...form,
                    forma: nextForma,
                    persona: form.persona === 'No tiene' ? '1ª' : form.persona,
                    numero: form.numero === 'No tiene' ? 'Singular' : form.numero,
                    modo: form.modo === 'Forma no personal' ? 'Indicativo' : form.modo,
                  });
                }
              }}
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-600 ${fieldStatusClass('forma')}`}
            >
              <option value="Personal">Personal</option>
              <option value="No personal">No personal (autoajusta persona/modo)</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">8. Voz</span>
            <select
              value={form.voz}
              onChange={(e) =>
                setForm({ ...form, voz: e.target.value as VerbTemplateFields['voz'] })
              }
              className={`w-full px-3.5 py-2.5 rounded-xl border text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 ${fieldStatusClass('voz')}`}
            >
              <option value="Activa">Activa</option>
              <option value="Pasiva">Pasiva</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 transition-colors"
          >
            Corregir análisis verbal
          </button>
          <button
            type="button"
            onClick={() => {
              setForm(EMPTY_VERB_FORM);
              setChecked(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Limpiar casillas</span>
          </button>
        </div>

        {checked && (
          <div
            role="status"
            className={`rounded-xl border p-5 space-y-2.5 ${
              checked.isAllCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-base">
              {checked.isAllCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>¡Análisis perfecto! 8 de 8 casillas correctas (+35 pts).</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                  <span>
                    Has acertado {checked.correctCount} de {checked.totalFields} casillas. Revisa las marcadas en rojo:
                  </span>
                </>
              )}
            </div>
            <p className="text-base leading-relaxed">{exercise.explanation}</p>
            {!checked.isAllCorrect && (
              <p className="text-sm font-mono bg-white/80 rounded-lg p-3 border border-rose-200 text-slate-900">
                Solución: {exercise.expected.infinitivo} &gt; {exercise.expected.conjugacion} &gt;{' '}
                {exercise.expected.persona} &gt; {exercise.expected.numero} &gt;{' '}
                {exercise.expected.tiempo} &gt; {exercise.expected.modo} &gt;{' '}
                {exercise.expected.forma} &gt; {exercise.expected.voz}
              </p>
            )}
            {exercise.examNote && (
              <p className="text-sm font-semibold text-amber-900">
                Nota de examen: {exercise.examNote}
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

/* ---------------- UNIT 3: SENTENCE SYNTAX ANALYZER ---------------- */
const SYNTAX_ROLE_OPTIONS: SyntaxChunk['functionRole'][] = [
  'Sujeto',
  'Núcleo del Predicado',
  'Atributo',
  'Complemento Directo (CD)',
  'Complemento Indirecto (CI)',
  'CC de Lugar (CCL)',
  'CC de Tiempo (CCT)',
  'CC de Modo (CCM)',
  'CC de Cantidad (CCCant)',
  'Complemento Predicativo (CPvo)',
];

function Unit3SyntaxPractice({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const { masteryAttempt } = useLearning();
  const [exIdx, setExIdx] = useState(0);
  const [subjectChoice, setSubjectChoice] = useState<string>('');
  const [predicateChoice, setPredicateChoice] = useState<string>('');
  const [chunkRoles, setChunkRoles] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const exercise = UNIT3_PRACTICE[exIdx];

  const selectExercise = (idx: number) => {
    setExIdx(idx);
    setSubjectChoice('');
    setPredicateChoice('');
    setChunkRoles({});
    setSubmitted(false);
  };

  const isSubjectCorrect = subjectChoice === exercise.subjectType;
  const isPredicateCorrect = predicateChoice === exercise.predicateType;
  const correctChunks = exercise.chunks.filter(
    (c, idx) => chunkRoles[idx] === c.functionRole
  ).length;
  const isAllCorrect =
    isSubjectCorrect && isPredicateCorrect && correctChunks === exercise.chunks.length;

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    masteryAttempt('unit/u3/' + exercise.id, 'lengua', 'practice',
      completedIds.includes(exercise.id) ? 'prior' : isAllCorrect ? 'first-correct' : 'first-miss');
    setSubmitted(true);
    if (isAllCorrect) {
      onComplete(exercise.id, 35);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {UNIT3_PRACTICE.map((ex, idx) => {
          const done = completedIds.includes(ex.id);
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => selectExercise(idx)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors ${
                idx === exIdx
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {done ? '✓ ' : ''}
              Oración {idx + 1} ({ex.level})
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleCheck}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="border-b border-slate-200 pb-5 space-y-2">
          <p className="text-sm text-slate-500">
            Nivel: {exercise.level} · Identifica sujeto, tipo de predicado y función de cada sintagma
          </p>
          <div className="rounded-xl bg-slate-900 text-white px-5 py-4 font-display text-xl sm:text-2xl">
            «{exercise.sentence}»
          </div>
        </div>

        {/* Step 1 & 2: Subject type & Predicate type */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">1. Tipo de sujeto</span>
            <select
              required
              value={subjectChoice}
              onChange={(e) => {
                setSubjectChoice(e.target.value);
                setSubmitted(false);
              }}
              className={`w-full px-3.5 py-3 rounded-xl border text-base text-slate-900 ${
                submitted
                  ? isSubjectCorrect
                    ? 'border-emerald-500 bg-emerald-50/50'
                    : 'border-rose-500 bg-rose-50/60'
                  : 'border-slate-300 bg-white'
              }`}
            >
              <option value="">Selecciona tipo de sujeto...</option>
              <option value="Sujeto expreso">Sujeto expreso (aparece escrito)</option>
              <option value="Sujeto omitido">Sujeto omitido (elíptico)</option>
              <option value="Oración impersonal">Oración impersonal (sin sujeto)</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-semibold text-slate-700">2. Tipo de predicado</span>
            <select
              required
              value={predicateChoice}
              onChange={(e) => {
                setPredicateChoice(e.target.value);
                setSubmitted(false);
              }}
              className={`w-full px-3.5 py-3 rounded-xl border text-base text-slate-900 ${
                submitted
                  ? isPredicateCorrect
                    ? 'border-emerald-500 bg-emerald-50/50'
                    : 'border-rose-500 bg-rose-50/60'
                  : 'border-slate-300 bg-white'
              }`}
            >
              <option value="">Selecciona tipo de predicado...</option>
              <option value="Predicado Verbal (PV)">Predicado Verbal (PV)</option>
              <option value="Predicado Nominal (PN)">Predicado Nominal (PN)</option>
            </select>
          </label>
        </div>

        {/* Step 3: Function of each chunk */}
        <div className="space-y-3">
          <div className="text-sm font-semibold text-slate-700">
            3. Función sintáctica de cada sintagma
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {exercise.chunks.map((chunk, idx) => {
              const val = chunkRoles[idx] ?? '';
              const chunkOk = val === chunk.functionRole;
              return (
                <div
                  key={chunk.text}
                  className={`rounded-xl border p-4 space-y-2 ${
                    submitted
                      ? chunkOk
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-rose-300 bg-rose-50/40'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-bold text-slate-900">
                      «{chunk.text}»
                    </span>
                    <span className="text-xs font-mono text-slate-500">{chunk.phraseType}</span>
                  </div>
                  <select
                    required
                    aria-label={`Función de ${chunk.text}`}
                    value={val}
                    onChange={(e) => {
                      setChunkRoles({ ...chunkRoles, [idx]: e.target.value });
                      setSubmitted(false);
                    }}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm sm:text-base text-slate-900"
                  >
                    <option value="">Elige su función sintáctica...</option>
                    {SYNTAX_ROLE_OPTIONS.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                  {submitted && (
                    <p
                      className={`text-sm leading-relaxed ${
                        chunkOk ? 'text-emerald-900' : 'text-rose-900'
                      }`}
                    >
                      <strong>{chunkOk ? 'Bien:' : `Es ${chunk.functionRole}:`}</strong>{' '}
                      {chunk.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 transition-colors"
        >
          Corregir análisis sintáctico
        </button>

        {submitted && (
          <div
            role="status"
            className={`rounded-xl border p-5 space-y-2 ${
              isAllCorrect
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            <div className="font-bold flex items-center gap-2">
              {isAllCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>¡Excelente análisis sintáctico completo! (+35 pts)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>
                    Revisa las pistas marcadas arriba. Sujeto correcto: {exercise.subjectType} ({exercise.subjectLabel}) · {exercise.predicateType}.
                  </span>
                </>
              )}
            </div>
            <p className="text-base">{exercise.summaryExplanation}</p>
          </div>
        )}
      </form>
    </div>
  );
}

/* ---------------- UNIT 4: SYLLABLES + DIPTONGO/HIATO + TILDES ---------------- */
function Unit4AccentPractice({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const [mode, setMode] = useState<'silabas' | 'tildes'>('silabas');

  return (
    <div className="space-y-6">
      <div
        role="group"
        aria-label="Elegir tipo de práctica de acentuación"
        className="inline-flex flex-wrap p-1 bg-slate-200/70 rounded-xl gap-1"
      >
        <button
          type="button"
          onClick={() => setMode('silabas')}
          className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
            mode === 'silabas'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          1. Sílabas, diptongo e hiato
        </button>
        <button
          type="button"
          onClick={() => setMode('tildes')}
          className={`px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
            mode === 'tildes'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          2. Tildes y reglas
        </button>
      </div>

      {mode === 'silabas' ? (
        <SyllablePracticeLab completedIds={completedIds} onComplete={onComplete} />
      ) : (
        <TildePracticeLab completedIds={completedIds} onComplete={onComplete} />
      )}
    </div>
  );
}

function SyllablePracticeLab({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const { masteryAttempt } = useLearning();
  const [idx, setIdx] = useState(0);
  const [cuts, setCuts] = useState<number[]>([]);
  const [phenomenon, setPhenomenon] = useState<string>('');
  const [accentClass, setAccentClass] = useState<string>('');
  const [checked, setChecked] = useState(false);

  const item = UNIT4_SYLLABLE_PRACTICE[idx];
  const letters = Array.from(item.word);

  const selectWord = (nextIdx: number) => {
    setIdx(nextIdx);
    setCuts([]);
    setPhenomenon('');
    setAccentClass('');
    setChecked(false);
  };

  const toggleCut = (afterIndex: number) => {
    setChecked(false);
    setCuts((prev) =>
      prev.includes(afterIndex)
        ? prev.filter((i) => i !== afterIndex)
        : [...prev, afterIndex].sort((a, b) => a - b)
    );
  };

  // Build hyphenated string from cuts
  const builtSyllables = letters
    .map((ch, i) => (cuts.includes(i) ? `${ch}-` : ch))
    .join('');

  const splitOk = checkSyllableAnswer(builtSyllables, item.syllables);
  const phenOk = phenomenon === item.phenomenon;
  const classOk = accentClass === item.accentClass;
  const allOk = splitOk && phenOk && classOk;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    masteryAttempt('unit/u4/syllable/' + item.id, 'lengua', 'practice',
      completedIds.includes(item.id) ? 'prior' : allOk ? 'first-correct' : 'first-miss');
    setChecked(true);
    if (allOk) {
      onComplete(item.id, 25);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {UNIT4_SYLLABLE_PRACTICE.map((w, i) => (
          <button
            key={w.id}
            type="button"
            onClick={() => selectWord(i)}
            className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors ${
              i === idx
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {completedIds.includes(w.id) ? '✓ ' : ''}
            {w.word}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div>
          <p className="text-sm text-slate-500">
            Paso 1: Pulsa entre las letras para colocar guiones y separar «{item.word}» en sílabas
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-1 p-4 rounded-xl bg-slate-50 border border-slate-200">
            {letters.map((ch, i) => (
              <div key={i} className="inline-flex items-center">
                <span className="font-mono text-2xl sm:text-3xl font-bold text-slate-900 px-1.5">
                  {ch}
                </span>
                {i < letters.length - 1 && (
                  <button
                    type="button"
                    onClick={() => toggleCut(i)}
                    aria-label={
                      cuts.includes(i)
                        ? `Quitar guion después de ${ch}`
                        : `Separar sílaba después de ${ch}`
                    }
                    className={`w-8 h-10 rounded-lg font-mono text-lg font-bold transition-colors flex items-center justify-center ${
                      cuts.includes(i)
                        ? 'bg-blue-700 text-white'
                        : 'bg-white border border-dashed border-slate-300 text-slate-400 hover:border-blue-500 hover:text-blue-700'
                    }`}
                  >
                    {cuts.includes(i) ? '-' : '·'}
                  </button>
                )}
              </div>
            ))}
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Tu separación actual:{' '}
            <span className="font-mono font-bold text-blue-800 text-base">{builtSyllables}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">
              Paso 2: ¿Tiene diptongo, hiato o triptongo?
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['Diptongo', 'Hiato', 'Triptongo', 'Ninguno'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setPhenomenon(opt);
                    setChecked(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-colors ${
                    phenomenon === opt
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-violet-50/50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">
              Paso 3: Según su sílaba tónica, ¿qué tipo de palabra es?
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Aguda', 'Llana', 'Esdrújula'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setAccentClass(opt);
                    setChecked(false);
                  }}
                  className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-colors ${
                    accentClass === opt
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={!phenomenon || !accentClass}
          className="px-6 py-3 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Comprobar palabra
        </button>

        {checked && (
          <div
            role="status"
            className={`rounded-xl border p-5 space-y-2 ${
              allOk
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold flex items-center gap-2">
              {allOk ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>
                    ¡Perfecto! {item.syllables} · {item.phenomenon} · {item.accentClass} (+25 pts).
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                  <span>
                    Casi: la separación correcta es «{item.syllables}», presenta {item.phenomenon} y es {item.accentClass}.
                  </span>
                </>
              )}
            </div>
            <p className="text-base leading-relaxed">{item.explanation}</p>
          </div>
        )}
      </form>
    </div>
  );
}

const ACCENT_MAP: Record<string, string> = {
  a: 'á',
  e: 'é',
  i: 'í',
  o: 'ó',
  u: 'ú',
};

function TildePracticeLab({
  completedIds,
  onComplete,
}: {
  completedIds: string[];
  onComplete: (id: string, pts: number) => void;
}) {
  const { masteryAttempt } = useLearning();
  const [idx, setIdx] = useState(0);
  const [pickedIndex, setPickedIndex] = useState<number | 'none' | undefined>(undefined);
  const [pickedRule, setPickedRule] = useState<string>('');
  const [checked, setChecked] = useState(false);

  const item = UNIT4_TILDE_PRACTICE[idx];
  const ruleOrdering = useOptionOrder(UNIT4_TILDE_PRACTICE.map((item) => ({
    options: item.ruleOptions, correctIndex: item.ruleOptions.indexOf(item.ruleOption),
  })));
  const letters = Array.from(item.plainWord);

  const selectItem = (nextIdx: number) => {
    setIdx(nextIdx);
    setPickedIndex(undefined);
    setPickedRule('');
    setChecked(false);
  };

  const tildeOk =
    (item.accentIndex === null && pickedIndex === 'none') ||
    pickedIndex === item.accentIndex;
  const ruleOk = pickedRule === item.ruleOption;
  const allOk = tildeOk && ruleOk;

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    masteryAttempt('unit/u4/tilde/' + item.id, 'lengua', 'practice',
      completedIds.includes(item.id) ? 'prior' : allOk ? 'first-correct' : 'first-miss');
    setChecked(true);
    if (allOk) {
      onComplete(item.id, 30);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {UNIT4_TILDE_PRACTICE.map((w, i) => (
          <button
            key={w.id}
            type="button"
            onClick={() => selectItem(i)}
            className={`px-3.5 py-2 text-sm font-semibold rounded-xl border transition-colors ${
              i === idx
                ? 'bg-blue-700 text-white border-blue-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {completedIds.includes(w.id) ? '✓ ' : ''}
            Palabra {i + 1} ({w.plainWord})
          </button>
        ))}
      </div>

      <form
        onSubmit={handleCheck}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-1.5">
          <p className="text-sm text-slate-500">Oración de contexto:</p>
          <p className="text-lg font-medium text-slate-900">«{item.contextSentence}»</p>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-700">
            Paso 1: Pulsa la vocal que lleva tilde (o selecciona «Sin tilde»)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {letters.map((ch, i) => {
              const isVowel = ch.toLowerCase() in ACCENT_MAP;
              const selected = pickedIndex === i;
              const display = selected && isVowel ? ACCENT_MAP[ch.toLowerCase()] : ch;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!isVowel}
                  onClick={() => {
                    setPickedIndex(i);
                    setChecked(false);
                  }}
                  className={`w-12 h-14 rounded-xl font-mono text-2xl font-bold border transition-colors ${
                    selected
                      ? 'bg-blue-700 text-white border-blue-700'
                      : isVowel
                      ? 'bg-white text-slate-900 border-slate-300 hover:border-blue-500 hover:bg-blue-50'
                      : 'bg-slate-100 text-slate-400 border-slate-200 cursor-default'
                  }`}
                >
                  {display}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setPickedIndex('none');
                setChecked(false);
              }}
              className={`ml-2 px-4 h-14 rounded-xl text-sm font-semibold border transition-colors ${
                pickedIndex === 'none'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              No lleva tilde
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-sm font-semibold text-slate-700">
            Paso 2: Justifica la regla ortográfica
          </p>
          <div className="grid grid-cols-1 gap-2">
            {ruleOrdering.options[idx].map(({ text: opt }) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setPickedRule(opt);
                  setChecked(false);
                }}
                className={`text-left px-4 py-3 rounded-xl border text-sm sm:text-base font-medium transition-colors ${
                  pickedRule === opt
                    ? 'bg-blue-50 text-blue-950 border-blue-600 font-semibold'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={pickedIndex === undefined || !pickedRule}
          className="px-6 py-3 rounded-xl bg-blue-700 text-white text-sm sm:text-base font-semibold hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Corregir tilde y justificación
        </button>

        {checked && (
          <div
            role="status"
            className={`rounded-xl border p-5 space-y-2 ${
              allOk
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold flex items-center gap-2">
              {allOk ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>¡Exacto! Se escribe «{item.accentedWord}» (+30 pts).</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0" />
                  <span>
                    Forma correcta: «{item.accentedWord}». Regla: {item.ruleOption}.
                  </span>
                </>
              )}
            </div>
            <p className="text-base leading-relaxed">{item.explanation}</p>
          </div>
        )}
      </form>
    </div>
  );
}
