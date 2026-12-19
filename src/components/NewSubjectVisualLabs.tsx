import { useState } from 'react';
import {
  Activity,
  Camera,
  CheckCircle2,
  Compass,
  Cpu,
  HeartPulse,
  MapPin,
  Music2,
  Palette,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  calculateOhmsLaw,
  evaluateHeartRateZone,
  mixPrimaryPigments,
  type PrimaryPigment,
} from '../utils/subjectsEngine';

/* ============================================================
   1. GEOGRAFÍA E HISTORIA: Mapa SVG de Euskadi + Cronología
   ============================================================ */
const EUSKADI_ZONES = [
  {
    id: 'bizkaia',
    name: 'Bizkaia · Costa y Urdaibai',
    climate: 'Clima oceánico (lluvias todo el año, temperaturas suaves)',
    rivers: 'Vertiente cantábrica: Nervión-Ibaizabal, Oka (Urdaibai)',
    heritage: 'Cuevas paleolíticas de Santimamiñe y Puente Bizkaia',
    x: 115,
    y: 85,
    color: '#0d9488',
  },
  {
    id: 'gipuzkoa',
    name: 'Gipuzkoa · Flysch y Montes',
    climate: 'Clima oceánico muy húmedo (Donostia, Aizkorri 1.551 m)',
    rivers: 'Vertiente cantábrica: Deba, Urola, Oria, Bidasoa',
    heritage: 'Cueva paleolítica de Ekain y puerto romano de Oiasso (Irún)',
    x: 245,
    y: 80,
    color: '#0284c7',
  },
  {
    id: 'araba',
    name: 'Araba · Llanada y Rioja Alavesa',
    climate: 'Transición a mediterráneo continentalizado (más seco al sur)',
    rivers: 'Vertiente mediterránea: Zadorra y Bayas hacia el río Ebro',
    heritage: 'Dolmen de Sorginetxe (Neolítico) y ciudad romana Iruña-Veleia',
    x: 175,
    y: 168,
    color: '#d97706',
  },
];

const HISTORY_ERAS = [
  {
    id: 'paleolitico',
    era: 'Paleolítico',
    date: 'Hasta 10.000 a. C.',
    lifestyle: 'Nómadas · Caza, pesca y recolección · Fuego',
    euskadi: 'Pinturas rupestres de bisontes y caballos en Santimamiñe y Ekain.',
  },
  {
    id: 'neolitico',
    era: 'Neolítico',
    date: '10.000 – 5.000 a. C.',
    lifestyle: 'Sedentarios · Agricultura, ganadería y cerámica',
    euskadi: 'Primeros poblados estables y cultivos en los valles vascos.',
  },
  {
    id: 'metales',
    era: 'Edad de los Metales',
    date: '5.000 – 3.500 a. C.',
    lifestyle: 'Cobre, Bronce, Hierro · Rueda, vela y comercio',
    euskadi: 'Monumentos megalíticos: dólmenes de Sorginetxe y crómlechs.',
  },
  {
    id: 'grecia-roma',
    era: 'Edad Antigua',
    date: '3.500 a. C. – 476 d. C.',
    lifestyle: 'Escritura · Mesopotamia, Egipto, Grecia (democracia) y Roma',
    euskadi: 'Romanización: puerto de Oiasso (Irún) y ciudad de Iruña-Veleia.',
  },
];

