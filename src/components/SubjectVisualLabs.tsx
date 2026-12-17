import { LabMission } from './LabMission';
import { useState } from 'react';
import {
  ArrowRight,
  Beaker,
  BookOpen,
  Calculator,
  CheckCircle2,
  Compass,
  FlaskConical,
  Globe,
  Leaf,
  Scale,
  Sparkles,
} from 'lucide-react';
import type { NonLenguaSubjectId, SubjectLanguage } from '../types/subjects';
import { getImmersionStrings } from '../utils/i18nImmersion';
import {
  calculateGeometryAreas,
  evaluateDensityInWater,
  getWaterStateFromTemp,
  simplifyFraction,
} from '../utils/subjectsEngine';
import {
  EducacionFisicaLab,
  GeografiaHistoriaLab,
  MusicaLab,
  PlasticaLab,
  TecnologiaLab,
  ValoresEticosLab,
} from './NewSubjectVisualLabs';

interface SubjectVisualLabProps {
  subjectId: NonLenguaSubjectId;
  language: SubjectLanguage;
  showSpanishHelper: boolean;
  onGoToTheory: () => void;
  onGoToPractice: () => void;
}

export function SubjectVisualLabs({
  subjectId,
  language,
  showSpanishHelper,
  onGoToTheory,
  onGoToPractice,
}: SubjectVisualLabProps) {
  const t = getImmersionStrings(language);

  return (
    <div className="space-y-6">
      <LabMission id={subjectId} />
      {subjectId === 'matematicas' && <MathVisualLab />}
      {subjectId === 'euskara' && <EuskaraVisualLab showSpanishHelper={showSpanishHelper} />}
      {subjectId === 'natur-zientziak' && (
        <NaturZientziakVisualLab showSpanishHelper={showSpanishHelper} />
      )}
      {subjectId === 'science' && <ScienceVisualLab showSpanishHelper={showSpanishHelper} />}
      {subjectId === 'english' && <EnglishVisualLab showSpanishHelper={showSpanishHelper} />}
      {subjectId === 'francais' && <FrenchVisualLab showSpanishHelper={showSpanishHelper} />}
      {subjectId === 'geografia-historia' && <GeografiaHistoriaLab />}
      {subjectId === 'valores-eticos' && <ValoresEticosLab />}
      {subjectId === 'educacion-fisica' && <EducacionFisicaLab />}
      {subjectId === 'plastica' && <PlasticaLab />}
      {subjectId === 'musica' && <MusicaLab />}
      {subjectId === 'tecnologia' && <TecnologiaLab />}

      {/* Next-Step Action Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm text-slate-600">
          <Sparkles className="w-4 h-4 text-violet-700 shrink-0" />
          <span>{t.labFooterPrompt}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGoToTheory}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.viewSchemas}</span>
          </button>
          <button
            type="button"
            onClick={onGoToPractice}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-700 text-white text-sm font-semibold hover:bg-violet-800"
          >
            <span>{t.goPractice}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   1. MATEMÁTICAS (CASTELLANO): Fracciones + Balanza Ecuaciones
   ============================================================ */
const EQUATION_CASES = [
  {
    id: 'eq1',
    label: '2x + 3 = 11',
    steps: [
      { left: '2x + 3', right: '11', note: 'Ecuación inicial: los dos platillos pesan exactamente lo mismo.' },
      { left: '2x', right: '11 - 3 = 8', note: 'Quitamos 3 en ambos platillos (el +3 pasa restando como -3).' },
      { left: 'x', right: '8 / 2 = 4', note: 'Dividimos ambos lados entre 2 → Solución: x = 4. Comprobación: 2·4 + 3 = 11 ✓' },
    ],
  },
  {
    id: 'eq2',
    label: '3x - 5 = 16',
    steps: [
      { left: '3x - 5', right: '16', note: 'Ecuación inicial: queremos dejar la x sola en el platillo izquierdo.' },
      { left: '3x', right: '16 + 5 = 21', note: 'Sumamos 5 a ambos lados (el -5 pasa sumando como +5).' },
      { left: 'x', right: '21 / 3 = 7', note: 'Dividimos entre 3 → Solución: x = 7. Comprobación: 3·7 - 5 = 16 ✓' },
    ],
  },
  {
    id: 'eq3',
    label: '2·(x + 4) = 18',
    steps: [
      { left: '2·(x + 4)', right: '18', note: 'Primero quitamos el paréntesis aplicando la propiedad distributiva.' },
      { left: '2x + 8', right: '18  →  2x = 10', note: '2·x = 2x y 2·4 = 8. Después pasamos el +8 restando: 18 - 8 = 10.' },
      { left: 'x', right: '10 / 2 = 5', note: 'Dividimos entre 2 → Solución: x = 5. Comprobación: 2·(5 + 4) = 2·9 = 18 ✓' },
    ],
  },
];

function MathVisualLab() {
  const [num, setNum] = useState(3);
  const [den, setDen] = useState(4);
  const [eqIdx, setEqIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [geoBase, setGeoBase] = useState(8);
  const [geoHeight, setGeoHeight] = useState(5);

  const safeNum = Math.min(num, den);
  const frac = simplifyFraction(safeNum, den);
  const eq = EQUATION_CASES[eqIdx];
  const step = eq.steps[stepIdx];
  const areas = calculateGeometryAreas(geoBase, geoHeight, Math.max(2, Math.round(geoHeight / 2)));

  return (
    <div className="space-y-6">
      {/* Fraction & Percentage Explorer */}
      <section className="bg-white rounded-2xl border border-indigo-200 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
              <Calculator className="w-4 h-4" />
              <span>Simulador interactivo · Fracciones, decimales y porcentajes</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Mueve los controles y mira cómo se conectan los 3 mundos
            </h2>
          </div>
          <div className="font-mono text-2xl font-bold text-indigo-700 tabular-nums">
            {safeNum}/{den} = {frac.percent}%
          </div>
        </div>

        {/* Visual Fraction Bar */}
        <div
          className="grid gap-1.5 p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100"
          style={{ gridTemplateColumns: `repeat(${den}, minmax(0, 1fr))` }}
          aria-label={`Barra visual mostrando ${safeNum} partes coloreadas de ${den}`}
        >
          {Array.from({ length: den }).map((_, i) => (
            <div
              key={i}
              className={`h-12 rounded-lg transition-colors flex items-center justify-center font-mono text-xs font-bold ${
                i < safeNum
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-indigo-200 text-indigo-300'
              }`}
            >
              1/{den}
            </div>
          ))}
        </div>

        {/* Sliders + Readouts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Numerador (partes pintadas)</span>
                <span className="font-mono text-indigo-700 tabular-nums">{safeNum}</span>
              </div>
              <input
                type="range"
                min={0}
                max={den}
                value={safeNum}
                onChange={(e) => setNum(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Denominador (trozos totales)</span>
                <span className="font-mono text-indigo-700 tabular-nums">{den}</span>
              </div>
              <input
                type="range"
                min={2}
                max={10}
                value={den}
                onChange={(e) => {
                  const nextDen = Number(e.target.value);
                  setDen(nextDen);
                  if (num > nextDen) setNum(nextDen);
                }}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Irreducible</div>
              <div className="font-mono text-xl font-bold text-slate-900 mt-1 tabular-nums">
                {frac.num}/{frac.den}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
              <div className="text-xs text-slate-500">Decimal</div>
              <div className="font-mono text-xl font-bold text-slate-900 mt-1 tabular-nums">
                {frac.decimal}
              </div>
            </div>
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3">
              <div className="text-xs text-indigo-700 font-semibold">Porcentaje</div>
              <div className="font-mono text-xl font-bold text-indigo-900 mt-1 tabular-nums">
                {frac.percent}%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equation Balance Stepper */}
      <section className="bg-white rounded-2xl border border-indigo-200 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
              <Scale className="w-4 h-4" />
              <span>Balanza de Ecuaciones · Paso a paso</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Despeja la incógnita sin perder el equilibrio
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {EQUATION_CASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setEqIdx(idx);
                  setStepIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold transition-colors ${
                  idx === eqIdx
                    ? 'bg-indigo-700 text-white'
                    : 'bg-indigo-50 text-indigo-800 hover:bg-indigo-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          <div className="md:col-span-5 rounded-2xl bg-indigo-50/80 border border-indigo-200 p-5 text-center">
            <div className="text-xs font-semibold text-indigo-700">Platillo izquierdo</div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-indigo-950 mt-1">
              {step.left}
            </div>
          </div>
          <div className="md:col-span-1 text-center font-mono text-3xl font-bold text-slate-400">
            =
          </div>
          <div className="md:col-span-5 rounded-2xl bg-emerald-50/80 border border-emerald-200 p-5 text-center">
            <div className="text-xs font-semibold text-emerald-700">Platillo derecho</div>
            <div className="font-mono text-2xl sm:text-3xl font-bold text-emerald-950 mt-1">
              {step.right}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm sm:text-base text-slate-800 font-medium">{step.note}</p>
          <div className="flex items-center gap-2 shrink-0">
            {eq.steps.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                  idx === stepIdx
                    ? 'bg-indigo-700 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Paso {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Geometry Area Explorer */}
      <section className="bg-white rounded-2xl border border-indigo-200 p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700">
              <Compass className="w-4 h-4" />
              <span>Sentido Espacial · Por qué el triángulo es la mitad del rectángulo</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Explorador visual de áreas y perímetros
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Base (b)</span>
                <span className="font-mono text-indigo-700 tabular-nums">{geoBase} cm</span>
              </div>
              <input
                type="range"
                min={2}
                max={14}
                value={geoBase}
                onChange={(e) => setGeoBase(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Altura (h)</span>
                <span className="font-mono text-indigo-700 tabular-nums">{geoHeight} cm</span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                value={geoHeight}
                onChange={(e) => setGeoHeight(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-3.5">
              <div className="text-xs font-semibold text-indigo-700">Rectángulo (b · h)</div>
              <div className="font-mono text-xl font-bold text-indigo-950 mt-1 tabular-nums">
                {areas.rectangleArea} cm²
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5 tabular-nums">
                Perímetro: {areas.rectanglePerimeter} cm
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
              <div className="text-xs font-semibold text-emerald-700">Triángulo (b · h / 2)</div>
              <div className="font-mono text-xl font-bold text-emerald-950 mt-1 tabular-nums">
                {areas.triangleArea} cm²
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">¡Exactamente la mitad!</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   2. EUSKARA (EUSKERA): Aditz-Makina + Deklinabide Gurpila
   ============================================================ */
const EUSKARA_PRONOUNS = [
  { nor: 'Ni', nork: 'Nik', izan: 'naiz', ukanSg: 'dut', ukanPl: 'ditut', es: 'Yo' },
  { nor: 'Zu', nork: 'Zuk', izan: 'zara', ukanSg: 'duzu', ukanPl: 'dituzu', es: 'Tú' },
  { nor: 'Hura (Ane)', nork: 'Hark (Anek)', izan: 'da', ukanSg: 'du', ukanPl: 'ditu', es: 'Ella / Él' },
  { nor: 'Gu', nork: 'Guk', izan: 'gara', ukanSg: 'dugu', ukanPl: 'ditugu', es: 'Nosotros/as' },
  { nor: 'Haiek', nork: 'Haiek', izan: 'dira', ukanSg: 'dute', ukanPl: 'dituzte', es: 'Ellos/as' },
];

const DEKLINABIDE_CASES = [
  { id: 'nor', label: 'NOR', ending: '-a', word: 'etxea', sentence: 'Etxea handia da.', es: 'La casa es grande.' },
  { id: 'nork', label: 'NORK', ending: '-ak', word: 'lagunak', sentence: 'Lagunak liburua ekarri du.', es: 'La amiga ha traído el libro.' },
  { id: 'non', label: 'NON (kokapena)', ending: '-an', word: 'etxean', sentence: 'Etxean lasai ikasten dut.', es: 'Estudio tranquila en casa (¿dónde?).' },
  { id: 'nora', label: 'NORA (norabidea)', ending: '-ra', word: 'etxera', sentence: 'Bostetan etxera noa.', es: 'A las cinco voy a casa (¿a dónde?).' },
  { id: 'nondik', label: 'NONDIK (jatorria)', ending: '-tik', word: 'etxetik', sentence: 'Etxetik ikastolara oinez noa.', es: 'Voy andando desde casa (¿de dónde?).' },
  { id: 'noren', label: 'NOREN (jabetza)', ending: '-aren', word: 'etxearen', sentence: 'Etxearen atea berdea da.', es: 'La puerta de la casa es verde (¿de quién?).' },
];

function EuskaraVisualLab({ showSpanishHelper }: { showSpanishHelper: boolean }) {
  const [pronIdx, setPronIdx] = useState(0);
  const [verbType, setVerbType] = useState<'nor' | 'nork-sg' | 'nork-pl'>('nork-sg');
  const [caseIdx, setCaseIdx] = useState(2);

  const p = EUSKARA_PRONOUNS[pronIdx];
  const activeCase = DEKLINABIDE_CASES[caseIdx];

  const builtSentence =
    verbType === 'nor'
      ? `${p.nor} Bilbon bizi ${p.izan}.`
      : verbType === 'nork-sg'
      ? `${p.nork} liburua irakurri ${p.ukanSg}.`
      : `${p.nork} liburuak irakurri ${p.ukanPl}.`;

  const spanishGloss =
    verbType === 'nor'
      ? `${p.es}: vivir en Bilbao (NOR — sin objeto, sin -K)`
      : verbType === 'nork-sg'
      ? `${p.es}: leer EL libro (NOR-NORK singular — ¡lleva -K!)`
      : `${p.es}: leer LOS libros (NOR-NORK plural — ¡lleva -K y ditu-!)`;

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-7 space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <Compass className="w-4 h-4" />
            <span>Aditz-Makina · NOR vs NOR-NORK</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Ikusi nola aldatzen diren subjektua (-K) eta aditza
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {EUSKARA_PRONOUNS.map((item, idx) => (
            <button
              key={item.nor}
              type="button"
              onClick={() => setPronIdx(idx)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                idx === pronIdx
                  ? 'bg-emerald-700 text-white'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {verbType === 'nor' ? item.nor : item.nork}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              ['nor', 'NOR (objekturik gabe · bizi izan)'],
              ['nork-sg', 'NOR-NORK · Singularra (liburua)'],
              ['nork-pl', 'NOR-NORK · Plurala (liburuak)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setVerbType(id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                verbType === id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-6 space-y-2">
          <div className="text-xs font-mono font-semibold text-emerald-800">
            {verbType === 'nor'
              ? 'NOR · Ergatiborik gabe (-k gabe)'
              : 'NOR-NORK · Ergatiboa (-K) beharrezkoa!'}
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-950">
            {builtSentence}
          </div>
          {showSpanishHelper && (
            <p className="text-sm text-emerald-900 pt-1">Laguntza: {spanishGloss}</p>
          )}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-emerald-200 p-6 sm:p-7 space-y-4">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
          Deklinabide Gurpila (sakatu kasu bakoitza)
        </h3>
        <div className="flex flex-wrap gap-2">
          {DEKLINABIDE_CASES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCaseIdx(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                idx === caseIdx
                  ? 'bg-emerald-700 text-white'
                  : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-emerald-50'
              }`}
            >
              {c.label} ({c.ending})
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-1.5">
          <div className="font-mono text-xs font-bold text-emerald-700">
            {activeCase.label} · Atzizkia: {activeCase.ending} → {activeCase.word}
          </div>
          <div className="text-xl font-bold text-slate-900">{activeCase.sentence}</div>
          {showSpanishHelper && (
            <p className="text-sm text-slate-600">Gaztelaniaz: {activeCase.es}</p>
          )}
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   3. NATUR ZIENTZIAK (EUSKERA): Zelula Interaktiboa + Elika-katea
   ============================================================ */
const CELL_ORGANELLES = [
  {
    id: 'nukleoa',
    name: 'Nukleoa',
    plantOnly: false,
    roleEu: 'Zelularen kontrol-zentroa da. Bere barruan ADNa (informazio genetikoa) gordetzen du.',
    roleEs: 'Es el centro de control de la célula; guarda el ADN en su interior.',
  },
  {
    id: 'mitokondria',
    name: 'Mitokondria',
    plantOnly: false,
    roleEu: 'Zelularen energia-zentrala da (arnasketa zelularra). Animalia ETA landare-zeluletan dago!',
    roleEs: 'Central energética (respiración celular). ¡Está tanto en células animales como vegetales!',
  },
  {
    id: 'mintza',
    name: 'Mintz plasmatikoa',
    plantOnly: false,
    roleEu: 'Zelula inguratzen duen geruza mehea da; zer sartzen eta ateratzen den kontrolatzen du.',
    roleEs: 'Membrana que rodea la célula y controla qué sustancias entran y salen.',
  },
  {
    id: 'kloroplastoa',
    name: 'Kloroplastoa',
    plantOnly: true,
    roleEu: 'LANDARE-ZELULAN BAKARRIK! Klorofila berdea du eta fotosintesia egiten du eguzki-argiarekin.',
    roleEs: '¡Solo en célula vegetal! Contiene clorofila y realiza la fotosíntesis.',
  },
  {
    id: 'pareta',
    name: 'Zelula-pareta',
    plantOnly: true,
    roleEu: 'LANDARE-ZELULAN BAKARRIK! Kanpoko geruza zurruna da; forma poligonala eta babesa ematen dio.',
    roleEs: '¡Solo en célula vegetal! Pared rígida exterior que da forma y resistencia.',
  },
  {
    id: 'bakuoloa',
    name: 'Bakuolo handia',
    plantOnly: true,
    roleEu: 'LANDARE-ZELULAN BAKARRIK! Ura eta mantenugaiak gordetzeko biltegi erraldoia da.',
    roleEs: '¡Solo en célula vegetal! Gran almacén central de agua y nutrientes.',
  },
];

const FOOD_CHAIN_EUSKADI = [
  { level: '1. Ekoizlea', organism: 'Haritza', role: 'Autotrofoa: eguzki-argiarekin fotosintesia egiten du.' },
  { level: '2. Lehen kontsumitzailea', organism: 'Katagorria', role: 'Belarjalea: ezkurrak eta fruituak jaten ditu.' },
  { level: '3. Bigarren kontsumitzailea', organism: 'Azeria', role: 'Haragijalea/Orojalea: belarjaleak ehizatzen ditu.' },
  { level: '4. Deskonposatzailea', organism: 'Onddoak eta bakterioak', role: 'Hildako materia gatz mineral bihurtzen dute lurzorurako.' },
];

function NaturZientziakVisualLab({ showSpanishHelper }: { showSpanishHelper: boolean }) {
  const [cellType, setCellType] = useState<'landarea' | 'animalia'>('landarea');
  const [selectedId, setSelectedId] = useState('kloroplastoa');

  const visibleOrganelles =
    cellType === 'landarea'
      ? CELL_ORGANELLES
      : CELL_ORGANELLES.filter((o) => !o.plantOnly);

  const selected =
    visibleOrganelles.find((o) => o.id === selectedId) ?? visibleOrganelles[0];

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-teal-200 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
              <Leaf className="w-4 h-4" />
              <span>Zelula Interaktiboa · Sakatu organulu bakoitza</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Landare-zelula vs Animalia-zelula (1. DBH)
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-teal-100/70 gap-1">
            <button
              type="button"
              onClick={() => {
                setCellType('landarea');
                setSelectedId('kloroplastoa');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                cellType === 'landarea' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600'
              }`}
            >
              Landare-zelula
            </button>
            <button
              type="button"
              onClick={() => {
                setCellType('animalia');
                setSelectedId('nukleoa');
              }}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                cellType === 'animalia' ? 'bg-white text-teal-800 shadow-xs' : 'text-slate-600'
              }`}
            >
              Animalia-zelula
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          {/* Interactive Organelle Grid inside styled Cell */}
          <div
            className={`md:col-span-7 p-5 transition-all border-4 ${
              cellType === 'landarea'
                ? 'rounded-2xl border-emerald-600 bg-emerald-50/70'
                : 'rounded-[2rem] border-teal-400 bg-teal-50/60'
            }`}
          >
            <div className="text-xs font-mono font-semibold text-teal-800 mb-3">
              {cellType === 'landarea'
                ? 'Forma poligonala (Zelula-pareta zurruna)'
                : 'Forma biribildua (Zelula-paretarik gabe)'}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {visibleOrganelles.map((org) => {
                const isActive = org.id === selected.id;
                return (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() => setSelectedId(org.id)}
                    className={`p-3 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all border ${
                      isActive
                        ? 'bg-teal-700 text-white border-teal-700 shadow-xs'
                        : 'bg-white text-slate-800 border-teal-200 hover:border-teal-400'
                    }`}
                  >
                    <div>{org.name}</div>
                    {org.plantOnly && (
                      <div
                        className={`text-[11px] mt-0.5 ${
                          isActive ? 'text-teal-100' : 'text-emerald-700'
                        }`}
                      >
                        Landareena soilik
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Organelle Inspector */}
          <div className="md:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2.5">
            <div className="text-xs font-mono font-bold text-teal-700">
              {selected.plantOnly ? 'Berezia · Landare-zelula' : 'Komuna · Eukarioto guztietan'}
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900">{selected.name}</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{selected.roleEu}</p>
            {showSpanishHelper && (
              <p className="text-xs sm:text-sm text-teal-900 bg-teal-50 border border-teal-200 rounded-xl p-3">
                Castellano: {selected.roleEs}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Gorbeia Food Chain */}
      <section className="bg-white rounded-2xl border border-teal-200 p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900">
          Gorbeiako elika-katea (energiaren noranzkoa →)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {FOOD_CHAIN_EUSKADI.map((step) => (
            <div
              key={step.level}
              className="rounded-xl bg-teal-50/60 border border-teal-200/80 p-4 space-y-1"
            >
              <div className="text-xs font-mono font-bold text-teal-800">{step.level}</div>
              <div className="font-display text-lg font-bold text-slate-900">{step.organism}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{step.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   4. SCIENCE (ENGLISH CLIL): States of Matter + Density Lab
   ============================================================ */
const DENSITY_PRESETS = [
  { name: 'Cork', mass: 6, volume: 25 },
  { name: 'Ice Cube', mass: 18, volume: 20 },
  { name: 'Wood Block', mass: 16, volume: 20 },
  { name: 'Aluminium', mass: 54, volume: 20 },
  { name: 'Iron Bolt', mass: 78, volume: 10 },
];

function ScienceVisualLab({ showSpanishHelper }: { showSpanishHelper: boolean }) {
  const [tempC, setTempC] = useState(22);
  const [mass, setMass] = useState(16);
  const [volume, setVolume] = useState(20);

  const water = getWaterStateFromTemp(tempC);
  const densityResult = evaluateDensityInWater(mass, volume);

  return (
    <div className="space-y-6">
      {/* States of Matter Temperature Lab */}
      <section className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
              <FlaskConical className="w-4 h-4" />
              <span>Interactive Lab · States of Matter (H₂O)</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Slide the temperature to melt ice or boil water
            </h2>
          </div>
          <div className="font-mono text-2xl font-bold text-sky-700 tabular-nums">
            {tempC} °C
          </div>
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-mono text-slate-500">
            <span>-20 °C (Freezer)</span>
            <span>0 °C (Melting Point)</span>
            <span>100 °C (Boiling Point)</span>
            <span>130 °C (Steam)</span>
          </div>
          <input
            type="range"
            min={-20}
            max={130}
            value={tempC}
            onChange={(e) => setTempC(Number(e.target.value))}
            aria-label="Water temperature in degrees Celsius"
            className="w-full accent-sky-600"
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 rounded-2xl bg-sky-50 border border-sky-200 p-5 flex flex-col items-center justify-center gap-3 min-h-[140px]">
            <div
              className={`grid grid-cols-4 transition-all duration-300 ${
                tempC <= 0 ? 'gap-1' : tempC < 100 ? 'gap-3' : 'gap-6'
              }`}
              aria-hidden="true"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-4 h-4 rounded-full ${
                    tempC <= 0
                      ? 'bg-sky-700'
                      : tempC < 100
                      ? 'bg-cyan-500'
                      : 'bg-amber-500'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono text-xs font-bold text-sky-900">{water.state}</span>
          </div>

          <div className="md:col-span-7 space-y-2">
            <h3 className="font-display text-2xl font-bold text-slate-900">{water.state}</h3>
            <p className="text-base text-slate-700 leading-relaxed">{water.particleNote}</p>
            {showSpanishHelper && (
              <p className="text-sm text-sky-900 bg-sky-50 border border-sky-200 rounded-xl p-3">
                Ayuda: Estado actual = {water.spanish}. A 0 °C funde/congela y a 100 °C hierve.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Density Sink-or-Float Simulator */}
      <section className="bg-white rounded-2xl border border-sky-200 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700">
              <Beaker className="w-4 h-4" />
              <span>Density Simulator · D = mass / volume</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Will it FLOAT or SINK in pure water (1.00 g/cm³)?
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DENSITY_PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => {
                  setMass(preset.mass);
                  setVolume(preset.volume);
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-800 hover:bg-sky-100"
              >
                {preset.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Mass (g)</span>
                <span className="font-mono text-sky-700 tabular-nums">{mass} g</span>
              </div>
              <input
                type="range"
                min={2}
                max={100}
                value={mass}
                onChange={(e) => setMass(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between text-sm font-semibold text-slate-700">
                <span>Volume (cm³)</span>
                <span className="font-mono text-sky-700 tabular-nums">{volume} cm³</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
          </div>

          <div
            className={`rounded-2xl border p-5 space-y-2 ${
              densityResult.floats
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-amber-50 border-amber-200'
            }`}
          >
            <div className="font-mono text-sm font-bold text-slate-700 tabular-nums">
              D = {mass} g / {volume} cm³ = {densityResult.density} g/cm³
            </div>
            <div
              className={`font-display text-2xl font-bold ${
                densityResult.floats ? 'text-emerald-900' : 'text-amber-950'
              }`}
            >
              {densityResult.verdict}
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Water density = 1.00 g/cm³. Lower density floats at the surface; higher density sinks
              to the bottom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ============================================================
   5. ENGLISH (1º ESO): Tense Time Machine
   ============================================================ */
const ENGLISH_TENSES = [
  {
    id: 'ps',
    clue: 'Every day (Routine)',
    tense: 'Present Simple',
    affI: 'I go to the library every day.',
    affShe: 'She goes to the library every day.',
    negShe: 'She doesn’t go to the library every day.',
    qShe: 'Does she go to the library every day?',
    es: 'Presente simple para rutinas: recuerda +S / +ES con he/she/it.',
  },
  {
    id: 'pc',
    clue: 'Right now (In progress)',
    tense: 'Present Continuous',
    affI: 'I am going to the library right now.',
    affShe: 'She is going to the library right now.',
    negShe: 'She isn’t going to the library right now.',
    qShe: 'Is she going to the library right now?',
    es: 'Presente continuo (am/is/are + -ing) para lo que pasa en este momento.',
  },
  {
    id: 'past',
    clue: 'Yesterday (Finished past)',
    tense: 'Past Simple',
    affI: 'I went to the library yesterday.',
    affShe: 'She went to the library yesterday.',
    negShe: 'She didn’t go to the library yesterday.',
    qShe: 'Did she go to the library yesterday?',
    es: 'Pasado simple: WENT en afirmativa, pero DIDN’T GO / DID ... GO en negativa y pregunta.',
  },
  {
    id: 'future',
    clue: 'Next Saturday (Plan)',
    tense: 'Be Going To (Future)',
    affI: 'I am going to go to the library next Saturday.',
    affShe: 'She is going to go to the library next Saturday.',
    negShe: 'She isn’t going to go to the library next Saturday.',
    qShe: 'Is she going to go to the library next Saturday?',
    es: 'Be going to + infinitivo para planes ya decididos.',
  },
];

function EnglishVisualLab({ showSpanishHelper }: { showSpanishHelper: boolean }) {
  const [tenseIdx, setTenseIdx] = useState(0);
  const [subject, setSubject] = useState<'I' | 'She'>('She');
  const active = ENGLISH_TENSES[tenseIdx];

  return (
    <section className="bg-white rounded-2xl border border-rose-200 p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
            <Globe className="w-4 h-4" />
            <span>English Tense Time Machine · Verb «GO»</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Pick a time clue and watch the verb transform
          </h2>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-rose-100/70 gap-1">
          {(['I', 'She'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubject(sub)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold ${
                subject === sub ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              Subject: {sub}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        {ENGLISH_TENSES.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTenseIdx(idx)}
            className={`p-3 rounded-xl text-left border transition-colors ${
              idx === tenseIdx
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-rose-50/60 text-slate-800 border-rose-200 hover:bg-rose-100/60'
            }`}
          >
            <div className={`text-xs font-mono ${idx === tenseIdx ? 'text-rose-100' : 'text-rose-700'}`}>
              {t.tense}
            </div>
            <div className="font-semibold text-sm mt-0.5">{t.clue}</div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-5 space-y-3">
        <div>
          <div className="text-xs font-mono font-bold text-rose-700">AFFIRMATIVE (+)</div>
          <div className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            {subject === 'I' ? active.affI : active.affShe}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-rose-200/70">
          <div className="rounded-xl bg-white p-3.5 border border-rose-100">
            <div className="text-xs font-mono font-semibold text-slate-500">NEGATIVE (-)</div>
            <div className="text-sm sm:text-base font-semibold text-slate-800 mt-0.5">
              {active.negShe}
            </div>
          </div>
          <div className="rounded-xl bg-white p-3.5 border border-rose-100">
            <div className="text-xs font-mono font-semibold text-slate-500">QUESTION (?)</div>
            <div className="text-sm sm:text-base font-semibold text-slate-800 mt-0.5">
              {active.qShe}
            </div>
          </div>
        </div>
        {showSpanishHelper && (
          <p className="text-sm text-rose-950 bg-white/80 rounded-xl p-3 border border-rose-200">
            Ayuda en castellano: {active.es}
          </p>
        )}
      </div>
    </section>
  );
}

/* ============================================================
   6. FRANÇAIS (OPTATIVA): Conjugateur Magique -ER
   ============================================================ */
const FRENCH_VERBS = [
  { inf: 'parler', stem: 'parl', rest: 'français en classe', es: 'hablar francés en clase', vowel: false },
  { inf: 'aimer', stem: 'aim', rest: 'la musique et le cinéma', es: 'gustar la música y el cine', vowel: true },
  { inf: 'habiter', stem: 'habit', rest: 'à Bilbao', es: 'vivir en Bilbao', vowel: true },
];

const FRENCH_PRONOUNS = [
  { label: 'Je', vowelLabel: 'J’', ending: 'e', sound: 'terminaison muette', negPrefix: 'ne', negVowel: 'n’' },
  { label: 'Tu', vowelLabel: 'Tu', ending: 'es', sound: 'le -s final est muet', negPrefix: 'ne', negVowel: 'n’' },
  { label: 'Il / Elle', vowelLabel: 'Il / Elle', ending: 'e', sound: 'terminaison muette', negPrefix: 'ne', negVowel: 'n’' },
  { label: 'Nous', vowelLabel: 'Nous', ending: 'ons', sound: 'se prononce «-on» nasal', negPrefix: 'ne', negVowel: 'n’' },
  { label: 'Vous', vowelLabel: 'Vous', ending: 'ez', sound: 'se prononce «-é»', negPrefix: 'ne', negVowel: 'n’' },
  { label: 'Ils / Elles', vowelLabel: 'Ils / Elles', ending: 'ent', sound: '-ent ne se prononce PAS !', negPrefix: 'ne', negVowel: 'n’' },
];

function FrenchVisualLab({ showSpanishHelper }: { showSpanishHelper: boolean }) {
  const [verbIdx, setVerbIdx] = useState(0);
  const [pronIdx, setPronIdx] = useState(3); // Nous

  const verb = FRENCH_VERBS[verbIdx];
  const pron = FRENCH_PRONOUNS[pronIdx];
  const subj = verb.vowel && pron.label === 'Je' ? pron.vowelLabel : `${pron.label} `;
  const negPart = verb.vowel ? pron.negVowel : `${pron.negPrefix} `;

  return (
    <section className="bg-white rounded-2xl border border-amber-200 p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
            <CheckCircle2 className="w-4 h-4" />
            <span>Conjugateur Magique · Verbes réguliers en -ER</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Choisis un pronom et observe la terminaison en direct
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {FRENCH_VERBS.map((v, idx) => (
            <button
              key={v.inf}
              type="button"
              onClick={() => setVerbIdx(idx)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                idx === verbIdx
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              {v.inf}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {FRENCH_PRONOUNS.map((p, idx) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setPronIdx(idx)}
            className={`px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
              idx === pronIdx
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-amber-50'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-6 space-y-3">
        <div className="text-xs font-mono font-semibold text-amber-800">
          Radical «{verb.stem}-» + terminaison «-{pron.ending}» ({pron.sound})
        </div>
        <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
          {subj}
          {verb.stem}
          <span className="text-amber-700 underline decoration-2">{pron.ending}</span> {verb.rest}.
        </div>
        <div className="rounded-xl bg-white border border-amber-200/80 p-3.5 text-sm sm:text-base text-slate-700">
          <strong className="text-amber-800">Négation (ne ... pas) :</strong> {pron.label} {negPart}
          {verb.stem}
          {pron.ending} <strong>pas</strong> {verb.rest}.
        </div>
        {showSpanishHelper && (
          <p className="text-sm text-amber-950">
            Ayuda: verbo «{verb.inf}» = {verb.es}. En los verbos en -ER siempre aplicas: -e, -es,
            -e, -ons, -ez, -ent.
          </p>
        )}
      </div>
    </section>
  );
}
