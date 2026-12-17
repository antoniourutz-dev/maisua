import { LabMission } from './LabMission';
import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Compass,
  RotateCcw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import type { UnitId } from '../types/course';
import { classifyVocalPair, type VowelInput } from '../utils/gamesEngine';
import { VisualUnit5, VisualUnit6, VisualUnit7 } from './EuskadiVisualLabs';

interface VisualModeDiagramsProps {
  unitId: UnitId;
  onSwitchToFullTheory: () => void;
  onOpenGames: () => void;
}

export function VisualModeDiagrams({
  unitId,
  onSwitchToFullTheory,
  onOpenGames,
}: VisualModeDiagramsProps) {
  return (
    <div className="space-y-6">
      <LabMission id={unitId} />
      {unitId === 'u1' && <VisualUnit1 />}
      {unitId === 'u2' && <VisualUnit2 />}
      {unitId === 'u3' && <VisualUnit3 />}
      {unitId === 'u4' && <VisualUnit4 />}
      {unitId === 'u5' && <VisualUnit5 />}
      {unitId === 'u6' && <VisualUnit6 />}
      {unitId === 'u7' && <VisualUnit7 />}

      <div className="bg-white rounded-2xl border border-violet-200/80 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm sm:text-base text-slate-600">
          ¿Quieres repasar toda la teoría detallada o entrenar reflejos jugando en la Sala de Juegos?
        </p>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSwitchToFullTheory}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-violet-50/60 whitespace-nowrap transition-colors"
          >
            Leer explicación completa
          </button>
          <button
            type="button"
            onClick={onOpenGames}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-semibold hover:bg-rose-700 whitespace-nowrap transition-colors"
          >
            <span>Practicar en Juegos</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==================== UNIT 1 VISUAL: RADIOGRAFÍA + INTERRUPTOR + 23 PREPOSICIONES ==================== */
const U1_XRAY_SENTENCES = [
  {
    id: 's1',
    title: 'Mis hermanos compraron un coche en Madrid',
    tokens: [
      { word: 'Mis', cat: 'Determinante', sub: 'Posesivo (plural)', color: 'bg-violet-50 border-violet-300 text-violet-950', tagColor: 'text-violet-700', role: 'Acompaña a «hermanos» (→ señala pertenencia).' },
      { word: 'hermanos', cat: 'Sustantivo', sub: 'Común, concreto, individual', color: 'bg-indigo-50 border-indigo-400 text-indigo-950', tagColor: 'text-indigo-800', role: 'Nombra a las personas protagonistas.' },
      { word: 'compraron', cat: 'Verbo', sub: 'Comprar · 1ª conj. · Pasado', color: 'bg-rose-50 border-rose-300 text-rose-950', tagColor: 'text-rose-800', role: 'Motor de la oración: expresa la acción.' },
      { word: 'un', cat: 'Determinante', sub: 'Artículo indeterminado', color: 'bg-violet-50 border-violet-300 text-violet-950', tagColor: 'text-violet-700', role: 'Presenta al sustantivo «coche».' },
      { word: 'coche', cat: 'Sustantivo', sub: 'Común, concreto, individual', color: 'bg-indigo-50 border-indigo-400 text-indigo-950', tagColor: 'text-indigo-800', role: 'Nombra el objeto comprado.' },
      { word: 'en', cat: 'Preposición', sub: 'Invariable (lista de 23)', color: 'bg-amber-50 border-amber-300 text-amber-950', tagColor: 'text-amber-800', role: 'Puente invariable que introduce el lugar.' },
      { word: 'Madrid', cat: 'Sustantivo', sub: 'Propio (topónimo)', color: 'bg-indigo-50 border-indigo-400 text-indigo-950', tagColor: 'text-indigo-800', role: 'Nombre propio de ciudad (siempre con mayúscula).' },
    ],
  },
  {
    id: 's2',
    title: 'Estos chicos visitarán un museo precioso',
    tokens: [
      { word: 'Estos', cat: 'Determinante', sub: 'Demostrativo de cercanía', color: 'bg-violet-50 border-violet-300 text-violet-950', tagColor: 'text-violet-700', role: 'Acompaña a «chicos» (si fuera solo sería pronombre).' },
      { word: 'chicos', cat: 'Sustantivo', sub: 'Común, concreto, individual', color: 'bg-indigo-50 border-indigo-400 text-indigo-950', tagColor: 'text-indigo-800', role: 'Nombra a quienes harán la visita.' },
      { word: 'visitarán', cat: 'Verbo', sub: 'Visitar · 1ª conj. · Futuro', color: 'bg-rose-50 border-rose-300 text-rose-950', tagColor: 'text-rose-800', role: 'Acción futura (3ª persona plural).' },
      { word: 'un', cat: 'Determinante', sub: 'Artículo indeterminado', color: 'bg-violet-50 border-violet-300 text-violet-950', tagColor: 'text-violet-700', role: 'Presenta al sustantivo «museo».' },
      { word: 'museo', cat: 'Sustantivo', sub: 'Común, concreto, individual', color: 'bg-indigo-50 border-indigo-400 text-indigo-950', tagColor: 'text-indigo-800', role: 'Lugar que van a visitar.' },
      { word: 'precioso', cat: 'Adjetivo', sub: 'Calificativo · Grado positivo', color: 'bg-teal-50 border-teal-300 text-teal-950', tagColor: 'text-teal-800', role: 'Dice cómo es el museo y concuerda con él.' },
    ],
  },
];

const PREP_RHYTHM_GROUPS = [
  { group: 'Bloque 1', words: ['a', 'ante', 'bajo', 'cabe', 'con', 'contra'] },
  { group: 'Bloque 2', words: ['de', 'desde', 'durante', 'en', 'entre', 'hacia'] },
  { group: 'Bloque 3', words: ['hasta', 'mediante', 'para', 'por', 'según', 'sin'] },
  { group: 'Bloque 4', words: ['so', 'sobre', 'tras', 'versus', 'vía'] },
];

function VisualUnit1() {
  const [sentIdx, setSentIdx] = useState(0);
  const [selectedToken, setSelectedToken] = useState(0);
  const [detMode, setDetMode] = useState<'acompanado' | 'solo'>('acompanado');
  const [muchoMode, setMuchoMode] = useState<'nombre' | 'verbo'>('nombre');
  const [activePrepGroup, setActivePrepGroup] = useState(0);

  const sentence = U1_XRAY_SENTENCES[sentIdx];
  const active = sentence.tokens[selectedToken] ?? sentence.tokens[0];

  return (
    <div className="space-y-6">
      {/* Interactive Sentence X-Ray */}
      <section className="bg-white rounded-2xl border border-violet-200/80 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="text-sm font-semibold text-violet-700">Esquema interactivo · Pulsa cada bloque</p>
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Radiografía visual de la oración
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {U1_XRAY_SENTENCES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSentIdx(idx);
                  setSelectedToken(0);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
                  idx === sentIdx
                    ? 'bg-violet-700 text-white border-violet-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-violet-50/50'
                }`}
              >
                Oración {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {sentence.tokens.map((tok, idx) => {
            const isActive = idx === selectedToken;
            return (
              <button
                key={`${sentence.id}-${idx}`}
                type="button"
                onClick={() => setSelectedToken(idx)}
                className={`rounded-xl border-2 px-4 py-3 text-left transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${
                  tok.color
                } ${isActive ? 'ring-2 ring-slate-900 -translate-y-0.5 shadow-sm' : 'hover:-translate-y-0.5'}`}
              >
                <div className={`text-xs font-mono font-semibold ${tok.tagColor}`}>
                  {tok.cat}
                </div>
                <div className="font-display text-xl font-bold mt-0.5">{tok.word}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-violet-50/50 border border-violet-200/70 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-violet-700">
              Ficha visual · {active.cat} ({active.sub})
            </div>
            <div className="font-display text-2xl font-bold text-slate-900">
              «{active.word}»
            </div>
            <p className="text-base text-slate-700">{active.role}</p>
          </div>
          <div className="rounded-xl bg-white border border-violet-200 px-4 py-3 text-sm text-slate-600 shrink-0">
            Equipo:{' '}
            <strong className="text-slate-900">
              {['Preposición', 'Adverbio', 'Conjunción', 'Interjección'].includes(active.cat)
                ? 'Invariable (no cambia nunca)'
                : 'Variable (cambia de forma)'}
            </strong>
          </div>
        </div>
      </section>

      {/* HARD CONCEPT SIMULATOR 1: Interruptor Mágico Determinante <-> Pronombre & Adverbio */}
      <section className="bg-white rounded-2xl border border-violet-200/80 p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-violet-700">Concepto difícil en 10 segundos</p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Interruptor mágico: ¿cuándo cambia de categoría la misma palabra?
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Switcher A: Determinante vs Pronombre */}
          <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display font-bold text-lg text-slate-900">
                Determinante ↔ Pronombre
              </span>
              <button
                type="button"
                onClick={() =>
                  setDetMode((m) => (m === 'acompanado' ? 'solo' : 'acompanado'))
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-700 text-white text-xs sm:text-sm font-semibold hover:bg-violet-800 transition-colors shrink-0"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>{detMode === 'acompanado' ? 'Quitar «chicos»' : 'Poner «chicos»'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 bg-white rounded-xl border border-violet-200 p-4">
              <span
                className={`px-3.5 py-2 rounded-lg font-display text-xl font-bold border-2 ${
                  detMode === 'acompanado'
                    ? 'bg-violet-100 border-violet-400 text-violet-950'
                    : 'bg-teal-100 border-teal-400 text-teal-950'
                }`}
              >
                Estos
              </span>
              {detMode === 'acompanado' && (
                <span className="px-3.5 py-2 rounded-lg font-display text-xl font-bold bg-indigo-50 border-2 border-indigo-300 text-indigo-950">
                  chicos
                </span>
              )}
              <span className="px-3.5 py-2 rounded-lg font-display text-xl font-bold bg-rose-50 border border-rose-200 text-rose-950">
                visitarán el museo
              </span>
            </div>

            <div role="status" className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {detMode === 'acompanado' ? (
                <>
                  <strong className="text-violet-800">Es DETERMINANTE:</strong> porque va de la mano del sustantivo «chicos».
                </>
              ) : (
                <>
                  <strong className="text-teal-800">¡Ahora es PRONOMBRE!</strong> Porque el sustantivo desapareció y «Estos» ocupa su asiento.
                </>
              )}
            </div>
          </div>

          {/* Switcher B: Determinante vs Adverbio (mucho / bastante) */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-display font-bold text-lg text-slate-900">
                Determinante ↔ Adverbio («mucho»)
              </span>
              <button
                type="button"
                onClick={() => setMuchoMode((m) => (m === 'nombre' ? 'verbo' : 'nombre'))}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 transition-colors shrink-0"
              >
                <ArrowLeftRight className="w-4 h-4" />
                <span>{muchoMode === 'nombre' ? 'Cambiar a verbo' : 'Cambiar a nombre'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 bg-white rounded-xl border border-amber-200 p-4">
              {muchoMode === 'nombre' ? (
                <>
                  <span className="px-3 py-2 rounded-lg font-display text-xl font-bold text-slate-700">
                    Tengo
                  </span>
                  <span className="px-3.5 py-2 rounded-lg font-display text-xl font-bold bg-violet-100 border-2 border-violet-400 text-violet-950">
                    muchos
                  </span>
                  <span className="px-3.5 py-2 rounded-lg font-display text-xl font-bold bg-indigo-50 border-2 border-indigo-300 text-indigo-950">
                    cómics
                  </span>
                </>
              ) : (
                <>
                  <span className="px-3 py-2 rounded-lg font-display text-xl font-bold bg-rose-50 border border-rose-200 text-rose-950">
                    Entrenamos
                  </span>
                  <span className="px-3.5 py-2 rounded-lg font-display text-xl font-bold bg-amber-100 border-2 border-amber-400 text-amber-950">
                    mucho
                  </span>
                </>
              )}
            </div>

            <div role="status" className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {muchoMode === 'nombre' ? (
                <>
                  <strong className="text-violet-800">Es DETERMINANTE indefinido:</strong> cambia a plural («muchos») porque acompaña al sustantivo «cómics».
                </>
              ) : (
                <>
                  <strong className="text-amber-800">¡Ahora es ADVERBIO!</strong> Modifica al verbo «entrenamos» y es invariable (no puedes decir *entrenamos muchos*).
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Two Teams + 23 Prepositions Rhythm Helper */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Los dos equipos de palabras (5 + 4 = 9)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-4 space-y-2">
              <div className="font-bold text-violet-900 text-sm">5 Variables (cambian de forma)</div>
              <ul className="space-y-1.5 text-sm text-slate-800">
                <li><strong>1. Determinante</strong> (el, mis, estos)</li>
                <li><strong>2. Sustantivo</strong> (coche, Madrid)</li>
                <li><strong>3. Adjetivo</strong> (precioso, mejor)</li>
                <li><strong>4. Pronombre</strong> (yo, me, aquello)</li>
                <li><strong>5. Verbo</strong> (compraron, están)</li>
              </ul>
            </div>
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 space-y-2">
              <div className="font-bold text-amber-900 text-sm">4 Invariables (no cambian nunca)</div>
              <ul className="space-y-1.5 text-sm text-slate-800">
                <li><strong>6. Adverbio</strong> (aquí, ayer, muy)</li>
                <li><strong>7. Preposición</strong> (en, de, con, para...)</li>
                <li><strong>8. Conjunción</strong> (y, o, pero, porque)</li>
                <li><strong>9. Interjección</strong> (¡hola!, ¡bravo!)</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Las 23 preposiciones por bloques de ritmo
            </h3>
            <span className="text-xs font-mono text-slate-500">Memorízalas en 4 pasos</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PREP_RHYTHM_GROUPS.map((g, i) => (
              <button
                key={g.group}
                type="button"
                onClick={() => setActivePrepGroup(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  activePrepGroup === i
                    ? 'bg-violet-700 text-white border-violet-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-violet-50'
                }`}
              >
                {g.group}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {PREP_RHYTHM_GROUPS[activePrepGroup].words.map((prep) => (
              <div
                key={prep}
                className="rounded-xl bg-amber-50 border border-amber-200 py-3 px-2 text-center font-display text-lg font-bold text-amber-950"
              >
                {prep}
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            Recítalas en voz alta por bloques: si una palabra no está en estos 4 bloques, NO es preposición (ojo con «pero» o «porque», que son conjunciones).
          </p>
        </section>
      </div>
    </div>
  );
}

/* ==================== UNIT 2 VISUAL: ANATOMÍA + ACTIVA/PASIVA + LÍNEA TEMPORAL + OJALÁ ==================== */
const VERB_ANATOMY_ITEMS = [
  {
    form: 'recuperamos',
    parts: [
      { label: 'Lexema (raíz)', text: 'recuper-', tone: 'bg-indigo-50 border-indigo-300 text-indigo-950' },
      { label: 'Desinencia', text: '-amos', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
    ],
    badge: '1ª conj. · 1ª pl. · Presente o Pret. perfecto simple · Indicativo · Activa',
    note: '¡Ojo! En -ar y -ir, «nosotros» suena igual en hoy («recuperamos») y en ayer («recuperamos»).',
  },
  {
    form: 'había estudiado',
    parts: [
      { label: 'Auxiliar HABER (imperfecto)', text: 'había', tone: 'bg-violet-50 border-violet-300 text-violet-950' },
      { label: 'Lexema', text: 'estudi-', tone: 'bg-indigo-50 border-indigo-300 text-indigo-950' },
      { label: 'Participio', text: '-ado', tone: 'bg-teal-50 border-teal-300 text-teal-950' },
    ],
    badge: '1ª conj. · 1ª/3ª sing. · Pret. pluscuamperfecto · Indicativo · Activa',
    note: 'Como el auxiliar es HABER, es tiempo compuesto en VOZ ACTIVA (nunca pasiva).',
  },
  {
    form: 'fueron construidos',
    parts: [
      { label: 'Auxiliar SER (pasado)', text: 'fueron', tone: 'bg-rose-50 border-rose-300 text-rose-950' },
      { label: 'Participio concordado', text: 'construidos', tone: 'bg-teal-50 border-teal-300 text-teal-950' },
    ],
    badge: '3ª conj. (construir) · 3ª pl. · Pret. perfecto simple · Indicativo · VOZ PASIVA',
    note: '¡Regla de oro! SER conjugado + participio que cambia de género y número = VOZ PASIVA.',
  },
  {
    form: 'haber visto',
    parts: [
      { label: 'Infinitivo auxiliar', text: 'haber', tone: 'bg-violet-50 border-violet-300 text-violet-950' },
      { label: 'Participio irregular', text: 'visto (de ver)', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
    ],
    badge: '2ª conj. (ver) · Infinitivo compuesto · Forma NO personal · Activa',
    note: 'No tiene persona, ni número, ni modo (no podemos decir *yo haber visto*).',
  },
];

const TIMELINE_TENSES = [
  { id: 'plusc', label: 'Pluscuamperfecto', pos: 'Antes del pasado', formula: 'había + participio', example: 'Cuando llegué, ya había estudiado.' },
  { id: 'perf-s', label: 'Pret. Perf. Simple', pos: 'Pasado cerrado', formula: 'amé / recibí', example: 'Ayer recibiste una carta.' },
  { id: 'imperf', label: 'Pret. Imperfecto', pos: 'Pasado habitual', formula: 'amaba / temía', example: 'De pequeña dibujaba cómics.' },
  { id: 'perf-c', label: 'Pret. Perf. Compuesto', pos: 'Pasado cercano', formula: 'he + participio', example: 'Hoy han recogido toda la clase.' },
  { id: 'pres', label: 'Presente', pos: 'AHORA', formula: 'amo / temo / parto', example: 'Ahora estudio Lengua.' },
  { id: 'fut-s', label: 'Futuro Simple', pos: 'Después', formula: 'amaré / recogeré', example: 'Mañana recogeré mi mesa.' },
  { id: 'fut-c', label: 'Futuro Compuesto', pos: 'Acabado en futuro', formula: 'habré + participio', example: 'A las ocho ya habré terminado.' },
];

const MOOD_DEMO = [
  {
    id: 'indicativo',
    name: 'Indicativo',
    vibe: 'Hechos reales y seguros',
    trigger: 'Hoy / Ayer / Mañana...',
    sentence: 'Hoy estudiamos Lengua y sacamos buena nota.',
    rule: 'Cuenta algo que ocurre, ocurrió u ocurrirá de verdad.',
    tone: 'bg-indigo-50 border-indigo-300 text-indigo-950',
  },
  {
    id: 'subjuntivo',
    name: 'Subjuntivo',
    vibe: 'Deseos, dudas y sueños',
    trigger: '¡Truco «OJALÁ...»!',
    sentence: 'Ojalá estudiemos juntas y aprobemos con un 10.',
    rule: 'Si la forma verbal encaja después de «Ojalá» o «Quizá», ¡es Subjuntivo al 100%!',
    tone: 'bg-violet-50 border-violet-300 text-violet-950',
  },
  {
    id: 'imperativo',
    name: 'Imperativo',
    vibe: 'Órdenes y consejos directos',
    trigger: '¡Hazlo ya! (vosotros en -d)',
    sentence: '¡Estudia este esquema! ¡Escuchad la canción!',
    rule: 'Solo afirmativo (para prohibir «No estudies» usamos Subjuntivo).',
    tone: 'bg-rose-50 border-rose-300 text-rose-950',
  },
];

function VisualUnit2() {
  const [verbIdx, setVerbIdx] = useState(0);
  const [tenseIdx, setTenseIdx] = useState(4);
  const [voiceMode, setVoiceMode] = useState<'activa' | 'pasiva'>('activa');
  const [moodIdx, setMoodIdx] = useState(1); // Start on Subjuntivo (hardest!)

  const currentVerb = VERB_ANATOMY_ITEMS[verbIdx];
  const currentTense = TIMELINE_TENSES[tenseIdx];
  const currentMood = MOOD_DEMO[moodIdx];

  return (
    <div className="space-y-6">
      {/* Interactive Verb Machine */}
      <section className="bg-white rounded-2xl border border-indigo-200/80 p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-indigo-700">Anatomía interactiva</p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Cómo se desmonta un verbo pieza por pieza
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {VERB_ANATOMY_ITEMS.map((item, i) => (
            <button
              key={item.form}
              type="button"
              onClick={() => setVerbIdx(i)}
              className={`px-4 py-2.5 text-sm font-semibold rounded-xl border transition-colors ${
                i === verbIdx
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-indigo-50/50'
              }`}
            >
              {item.form}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-stretch gap-3">
          {currentVerb.parts.map((part) => (
            <div
              key={part.label}
              className={`flex-1 min-w-[160px] rounded-xl border-2 p-4 space-y-1 ${part.tone}`}
            >
              <div className="text-xs font-mono font-semibold opacity-80">{part.label}</div>
              <div className="font-display text-2xl font-bold">{part.text}</div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-indigo-50/50 border border-indigo-200/70 p-4 space-y-1.5">
          <div className="font-mono text-xs sm:text-sm font-semibold text-indigo-800">
            {currentVerb.badge}
          </div>
          <p className="text-base text-slate-700">{currentVerb.note}</p>
        </div>
      </section>

      {/* HARD CONCEPT SIMULATOR 2: Active <-> Passive Voice Live Flipper */}
      <section className="bg-white rounded-2xl border border-indigo-200/80 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-indigo-700">Concepto difícil en 10 segundos</p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              Interruptor vivo: Voz Activa ↔ Voz Pasiva
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setVoiceMode((v) => (v === 'activa' ? 'pasiva' : 'activa'))}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors self-start sm:self-auto shrink-0"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>
              {voiceMode === 'activa' ? 'Girar a Voz Pasiva' : 'Volver a Voz Activa'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {voiceMode === 'activa' ? (
            <>
              <div className="rounded-xl border-2 border-violet-300 bg-violet-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-violet-700">Sujeto (hace la acción)</div>
                <div className="font-display text-2xl font-bold text-slate-900">Marta</div>
              </div>
              <div className="rounded-xl border-2 border-rose-300 bg-rose-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-rose-700">Verbo en VOZ ACTIVA</div>
                <div className="font-display text-2xl font-bold text-slate-900">comprará</div>
              </div>
              <div className="rounded-xl border-2 border-teal-300 bg-teal-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-teal-700">Complemento Directo</div>
                <div className="font-display text-2xl font-bold text-slate-900">las manzanas</div>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-xl border-2 border-teal-400 bg-teal-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-teal-800">¡El CD pasa a Sujeto Paciente!</div>
                <div className="font-display text-2xl font-bold text-slate-900">Las manzanas</div>
              </div>
              <div className="rounded-xl border-2 border-rose-400 bg-rose-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-rose-800">SER + Participio = PASIVA</div>
                <div className="font-display text-2xl font-bold text-slate-900">serán compradas</div>
              </div>
              <div className="rounded-xl border-2 border-violet-300 bg-violet-50 p-4 space-y-1">
                <div className="text-xs font-mono font-bold text-violet-800">Complemento Agente («por»)</div>
                <div className="font-display text-2xl font-bold text-slate-900">por Marta</div>
              </div>
            </>
          )}
        </div>

        <div role="status" className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-sm sm:text-base text-amber-950">
          <strong>¡Truco anti-trampa!</strong> Si lleva <strong>HABER</strong> («Marta <em>ha comprado</em>»), sigue siendo <strong>Voz Activa</strong> (tiempo compuesto). Solo es <strong>Voz Pasiva</strong> cuando lleva el verbo <strong>SER</strong> + participio («<em>serán compradas</em>»).
        </div>
      </section>

      {/* Interactive Timeline + Mood Machine */}
      <section className="bg-white rounded-2xl border border-indigo-200/80 p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-indigo-700">Línea visual del tiempo (Modo Indicativo)</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            ¿Dónde ocurre cada tiempo verbal? Pulsa un punto en la línea
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {TIMELINE_TENSES.map((t, i) => {
            const active = i === tenseIdx;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTenseIdx(i)}
                className={`p-3 rounded-xl border text-left transition-colors ${
                  active
                    ? 'bg-indigo-700 text-white border-indigo-700'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-indigo-400'
                }`}
              >
                <div className={`text-[11px] font-mono ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                  {t.pos}
                </div>
                <div className="text-xs sm:text-sm font-bold mt-1 leading-tight">{t.label}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-indigo-800">
              {currentTense.label} · Fórmula: {currentTense.formula}
            </div>
            <div className="font-display text-xl font-bold text-slate-900">
              «{currentTense.example}»
            </div>
          </div>
          <span className="text-xs text-slate-600 shrink-0">
            + Condicional (hipótesis: amaría / habría amado)
          </span>
        </div>

        {/* Interactive 3 Moods Switcher */}
        <div className="pt-2 border-t border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h4 className="font-display text-lg font-bold text-slate-900">
              Detector de modos: prueba el truco de «Ojalá»
            </h4>
            <div className="flex flex-wrap gap-2">
              {MOOD_DEMO.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMoodIdx(i)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    i === moodIdx
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-violet-50'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>

          <div className={`rounded-2xl border-2 p-5 space-y-1.5 ${currentMood.tone}`}>
            <div className="text-xs font-mono font-bold opacity-80">
              Modo {currentMood.name} · {currentMood.vibe} · {currentMood.trigger}
            </div>
            <div className="font-display text-xl font-bold">«{currentMood.sentence}»</div>
            <p className="text-sm sm:text-base opacity-90">{currentMood.rule}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== UNIT 3 VISUAL: CAJAS SINTÁCTICAS + BRÚJULA DE COMPLEMENTOS ==================== */
const VISUAL_SYNTAX_CASES = [
  {
    id: 'vs-1',
    title: 'Estos chicos están contentos en la plaza',
    subjectBox: { label: 'SN Sujeto expreso', text: 'Estos chicos', detail: 'Det (Estos) + N (chicos)' },
    predicateLabel: 'SV Predicado Nominal (PN)',
    predicateBoxes: [
      { role: 'Verbo copulativo', phrase: 'V. cop.', text: 'están', tone: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'Atributo', phrase: 'SAdj', text: 'contentos', tone: 'bg-teal-50 border-teal-300 text-teal-950' },
      { role: 'CC de Lugar (CCL)', phrase: 'SPrep', text: 'en la plaza', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
    ],
    magicButtonLabel: 'Probar sustitución por LO (Atributo)',
    magicTransformed: 'Estos chicos LO están en la plaza',
    magicExplanation: '«contentos» se sustituye por LO y concuerda con «Estos chicos» → ¡Atributo confirmado y Predicado Nominal!',
  },
  {
    id: 'vs-2',
    title: 'Marta comprará manzanas',
    subjectBox: { label: 'SN Sujeto expreso', text: 'Marta', detail: 'Núcleo (sustantivo propio)' },
    predicateLabel: 'SV Predicado Verbal (PV)',
    predicateBoxes: [
      { role: 'Núcleo del Predicado', phrase: 'Verbo', text: 'comprará', tone: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'Complemento Directo (CD)', phrase: 'SN', text: 'manzanas', tone: 'bg-violet-50 border-violet-300 text-violet-950' },
    ],
    magicButtonLabel: 'Probar sustitución por LAS (CD)',
    magicTransformed: 'Marta LAS comprará',
    magicExplanation: '«manzanas» cambia limpiamente a LAS (y en pasiva: «Las manzanas serán compradas por Marta») → ¡CD confirmado!',
  },
  {
    id: 'vs-3',
    title: 'En mi casa pintamos cuadros',
    subjectBox: { label: 'Sujeto OMITIDO', text: '(Nosotros / Nosotras)', detail: 'No está escrito, lo dice «pintamos»' },
    predicateLabel: 'SV Predicado Verbal (PV)',
    predicateBoxes: [
      { role: 'CC de Lugar (CCL)', phrase: 'SPrep', text: 'En mi casa', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
      { role: 'Núcleo del Predicado', phrase: 'Verbo', text: 'pintamos', tone: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'Complemento Directo (CD)', phrase: 'SN', text: 'cuadros', tone: 'bg-violet-50 border-violet-300 text-violet-950' },
    ],
    magicButtonLabel: 'Probar concordancia (cambiar a singular)',
    magicTransformed: 'En mi casa PINTO cuadros → (Yo)',
    magicExplanation: 'Ni «En mi casa» ni «cuadros» cambian al cambiar el verbo: el sujeto está omitido en la desinencia verbal.',
  },
  {
    id: 'vs-4',
    title: 'Ayer llovió en Bilbao',
    subjectBox: { label: 'Oración IMPERSONAL', text: 'SIN SUJETO', detail: 'Verbo meteorológico (nadie «llueve»)' },
    predicateLabel: 'SV Predicado Verbal (PV — toda la oración)',
    predicateBoxes: [
      { role: 'CC de Tiempo (CCT)', phrase: 'SAdv', text: 'Ayer', tone: 'bg-indigo-50 border-indigo-300 text-indigo-950' },
      { role: 'Núcleo del Predicado', phrase: 'Verbo', text: 'llovió', tone: 'bg-rose-50 border-rose-300 text-rose-950' },
      { role: 'CC de Lugar (CCL)', phrase: 'SPrep', text: 'en Bilbao', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
    ],
    magicButtonLabel: 'Comprobar por qué no hay sujeto',
    magicTransformed: '✗ *Él llovió* / ✗ *Ellos llovieron* (imposible)',
    magicExplanation: 'Los verbos del tiempo atmosférico (llover, nevar, tronar) no tienen sujeto: toda la oración es Predicado Verbal.',
  },
];

type CompassStep =
  | 'start'
  | 'copulativo-check'
  | 'predicativo-check'
  | 'res-atributo'
  | 'res-cd'
  | 'res-ci'
  | 'res-cpvo'
  | 'res-cc';

function VisualUnit3() {
  const [idx, setIdx] = useState(0);
  const [showMagic, setShowMagic] = useState(false);
  const [compassStep, setCompassStep] = useState<CompassStep>('start');

  const current = VISUAL_SYNTAX_CASES[idx];

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-teal-200/80 p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-teal-700">Cajas sintácticas interactivas</p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Mira cómo se divide una oración en bloques de colores
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {VISUAL_SYNTAX_CASES.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setIdx(i);
                setShowMagic(false);
              }}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
                i === idx
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-teal-50/50'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-4 rounded-2xl border-2 border-teal-300 bg-teal-50/50 p-5 flex flex-col justify-between gap-3">
            <div className="text-xs font-mono font-bold text-teal-800">{current.subjectBox.label}</div>
            <div className="font-display text-2xl font-bold text-slate-900">
              {current.subjectBox.text}
            </div>
            <div className="text-xs text-slate-600">{current.subjectBox.detail}</div>
          </div>

          <div className="lg:col-span-8 rounded-2xl border-2 border-slate-300 bg-slate-50 p-5 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-700">{current.predicateLabel}</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.predicateBoxes.map((box) => (
                <div
                  key={box.text}
                  className={`rounded-xl border-2 p-3.5 space-y-1 ${box.tone}`}
                >
                  <div className="text-[11px] font-mono font-semibold opacity-80">{box.phrase}</div>
                  <div className="font-display text-lg font-bold">{box.text}</div>
                  <div className="text-xs font-semibold pt-0.5">{box.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={() => setShowMagic((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
          >
            <Wand2 className="w-4 h-4" />
            <span>{showMagic ? 'Ocultar prueba mágica' : current.magicButtonLabel}</span>
          </button>

          {showMagic && (
            <div
              role="status"
              className="rounded-xl bg-teal-50 border border-teal-200 p-5 space-y-1.5"
            >
              <div className="font-display text-xl font-bold text-teal-950">
                {current.magicTransformed}
              </div>
              <p className="text-base text-teal-900">{current.magicExplanation}</p>
            </div>
          )}
        </div>
      </section>

      {/* HARD CONCEPT SIMULATOR 3: Brújula interactiva de Complementos */}
      <section className="bg-white rounded-2xl border border-teal-200/80 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-teal-700 flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>Brújula rápida de sintaxis</span>
            </p>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              ¿No sabes qué complemento es? Descúbrelo en 2 clics
            </h3>
          </div>
          {compassStep !== 'start' && (
            <button
              type="button"
              onClick={() => setCompassStep('start')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 self-start"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Empezar otra vez</span>
            </button>
          )}
        </div>

        <div className="rounded-2xl bg-teal-50/40 border border-teal-200 p-5 sm:p-6 space-y-4">
          {compassStep === 'start' && (
            <>
              <p className="font-display text-xl font-bold text-slate-900">
                Paso 1: ¿El verbo de la oración es SER, ESTAR o PARECER?
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCompassStep('copulativo-check')}
                  className="px-5 py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition-colors"
                >
                  Sí, es ser / estar / parecer
                </button>
                <button
                  type="button"
                  onClick={() => setCompassStep('predicativo-check')}
                  className="px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold hover:border-teal-500 transition-colors"
                >
                  No, es otro verbo (comprar, llegar, enviar...)
                </button>
              </div>
            </>
          )}

          {compassStep === 'copulativo-check' && (
            <>
              <p className="font-display text-xl font-bold text-slate-900">
                Paso 2: ¿Ese complemento dice una cualidad/estado y se cambia por «LO»?
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setCompassStep('res-atributo')}
                  className="px-5 py-3 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 transition-colors"
                >
                  Sí («Están contentos» → «LO están»)
                </button>
                <button
                  type="button"
                  onClick={() => setCompassStep('res-cc')}
                  className="px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-800 font-semibold hover:border-teal-500 transition-colors"
                >
                  No, solo indica lugar o tiempo («en la plaza»)
                </button>
              </div>
            </>
          )}

          {compassStep === 'predicativo-check' && (
            <>
              <p className="font-display text-xl font-bold text-slate-900">
                Paso 2: ¿Por qué pronombre se sustituye o cómo se comporta?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCompassStep('res-cd')}
                  className="p-4 rounded-xl bg-white border border-violet-300 text-left hover:bg-violet-50 transition-colors"
                >
                  <div className="font-bold text-violet-900">Se cambia por LO, LA, LOS, LAS</div>
                  <div className="text-xs text-slate-600 mt-0.5">Ej.: comprará manzanas → LAS comprará</div>
                </button>
                <button
                  type="button"
                  onClick={() => setCompassStep('res-ci')}
                  className="p-4 rounded-xl bg-white border border-indigo-300 text-left hover:bg-indigo-50 transition-colors"
                >
                  <div className="font-bold text-indigo-900">Se cambia por LE o LES (destinatario)</div>
                  <div className="text-xs text-slate-600 mt-0.5">Ej.: envió una carta a su primo → LE envió</div>
                </button>
                <button
                  type="button"
                  onClick={() => setCompassStep('res-cpvo')}
                  className="p-4 rounded-xl bg-white border border-rose-300 text-left hover:bg-rose-50 transition-colors"
                >
                  <div className="font-bold text-rose-900">Es un ADJETIVO que concuerda con el sujeto</div>
                  <div className="text-xs text-slate-600 mt-0.5">Ej.: llegaron cansados / llegó cansada</div>
                </button>
                <button
                  type="button"
                  onClick={() => setCompassStep('res-cc')}
                  className="p-4 rounded-xl bg-white border border-amber-300 text-left hover:bg-amber-50 transition-colors"
                >
                  <div className="font-bold text-amber-900">Indica dónde, cuándo, cómo o cuánto (no concuerda)</div>
                  <div className="text-xs text-slate-600 mt-0.5">Ej.: en Bilbao, ayer, rápidamente, mucho</div>
                </button>
              </div>
            </>
          )}

          {compassStep === 'res-atributo' && (
            <div role="status" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-teal-900">
                ¡Es ATRIBUTO (y Predicado Nominal)!
              </div>
              <p className="text-base text-slate-700">
                Concuerda con el sujeto y se sustituye siempre por <strong>LO</strong>: «Estos chicos están contentos» → «Estos chicos LO están».
              </p>
            </div>
          )}
          {compassStep === 'res-cd' && (
            <div role="status" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-violet-900">
                ¡Es COMPLEMENTO DIRECTO (CD)!
              </div>
              <p className="text-base text-slate-700">
                Prueba doble: cambia a <strong>LO/LA/LOS/LAS</strong> y si pasas la frase a pasiva se convierte en Sujeto («Las manzanas serán compradas»).
              </p>
            </div>
          )}
          {compassStep === 'res-ci' && (
            <div role="status" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-indigo-900">
                ¡Es COMPLEMENTO INDIRECTO (CI)!
              </div>
              <p className="text-base text-slate-700">
                Indica quién recibe el beneficio o destino de la acción y se sustituye por <strong>LE / LES</strong> («Marta LE envió una carta»).
              </p>
            </div>
          )}
          {compassStep === 'res-cpvo' && (
            <div role="status" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-rose-900">
                ¡Es COMPLEMENTO PREDICATIVO (CPvo)!
              </div>
              <p className="text-base text-slate-700">
                Es como el «primo» del Atributo, pero con verbos de acción (llegar, salir, dormir). Al cambiar a femenino cambia el adjetivo («La atleta llegó cansada»).
              </p>
            </div>
          )}
          {compassStep === 'res-cc' && (
            <div role="status" className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-amber-900">
                ¡Es COMPLEMENTO CIRCUNSTANCIAL (CC)!
              </div>
              <p className="text-base text-slate-700">
                Según la pregunta: ¿Dónde? = CCL · ¿Cuándo? = CCT · ¿Cómo (invariable)? = CCM · ¿Cuánto? = CCCant. ¡Incluso con «estar» en un lugar («Están en la plaza») es CCL y Predicado Verbal!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

/* ==================== UNIT 4 VISUAL: MEZCLADOR + ESPEJO DIACRÍTICO + MONTAÑA ==================== */
const VOWEL_BUTTONS: { v: VowelInput; group: 'Abierta' | 'Cerrada' | 'Cerrada tónica' }[] = [
  { v: 'a', group: 'Abierta' },
  { v: 'e', group: 'Abierta' },
  { v: 'o', group: 'Abierta' },
  { v: 'i', group: 'Cerrada' },
  { v: 'u', group: 'Cerrada' },
  { v: 'í', group: 'Cerrada tónica' },
  { v: 'ú', group: 'Cerrada tónica' },
];

const DIACRITIC_MIRROR_PAIRS = [
  {
    pair: 'tú / tu',
    withWord: 'tú',
    withRole: 'Pronombre personal (sustituye a la persona)',
    withSentence: '«Tú siempre sacas notazas.»',
    withoutWord: 'tu',
    withoutRole: 'Determinante posesivo (acompaña a un nombre)',
    withoutSentence: '«Me encanta tu mochila nueva.»',
    trick: 'Si puedes señalar a la persona con el dedo → TÚ con tilde.',
  },
  {
    pair: 'él / el',
    withWord: 'él',
    withRole: 'Pronombre personal',
    withSentence: '«Él trajo las palomitas al cine.»',
    withoutWord: 'el',
    withoutRole: 'Artículo determinado',
    withoutSentence: '«El gato duerme en el sofá.»',
    trick: 'Si lleva un nombre detrás («el gato») → SIN tilde.',
  },
  {
    pair: 'té / te',
    withWord: 'té',
    withRole: 'Sustantivo (la bebida / infusión)',
    withSentence: '«¿Quieres un té con miel y limón?»',
    withoutWord: 'te',
    withoutRole: 'Pronombre personal',
    withoutSentence: '«Te mando los apuntes luego.»',
    trick: 'Imagina la tilde como el humito caliente saliendo de la taza de TÉ.',
  },
  {
    pair: 'sé / se',
    withWord: 'sé',
    withRole: 'Verbo SABER o verbo SER',
    withSentence: '«Ya me sé los verbos. ¡Sé valiente!»',
    withoutWord: 'se',
    withoutRole: 'Pronombre personal',
    withoutSentence: '«Se le olvidó el estuche en clase.»',
    trick: 'Si puedes cambiarlo por «conozco» o «pórtate» → SÉ con tilde.',
  },
  {
    pair: 'mí / mi',
    withWord: 'mí',
    withRole: 'Pronombre personal (para mí, a mí)',
    withSentence: '«Este regalo sorpresa es para mí.»',
    withoutWord: 'mi',
    withoutRole: 'Posesivo o nota musical',
    withoutSentence: '«Mi canción favorita empieza en mi.»',
    trick: 'Ojo: «ti» NUNCA lleva tilde (no existe posesivo «ti»).',
  },
  {
    pair: 'sí / si',
    withWord: 'sí',
    withRole: 'Afirmación o pronombre reflexivo',
    withSentence: '«¡Sí! Claro que voy al concierto.»',
    withoutWord: 'si',
    withoutRole: 'Condicional o nota musical',
    withoutSentence: '«Si repasas hoy, mañana descansarás.»',
    trick: 'Cuando puedes decir «¡Claro que SÍ!» → lleva tilde.',
  },
  {
    pair: 'dé / de',
    withWord: 'dé',
    withRole: 'Verbo DAR (Subjuntivo)',
    withSentence: '«Ojalá nos dé tiempo a jugar otra.»',
    withoutWord: 'de',
    withoutRole: 'Preposición (enlace)',
    withoutSentence: '«El cuaderno de Lengua es morado.»',
    trick: 'Si puedes sustituirlo por «entregue / regale» → DÉ con tilde.',
  },
  {
    pair: 'más / mas',
    withWord: 'más',
    withRole: 'Adverbio de cantidad (el de siempre)',
    withSentence: '«Quiero más puntos en el juego.»',
    withoutWord: 'mas',
    withoutRole: 'Conjunción literaria (= pero)',
    withoutSentence: '«Quiso llegar pronto, mas perdió el bus.»',
    trick: 'El 99% de las veces que escribes «más» es de cantidad y lleva tilde.',
  },
];

const STAIRCASE_EXAMPLES = [
  { type: 'Aguda', word: 'ca-mión', syllables: ['ca', 'MIÓN'], stressedIdx: 1, rule: 'Tónica en la ÚLTIMA · Lleva tilde porque acaba en -n.' },
  { type: 'Llana', word: 'ár-bol', syllables: ['ÁR', 'bol'], stressedIdx: 0, rule: 'Tónica en la PENÚLTIMA · Lleva tilde porque acaba en -l.' },
  { type: 'Esdrújula', word: 'mú-si-ca', syllables: ['MÚ', 'si', 'ca'], stressedIdx: 0, rule: 'Tónica en la ANTEPENÚLTIMA · Lleva tilde SIEMPRE.' },
  { type: 'Sobreesdrújula', word: 'dí-ga-me-lo', syllables: ['DÍ', 'ga', 'me', 'lo'], stressedIdx: 0, rule: 'Tónica ANTERIOR a antepenúltima · Lleva tilde SIEMPRE.' },
];

function VisualUnit4() {
  const [v1, setV1] = useState<VowelInput>('í');
  const [v2, setV2] = useState<VowelInput>('a');
  const [mirrorIdx, setMirrorIdx] = useState(0);
  const [stairIdx, setStairIdx] = useState(0);

  const analysis = classifyVocalPair(v1, v2);
  const mirror = DIACRITIC_MIRROR_PAIRS[mirrorIdx];
  const stair = STAIRCASE_EXAMPLES[stairIdx];
  const isHiato = analysis.phenomenon === 'Hiato';

  return (
    <div className="space-y-6">
      {/* Interactive Vocal Magnet Lab */}
      <section className="bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-amber-700">Laboratorio visual interactivo</p>
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Mezclador de vocales: ¿se juntan (Diptongo) o se separan (Hiato)?
          </h2>
          <p className="text-base text-slate-600">
            Elige dos vocales seguidas y observa al instante si caben en la misma sílaba o se separan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Primera vocal</span>
            <div className="flex flex-wrap gap-2">
              {VOWEL_BUTTONS.map((item) => (
                <button
                  key={`v1-${item.v}`}
                  type="button"
                  onClick={() => setV1(item.v)}
                  className={`w-12 h-12 rounded-xl font-mono text-xl font-bold border transition-colors ${
                    v1 === item.v
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {item.v}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-slate-700">Segunda vocal</span>
            <div className="flex flex-wrap gap-2">
              {VOWEL_BUTTONS.map((item) => (
                <button
                  key={`v2-${item.v}`}
                  type="button"
                  onClick={() => setV2(item.v)}
                  className={`w-12 h-12 rounded-xl font-mono text-xl font-bold border transition-colors ${
                    v2 === item.v
                      ? 'bg-violet-700 text-white border-violet-700'
                      : 'bg-slate-50 text-slate-900 border-slate-200 hover:border-violet-400'
                  }`}
                >
                  {item.v}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div
          role="status"
          className={`rounded-2xl border-2 p-6 space-y-4 ${
            isHiato
              ? 'bg-amber-50/70 border-amber-300'
              : 'bg-teal-50/70 border-teal-300'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {isHiato ? (
                <div className="flex items-center gap-3">
                  <span className="w-14 h-14 rounded-xl bg-white border-2 border-amber-400 font-mono text-3xl font-bold text-slate-900 flex items-center justify-center">
                    {v1}
                  </span>
                  <span className="font-mono text-xl font-bold text-amber-800">|</span>
                  <span className="w-14 h-14 rounded-xl bg-white border-2 border-amber-400 font-mono text-3xl font-bold text-slate-900 flex items-center justify-center">
                    {v2}
                  </span>
                </div>
              ) : (
                <div className="inline-flex items-center px-5 h-14 rounded-xl bg-white border-2 border-teal-400 font-mono text-3xl font-bold text-slate-900 tracking-wider">
                  {v1}
                  {v2}
                </div>
              )}

              <div>
                <div
                  className={`font-display text-2xl font-bold ${
                    isHiato ? 'text-amber-950' : 'text-teal-950'
                  }`}
                >
                  {analysis.phenomenon}
                </div>
                <div className="text-sm font-medium text-slate-700">
                  {analysis.syllableBehavior}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 text-right">
              <div className="text-xs text-slate-500">Ejemplo real</div>
              <div className="font-mono text-xl font-bold text-violet-800">
                {analysis.exampleSplit}
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            <strong>{analysis.subtype}:</strong> {analysis.tildeRule}
          </p>
        </div>
      </section>

      {/* HARD CONCEPT SIMULATOR 4: Espejo de la Tilde Diacrítica */}
      <section className="bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-amber-700">Concepto difícil en 10 segundos</p>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            Espejo de la Tilde Diacrítica (las 8 parejas gemelas)
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {DIACRITIC_MIRROR_PAIRS.map((p, i) => (
            <button
              key={p.pair}
              type="button"
              onClick={() => setMirrorIdx(i)}
              className={`px-3.5 py-2 rounded-xl text-sm font-mono font-bold border transition-colors ${
                i === mirrorIdx
                  ? 'bg-violet-700 text-white border-violet-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-violet-50'
              }`}
            >
              {p.pair}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border-2 border-violet-300 bg-violet-50/50 p-5 space-y-2">
            <div className="text-xs font-mono font-bold text-violet-800">CON tilde diacrítica</div>
            <div className="font-display text-3xl font-bold text-violet-950">{mirror.withWord}</div>
            <div className="text-sm font-semibold text-slate-800">{mirror.withRole}</div>
            <p className="text-base text-slate-700 pt-1">{mirror.withSentence}</p>
          </div>
          <div className="rounded-2xl border-2 border-slate-300 bg-slate-50 p-5 space-y-2">
            <div className="text-xs font-mono font-bold text-slate-600">SIN tilde</div>
            <div className="font-display text-3xl font-bold text-slate-900">{mirror.withoutWord}</div>
            <div className="text-sm font-semibold text-slate-800">{mirror.withoutRole}</div>
            <p className="text-base text-slate-700 pt-1">{mirror.withoutSentence}</p>
          </div>
        </div>

        <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 text-sm sm:text-base text-amber-950">
          <strong>Truco para no olvidarlo jamás:</strong> {mirror.trick}
        </div>
      </section>

      {/* Visual Syllable Mountain */}
      <section className="bg-white rounded-2xl border border-amber-200/80 p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-amber-700">Golpe de voz visual</p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              La montaña de la sílaba tónica
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {STAIRCASE_EXAMPLES.map((ex, i) => (
              <button
                key={ex.type}
                type="button"
                onClick={() => setStairIdx(i)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
                  i === stairIdx
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-amber-50/50'
                }`}
              >
                {ex.type}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-center gap-3 sm:gap-4 pt-6 pb-2 min-h-[150px] bg-violet-50/40 rounded-xl border border-violet-200/60 px-4">
          {stair.syllables.map((syl, i) => {
            const stressed = i === stair.stressedIdx;
            return (
              <div key={i} className="flex flex-col items-center gap-2">
                {stressed && (
                  <span className="text-xs font-mono font-bold text-violet-700 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Tónica
                  </span>
                )}
                <div
                  className={`px-5 sm:px-7 rounded-t-xl font-mono text-xl sm:text-2xl font-bold flex items-center justify-center transition-all ${
                    stressed
                      ? 'h-24 bg-violet-700 text-white'
                      : 'h-14 bg-white border border-slate-300 text-slate-600'
                  }`}
                >
                  {syl}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-base text-slate-700 text-center">
          <strong className="text-slate-900">{stair.word}:</strong> {stair.rule}
        </p>
      </section>
    </div>
  );
}