export function GeografiaHistoriaLab() {
  const [zoneId, setZoneId] = useState(EUSKADI_ZONES[0].id);
  const [eraIdx, setEraIdx] = useState(0);
  const zone = EUSKADI_ZONES.find((z) => z.id === zoneId) ?? EUSKADI_ZONES[0];
  const era = HISTORY_ERAS[eraIdx];

  return (
    <div className="space-y-6">
      {/* Interactive SVG Map of Euskadi */}
      <section className="bg-white rounded-2xl border border-amber-200 p-5 sm:p-7 space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <MapPin className="w-4 h-4" />
            <span>Atlas Interactivo · Relieve, clima e historia de Euskadi</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Toca cada territorio histórico de Euskadi para inspeccionarlo
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 rounded-2xl bg-sky-50/70 border border-sky-200 p-4">
            <svg viewBox="0 0 360 230" className="w-full h-auto" role="img" aria-label="Mapa interactivo de los tres territorios de Euskadi">
              {/* Cantabrian Sea */}
              <rect x="0" y="0" width="360" height="58" rx="12" fill="#e0f2fe" />
              <text x="180" y="34" textAnchor="middle" fill="#0369a1" fontSize="12" fontWeight="700">
                MAR CANTÁBRICO (Vertiente Cantábrica ↑)
              </text>

              {/* Bizkaia polygon */}
              <polygon
                points="42,66 172,58 178,122 80,126"
                fill={zone.id === 'bizkaia' ? '#0d9488' : '#99f6e4'}
                stroke="#0f766e"
                strokeWidth="2.5"
                className="cursor-pointer transition-colors"
                onClick={() => setZoneId('bizkaia')}
              />
              {/* Gipuzkoa polygon */}
              <polygon
                points="178,58 312,62 292,130 184,124"
                fill={zone.id === 'gipuzkoa' ? '#0284c7' : '#bae6fd'}
                stroke="#0369a1"
                strokeWidth="2.5"
                className="cursor-pointer transition-colors"
                onClick={() => setZoneId('gipuzkoa')}
              />
              {/* Araba polygon */}
              <polygon
                points="82,132 288,134 252,208 112,208"
                fill={zone.id === 'araba' ? '#d97706' : '#fde68a'}
                stroke="#b45309"
                strokeWidth="2.5"
                className="cursor-pointer transition-colors"
                onClick={() => setZoneId('araba')}
              />

              {/* Mountain Divide line */}
              <path
                d="M 65 128 Q 180 116 298 131"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text x="180" y="223" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">
                RÍO EBRO (Vertiente Mediterránea ↓)
              </text>

              {/* Labels */}
              {EUSKADI_ZONES.map((z) => (
                <g
                  key={z.id}
                  onClick={() => setZoneId(z.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={z.x}
                    cy={z.y}
                    r={zone.id === z.id ? 8 : 6}
                    fill="#ffffff"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  <text
                    x={z.x}
                    y={z.y + 22}
                    textAnchor="middle"
                    fill={zone.id === z.id ? '#ffffff' : '#0f172a'}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {z.id.toUpperCase()}
                  </text>
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              {EUSKADI_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setZoneId(z.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    z.id === zone.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {z.id.charAt(0).toUpperCase() + z.id.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-3">
            <h3 className="font-display text-2xl font-bold text-slate-900">{zone.name}</h3>
            <div className="space-y-2.5 text-sm text-slate-700">
              <div className="rounded-xl bg-white border border-amber-200/80 p-3">
                <strong className="text-amber-900 block text-xs font-mono">CLIMA</strong>
                <span>{zone.climate}</span>
              </div>
              <div className="rounded-xl bg-white border border-amber-200/80 p-3">
                <strong className="text-sky-900 block text-xs font-mono">HIDROGRAFÍA</strong>
                <span>{zone.rivers}</span>
              </div>
              <div className="rounded-xl bg-white border border-amber-200/80 p-3">
                <strong className="text-emerald-900 block text-xs font-mono">
                  PATRIMONIO HISTÓRICO
                </strong>
                <span>{zone.heritage}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="bg-white rounded-2xl border border-amber-200 p-5 sm:p-7 space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <Compass className="w-4 h-4" />
          <span>Línea del Tiempo Interactiva · De la Prehistoria a Roma</span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {HISTORY_ERAS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setEraIdx(idx)}
              className={`p-3 rounded-xl text-left border transition-colors ${
                idx === eraIdx
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-amber-50/60 text-slate-800 border-amber-200 hover:bg-amber-100/70'
              }`}
            >
              <div className={`font-mono text-[11px] ${idx === eraIdx ? 'text-amber-100' : 'text-amber-800'}`}>
                {item.date}
              </div>
              <div className="font-display font-bold text-sm sm:text-base mt-0.5">{item.era}</div>
            </button>
          ))}
        </div>
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="font-mono text-xs font-bold text-slate-500">MODO DE VIDA</div>
            <p className="text-base font-semibold text-slate-900 mt-1">{era.lifestyle}</p>
          </div>
          <div>
            <div className="font-mono text-xs font-bold text-emerald-700">HUELLA EN EUSKADI</div>
            <p className="text-sm sm:text-base text-slate-700 mt-1">{era.euskadi}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   2. VALORES CÍVICOS Y ÉTICOS: Huella Ecológica + Brújula Asertiva
   ============================================================ */
const ECO_HABITS = [
  { id: 'walk', label: 'Voy andando, en bici o metro/bus al instituto', savedScore: 28 },
  { id: 'bottle', label: 'Uso botella reutilizable en vez de plástico diario', savedScore: 22 },
  { id: 'km0', label: 'Elijo fruta de temporada y producto local (Km 0)', savedScore: 20 },
  { id: 'repair', label: 'Reparo, dono o intercambio ropa y aparatos antes de tirar', savedScore: 30 },
];

const ETHICAL_DILEMMAS = [
  {
    id: 'd1',
    situation: 'En el grupo de clase reenvían una foto graciosa pero humillante de un compañero.',
    passive: 'Me callo y no hago nada aunque veo que lo está pasando mal.',
    aggressive: 'Insulto a gritos a todos los del grupo para que aprendan.',
    assertive: 'No reenvío nada, escribo apoyo a mi compañero y aviso a tutoría o familia.',
  },
  {
    id: 'd2',
    situation: 'En el trabajo en equipo, una compañera intenta hacerlo todo sola sin escuchar ideas.',
    passive: 'Dejo que lo haga todo ella y no aporto ninguna idea.',
    aggressive: 'Le digo que es una mandona y me voy del equipo.',
    assertive: 'Le propongo repartir las tareas equitativamente para combinar las ideas de todos.',
  },
];

export function ValoresEticosLab() {
  const [activeHabits, setActiveHabits] = useState<string[]>(['walk', 'bottle']);
  const [dilemmaIdx, setDilemmaIdx] = useState(0);
  const [chosenStyle, setChosenStyle] = useState<'passive' | 'aggressive' | 'assertive'>('assertive');

  const ecoScore = ECO_HABITS.filter((h) => activeHabits.includes(h.id)).reduce(
    (sum, h) => sum + h.savedScore,
    0
  );
  const planetsNeeded = (3.2 - (ecoScore / 100) * 2.1).toFixed(1).replace('.', ',');
  const dilemma = ETHICAL_DILEMMAS[dilemmaIdx];

  const toggleHabit = (id: string) => {
    setActiveHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Eco Footprint Lab */}
      <section className="bg-white rounded-2xl border border-emerald-200 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <Sparkles className="w-4 h-4" />
              <span>Simulador Ecosocial · Tu Huella Ecológica (5R y ODS)</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Activa hábitos sostenibles y reduce los planetas necesarios
            </h2>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-right">
            <div className="text-xs text-emerald-800 font-semibold">Impacto estimado</div>
            <div className="font-mono text-xl font-bold text-emerald-950 tabular-nums">
              {planetsNeeded} planetas
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ECO_HABITS.map((habit) => {
            const on = activeHabits.includes(habit.id);
            return (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleHabit(habit.id)}
                className={`p-4 rounded-xl border text-left flex items-start gap-3 transition-all ${
                  on
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    on ? 'text-emerald-600' : 'text-slate-300'
                  }`}
                />
                <span className="text-sm font-semibold leading-snug">{habit.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-600">
            <span>Nivel de sostenibilidad semanal</span>
            <span className="font-mono text-emerald-700 tabular-nums">{ecoScore}%</span>
          </div>
          <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{ width: `${Math.max(8, ecoScore)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Assertive Compass */}
      <section className="bg-white rounded-2xl border border-emerald-200 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Brújula de Comunicación: Pasiva · Agresiva · Asertiva
          </h3>
          <div className="flex gap-1.5">
            {ETHICAL_DILEMMAS.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDilemmaIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  idx === dilemmaIdx
                    ? 'bg-emerald-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Situación {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base font-semibold text-slate-900">
          {dilemma.situation}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {(
            [
              ['passive', 'Pasiva'],
              ['assertive', 'Asertiva (Equilibrio)'],
              ['aggressive', 'Agresiva'],
            ] as const
          ).map(([style, label]) => (
            <button
              key={style}
              type="button"
              onClick={() => setChosenStyle(style)}
              className={`p-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                chosenStyle === style
                  ? style === 'assertive'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-amber-600 text-white border-amber-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          className={`rounded-2xl border p-4 text-sm sm:text-base ${
            chosenStyle === 'assertive'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-amber-50 border-amber-300 text-amber-950'
          }`}
        >
          <strong>Respuesta:</strong> «{dilemma[chosenStyle]}»
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   3. EDUCACIÓN FÍSICA: Calculadora Pulso + Protocolo PAS 112
   ============================================================ */
const PAS_STEPS = [
  {
    letter: 'P',
    title: '1º PROTEGER',
    color: 'bg-rose-600',
    desc: 'Asegura el lugar para evitar un segundo accidente (aparta bicicletas, señaliza, mantén la calma).',
  },
  {
    letter: 'A',
    title: '2º AVISAR (112)',
    color: 'bg-amber-600',
    desc: 'Llama gratis al 112 (SOS Deiak). Indica dónde estás, qué ha ocurrido y cómo está la persona.',
  },
  {
    letter: 'S',
    title: '3º SOCORRER',
    color: 'bg-emerald-600',
    desc: 'Acompaña y tranquiliza a la persona herida. Si hubo golpe fuerte en cabeza o espalda, NO la muevas.',
  },
];

export function EducacionFisicaLab() {
  const [age, setAge] = useState(12);
  const [beats15s, setBeats15s] = useState(36);
  const [pasIdx, setPasIdx] = useState(0);

  const hr = evaluateHeartRateZone(age, beats15s);

  return (
    <div className="space-y-6">
      {/* Heart Rate Zone Calculator */}
      <section className="bg-white rounded-2xl border border-teal-200 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <HeartPulse className="w-4 h-4" />
              <span>Monitor Deportivo · Tu Zona Cardíaca Saludable</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Cuenta tus latidos en 15 segundos y descubre en qué zona entrenas
            </h2>
          </div>
          <div className="font-mono text-2xl font-bold text-teal-700 tabular-nums">
            {hr.bpm} ppm ({hr.percentMax}%)
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
          <div className="space-y-4">
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Tu edad (FCM ≈ 220 − edad)</span>
                <span className="font-mono text-teal-700 tabular-nums">
                  {age} años (FCM: {hr.maxHr})
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={16}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Latidos contados en 15 segundos (× 4)</span>
                <span className="font-mono text-teal-700 tabular-nums">{beats15s} latidos</span>
              </div>
              <input
                type="range"
                min={15}
                max={50}
                value={beats15s}
                onChange={(e) => setBeats15s(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
            </label>
          </div>

          <div className="rounded-2xl bg-teal-50/80 border border-teal-200 p-5 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-teal-800">
              <Activity className="w-4 h-4" />
              <span>{hr.zoneLabel}</span>
            </div>
            <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              {beats15s} × 4 = {hr.bpm} pulsaciones/min
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">{hr.advice}</p>
          </div>
        </div>
      </section>

      {/* Protocolo PAS 112 Interactive */}
      <section className="bg-white rounded-2xl border border-teal-200 p-5 sm:p-7 space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
          <ShieldAlert className="w-4 h-4" />
          <span>Primeros Auxilios · Protocolo PAS y Emergencias 112</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {PAS_STEPS.map((s, idx) => (
            <button
              key={s.letter}
              type="button"
              onClick={() => setPasIdx(idx)}
              className={`p-4 rounded-2xl text-left border transition-all ${
                idx === pasIdx
                  ? `${s.color} text-white border-transparent shadow-sm`
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <div className="font-display text-2xl font-bold">{s.letter}</div>
              <div className="text-xs sm:text-sm font-semibold mt-0.5">{s.title}</div>
            </button>
          ))}
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm sm:text-base text-slate-800 font-medium">
          {PAS_STEPS[pasIdx].desc}
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   4. PLÁSTICA: Mezclador CMY + Visor SVG de Planos de Cine
   ============================================================ */
const PIGMENTS: { id: PrimaryPigment; label: string; swatch: string }[] = [
  { id: 'cian', label: 'Cian', swatch: '#0284c7' },
  { id: 'magenta', label: 'Magenta', swatch: '#db2777' },
  { id: 'amarillo', label: 'Amarillo', swatch: '#eab308' },
];

const FILM_SHOTS = [
  {
    id: 'pg',
    code: 'PG',
    name: 'Plano General',
    effect: 'Sitúa al personaje en el paisaje completo: muestra dónde ocurre la historia.',
    crop: { x: 18, y: 14, w: 284, h: 152 },
  },
  {
    id: 'pm',
    code: 'PM',
    name: 'Plano Medio',
    effect: 'Corta por la cintura: perfecto para diálogos y gestos de manos.',
    crop: { x: 96, y: 36, w: 128, h: 86 },
  },
  {
    id: 'pp',
    code: 'PP',
    name: 'Primer Plano',
    effect: 'Encuadra rostro y hombros: transmite emociones íntimas con máxima fuerza.',
    crop: { x: 122, y: 36, w: 76, h: 56 },
  },
  {
    id: 'pd',
    code: 'PD',
    name: 'Plano Detalle',
    effect: 'Enfoca un pequeño objeto clave (una llave, los ojos) para crear suspense.',
    crop: { x: 138, y: 48, w: 44, h: 30 },
  },
];

export function PlasticaLab() {
  const [pigmentA, setPigmentA] = useState<PrimaryPigment>('cian');
  const [pigmentB, setPigmentB] = useState<PrimaryPigment>('amarillo');
  const [shotIdx, setShotIdx] = useState(2);

  const mixed = mixPrimaryPigments(pigmentA, pigmentB);
  const shot = FILM_SHOTS[shotIdx];

  return (
    <div className="space-y-6">
      {/* Live CMY Color Wheel Mixer */}
      <section className="bg-white rounded-2xl border border-rose-200 p-5 sm:p-7 space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
            <Palette className="w-4 h-4" />
            <span>Taller de Color · Mezcla Sustractiva CMY y Complementarios</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Mezcla 2 pigmentos en el modelo ideal CMY y descubre su color opuesto
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-6 space-y-4">
            <div className="space-y-1.5">
              <div className="text-xs font-mono font-bold text-slate-500">PIGMENTO 1</div>
              <div className="grid grid-cols-3 gap-2">
                {PIGMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPigmentA(p.id)}
                    className={`p-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 ${
                      pigmentA === p.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: p.swatch }}
                    />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono font-bold text-slate-500">PIGMENTO 2</div>
              <div className="grid grid-cols-3 gap-2">
                {PIGMENTS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPigmentB(p.id)}
                    className={`p-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 ${
                      pigmentB === p.id
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: p.swatch }}
                    />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-6 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 p-4 text-center space-y-2 bg-slate-50">
              <div
                className="w-16 h-16 rounded-2xl mx-auto border border-black/10 shadow-xs transition-colors"
                style={{ backgroundColor: mixed.hex }}
              />
              <div className="font-mono text-[11px] font-bold text-slate-500">
                {mixed.type} · {mixed.temperature}
              </div>
              <div className="font-display text-lg font-bold text-slate-900">{mixed.name}</div>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 text-center space-y-2 bg-slate-50">
              <div
                className="w-16 h-16 rounded-2xl mx-auto border border-black/10 shadow-xs transition-colors"
                style={{ backgroundColor: mixed.complementHex }}
              />
              <div className="font-mono text-[11px] font-bold text-slate-500">
                COMPLEMENTARIO
              </div>
              <div className="font-display text-lg font-bold text-slate-900">
                {mixed.complementName}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Film Shot Framing Viewfinder */}
      <section className="bg-white rounded-2xl border border-rose-200 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
              <Camera className="w-4 h-4" />
              <span>Visor de Cine y Cómic · Encuadres</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Elige un plano y observa qué recorta la cámara
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FILM_SHOTS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setShotIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  idx === shotIdx
                    ? 'bg-rose-600 text-white'
                    : 'bg-rose-50 text-rose-900 hover:bg-rose-100'
                }`}
              >
                {s.code} · {s.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7 rounded-2xl bg-slate-900 p-3">
            <svg viewBox="0 0 320 180" className="w-full h-auto rounded-xl bg-sky-100">
              {/* Background hills & sun */}
              <circle cx="270" cy="36" r="16" fill="#fde047" />
              <path d="M 0 140 Q 90 95 190 135 T 320 128 L 320 180 L 0 180 Z" fill="#86efac" />
              {/* Character silhouette */}
              <circle cx="160" cy="62" r="16" fill="#312e81" />
              <circle cx="155" cy="60" r="2.2" fill="#ffffff" />
              <circle cx="165" cy="60" r="2.2" fill="#ffffff" />
              <rect x="144" y="80" width="32" height="44" rx="10" fill="#7c3aed" />
              <rect x="148" y="124" width="10" height="36" rx="4" fill="#1e293b" />
              <rect x="162" y="124" width="10" height="36" rx="4" fill="#1e293b" />
              {/* Camera Crop Frame */}
              <rect
                x={shot.crop.x}
                y={shot.crop.y}
                width={shot.crop.w}
                height={shot.crop.h}
                fill="rgba(225,29,72,0.12)"
                stroke="#e11d48"
                strokeWidth="3"
                strokeDasharray="6 4"
                rx="6"
              />
            </svg>
          </div>
          <div className="md:col-span-5 rounded-2xl bg-rose-50/70 border border-rose-200 p-5 space-y-2">
            <div className="font-mono text-xs font-bold text-rose-700">ENCUADRE ACTIVO: {shot.code}</div>
            <div className="font-display text-2xl font-bold text-slate-900">{shot.name}</div>
            <p className="text-sm text-slate-700 leading-relaxed">{shot.effect}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   5. MÚSICA: Piano Interactivo Web Audio + Caja de Ritmos 4/4
   ============================================================ */
const PIANO_NOTES = [
  { name: 'DO', freq: 261.63 },
  { name: 'RE', freq: 293.66 },
  { name: 'MI', freq: 329.63 },
  { name: 'FA', freq: 349.23 },
  { name: 'SOL', freq: 392.0 },
  { name: 'LA', freq: 440.0 },
  { name: 'SI', freq: 493.88 },
  { name: "DO'", freq: 523.25 },
];

function playTone(freq: number, wave: OscillatorType = 'triangle', durationSec = 0.28) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec);
    setTimeout(() => {
      void ctx.close();
    }, (durationSec + 0.1) * 1000);
  } catch {
    // Audio playback blocked or unavailable in headless browser
  }
}

export function MusicaLab() {
  const [lastNote, setLastNote] = useState(PIANO_NOTES[4]);
  const [txalapartaSteps, setTxalapartaSteps] = useState<boolean[]>([
    true,
    false,
    true,
    true,
    false,
    true,
    true,
    false,
  ]);
  const [activeBeat, setActiveBeat] = useState<number | null>(null);

  const handlePlayNote = (note: (typeof PIANO_NOTES)[number]) => {
    setLastNote(note);
    playTone(note.freq, 'triangle', 0.35);
  };

  const toggleBeat = (idx: number) => {
    setTxalapartaSteps((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const playPattern = () => {
    txalapartaSteps.forEach((on, idx) => {
      setTimeout(() => {
        setActiveBeat(idx);
        if (on) {
          // Alternate wooden plank tones like a real Basque txalaparta (ttakun / herrena)
          playTone(idx % 2 === 0 ? 310 : 415, 'sine', 0.14);
        }
        if (idx === txalapartaSteps.length - 1) {
          setTimeout(() => setActiveBeat(null), 200);
        }
      }, idx * 210);
    });
  };

  return (
    <div className="space-y-6">
      {/* Interactive Web Audio Scale Piano */}
      <section className="bg-white rounded-2xl border border-violet-200 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700">
              <Music2 className="w-4 h-4" />
              <span>Estudio de Altura · Toca la escala musical DO – DO'</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Escucha cómo sube la frecuencia (Hz) de grave a agudo
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl bg-violet-50 border border-violet-200 px-3.5 py-2 font-mono text-sm font-bold text-violet-900 tabular-nums">
            <Volume2 className="w-4 h-4 text-violet-700" />
            <span>
              {lastNote.name} · {Math.round(lastNote.freq)} Hz
            </span>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {PIANO_NOTES.map((note, idx) => {
            const isSelected = lastNote.name === note.name;
            return (
              <button
                key={note.name}
                type="button"
                onClick={() => handlePlayNote(note)}
                className={`h-24 sm:h-28 rounded-2xl border-2 flex flex-col items-center justify-end pb-3 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-violet-700 text-white border-violet-800 -translate-y-0.5 shadow-sm'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-violet-400 hover:bg-violet-50/40'
                }`}
              >
                <span className="font-display text-lg font-bold">{note.name}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isSelected ? 'text-violet-100' : 'text-slate-400'
                  }`}
                >
                  {idx + 1}º
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive 8-Step Txalaparta Rhythm Grid */}
      <section className="bg-white rounded-2xl border border-violet-200 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="font-mono text-xs font-bold text-violet-700">
              RITMO EN COMPÁS 4/4 (8 CORCHEAS) · MODO TXALAPARTA
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              Activa o apaga golpes y pulsa «Escuchar ritmo»
            </h3>
          </div>
          <button
            type="button"
            onClick={playPattern}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800"
          >
            <Play className="w-4 h-4" />
            <span>Escuchar ritmo</span>
          </button>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {txalapartaSteps.map((on, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleBeat(idx)}
              className={`h-16 rounded-xl border-2 font-mono text-xs font-bold transition-all ${
                activeBeat === idx
                  ? 'ring-2 ring-amber-500 scale-105'
                  : ''
              } ${
                on
                  ? idx % 2 === 0
                    ? 'bg-amber-600 text-white border-amber-700'
                    : 'bg-violet-700 text-white border-violet-800'
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
            >
              <div>{idx % 2 === 0 ? 'Ttakun' : 'Herrena'}</div>
              <div className="text-[10px] opacity-80">{idx + 1}/8</div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   6. TECNOLOGÍA: Circuito SVG Ley de Ohm + Robot por Bloques
   ============================================================ */
const ROBOT_PRESETS = [
  {
    id: 'straight',
    label: 'Avanzar ×3',
    moves: [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 3, y: 1 },
    ],
    code: 'REPETIR 3 veces { Avanzar 1 casilla }',
    reachesGoal: false,
  },
  {
    id: 'lshape',
    label: 'Ruta a la Estrella ★',
    moves: [
      { x: 0, y: 1 },
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 0 },
      { x: 3, y: 0 },
    ],
    code: 'Avanzar 2 → Girar Norte → Avanzar 1 → Girar Este → Avanzar 1',
    reachesGoal: true,
  },
];

export function TecnologiaLab() {
  const [voltage, setVoltage] = useState(12);
  const [resistance, setResistance] = useState(6);
  const [presetIdx, setPresetIdx] = useState(1);
  const [stepIdx, setStepIdx] = useState(0);

  const ohm = calculateOhmsLaw(voltage, resistance);
  const preset = ROBOT_PRESETS[presetIdx];
  const robotPos = preset.moves[Math.min(stepIdx, preset.moves.length - 1)];

  const bulbFill =
    ohm.brightness === 'alta'
      ? '#facc15'
      : ohm.brightness === 'media'
      ? '#fde68a'
      : '#fef9c3';

  return (
    <div className="space-y-6">
      {/* Live Ohm's Law Circuit Lab */}
      <section className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
              <Zap className="w-4 h-4" />
              <span>Simulador Eléctrico · Ley de Ohm (I = V / R)</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Ajusta la pila (V) y la resistencia (Ω) y mira brillar la bombilla
            </h2>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-sky-700 tabular-nums">
            I = {ohm.currentA} A
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 rounded-2xl bg-slate-900 p-4 flex flex-col items-center">
            <svg viewBox="0 0 260 150" className="w-full h-auto" role="img" aria-label="Circuito eléctrico simple con pila, resistencia y bombilla">
              {/* Circuit wire */}
              <rect x="34" y="28" width="192" height="94" rx="14" fill="none" stroke="#38bdf8" strokeWidth="4" />
              {/* Battery on left */}
              <rect x="18" y="56" width="32" height="38" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="34" y="79" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">
                {voltage}V
              </text>
              {/* Resistor on bottom */}
              <rect x="96" y="108" width="68" height="26" rx="6" fill="#1e293b" stroke="#a78bfa" strokeWidth="2.5" />
              <text x="130" y="125" textAnchor="middle" fill="#ddd6fe" fontSize="11" fontWeight="700">
                {resistance} Ω
              </text>
              {/* Bulb on top */}
              <circle
                cx="130"
                cy="28"
                r={ohm.brightness === 'alta' ? 22 : ohm.brightness === 'media' ? 18 : 14}
                fill={bulbFill}
                opacity="0.35"
              />
              <circle cx="130" cy="28" r="13" fill={bulbFill} stroke="#ca8a04" strokeWidth="2" />
            </svg>
            <span className="font-mono text-xs text-sky-200 mt-1">
              Brillo: {ohm.brightness.toUpperCase()} · Potencia: {ohm.powerW} W
            </span>
          </div>

          <div className="md:col-span-7 space-y-4">
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Voltaje de la pila (V)</span>
                <span className="font-mono text-sky-700 tabular-nums">{voltage} V</span>
              </div>
              <input
                type="range"
                min={3}
                max={24}
                step={3}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Resistencia del circuito (Ω)</span>
                <span className="font-mono text-sky-700 tabular-nums">{resistance} Ω</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={2}
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 font-mono text-sm text-sky-950">
              I = V / R = {voltage} V / {resistance} Ω = <strong>{ohm.currentA} Amperios</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Block-Code Robot Stepper */}
      <section className="bg-white rounded-2xl border border-sky-200 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
              <Cpu className="w-4 h-4" />
              <span>Pensamiento Computacional · Depura el algoritmo del robot</span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
              Ejecuta el código paso a paso hasta llegar a la estrella (★)
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ROBOT_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPresetIdx(idx);
                  setStepIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  idx === presetIdx
                    ? 'bg-sky-700 text-white'
                    : 'bg-sky-50 text-sky-900 hover:bg-sky-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 max-w-md">
          {[0, 1].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const isRobot = robotPos.x === col && robotPos.y === row;
              const isGoal = col === 3 && row === 0;
              return (
                <div
                  key={`${row}-${col}`}
                  className={`h-14 rounded-xl border flex items-center justify-center font-mono text-sm font-bold transition-all ${
                    isRobot
                      ? 'bg-sky-700 text-white border-sky-800 shadow-xs'
                      : isGoal
                      ? 'bg-amber-50 text-amber-700 border-amber-300'
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                  }`}
                >
                  {isRobot ? 'BOT' : isGoal ? '★' : `${col},${row}`}
                </div>
              );
            })
          )}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs sm:text-sm text-slate-800">{preset.code}</div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx(0)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar</span>
            </button>
            <button
              type="button"
              onClick={() =>
                setStepIdx((prev) => Math.min(prev + 1, preset.moves.length - 1))
              }
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-sky-700 text-white text-xs font-semibold hover:bg-sky-800"
            >
              <span>Siguiente paso ({stepIdx + 1}/{preset.moves.length})</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
