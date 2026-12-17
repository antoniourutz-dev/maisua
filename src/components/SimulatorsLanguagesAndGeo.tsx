import { useState } from 'react';
import { CheckCircle2, Clock, Compass, Globe2, ShieldAlert, ShieldCheck } from 'lucide-react';
import {
  analyzeGeoCoordinates,
  buildBasqueSentence,
  buildFrenchAllerSentence,
  convertMapScale,
  evaluateDigitalFactCheck,
  formatFrenchClock,
  transformEnglishSentence,
  type BasqueObjectId,
  type BasqueSubjectId,
  type BasqueVerbMode,
  type EnglishForm,
  type EnglishSubject,
  type EnglishTense,
  type EnglishVerbKey,
  type FrenchPlaceId,
} from '../utils/interactiveLessonsEngine';

// 1. Euskara (100% Euskera): NOR / NOR-NORK (-K) Esaldi-Makina
export function EuskaraErgativeSimulator() {
  const [subject, setSubject] = useState<BasqueSubjectId>('maddi');
  const [mode, setMode] = useState<BasqueVerbMode>('nor-nork');
  const [obj, setObj] = useState<BasqueObjectId>('liburua');
  const res = buildBasqueSentence(subject, mode, obj);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-emerald-700">
            NOR / NOR-NORK (-K) ESALDI-MAKINA
          </span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Ergatiboa: {res.ergativeSuffix}
          </span>
        </div>

        {/* Visual Word Blocks */}
        <div className="flex flex-wrap items-center gap-2.5 py-2">
          <div className="rounded-xl bg-emerald-700 text-white px-4 py-3 text-center">
            <div className="text-[10px] font-mono opacity-80">SUBJEKTUA</div>
            <div className="text-lg font-display font-bold">{res.subjectForm}</div>
          </div>
          <div className="rounded-xl bg-white border-2 border-slate-200 text-slate-900 px-4 py-3 text-center">
            <div className="text-[10px] font-mono text-slate-500">
              {mode === 'nor' ? 'LEKUA' : 'OBJEKTUA (NOR)'}
            </div>
            <div className="text-lg font-display font-bold">{res.objectForm}</div>
          </div>
          <div className="rounded-xl bg-indigo-700 text-white px-4 py-3 text-center">
            <div className="text-[10px] font-mono opacity-80">ADITZA</div>
            <div className="text-lg font-display font-bold">{res.verbPhrase}</div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-emerald-200 p-3.5 space-y-1.5">
          <div className="font-display text-lg font-bold text-slate-900">
            «{res.fullSentence}»
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{res.grammarRule}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3.5">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">1. AUKERATU ADITZ MOTA</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'nor', label: 'NOR (izan · -k gabe)' },
                { id: 'nor-nork', label: 'NOR-NORK (edun · -K!)' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[42px] ${
                  mode === m.id
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-emerald-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">2. SUBJEKTUA</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'ni', label: 'Ni / Nik' },
                { id: 'zu', label: 'Zu / Zuk' },
                { id: 'maddi', label: 'Maddi / Maddik' },
                { id: 'lagunak', label: 'Lagunak / Lagunek' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubject(s.id)}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold min-h-[40px] ${
                  subject === s.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {mode === 'nor-nork' && (
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-bold text-slate-500">3. OBJEKTUA</div>
            <div className="grid grid-cols-3 gap-2">
              {(['liburua', 'sagarra', 'baloia'] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => setObj(o)}
                  className={`px-2 py-2 rounded-xl border text-xs font-semibold min-h-[40px] ${
                    obj === o
                      ? 'bg-indigo-700 text-white border-indigo-700'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// 2. English (100% English): Verb & DID-Gate Transformer
export function EnglishVerbMachineSimulator() {
  const [subject, setSubject] = useState<EnglishSubject>('She');
  const [verb, setVerb] = useState<EnglishVerbKey>('go');
  const [tense, setTense] = useState<EnglishTense>('past');
  const [form, setForm] = useState<EnglishForm>('negative');
  const res = transformEnglishSentence(subject, verb, tense, form);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-sky-700">
            ENGLISH TENSE & DID-GATE MACHINE
          </span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Aux: {res.auxiliaryUsed}
          </span>
        </div>

        <div className="rounded-2xl bg-white border-2 border-sky-200 p-5 text-center space-y-2">
          <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {res.sentence}
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-800 border border-sky-200">
              Auxiliary: {res.auxiliaryUsed}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
              Main verb: {res.mainVerbShown}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-3.5 text-xs sm:text-sm text-sky-950 leading-relaxed">
          {res.grammarHint}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">1. TENSE</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'present', label: 'Present' },
                { id: 'past', label: 'Past' },
                { id: 'future', label: 'Going to' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTense(t.id)}
                className={`py-2 rounded-lg border text-xs font-semibold min-h-[40px] ${
                  tense === t.id
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">2. FORM</div>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'affirmative', label: '+ Affirm.' },
                { id: 'negative', label: '− Negat.' },
                { id: 'question', label: '? Quest.' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setForm(f.id)}
                className={`py-2 rounded-lg border text-xs font-semibold min-h-[40px] ${
                  form === f.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-bold text-slate-500">3. SUBJECT</div>
            <div className="flex gap-1.5">
              {(['I', 'She', 'They'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubject(s)}
                  className={`flex-1 py-2 rounded-lg border text-xs font-semibold min-h-[38px] ${
                    subject === s
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-mono font-bold text-slate-500">4. VERB</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['go', 'play', 'eat', 'study'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVerb(v)}
                  className={`py-1.5 rounded-lg border text-xs font-semibold min-h-[36px] ${
                    verb === v
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-800 border-slate-200'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Français (100% Français): Horloge Parlante Interactive
export function FrenchClockSimulator() {
  const [hour, setHour] = useState(15);
  const [minute, setMinute] = useState(15);
  const res = formatFrenchClock(hour, minute);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5">
        <svg
          viewBox="0 0 180 180"
          className="w-40 h-40 shrink-0"
          role="img"
          aria-label={`Horloge indiquant ${res.digital} : ${res.frenchText}`}
        >
          <circle cx="90" cy="90" r="80" fill="#ffffff" stroke="#e11d48" strokeWidth="6" />
          {[12, 3, 6, 9].map((num, idx) => {
            const pos = [
              [90, 30],
              [152, 95],
              [90, 158],
              [28, 95],
            ][idx];
            return (
              <text
                key={num}
                x={pos[0]}
                y={pos[1]}
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill="#334155"
                fontFamily="monospace"
              >
                {num}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="90"
            y1="90"
            x2="90"
            y2="48"
            stroke="#0f172a"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`rotate(${res.hourAngleDeg} 90 90)`}
          />
          {/* Minute hand */}
          <line
            x1="90"
            y1="90"
            x2="90"
            y2="28"
            stroke="#e11d48"
            strokeWidth="3.5"
            strokeLinecap="round"
            transform={`rotate(${res.minuteAngleDeg} 90 90)`}
          />
          <circle cx="90" cy="90" r="5" fill="#e11d48" />
        </svg>

        <div className="space-y-2.5 flex-1">
          <div className="text-xs font-mono font-bold text-rose-700 flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            HORLOGE PARLANTE · {res.digital}
          </div>
          <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {res.frenchText}
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white rounded-xl border border-slate-200 p-3">
            {res.tip}
          </p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Fais tourner les aiguilles pour dire l’heure
          </div>
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Heure (0–23 h)</span>
              <span className="font-mono font-bold text-rose-700 tabular-nums">{hour} h</span>
            </div>
            <input
              type="range"
              min={0}
              max={23}
              step={1}
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Minutes</span>
              <span className="font-mono font-bold text-rose-700 tabular-nums">:{String(minute).padStart(2, '0')}</span>
            </div>
            <input
              type="range"
              min={0}
              max={55}
              step={5}
              value={minute}
              onChange={(e) => setMinute(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Midi (12:00)', h: 12, m: 0 },
            { label: 'Et quart', h: 15, m: 15 },
            { label: 'Moins le quart', h: 16, m: 45 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setHour(preset.h);
                setMinute(preset.m);
              }}
              className="px-2 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 text-xs font-semibold text-slate-800 min-h-[40px]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 4. Français (100% Français): Machine ALLER + lieu (au / à la / à l' / aux)
export function FrenchContractionsSimulator() {
  const [pronoun, setPronoun] = useState<'Je' | 'Tu' | 'Nous'>('Je');
  const [place, setPlace] = useState<FrenchPlaceId>('cinema');
  const res = buildFrenchAllerSentence(pronoun, place);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="text-xs font-mono font-bold text-rose-700">
          MACHINE À CONTRACTIONS : ALLER + LIEU
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 py-2">
          <span className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 font-mono text-sm text-slate-700">
            {res.rawFormula}
          </span>
          <span className="font-mono font-bold text-rose-600 text-lg">→</span>
          <span className="px-4 py-2.5 rounded-xl bg-rose-600 text-white font-display font-bold text-lg">
            {res.contracted}
          </span>
        </div>

        <div className="rounded-xl bg-white border border-rose-200 p-4 space-y-1.5">
          <div className="font-display text-xl font-bold text-slate-900">
            « {res.fullSentence} »
          </div>
          <p className="text-xs sm:text-sm text-slate-700">{res.rule}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3.5">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">1. SUJET + ALLER</div>
          <div className="grid grid-cols-3 gap-2">
            {(['Je', 'Tu', 'Nous'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPronoun(p)}
                className={`py-2 rounded-xl border text-xs font-semibold min-h-[40px] ${
                  pronoun === p
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 text-slate-800 border-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold text-slate-500">2. CHOISIS UN LIEU</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'cinema', label: 'le cinéma' },
                { id: 'stade', label: 'le stade' },
                { id: 'plage', label: 'la plage' },
                { id: 'piscine', label: 'la piscine' },
                { id: 'ecole', label: "l'école" },
                { id: 'toilettes', label: 'les toilettes' },
              ] as const
            ).map((pl) => (
              <button
                key={pl.id}
                type="button"
                onClick={() => setPlace(pl.id)}
                className={`px-3 py-2 rounded-xl border text-xs font-semibold min-h-[40px] ${
                  place === pl.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-rose-50'
                }`}
              >
                {pl.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Geografía e Historia: Globo Interactivo de Latitud y Longitud
export function GeoCoordinatesSimulator() {
  const [lat, setLat] = useState(43);
  const [lon, setLon] = useState(-3);
  const res = analyzeGeoCoordinates(lat, lon);

  const pinX = 180 + (res.lon / 180) * 155;
  const pinY = 95 - (res.lat / 90) * 76;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-amber-700 flex items-center gap-1.5">
            <Globe2 className="w-4 h-4" />
            RADAR DE COORDENADAS GEOGRÁFICAS
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
            {res.latLabel} · {res.lonLabel}
          </span>
        </div>

        <svg
          viewBox="0 0 360 190"
          className="w-full h-auto max-h-[195px] rounded-xl bg-sky-950"
          role="img"
          aria-label={`Mapa de coordenadas en ${res.latLabel}, ${res.lonLabel}`}
        >
          {/* Tropics & Polar bands */}
          <rect x="25" y="75" width="310" height="40" fill="#f59e0b" opacity="0.16" />
          {/* Grid lines */}
          <line x1="25" y1="95" x2="335" y2="95" stroke="#fbbf24" strokeWidth="2" />
          <line x1="180" y1="15" x2="180" y2="175" stroke="#38bdf8" strokeWidth="2" />
          <line x1="25" y1="55" x2="335" y2="55" stroke="#475569" strokeDasharray="3 3" />
          <line x1="25" y1="135" x2="335" y2="135" stroke="#475569" strokeDasharray="3 3" />
          <text x="32" y="91" fill="#fde68a" fontSize="9" fontFamily="monospace">
            ECUADOR 0°
          </text>
          <text x="184" y="26" fill="#bae6fd" fontSize="9" fontFamily="monospace">
            GREENWICH 0°
          </text>

          {/* Pin */}
          <line x1={pinX} y1="15" x2={pinX} y2="175" stroke="#f43f5e" strokeWidth="1" opacity="0.6" />
          <line x1="25" y1={pinY} x2="335" y2={pinY} stroke="#f43f5e" strokeWidth="1" opacity="0.6" />
          <circle cx={pinX} cy={pinY} r="10" fill="#f43f5e" opacity="0.35" />
          <circle cx={pinX} cy={pinY} r="5.5" fill="#fb7185" stroke="#ffffff" strokeWidth="2" />
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl bg-white border border-slate-200 p-2.5 font-semibold text-slate-800">
            {res.hemisphereNS}
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-2.5 font-semibold text-slate-800">
            {res.hemisphereEW}
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 font-semibold text-amber-950">
            {res.climateZone}
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Mueve el punto por el planeta o viaja a una ciudad
          </div>
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Latitud (Norte / Sur)</span>
              <span className="font-mono font-bold text-amber-700 tabular-nums">{res.latLabel}</span>
            </div>
            <input
              type="range"
              min={-85}
              max={85}
              step={1}
              value={lat}
              onChange={(e) => setLat(Number(e.target.value))}
              className="w-full accent-amber-600"
            />
          </label>
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Longitud (Este / Oeste)</span>
              <span className="font-mono font-bold text-sky-700 tabular-nums">{res.lonLabel}</span>
            </div>
            <input
              type="range"
              min={-170}
              max={170}
              step={1}
              value={lon}
              onChange={(e) => setLon(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'Bilbao (43°N, 3°O)', lat: 43, lon: -3 },
            { label: 'Tokio (36°N, 140°E)', lat: 36, lon: 140 },
            { label: 'Quito (0°, 78°O)', lat: 0, lon: -78 },
            { label: 'Buenos Aires (35°S)', lat: -35, lon: -58 },
          ].map((city) => (
            <button
              key={city.label}
              type="button"
              onClick={() => {
                setLat(city.lat);
                setLon(city.lon);
              }}
              className="px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-xs font-semibold text-slate-800 min-h-[38px]"
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 6. Geografía e Historia: Conversor Interactivo de Escala de Mapas
export function GeoScaleSimulator() {
  const [cm, setCm] = useState(10);
  const [scaleDenom, setScaleDenom] = useState(100000);
  const res = convertMapScale(cm, scaleDenom);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-amber-700 flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            CALCULADORA DE ESCALA DE MAPAS
          </span>
          <span className="text-xs font-mono font-bold text-slate-800 tabular-nums">
            1 : {res.scaleDenominator.toLocaleString('es-ES')}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="text-[11px] font-mono text-slate-500">MEDIDO EN EL MAPA</div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              {res.cmOnMap} cm
            </div>
          </div>
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
            <div className="text-[11px] font-mono text-amber-800">DISTANCIA REAL</div>
            <div className="text-2xl font-display font-bold text-amber-900 tabular-nums">
              {res.realKm} km
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700 space-y-1">
          <div className="font-mono text-slate-900 font-semibold">
            {res.cmOnMap} cm × {res.scaleDenominator.toLocaleString('es-ES')} ={' '}
            {res.realMeters.toLocaleString('es-ES')} m = {res.realKm} km
          </div>
          <p>{res.bilbaoDonostiaRatio}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Elige la escala y mide centímetros con la regla
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[50000, 100000, 500000].map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScaleDenom(sc)}
              className={`py-2.5 rounded-xl border text-xs font-mono font-bold min-h-[42px] ${
                scaleDenom === sc
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-amber-50'
              }`}
            >
              1:{sc / 1000}k
            </button>
          ))}
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Centímetros en el mapa</span>
            <span className="font-mono font-bold text-amber-700 tabular-nums">{cm} cm</span>
          </div>
          <input
            type="range"
            min={1}
            max={25}
            step={1}
            value={cm}
            onChange={(e) => setCm(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>
      </div>
    </div>
  );
}

// 7. Valores Éticos: Radar Anti-Bulos y Privacidad (Interactive Social Post Inspector)
const FACT_CHECK_FLAGS = [
  {
    id: 'clickbait',
    badge: 'Titular alarmista',
    snippet: '«¡¡URGENTE!! CIERRAN TODOS LOS INSTITUTOS MAÑANA — REENVÍA A 10 AMIGOS!!»',
    why: 'Señal 1: Las mayúsculas, exclamaciones y la prisa por reenviar buscan bloquear tu pensamiento crítico.',
  },
  {
    id: 'source',
    badge: 'Autor anónimo',
    snippet: 'Publicado por @noticias_secretas_999 (sin web oficial ni Gobierno Vasco)',
    why: 'Señal 2: Nunca confíes en cuentas anónimas sin fuente oficial verificable (Hezkuntza / EITB).',
  },
  {
    id: 'date',
    badge: 'Fecha recortada',
    snippet: 'Captura antigua sin fecha ni enlace original',
    why: 'Señal 3: Muchos bulos reciclan noticias reales de hace años sacadas de contexto.',
  },
  {
    id: 'consent',
    badge: 'Foto sin permiso',
    snippet: 'Incluye una foto burlona de un compañero del patio sin su consentimiento',
    why: 'Señal 4: Compartir fotos de otras personas sin permiso vulnera su intimidad y su huella digital.',
  },
];

export function ValoresFactCheckSimulator() {
  const [checked, setChecked] = useState<boolean[]>([false, false, false, false]);
  const res = evaluateDigitalFactCheck(checked);

  const toggleFlag = (idx: number) => {
    setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-violet-700 flex items-center gap-1.5">
            {res.shieldPercent === 100 ? (
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ) : (
              <ShieldAlert className="w-4 h-4 text-rose-600" />
            )}
            INSPECTOR DE BULOS Y PRIVACIDAD
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
            Escudo crítico: {res.shieldPercent}% ({res.foundCount}/{res.totalFlags})
          </span>
        </div>

        <div className="space-y-2">
          {FACT_CHECK_FLAGS.map((flag, idx) => {
            const active = checked[idx];
            return (
              <button
                key={flag.id}
                type="button"
                onClick={() => toggleFlag(idx)}
                className={`w-full text-left rounded-xl border-2 p-3 transition-colors space-y-1 ${
                  active
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : 'bg-white border-slate-200 hover:border-violet-400 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold">
                    {active ? `✓ DETECTADO: ${flag.badge}` : `Toca si es sospechoso → ${flag.badge}`}
                  </span>
                  {active && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="text-xs sm:text-sm font-semibold">{flag.snippet}</div>
                {active && <p className="text-xs text-emerald-900 pt-1">{flag.why}</p>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="text-sm font-display font-bold text-slate-900">
            Misión: detecta las 4 trampas antes de pulsar «Reenviar»
          </div>
          <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden border border-slate-200">
            <div
              style={{ width: `${res.shieldPercent}%` }}
              className="h-full bg-emerald-600 transition-all"
            />
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{res.verdict}</p>
        </div>

        <div className="rounded-xl bg-violet-50 border border-violet-200 p-3.5 text-xs text-violet-950 space-y-1">
          <div className="font-bold">Regla de oro 1º ESO antes de compartir:</div>
          <div>1. ¿Es verdad? · 2. ¿Está contrastado? · 3. ¿Respeta a todas las personas?</div>
        </div>
      </div>
    </div>
  );
}
