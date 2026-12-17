import { useState } from 'react';
import {
  Activity,
  Backpack,
  Camera,
  Flame,
  Lightbulb,
  Power,
  Rocket,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  analyzeSoundWave,
  computeDiscountSimulation,
  computePythagoras,
  computeRgbLightMix,
  evaluatePulse15Seconds,
  evaluateSchoolBackpack,
  evaluateWaterParticleState,
  simulateCircuitSandbox,
  simulateGorbeiaEcosystem,
  simulatePlanetGravity,
  solveLinearEquation,
  type PlanetId,
} from '../utils/interactiveLessonsEngine';

// 1. Matemáticas: Balanza Algebraica Interactiva (ax + b = c)
export function MathEquationSimulator() {
  const [a, setA] = useState(2);
  const [b, setB] = useState(4);
  const [c, setC] = useState(14);
  const sol = solveLinearEquation(a, b, c);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-indigo-700">
            BALANZA ALGEBRAICA EN EQUILIBRIO
          </span>
          <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
            x = {sol.xFormatted}
          </span>
        </div>

        <svg
          viewBox="0 0 420 190"
          className="w-full h-auto max-h-[210px]"
          role="img"
          aria-label={`Balanza equilibrada para ${sol.equationText} con solución x = ${sol.xFormatted}`}
        >
          {/* Base & pivot */}
          <polygon points="180,175 240,175 210,126" fill="#4f46e5" opacity="0.9" />
          <rect x="150" y="172" width="120" height="10" rx="5" fill="#312e81" />
          {/* Beam */}
          <rect x="46" y="118" width="328" height="10" rx="5" fill="#1e293b" />
          <circle cx="210" cy="123" r="8" fill="#f8fafc" stroke="#4f46e5" strokeWidth="3" />

          {/* Left pan: ax + b */}
          <line x1="95" y1="123" x2="95" y2="96" stroke="#64748b" strokeWidth="2.5" />
          <rect x="30" y="88" width="130" height="10" rx="5" fill="#6366f1" />
          {/* x blocks */}
          <g>
            {Array.from({ length: a }).map((_, idx) => (
              <g key={idx} transform={`translate(${38 + idx * 24}, 52)`}>
                <rect width="20" height="32" rx="4" fill="#4f46e5" />
                <text
                  x="10"
                  y="21"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  x
                </text>
              </g>
            ))}
            <g transform="translate(116, 56)">
              <rect
                width="38"
                height="28"
                rx="6"
                fill={b >= 0 ? '#0ea5e9' : '#e11d48'}
              />
              <text
                x="19"
                y="19"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                {b >= 0 ? `+${b}` : b}
              </text>
            </g>
          </g>

          {/* Right pan: c */}
          <line x1="325" y1="123" x2="325" y2="96" stroke="#64748b" strokeWidth="2.5" />
          <rect x="260" y="88" width="130" height="10" rx="5" fill="#10b981" />
          <rect x="285" y="48" width="80" height="36" rx="8" fill="#059669" />
          <text
            x="325"
            y="71"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="16"
            fontWeight="700"
            fontFamily="monospace"
          >
            {c}
          </text>

          {/* Equals symbol */}
          <text
            x="210"
            y="74"
            textAnchor="middle"
            fill="#334155"
            fontSize="24"
            fontWeight="800"
            fontFamily="monospace"
          >
            =
          </text>
        </svg>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 space-y-1.5 text-xs sm:text-sm">
          <div className="font-mono font-bold text-slate-900">
            Ecuación: {sol.equationText}
          </div>
          <div className="text-slate-700">1) {sol.step1Text}</div>
          <div className="text-slate-700">2) {sol.step2Text}</div>
          <div className="font-mono text-emerald-700 font-semibold">
            Comprobación: {sol.checkText} ✓
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Cambia los valores y observa cómo se despeja x
          </div>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Bloques de x (coeficiente a)</span>
              <span className="font-mono font-bold text-indigo-700 tabular-nums">{a}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Número acompañante (b)</span>
              <span className="font-mono font-bold text-sky-700 tabular-nums">
                {b >= 0 ? `+${b}` : b}
              </span>
            </div>
            <input
              type="range"
              min={-10}
              max={12}
              step={1}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Resultado del platillo derecho (c)</span>
              <span className="font-mono font-bold text-emerald-700 tabular-nums">{c}</span>
            </div>
            <input
              type="range"
              min={-6}
              max={30}
              step={1}
              value={c}
              onChange={(e) => setC(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {[
            { label: '2x + 4 = 14', a: 2, b: 4, c: 14 },
            { label: '3x − 6 = 15', a: 3, b: -6, c: 15 },
            { label: 'x + 9 = 21', a: 1, b: 9, c: 21 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setA(preset.a);
                setB(preset.b);
                setC(preset.c);
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 text-xs font-mono font-semibold text-slate-700 min-h-[38px]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 2. Matemáticas: Simulador de Rebajas y Descuentos (Zapatillas / Juegos)
export function MathDiscountSimulator() {
  const [price, setPrice] = useState(80);
  const [discount, setDiscount] = useState(25);
  const [includeVat, setIncludeVat] = useState(false);
  const res = computeDiscountSimulation(price, discount, includeVat);
  const paidPct = 100 - res.discountPct;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-indigo-700">
            SIMULADOR DE REBAJAS Y PORCENTAJES
          </span>
          <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
            Multiplicador: × {res.multiplier}
          </span>
        </div>

        {/* Visual Price Bar SVG */}
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <div className="text-[11px] font-mono text-slate-500">PRECIO BASE</div>
              <div className="text-lg sm:text-xl font-display font-bold text-slate-900 tabular-nums">
                {res.originalPrice} €
              </div>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
              <div className="text-[11px] font-mono text-rose-700">AHORRAS ({res.discountPct}%)</div>
              <div className="text-lg sm:text-xl font-display font-bold text-rose-700 tabular-nums">
                −{res.savedAmount} €
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
              <div className="text-[11px] font-mono text-emerald-700">
                {includeVat ? 'TOTAL +21% IVA' : 'PAGAS FINAL'}
              </div>
              <div className="text-lg sm:text-xl font-display font-bold text-emerald-800 tabular-nums">
                {res.finalPriceWithVat} €
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="h-9 w-full rounded-xl overflow-hidden border border-slate-200 flex">
              <div
                style={{ width: `${paidPct}%` }}
                className="bg-emerald-600 text-white text-xs font-mono font-bold flex items-center justify-center transition-all tabular-nums"
              >
                Pagas {paidPct}%
              </div>
              {res.discountPct > 0 && (
                <div
                  style={{ width: `${res.discountPct}%` }}
                  className="bg-rose-500 text-white text-xs font-mono font-bold flex items-center justify-center transition-all tabular-nums"
                >
                  −{res.discountPct}%
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700 space-y-1">
          <div className="font-mono font-bold text-slate-900">
            Atajo mental rápido: {res.originalPrice} × {res.multiplier} = {res.discountedPrice} €
          </div>
          {includeVat && (
            <div className="font-mono text-indigo-700">
              Con IVA (+21%): {res.discountedPrice} × 1,21 = {res.finalPriceWithVat} €
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Elige un producto y juega con el descuento
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Videojuego (60 €)', p: 60, d: 20 },
            { label: 'Zapatillas (90 €)', p: 90, d: 30 },
            { label: 'Cascos (120 €)', p: 120, d: 25 },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setPrice(item.p);
                setDiscount(item.d);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-indigo-50 text-xs font-semibold text-slate-700 min-h-[38px]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Precio original</span>
            <span className="font-mono font-bold text-slate-900 tabular-nums">{price} €</span>
          </div>
          <input
            type="range"
            min={10}
            max={200}
            step={5}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Porcentaje de descuento</span>
            <span className="font-mono font-bold text-rose-700 tabular-nums">−{discount}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={75}
            step={5}
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
        </label>

        <button
          type="button"
          onClick={() => setIncludeVat((v) => !v)}
          className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors min-h-[44px] ${
            includeVat
              ? 'bg-indigo-700 text-white border-indigo-700'
              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {includeVat ? 'IVA (+21%) activado ✓' : 'Añadir IVA (+21% · ×1,21)'}
        </button>
      </div>
    </div>
  );
}

// 3. Matemáticas: Constructor Visual de Pitágoras (a² + b² = c²)
export function MathPythagorasSimulator() {
  const [a, setA] = useState(3);
  const [b, setB] = useState(4);
  const res = computePythagoras(a, b);
  const scale = 14;
  const w = b * scale;
  const h = a * scale;
  const ox = 155;
  const oy = 148;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-indigo-700">
            TEOREMA DE PITÁGORAS INTERACTIVO
          </span>
          <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
            {res.isExactTriple ? '★ Terna exacta!' : `c ≈ ${res.cFormatted}`}
          </span>
        </div>

        <svg
          viewBox="0 0 380 215"
          className="w-full h-auto max-h-[225px]"
          role="img"
          aria-label={`Triángulo rectángulo con catetos ${a} y ${b}, hipotenusa ${res.cFormatted}`}
        >
          {/* Square on a (left) */}
          <rect
            x={ox - h}
            y={oy - h}
            width={h}
            height={h}
            fill="#6366f1"
            fillOpacity="0.18"
            stroke="#4f46e5"
            strokeWidth="2"
          />
          <text
            x={ox - h / 2}
            y={oy - h / 2 + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#3730a3"
            fontFamily="monospace"
          >
            a²={res.aSquared}
          </text>

          {/* Square on b (bottom) */}
          <rect
            x={ox}
            y={oy}
            width={w}
            height={Math.min(58, w)}
            fill="#0ea5e9"
            fillOpacity="0.18"
            stroke="#0284c7"
            strokeWidth="2"
          />
          <text
            x={ox + w / 2}
            y={oy + Math.min(58, w) / 2 + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#0369a1"
            fontFamily="monospace"
          >
            b²={res.bSquared}
          </text>

          {/* Right Triangle */}
          <polygon
            points={`${ox},${oy} ${ox + w},${oy} ${ox},${oy - h}`}
            fill="#10b981"
            fillOpacity="0.22"
            stroke="#047857"
            strokeWidth="3"
          />
          {/* 90 deg corner */}
          <rect
            x={ox}
            y={oy - 12}
            width="12"
            height="12"
            fill="none"
            stroke="#047857"
            strokeWidth="2"
          />

          {/* Hypotenuse label */}
          <text
            x={ox + w / 2 + 16}
            y={oy - h / 2 - 8}
            fontSize="13"
            fontWeight="800"
            fill="#065f46"
            fontFamily="monospace"
          >
            c = {res.cFormatted}
          </text>
          <text
            x={ox + w / 2 + 16}
            y={oy - h / 2 + 9}
            fontSize="11"
            fontWeight="700"
            fill="#047857"
            fontFamily="monospace"
          >
            (c² = {res.cSquared})
          </text>
        </svg>

        <div className="rounded-xl bg-white border border-slate-200 p-3 font-mono text-xs sm:text-sm text-slate-900">
          {res.a}² + {res.b}² = {res.aSquared} + {res.bSquared} ={' '}
          <strong className="text-emerald-700">{res.cSquared}</strong> → c = √{res.cSquared} ={' '}
          <strong className="text-indigo-700">{res.cFormatted}</strong>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Ajusta los dos catetos y descubre ternas exactas
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Cateto vertical (a)</span>
            <span className="font-mono font-bold text-indigo-700 tabular-nums">{a} cm</span>
          </div>
          <input
            type="range"
            min={2}
            max={8}
            step={1}
            value={a}
            onChange={(e) => setA(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Cateto horizontal (b)</span>
            <span className="font-mono font-bold text-sky-700 tabular-nums">{b} cm</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            step={1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </label>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
          {[
            { label: '3 - 4 - 5', a: 3, b: 4 },
            { label: '6 - 8 - 10', a: 6, b: 8 },
            { label: '5 - 12 - 13', a: 5, b: 12 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setA(preset.a);
                setB(preset.b);
              }}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-emerald-50 text-xs font-mono font-semibold text-slate-700 min-h-[38px]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 4. Science CLIL (100% English): Kinetic Particle State Lab
export function ScienceParticlesSimulator() {
  const [tempC, setTempC] = useState(20);
  const res = evaluateWaterParticleState(tempC);

  const particles =
    res.state === 'solid'
      ? [
          [110, 128], [142, 128], [174, 128], [206, 128],
          [110, 156], [142, 156], [174, 156], [206, 156],
          [110, 184], [142, 184], [174, 184], [206, 184],
        ]
      : res.state === 'liquid'
      ? [
          [92, 146], [126, 152], [160, 142], [194, 154], [228, 148],
          [104, 174], [138, 180], [172, 170], [208, 178],
          [120, 194], [162, 194], [200, 192],
        ]
      : [
          [86, 48], [156, 36], [228, 56], [116, 84], [196, 80],
          [78, 120], [150, 114], [234, 128], [108, 162], [186, 156],
          [142, 186], [216, 184],
        ];

  const particleFill =
    res.state === 'solid' ? '#0284c7' : res.state === 'liquid' ? '#0d9488' : '#f97316';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-teal-700">
            KINETIC PARTICLE BEAKER (H₂O)
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
            {res.tempC} °C · {res.stateLabel}
          </span>
        </div>

        <svg
          viewBox="0 0 320 215"
          className="w-full h-auto max-h-[215px]"
          role="img"
          aria-label={`Water particles at ${res.tempC} degrees Celsius in ${res.state} state`}
        >
          {/* Beaker */}
          <path
            d="M 62 24 L 62 198 Q 62 206 70 206 L 250 206 Q 258 206 258 198 L 258 24"
            fill={res.state === 'liquid' ? '#ccfbf1' : res.state === 'solid' ? '#e0f2fe' : '#fff7ed'}
            fillOpacity="0.45"
            stroke="#334155"
            strokeWidth="3.5"
          />
          {particles.map(([cx, cy], idx) => (
            <g
              key={idx}
              className={
                res.state === 'solid'
                  ? 'animate-particle-solid'
                  : res.state === 'liquid'
                  ? 'animate-particle-liquid'
                  : 'animate-particle-gas'
              }
              style={{ animationDelay: `${(idx % 6) * 140}ms` }}
            >
              <circle cx={cx} cy={cy} r="10" fill={particleFill} />
              <circle cx={cx - 3} cy={cy - 3} r="2.5" fill="#ffffff" opacity="0.65" />
              {res.state === 'gas' && (
                <line
                  x1={cx}
                  y1={cy}
                  x2={cx + (idx % 2 === 0 ? 16 : -16)}
                  y2={cy - 12}
                  stroke="#ea580c"
                  strokeWidth="2"
                  strokeDasharray="3 2"
                />
              )}
            </g>
          ))}
        </svg>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-700 space-y-1">
          <div className="font-semibold text-slate-900">{res.arrangement}</div>
          <p>{res.phaseNote}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-display font-bold text-slate-900">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>Heat up or cool down the water!</span>
          </div>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Temperature</span>
              <span className="font-mono font-bold text-teal-700 tabular-nums">{tempC} °C</span>
            </div>
            <input
              type="range"
              min={-30}
              max={130}
              step={5}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </label>

          <div className="rounded-xl bg-teal-50/70 border border-teal-200 p-3 text-xs space-y-1">
            <div className="font-bold text-teal-950">Particle motion: {res.speedLabel}</div>
            <div className="text-teal-800">
              Try setting exactly <strong>0 °C</strong> (melting) or <strong>100 °C</strong> (boiling)!
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Ice (-20°C)', t: -20 },
            { label: 'Water (25°C)', t: 25 },
            { label: 'Steam (120°C)', t: 120 },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => setTempC(btn.t)}
              className="px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-teal-50 text-xs font-semibold text-slate-800 min-h-[40px]"
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 5. Science CLIL (100% English): Your Weight Across the Solar System (Mass vs Weight)
export function ScienceGravitySimulator() {
  const [massKg, setMassKg] = useState(45);
  const [planet, setPlanet] = useState<PlanetId>('mars');
  const res = simulatePlanetGravity(massKg, planet);
  const jumpBarPct = Math.min(100, Math.round((res.jumpHeightMeters / 2.8) * 100));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-900 text-white p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-teal-300 flex items-center gap-1.5">
            <Rocket className="w-3.5 h-3.5" />
            SPACE GRAVITY LAB · W = m · g
          </span>
          <span className="text-xs font-mono text-slate-300 tabular-nums">
            g = {res.gravityMs2} m/s²
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-slate-800 border border-slate-700 p-3">
            <div className="text-[11px] font-mono text-slate-400">YOUR MASS (CONSTANT)</div>
            <div className="text-xl font-display font-bold text-white tabular-nums mt-0.5">
              {res.massKg} kg
            </div>
          </div>
          <div className="rounded-xl bg-teal-950/90 border border-teal-600/60 p-3">
            <div className="text-[11px] font-mono text-teal-300">WEIGHT ON {res.planetName.toUpperCase()}</div>
            <div className="text-xl font-display font-bold text-teal-200 tabular-nums mt-0.5">
              {res.weightNewtons} N
            </div>
          </div>
          <div className="rounded-xl bg-slate-800 border border-slate-700 p-3">
            <div className="text-[11px] font-mono text-amber-300">MAX JUMP HEIGHT</div>
            <div className="text-xl font-display font-bold text-amber-200 tabular-nums mt-0.5">
              {res.jumpHeightMeters} m
            </div>
          </div>
        </div>

        {/* Jump height comparison bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-300">
            <span>Astronaut vertical jump height</span>
            <span className="font-mono tabular-nums">{res.jumpHeightMeters} m</span>
          </div>
          <div className="h-3.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${Math.max(8, jumpBarPct)}%` }}
              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-amber-300 transition-all"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-800/80 rounded-xl p-3 border border-slate-700">
          {res.fact}
        </p>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Pick a world & set your mass (kg)
          </div>

          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'moon', label: 'Moon (1.62)' },
                { id: 'mars', label: 'Mars (3.72)' },
                { id: 'earth', label: 'Earth (9.80)' },
                { id: 'jupiter', label: 'Jupiter (24.8)' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPlanet(p.id)}
                className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors min-h-[44px] ${
                  planet === p.id
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-teal-50'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Astronaut mass</span>
              <span className="font-mono font-bold text-teal-700 tabular-nums">{massKg} kg</span>
            </div>
            <input
              type="range"
              min={30}
              max={90}
              step={1}
              value={massKg}
              onChange={(e) => setMassKg(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </label>
        </div>

        <div className="rounded-xl bg-teal-50 border border-teal-200 p-3 text-xs text-teal-950 font-mono">
          Formula: {res.massKg} kg × {res.gravityMs2} m/s² = <strong>{res.weightNewtons} N</strong>
        </div>
      </div>
    </div>
  );
}

// 6. Natur Zientziak (100% Euskera): Gorbeiako Ekosistema Orekatzailea
export function NaturEcosystemSimulator() {
  const [producers, setProducers] = useState(85);
  const [herbivores, setHerbivores] = useState(45);
  const [predators, setPredators] = useState(20);
  const res = simulateGorbeiaEcosystem(producers, herbivores, predators);

  const badgeClass =
    res.status === 'balanced'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : 'bg-amber-50 border-amber-300 text-amber-950';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-emerald-700">
            GORBEIAKO PIRAMIDE TROFIKOA
          </span>
          <span className="text-xs font-mono font-bold text-slate-800 tabular-nums">
            Egonkortasuna: %{res.stabilityScore}
          </span>
        </div>

        {/* Dynamic SVG Trophic Pyramid */}
        <svg
          viewBox="0 0 360 175"
          className="w-full h-auto max-h-[185px]"
          role="img"
          aria-label={`Piramide trofikoa: ekoizleak ${producers}, belarjaleak ${herbivores}, harrapariak ${predators}`}
        >
          {/* Predators top bar */}
          <rect
            x={180 - Math.max(36, predators * 1.4)}
            y="14"
            width={Math.max(72, predators * 2.8)}
            height="38"
            rx="8"
            fill="#e11d48"
            fillOpacity="0.88"
          />
          <text
            x="180"
            y="37"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
          >
            Harrapariak ({predators})
          </text>

          {/* Herbivores middle bar */}
          <rect
            x={180 - Math.max(46, herbivores * 1.5)}
            y="64"
            width={Math.max(92, herbivores * 3)}
            height="42"
            rx="8"
            fill="#d97706"
            fillOpacity="0.9"
          />
          <text
            x="180"
            y="89"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
          >
            Belarjaleak ({herbivores})
          </text>

          {/* Producers base bar */}
          <rect
            x={180 - Math.max(54, producers * 1.65)}
            y="118"
            width={Math.max(108, producers * 3.3)}
            height="46"
            rx="8"
            fill="#059669"
            fillOpacity="0.92"
          />
          <text
            x="180"
            y="145"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="700"
          >
            Ekoizleak · Haritzak ({producers})
          </text>
        </svg>

        <div className={`rounded-xl border p-3.5 text-xs sm:text-sm space-y-1 ${badgeClass}`}>
          <div className="font-bold">{res.statusTitle}</div>
          <p className="leading-relaxed">{res.explanation}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Aldatu populazioak eta ikusi oreka ekologikoa
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Ekoizleak (Haritzak eta belarra)</span>
            <span className="font-mono font-bold text-emerald-700 tabular-nums">{producers}</span>
          </div>
          <input
            type="range"
            min={15}
            max={100}
            step={5}
            value={producers}
            onChange={(e) => setProducers(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Belarjaleak (Oreinak eta untxiak)</span>
            <span className="font-mono font-bold text-amber-700 tabular-nums">{herbivores}</span>
          </div>
          <input
            type="range"
            min={10}
            max={90}
            step={5}
            value={herbivores}
            onChange={(e) => setHerbivores(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Harrapariak (Azeriak eta arranoak)</span>
            <span className="font-mono font-bold text-rose-700 tabular-nums">{predators}</span>
          </div>
          <input
            type="range"
            min={5}
            max={80}
            step={5}
            value={predators}
            onChange={(e) => setPredators(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
        </label>

        <button
          type="button"
          onClick={() => {
            setProducers(85);
            setHerbivores(45);
            setPredators(20);
          }}
          className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-emerald-50 text-xs font-semibold text-slate-800 min-h-[42px]"
        >
          Berrezarri oreka naturala (85 · 45 · 20)
        </button>
      </div>
    </div>
  );
}

// 7. Educación Física: Escáner de Mochila Escolar (Salud postural)
export function EfBackpackSimulator() {
  const [studentKg, setStudentKg] = useState(46);
  const [backpackKg, setBackpackKg] = useState(5);
  const res = evaluateSchoolBackpack(studentKg, backpackKg);

  const badgeCls =
    res.level === 'safe'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : res.level === 'caution'
      ? 'bg-amber-50 border-amber-300 text-amber-950'
      : 'bg-rose-50 border-rose-300 text-rose-950';

  const barColor =
    res.level === 'safe'
      ? 'bg-emerald-600'
      : res.level === 'caution'
      ? 'bg-amber-500'
      : 'bg-rose-600';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-rose-700 flex items-center gap-1.5">
            <Backpack className="w-4 h-4" />
            ESCÁNER DE MOCHILA Y ESPALDA
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
            {res.percentOfBody}% de tu peso
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
            <div className="text-[11px] font-mono text-slate-500">TU MOCHILA HOY</div>
            <div className="text-2xl font-display font-bold text-slate-900 tabular-nums">
              {res.backpackKg} kg ({res.percentOfBody}%)
            </div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
            <div className="text-[11px] font-mono text-slate-500">LÍMITE SALUDABLE (10%)</div>
            <div className="text-2xl font-display font-bold text-emerald-700 tabular-nums">
              ≤ {res.maxRecommendedKg} kg
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="h-4 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              style={{ width: `${Math.min(100, (res.percentOfBody / 25) * 100)}%` }}
              className={`h-full rounded-full transition-all ${barColor}`}
            />
          </div>
          <div className="flex justify-between text-[11px] font-mono text-slate-500">
            <span>0%</span>
            <span className="text-emerald-700 font-bold">10% Ideal</span>
            <span className="text-amber-700 font-bold">15% Tope</span>
            <span className="text-rose-700 font-bold">25%</span>
          </div>
        </div>

        <div className={`rounded-xl border p-3.5 text-xs sm:text-sm space-y-1 ${badgeCls}`}>
          <div className="font-bold">{res.label}</div>
          <p>{res.advice}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Comprueba si tu mochila cuida tu columna
        </div>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Tu peso corporal</span>
            <span className="font-mono font-bold text-slate-900 tabular-nums">{studentKg} kg</span>
          </div>
          <input
            type="range"
            min={32}
            max={75}
            step={1}
            value={studentKg}
            onChange={(e) => setStudentKg(Number(e.target.value))}
            className="w-full accent-slate-700"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Peso de la mochila llena</span>
            <span className="font-mono font-bold text-rose-700 tabular-nums">{backpackKg} kg</span>
          </div>
          <input
            type="range"
            min={1}
            max={13}
            step={0.5}
            value={backpackKg}
            onChange={(e) => setBackpackKg(Number(e.target.value))}
            className="w-full accent-rose-600"
          />
        </label>
      </div>
    </div>
  );
}

// 8. Educación Física: Pulsómetro 15 Segundos
export function EfPulseSimulator() {
  const [beats15, setBeats15] = useState(34);
  const res = evaluatePulse15Seconds(beats15, 12);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-rose-700 flex items-center gap-1.5">
            <Activity className="w-4 h-4" />
            CALCULADORA DE PULSACIONES (15 s × 4)
          </span>
          <span className="text-xs font-mono font-bold text-slate-800 tabular-nums">
            FC máx (12 años): {res.maxBpm} ppm
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-mono text-slate-500">EN 15 SEGUNDOS</div>
            <div className="text-xl font-display font-bold text-slate-900 tabular-nums">
              {res.beatsIn15s}
            </div>
          </div>
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
            <div className="text-[11px] font-mono text-rose-700">FRECUENCIA</div>
            <div className="text-xl font-display font-bold text-rose-700 tabular-nums">
              {res.bpm} ppm
            </div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-3">
            <div className="text-[11px] font-mono text-slate-500">INTENSIDAD</div>
            <div className="text-xl font-display font-bold text-slate-900 tabular-nums">
              {res.intensityPct}%
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm space-y-1">
          <div className="font-bold text-rose-800">{res.zoneLabel}</div>
          <p className="text-slate-700">{res.advice}</p>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Pon dos dedos en el cuello o muñeca 15 s y ajusta el deslizador
          </div>
          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Latidos contados en 15 segundos</span>
              <span className="font-mono font-bold text-rose-700 tabular-nums">
                {beats15} → {res.bpm} ppm
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={48}
              step={1}
              value={beats15}
              onChange={(e) => setBeats15(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Reposo (18)', b: 18 },
            { label: 'Trote (35)', b: 35 },
            { label: 'Sprint (45)', b: 45 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setBeats15(preset.b)}
              className="px-2 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-rose-50 text-xs font-semibold text-slate-700 min-h-[40px]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 9. Plástica: Mezclador de Color Luz RGB en Directo
export function PlasticaRgbSimulator() {
  const [r, setR] = useState(255);
  const [g, setG] = useState(255);
  const [b, setB] = useState(0);
  const res = computeRgbLightMix(r, g, b);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-900 text-white p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-amber-300">
            LABORATORIO DE COLOR LUZ (SÍNTESIS ADITIVA RGB)
          </span>
          <span className="text-xs font-mono text-slate-300 tabular-nums">{res.hex}</span>
        </div>

        <div className="flex items-center justify-center gap-4 py-2">
          <div
            style={{ backgroundColor: `rgb(${res.r}, ${res.g}, ${res.b})` }}
            className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 border-white/25 shadow-lg transition-colors"
            aria-label={`Color resultante ${res.colorName} ${res.hex}`}
          />
          <div className="space-y-2 text-xs font-mono">
            <div className="text-rose-400">R (Rojo): {res.r}</div>
            <div className="text-emerald-400">G (Verde): {res.g}</div>
            <div className="text-sky-400">B (Azul): {res.b}</div>
            <div className="pt-2 border-t border-slate-700 text-white font-sans font-semibold text-sm max-w-[180px]">
              {res.colorName}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-3.5">
        <div className="text-sm font-display font-bold text-slate-900">
          Mezcla focos de luz como una pantalla LED
        </div>

        {[
          { label: 'Luz Roja (R)', val: r, set: setR, cls: 'accent-rose-600' },
          { label: 'Luz Verde (G)', val: g, set: setG, cls: 'accent-emerald-600' },
          { label: 'Luz Azul (B)', val: b, set: setB, cls: 'accent-sky-600' },
        ].map((ch) => (
          <label key={ch.label} className="block space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>{ch.label}</span>
              <span className="font-mono font-bold tabular-nums">{ch.val}</span>
            </div>
            <input
              type="range"
              min={0}
              max={255}
              step={15}
              value={ch.val}
              onChange={(e) => ch.set(Number(e.target.value))}
              className={`w-full ${ch.cls}`}
            />
          </label>
        ))}

        <div className="grid grid-cols-2 gap-2 pt-1">
          {[
            { label: 'R+G = Amarillo', v: [255, 255, 0] },
            { label: 'G+B = Cian', v: [0, 255, 255] },
            { label: 'R+B = Magenta', v: [255, 0, 255] },
            { label: 'R+G+B = Blanco', v: [255, 255, 255] },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setR(preset.v[0]);
                setG(preset.v[1]);
                setB(preset.v[2]);
              }}
              className="px-2.5 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-amber-50 text-xs font-semibold text-slate-800 min-h-[38px]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 10. Plástica: Visor Interactivo de Planos y Ángulos de Cine
export function PlasticaCinemaSimulator() {
  const [shot, setShot] = useState<'PG' | 'PA' | 'PM' | 'PP' | 'PD'>('PM');
  const [angle, setAngle] = useState<'picado' | 'normal' | 'contrapicado'>('normal');

  const shotInfo = {
    PG: {
      name: 'Plano General (PG)',
      desc: 'Muestra al personaje de cuerpo entero y el escenario completo para situar la acción.',
      viewBox: '0 0 320 190',
    },
    PA: {
      name: 'Plano Americano (PA)',
      desc: 'Corta a la altura de las rodillas (inventado en películas del Oeste para ver la acción y la expresión).',
      viewBox: '55 12 210 128',
    },
    PM: {
      name: 'Plano Medio (PM)',
      desc: 'Encuadra desde la cintura hacia arriba: perfecto para diálogos, entrevistas y vídeos de YouTube.',
      viewBox: '82 14 156 96',
    },
    PP: {
      name: 'Primer Plano (PP)',
      desc: 'Solo rostro y hombros: transmite emociones intensas (sorpresa, miedo, alegría).',
      viewBox: '112 16 96 60',
    },
    PD: {
      name: 'Plano Detalle (PD)',
      desc: 'Se centra en un objeto o gesto diminuto (unos ojos o una llave) para dar pistas clave.',
      viewBox: '132 28 56 35',
    },
  }[shot];

  const angleInfo = {
    picado: {
      label: 'Picado (cámara alta ↓)',
      effect: 'Empequeñece al personaje y transmite vulnerabilidad o control desde arriba.',
      tilt: 'translate(0, 8) scale(0.92)',
    },
    normal: {
      label: 'Normal (a altura de ojos)',
      effect: 'Visión natural e igualitaria: el espectador se siente al mismo nivel.',
      tilt: 'translate(0, 0) scale(1)',
    },
    contrapicado: {
      label: 'Contrapicado (cámara baja ↑)',
      effect: 'Engrandece al personaje: usado en cine y anime para mostrar poder o heroísmo.',
      tilt: 'translate(0, -6) scale(1.06)',
    },
  }[angle];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-900 text-white p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 text-xs font-mono">
          <span className="text-amber-300 flex items-center gap-1.5">
            <Camera className="w-4 h-4" />
            REC · {shotInfo.name}
          </span>
          <span className="text-slate-300">{angleInfo.label}</span>
        </div>

        <div className="rounded-xl overflow-hidden border-2 border-slate-700 bg-sky-950 relative">
          <svg
            viewBox={shotInfo.viewBox}
            className="w-full h-[185px] transition-all duration-300"
            role="img"
            aria-label={`Visor de cine mostrando ${shotInfo.name} en ángulo ${angle}`}
          >
            {/* Background horizon */}
            <rect x="0" y="0" width="320" height="135" fill="#0c4a6e" />
            <rect x="0" y="135" width="320" height="55" fill="#1e293b" />
            <circle cx="52" cy="36" r="16" fill="#fde047" opacity="0.85" />

            {/* Character */}
            <g transform={angleInfo.tilt} style={{ transformOrigin: '160px 95px' }}>
              {/* Head */}
              <circle cx="160" cy="46" r="20" fill="#fed7aa" />
              {/* Eyes */}
              <circle cx="153" cy="43" r="2.6" fill="#0f172a" />
              <circle cx="167" cy="43" r="2.6" fill="#0f172a" />
              <path d="M 153 53 Q 160 58 167 53" stroke="#0f172a" strokeWidth="2" fill="none" />
              {/* Torso */}
              <rect x="136" y="68" width="48" height="56" rx="12" fill="#f59e0b" />
              {/* Arms */}
              <rect x="120" y="72" width="14" height="44" rx="7" fill="#fbbf24" />
              <rect x="186" y="72" width="14" height="44" rx="7" fill="#fbbf24" />
              {/* Legs */}
              <rect x="140" y="122" width="16" height="52" rx="6" fill="#38bdf8" />
              <rect x="164" y="122" width="16" height="52" rx="6" fill="#38bdf8" />
            </g>
          </svg>

          {/* Rule of thirds overlay */}
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-25">
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-r border-b border-white" />
            <div className="border-b border-white" />
            <div className="border-r border-white" />
            <div className="border-r border-white" />
            <div />
          </div>
        </div>

        <div className="rounded-xl bg-slate-800 border border-slate-700 p-3 text-xs sm:text-sm space-y-1">
          <div className="text-amber-300 font-semibold">{shotInfo.desc}</div>
          <div className="text-slate-300">{angleInfo.effect}</div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-mono font-bold text-slate-500">1. ELIGE EL PLANO</div>
          <div className="grid grid-cols-5 gap-1.5">
            {(['PG', 'PA', 'PM', 'PP', 'PD'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setShot(s)}
                className={`py-2.5 rounded-xl border text-xs font-mono font-bold min-h-[42px] ${
                  shot === s
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono font-bold text-slate-500">2. ELIGE EL ÁNGULO</div>
          <div className="space-y-2">
            {(
              [
                { id: 'picado', label: 'Picado (desde arriba)' },
                { id: 'normal', label: 'Normal (altura de ojos)' },
                { id: 'contrapicado', label: 'Contrapicado (desde abajo)' },
              ] as const
            ).map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setAngle(a.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold min-h-[42px] ${
                  angle === a.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 11. Música: Sintetizador de Ondas Sonoras (Altura Hz & Intensidad dB + Audio real)
export function MusicaWaveSimulator() {
  const [freqHz, setFreqHz] = useState(440);
  const [volumeDb, setVolumeDb] = useState(65);
  const res = analyzeSoundWave(freqHz, volumeDb);

  const cycles = Math.max(2, Math.min(12, Math.round(freqHz / 75)));
  const amp = Math.max(12, Math.min(58, Math.round(((volumeDb - 20) / 90) * 58)));
  const points: string[] = [];
  for (let x = 0; x <= 340; x += 4) {
    const rad = (x / 340) * cycles * Math.PI * 2;
    const y = 70 - Math.sin(rad) * amp;
    points.push(`${x + 10},${y.toFixed(1)}`);
  }

  const playTone = () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freqHz, ctx.currentTime);
      const safeGain = Math.min(0.28, Math.max(0.03, (volumeDb - 25) / 300));
      gain.gain.setValueAtTime(safeGain, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.44);
      setTimeout(() => {
        ctx.close().catch(() => undefined);
      }, 520);
    } catch {
      // Ignore if audio context is unavailable in headless mode
    }
  };

  const safetyCls =
    res.hearingSafety === 'safe'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
      : res.hearingSafety === 'caution'
      ? 'bg-amber-50 border-amber-300 text-amber-950'
      : 'bg-rose-50 border-rose-300 text-rose-950';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-violet-700">
            OSCILOSCOPIO SONORO · {res.closestNote}
          </span>
          <span className="text-xs font-mono font-bold text-slate-800 tabular-nums">
            {res.freqHz} Hz · {res.volumeDb} dB
          </span>
        </div>

        <svg
          viewBox="0 0 360 140"
          className="w-full h-auto max-h-[150px] rounded-xl bg-slate-900"
          role="img"
          aria-label={`Onda sonora de ${res.freqHz} hercios y ${res.volumeDb} decibelios`}
        >
          <line x1="10" y1="70" x2="350" y2="70" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          <polyline
            fill="none"
            stroke={res.hearingSafety === 'danger' ? '#fb7185' : '#a78bfa'}
            strokeWidth="3.2"
            strokeLinecap="round"
            points={points.join(' ')}
          />
        </svg>

        <div className={`rounded-xl border p-3 text-xs sm:text-sm space-y-1 ${safetyCls}`}>
          <div className="font-bold">{res.pitchLabel}</div>
          <div>{res.hearingLabel}</div>
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <div className="text-sm font-display font-bold text-slate-900">
            Cambia la Altura (Hz) y la Intensidad (dB)
          </div>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Frecuencia (Altura)</span>
              <span className="font-mono font-bold text-violet-700 tabular-nums">
                {freqHz} Hz ({res.closestNote})
              </span>
            </div>
            <input
              type="range"
              min={130}
              max={880}
              step={10}
              value={freqHz}
              onChange={(e) => setFreqHz(Number(e.target.value))}
              className="w-full accent-violet-600"
            />
          </label>

          <label className="block space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>Volumen (Intensidad)</span>
              <span className="font-mono font-bold text-rose-700 tabular-nums">{volumeDb} dB</span>
            </div>
            <input
              type="range"
              min={30}
              max={105}
              step={5}
              value={volumeDb}
              onChange={(e) => setVolumeDb(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={playTone}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-sm font-semibold min-h-[44px]"
        >
          <Volume2 className="w-4 h-4" />
          <span>Escuchar nota ({freqHz} Hz)</span>
        </button>
      </div>
    </div>
  );
}

// 12. Tecnología: Taller de Circuitos Serie vs. Paralelo + Fundir Bombilla 1
export function TecnoCircuitSimulator() {
  const [mode, setMode] = useState<'serie' | 'paralelo'>('serie');
  const [voltageV, setVoltageV] = useState(6);
  const [switchClosed, setSwitchClosed] = useState(true);
  const [bulb1Broken, setBulb1Broken] = useState(false);

  const res = simulateCircuitSandbox(mode, voltageV, switchClosed, bulb1Broken, 6);

  const glowColor = (lit: boolean) => {
    if (!lit) return '#cbd5e1';
    return res.brightnessLevel === 'bright' ? '#facc15' : '#fde68a';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold text-sky-700 flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            CIRCUITO EN {mode.toUpperCase()} · LEY DE OHM
          </span>
          <span className="text-xs font-mono font-bold text-slate-900 tabular-nums">
            I = {res.currentAmps} A {res.equivalentResistanceOhm ? `· R = ${res.equivalentResistanceOhm} Ω` : '· Circuito abierto'}
          </span>
        </div>

        <svg
          viewBox="0 0 380 185"
          className="w-full h-auto max-h-[195px]"
          role="img"
          aria-label={`Circuito en ${mode} de ${voltageV} voltios, bombilla 1 ${res.bulb1Lit ? 'encendida' : 'apagada'}, bombilla 2 ${res.bulb2Lit ? 'encendida' : 'apagada'}`}
        >
          {/* Base Wires */}
          {mode === 'serie' ? (
            <g fill="none">
              <rect
                x="44"
                y="34"
                width="292"
                height="118"
                rx="14"
                stroke={res.currentAmps > 0 ? '#0284c7' : '#94a3b8'}
                strokeWidth="4"
              />
              {res.currentAmps > 0 && (
                <rect
                  x="44"
                  y="34"
                  width="292"
                  height="118"
                  rx="14"
                  stroke="#fef08a"
                  strokeWidth="3"
                  className="animate-electron-flow"
                  style={{ ['--electron-speed' as string]: `${Math.max(0.35, 1.3 - res.currentAmps * 0.25)}s` }}
                />
              )}
            </g>
          ) : (
            <g fill="none">
              <rect
                x="44"
                y="34"
                width="292"
                height="118"
                rx="14"
                stroke={res.currentAmps > 0 ? '#0284c7' : '#94a3b8'}
                strokeWidth="4"
              />
              <line
                x1="150"
                y1="34"
                x2="150"
                y2="152"
                stroke={res.bulb1Lit ? '#0284c7' : '#94a3b8'}
                strokeWidth="4"
              />
              <line
                x1="285"
                y1="34"
                x2="285"
                y2="152"
                stroke={res.bulb2Lit ? '#0284c7' : '#94a3b8'}
                strokeWidth="4"
              />
              {res.currentAmps > 0 && (
                <>
                  <rect
                    x="44"
                    y="34"
                    width="292"
                    height="118"
                    rx="14"
                    stroke="#fef08a"
                    strokeWidth="2.8"
                    className="animate-electron-flow"
                    style={{ ['--electron-speed' as string]: `${Math.max(0.3, 1.15 - res.currentAmps * 0.18)}s` }}
                  />
                  {res.bulb1Lit && (
                    <line
                      x1="150"
                      y1="34"
                      x2="150"
                      y2="152"
                      stroke="#fef08a"
                      strokeWidth="2.8"
                      className="animate-electron-flow"
                    />
                  )}
                  {res.bulb2Lit && (
                    <line
                      x1="285"
                      y1="34"
                      x2="285"
                      y2="152"
                      stroke="#fef08a"
                      strokeWidth="2.8"
                      className="animate-electron-flow"
                    />
                  )}
                </>
              )}
            </g>
          )}

          {/* Battery left */}
          <rect x="26" y="70" width="36" height="46" rx="8" fill="#0f172a" />
          <text
            x="44"
            y="97"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            {voltageV}V
          </text>

          {/* Switch bottom (cleanly centered between Parallel branches) */}
          <rect x="176" y="138" width="84" height="28" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          <text
            x="218"
            y="156"
            textAnchor="middle"
            fill={switchClosed ? '#059669' : '#e11d48'}
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            {switchClosed ? 'ON (cerrado)' : 'OFF (abierto)'}
          </text>

          {/* Bulb 1 */}
          <g transform={mode === 'serie' ? 'translate(145, 34)' : 'translate(150, 92)'}>
            {res.bulb1Lit && (
              <circle r="27" fill="#fde047" opacity="0.4" />
            )}
            <circle
              r="18"
              fill={glowColor(res.bulb1Lit)}
              stroke={bulb1Broken ? '#e11d48' : '#334155'}
              strokeWidth="2.5"
            />
            <text
              y="4"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#0f172a"
              fontFamily="monospace"
            >
              {bulb1Broken ? '✕' : 'B1'}
            </text>
          </g>

          {/* Bulb 2 */}
          <g transform={mode === 'serie' ? 'translate(250, 34)' : 'translate(285, 92)'}>
            {res.bulb2Lit && (
              <circle r={res.brightnessLevel === 'bright' ? 30 : 22} fill="#fde047" opacity="0.45" />
            )}
            <circle
              r="18"
              fill={glowColor(res.bulb2Lit)}
              stroke="#334155"
              strokeWidth="2.5"
            />
            <text
              y="4"
              textAnchor="middle"
              fontSize="11"
              fontWeight="800"
              fill="#0f172a"
              fontFamily="monospace"
            >
              B2
            </text>
          </g>
        </svg>

        <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
          {res.explanation}
        </div>
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
        <div className="text-sm font-display font-bold text-slate-900">
          Experimenta: ¡funde la Bombilla 1 en Serie y en Paralelo!
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(['serie', 'paralelo'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold min-h-[44px] ${
                mode === m
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-sky-50'
              }`}
            >
              Conexión {m === 'serie' ? 'Serie' : 'Paralelo'}
            </button>
          ))}
        </div>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-semibold text-slate-700">
            <span>Voltaje de la pila (V)</span>
            <span className="font-mono font-bold text-sky-700 tabular-nums">{voltageV} V</span>
          </div>
          <input
            type="range"
            min={3}
            max={12}
            step={3}
            value={voltageV}
            onChange={(e) => setVoltageV(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </label>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setSwitchClosed((s) => !s)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[44px] ${
              switchClosed
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-slate-100 border-slate-300 text-slate-700'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{switchClosed ? 'Interruptor ON' : 'Interruptor OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setBulb1Broken((b) => !b)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-semibold min-h-[44px] ${
              bulb1Broken
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>{bulb1Broken ? 'Cambiar B1' : 'Fundir Bombilla 1'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
