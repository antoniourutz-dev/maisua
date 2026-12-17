import type { ReactNode } from 'react';

interface LessonSvgDiagramProps {
  topicId: string;
}

function SvgFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 480 260"
      role="img"
      aria-label={title}
      className="w-full h-auto block select-none"
    >
      <rect x="0" y="0" width="480" height="260" rx="14" fill="#F8FAFC" />
      {children}
    </svg>
  );
}

export function LessonSvgDiagram({ topicId }: LessonSvgDiagramProps) {
  switch (topicId) {
    /* ==================== MATEMÁTICAS ==================== */
    case 'mat-t1':
      return (
        <SvgFrame title="Recta numérica de enteros y regla de signos">
          <text x="24" y="30" fontSize="13" fontWeight="700" fill="#1E293B">Recta entera (ℤ): cuanto más a la izquierda, menor</text>
          <line x1="36" y1="84" x2="444" y2="84" stroke="#4F46E5" strokeWidth="3" />
          <polygon points="444,78 456,84 444,90" fill="#4F46E5" />
          <polygon points="36,78 24,84 36,90" fill="#4F46E5" />
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((n, i) => {
            const x = 60 + i * 45;
            const isZero = n === 0;
            return (
              <g key={n}>
                <line x1={x} y1={isZero ? 68 : 75} x2={x} y2={isZero ? 100 : 93} stroke={isZero ? '#0F172A' : '#6366F1'} strokeWidth={isZero ? 3 : 2} />
                <text x={x} y="118" textAnchor="middle" fontSize="12" fontWeight={isZero ? '700' : '600'} fill={n < 0 ? '#BE123C' : n > 0 ? '#047857' : '#0F172A'}>
                  {n > 0 ? `+${n}` : n}
                </text>
              </g>
            );
          })}
          <rect x="24" y="142" width="208" height="96" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="38" y="164" fontSize="12" fontWeight="700" fill="#4338CA">Regla de signos (× y :)</text>
          <text x="38" y="186" fontSize="12" fill="#047857" fontWeight="600">(+) · (+) = +    |    (−) · (−) = +</text>
          <text x="38" y="208" fontSize="12" fill="#BE123C" fontWeight="600">(+) · (−) = −    |    (−) · (+) = −</text>
          <text x="38" y="227" fontSize="11" fill="#64748B">Iguales → positivo · Distintos → negativo</text>

          <rect x="248" y="142" width="208" height="96" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="262" y="164" fontSize="12" fontWeight="700" fill="#4338CA">Jerarquía PEMDAS</text>
          <text x="262" y="184" fontSize="11.5" fill="#1E293B" fontWeight="600">1. ( ) Paréntesis y corchetes</text>
          <text x="262" y="201" fontSize="11.5" fill="#1E293B" fontWeight="600">2. aⁿ Potencias y raíces</text>
          <text x="262" y="218" fontSize="11.5" fill="#1E293B" fontWeight="600">3. × y :   →   4. + y −</text>
        </SvgFrame>
      );

    case 'mat-t2':
      return (
        <SvgFrame title="Equivalencia visual entre fracción 3/4, decimal 0,75 y 75%">
          <text x="24" y="30" fontSize="13" fontWeight="700" fill="#1E293B">Misma cantidad en 3 formatos: 3/4 = 0,75 = 75 %</text>
          {/* Bar model */}
          <rect x="28" y="54" width="220" height="44" rx="8" fill="#E2E8F0" stroke="#94A3B8" />
          <rect x="28" y="54" width="55" height="44" rx="6" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="83" y="54" width="55" height="44" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="138" y="54" width="55" height="44" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="2" />
          <text x="55" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">25%</text>
          <text x="110" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">25%</text>
          <text x="165" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">25%</text>
          <text x="220" y="81" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">25%</text>

          {/* Pie 3/4 */}
          <circle cx="365" cy="112" r="56" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
          <path d="M365,112 L365,56 A56,56 0 1,1 309,112 Z" fill="#4F46E5" />
          <line x1="365" y1="56" x2="365" y2="168" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="309" y1="112" x2="421" y2="112" stroke="#FFFFFF" strokeWidth="2" />
          <text x="365" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312E81">3 de 4 partes = 75 %</text>

          <rect x="28" y="124" width="220" height="108" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="42" y="148" fontSize="12" fontWeight="700" fill="#4338CA">Truco de rebajas y porcentajes</text>
          <text x="42" y="172" fontSize="12" fill="#1E293B">Descuento 25 % → pagas el 75 %</text>
          <text x="42" y="194" fontSize="12" fontWeight="700" fill="#047857">Precio × 0,75 = Precio final</text>
          <text x="42" y="216" fontSize="11" fill="#64748B">Ej: 40 € × 0,75 = 30 € exactos</text>
        </SvgFrame>
      );

    case 'mat-t3':
      return (
        <SvgFrame title="Balanza algebraica para resolver 2x + 3 = 11">
          <text x="24" y="30" fontSize="13" fontWeight="700" fill="#1E293B">Ecuación en equilibrio: 2x + 3 = 11  →  x = 4</text>
          {/* Balance beam */}
          <polygon points="240,180 220,214 260,214" fill="#4338CA" />
          <line x1="80" y1="176" x2="400" y2="176" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          {/* Left pan: 2x + 3 */}
          <rect x="64" y="124" width="44" height="44" rx="8" fill="#4F46E5" />
          <text x="86" y="151" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">x</text>
          <rect x="114" y="124" width="44" height="44" rx="8" fill="#4F46E5" />
          <text x="136" y="151" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">x</text>
          <circle cx="182" cy="152" r="14" fill="#F59E0B" />
          <text x="182" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">+3</text>
          <text x="130" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312E81">2x + 3</text>

          {/* Equals */}
          <text x="240" y="148" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F172A">=</text>

          {/* Right pan: 8 + 3 */}
          <rect x="286" y="124" width="62" height="44" rx="8" fill="#10B981" />
          <text x="317" y="151" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">8</text>
          <circle cx="372" cy="152" r="14" fill="#F59E0B" />
          <text x="372" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">+3</text>
          <text x="336" y="106" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">11 (8 + 3)</text>

          {/* Step callout */}
          <rect x="44" y="224" width="392" height="26" rx="6" fill="#EEF2FF" />
          <text x="240" y="241" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3730A3">
            Quitamos +3 en ambos platillos → 2x = 8 → Dividimos entre 2 → x = 4
          </text>
        </SvgFrame>
      );

    case 'mat-t4':
      return (
        <SvgFrame title="Teorema de Pitágoras visual 3² + 4² = 5²">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#1E293B">Teorema de Pitágoras: a² + b² = c² (triángulo 3–4–5)</text>
          {/* Right triangle */}
          <polygon points="150,185 270,185 150,95" fill="#E0E7FF" stroke="#4338CA" strokeWidth="3" />
          <rect x="150" y="171" width="14" height="14" fill="none" stroke="#4338CA" strokeWidth="2" />
          {/* Square on a=3 */}
          <rect x="60" y="95" width="90" height="90" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="105" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1D4ED8">a = 3</text>
          <text x="105" y="156" textAnchor="middle" fontSize="12" fill="#1E40AF">a² = 9</text>
          {/* Labels on b & c */}
          <text x="210" y="205" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">b = 4  (b² = 16)</text>
          <text x="228" y="126" fontSize="13" fontWeight="700" fill="#B91C1C">c = 5</text>
          <text x="228" y="143" fontSize="12" fill="#991B1B">(c² = 25)</text>

          {/* Formula box */}
          <rect x="296" y="64" width="162" height="162" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="310" y="88" fontSize="12" fontWeight="700" fill="#4338CA">Fórmulas clave</text>
          <text x="310" y="112" fontSize="12" fill="#1E293B" fontWeight="600">9 + 16 = 25 → √25 = 5</text>
          <line x1="310" y1="126" x2="444" y2="126" stroke="#E2E8F0" />
          <text x="310" y="148" fontSize="11.5" fill="#334155">Triángulo: A = (b · h) / 2</text>
          <text x="310" y="170" fontSize="11.5" fill="#334155">Círculo: A = π · r²</text>
          <text x="310" y="192" fontSize="11.5" fill="#334155">Longitud: L = 2 · π · r</text>
          <text x="310" y="214" fontSize="11" fill="#64748B">Ángulo recto = 90°</text>
        </SvgFrame>
      );

    case 'mat-t5':
      return (
        <SvgFrame title="Plano cartesiano y gráfica estadística">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#1E293B">Coordenadas (X, Y) y Probabilidad de Laplace</text>
          {/* Coordinate grid */}
          <rect x="28" y="46" width="190" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <line x1="123" y1="58" x2="123" y2="224" stroke="#475569" strokeWidth="2" />
          <line x1="40" y1="141" x2="206" y2="141" stroke="#475569" strokeWidth="2" />
          <text x="130" y="68" fontSize="11" fontWeight="700" fill="#475569">Y</text>
          <text x="196" y="134" fontSize="11" fontWeight="700" fill="#475569">X</text>
          <circle cx="163" cy="101" r="6" fill="#4F46E5" />
          <text x="163" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4F46E5">A(2, 2)</text>
          <circle cx="83" cy="171" r="6" fill="#E11D48" />
          <text x="83" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E11D48">B(−2, −1)</text>

          {/* Bar chart + Laplace */}
          <rect x="236" y="46" width="218" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="252" y="70" fontSize="12" fontWeight="700" fill="#4338CA">Frecuencia de notas (Moda = 8)</text>
          <rect x="260" y="128" width="28" height="44" rx="4" fill="#94A3B8" />
          <rect x="302" y="106" width="28" height="66" rx="4" fill="#6366F1" />
          <rect x="344" y="84" width="28" height="88" rx="4" fill="#4338CA" />
          <rect x="386" y="118" width="28" height="54" rx="4" fill="#818CF8" />
          <text x="274" y="186" textAnchor="middle" fontSize="11" fill="#475569">6</text>
          <text x="316" y="186" textAnchor="middle" fontSize="11" fill="#475569">7</text>
          <text x="358" y="186" textAnchor="middle" fontSize="11" fontWeight="700" fill="#312E81">8</text>
          <text x="400" y="186" textAnchor="middle" fontSize="11" fill="#475569">9</text>
          <text x="345" y="216" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">P(A) = favorables / posibles</text>
        </SvgFrame>
      );

    /* ==================== SCIENCE (100% ENGLISH) ==================== */
    case 'sci-t1':
      return (
        <SvgFrame title="5-Step Scientific Method Cycle">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">The Scientific Method: 5 Clear Steps</text>
          {[
            { x: 24, n: '1', t: 'Observe', s: 'Notice pattern', c: '#0284C7' },
            { x: 112, n: '2', t: 'Question', s: 'Ask why/how', c: '#0D9488' },
            { x: 200, n: '3', t: 'Hypothesis', s: 'Testable guess', c: '#4F46E5' },
            { x: 288, n: '4', t: 'Fair Test', s: 'Change 1 var', c: '#D97706' },
            { x: 376, n: '5', t: 'Conclude', s: 'Check data', c: '#059669' },
          ].map((step) => (
            <g key={step.n}>
              <rect x={step.x} y="56" width="80" height="84" rx="10" fill="#FFFFFF" stroke={step.c} strokeWidth="2" />
              <circle cx={step.x + 40} cy="78" r="13" fill={step.c} />
              <text x={step.x + 40} y="82" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">{step.n}</text>
              <text x={step.x + 40} y="109" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{step.t}</text>
              <text x={step.x + 40} y="126" textAnchor="middle" fontSize="10" fill="#64748B">{step.s}</text>
            </g>
          ))}
          <rect x="24" y="160" width="432" height="80" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="40" y="184" fontSize="12" fontWeight="700" fill="#0284C7">SI Units Quick Check</text>
          <text x="40" y="206" fontSize="11.5" fill="#1E293B">Length: metre (m) · Mass: kilogram (kg) · Time: second (s)</text>
          <text x="40" y="226" fontSize="11.5" fill="#1E293B">Temperature: kelvin (K) / °C · Volume: cubic metre (m³) or litre (L)</text>
        </SvgFrame>
      );

    case 'sci-t2':
      return (
        <SvgFrame title="States of Matter and Density in Water">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Particle Model & Density (d = m / V)</text>
          {[
            { x: 24, label: 'SOLID', desc: 'Fixed shape', dots: [[46,74],[64,74],[82,74],[46,92],[64,92],[82,92],[46,110],[64,110],[82,110]], c: '#0284C7' },
            { x: 122, label: 'LIQUID', desc: 'Flows freely', dots: [[142,96],[162,92],[182,98],[148,112],[168,110],[186,112]], c: '#0D9488' },
            { x: 220, label: 'GAS', desc: 'Fills container', dots: [[238,68],[278,76],[252,96],[284,110],[236,114]], c: '#6366F1' },
          ].map((st) => (
            <g key={st.label}>
              <rect x={st.x} y="52" width="84" height="82" rx="10" fill="#FFFFFF" stroke={st.c} strokeWidth="2" />
              {st.dots.map(([cx, cy], idx) => (
                <circle key={idx} cx={cx} cy={cy} r="5.5" fill={st.c} />
              ))}
              <text x={st.x + 42} y="152" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={st.c}>{st.label}</text>
              <text x={st.x + 42} y="167" textAnchor="middle" fontSize="10" fill="#64748B">{st.desc}</text>
            </g>
          ))}
          {/* Density Beaker */}
          <rect x="326" y="52" width="130" height="178" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <rect x="328" y="96" width="126" height="132" rx="10" fill="#BAE6FD" />
          <rect x="348" y="84" width="44" height="22" rx="5" fill="#D97706" />
          <text x="370" y="99" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">0.6 wood</text>
          <text x="391" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Water = 1.0 g/cm³</text>
          <rect x="366" y="196" width="52" height="24" rx="5" fill="#475569" />
          <text x="392" y="212" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">7.8 iron</text>
          <text x="164" y="206" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">d &lt; 1 → FLOATS  |  d &gt; 1 → SINKS</text>
        </SvgFrame>
      );

    case 'sci-t3':
      return (
        <SvgFrame title="Forces, Speed, and Three Heat Transfer Methods">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Net Force Vectors & Heat Transfer Modes</text>
          <rect x="24" y="48" width="432" height="74" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <line x1="150" y1="84" x2="62" y2="84" stroke="#E11D48" strokeWidth="4" />
          <polygon points="62,77 48,84 62,91" fill="#E11D48" />
          <text x="104" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BE123C">40 N</text>
          <rect x="150" y="64" width="76" height="40" rx="8" fill="#0284C7" />
          <text x="188" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Object</text>
          <line x1="226" y1="84" x2="360" y2="84" stroke="#059669" strokeWidth="4" />
          <polygon points="360,77 374,84 360,91" fill="#059669" />
          <text x="294" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">70 N</text>
          <text x="415" y="88" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Net = 30 N →</text>

          {[
            { x: 24, t: 'Conduction', d: 'Direct contact', ex: 'Hot metal spoon', c: '#D97706' },
            { x: 174, t: 'Convection', d: 'Warm fluid rises', ex: 'Boiling soup', c: '#0284C7' },
            { x: 324, t: 'Radiation', d: 'Waves in space', ex: 'Sunlight to Earth', c: '#E11D48' },
          ].map((h) => (
            <g key={h.t}>
              <rect x={h.x} y="140" width="132" height="96" rx="10" fill="#FFFFFF" stroke={h.c} strokeWidth="2" />
              <text x={h.x + 66} y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill={h.c}>{h.t}</text>
              <text x={h.x + 66} y="192" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E293B">{h.d}</text>
              <text x={h.x + 66} y="216" textAnchor="middle" fontSize="11" fill="#64748B">{h.ex}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case 'sci-t4':
      return (
        <SvgFrame title="Earth 23.5 degree tilt and Seasons">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Why Seasons Happen: Earth’s 23.5° Axial Tilt</text>
          <circle cx="240" cy="134" r="34" fill="#F59E0B" />
          <text x="240" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">SUN</text>
          <ellipse cx="240" cy="134" rx="162" ry="66" fill="none" stroke="#94A3B8" strokeDasharray="5 5" strokeWidth="2" />
          {/* June Earth (Left) */}
          <circle cx="78" cy="134" r="24" fill="#0284C7" />
          <line x1="68" y1="104" x2="88" y2="164" stroke="#0F172A" strokeWidth="2.5" />
          <text x="78" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">June: N. Summer</text>
          <text x="78" y="198" textAnchor="middle" fontSize="10.5" fill="#64748B">(S. Winter)</text>
          {/* Dec Earth (Right) */}
          <circle cx="402" cy="134" r="24" fill="#0284C7" />
          <line x1="392" y1="104" x2="412" y2="164" stroke="#0F172A" strokeWidth="2.5" />
          <text x="402" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">Dec: N. Winter</text>
          <text x="402" y="198" textAnchor="middle" fontSize="10.5" fill="#64748B">(S. Summer)</text>
          <rect x="74" y="218" width="332" height="28" rx="7" fill="#E0F2FE" />
          <text x="240" y="236" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">
            Rotation = 24 h (Day/Night) · Revolution = 365.25 d (Year)
          </text>
        </SvgFrame>
      );

    /* ==================== EUSKARA (100% EUSKERA) ==================== */
    case 'eus-t1':
      return (
        <SvgFrame title="Euskal aditz sistemak NOR eta NOR-NORK ergatiboarekin">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">NOR (izan) vs. NOR-NORK (ukan + -K ergatiboa)</text>
          <rect x="24" y="50" width="206" height="176" rx="12" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="127" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">NOR (ekintza barrura)</text>
          <text x="127" y="102" textAnchor="middle" fontSize="12" fill="#334155">Subjektuak EZ du -K</text>
          <rect x="44" y="118" width="166" height="36" rx="8" fill="#ECFDF5" />
          <text x="127" y="141" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065F46">Ane etorri DA</text>
          <text x="127" y="180" textAnchor="middle" fontSize="11.5" fill="#475569">Ni naiz · Zu zara · Hura da</text>
          <text x="127" y="200" textAnchor="middle" fontSize="11.5" fill="#475569">Gu gara · Zuek zarete · Haiek dira</text>

          <rect x="250" y="50" width="206" height="176" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="353" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill="#4338CA">NOR-NORK (ergatiboa!)</text>
          <text x="353" y="102" textAnchor="middle" fontSize="12" fill="#BE123C" fontWeight="700">Subjektuak -K / -EK behar du!</text>
          <rect x="266" y="118" width="174" height="36" rx="8" fill="#EEF2FF" />
          <text x="353" y="141" textAnchor="middle" fontSize="13" fontWeight="700" fill="#312E81">AneK liburua irakurri DU</text>
          <text x="353" y="180" textAnchor="middle" fontSize="11.5" fill="#475569">Nik dut / ditut · Zuk duzu / dituzu</text>
          <text x="353" y="200" textAnchor="middle" fontSize="11.5" fill="#475569">Hark du / ditu · Haiek dute / dituzte</text>
        </SvgFrame>
      );

    case 'eus-t2':
      return (
        <SvgFrame title="Euskararen deklinabide kasu nagusiak">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Deklinabidearen mapa (oinarria: MENDI / ETXE)</text>
          <circle cx="240" cy="142" r="42" fill="#059669" />
          <text x="240" y="138" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">ETXE</text>
          <text x="240" y="156" textAnchor="middle" fontSize="11" fill="#D1FAE5">(hitza)</text>
          {[
            { x: 30, y: 60, k: 'NON (-an)', v: 'etxean' },
            { x: 30, y: 124, k: 'NONDIK (-tik)', v: 'etxetik' },
            { x: 30, y: 188, k: 'NORA (-ra)', v: 'etxera' },
            { x: 318, y: 60, k: 'NORK (-ak/-ek)', v: 'lagunak' },
            { x: 318, y: 124, k: 'NOREN (-aren)', v: 'amaren' },
            { x: 318, y: 188, k: 'NOREKIN (-ekin)', v: 'lagunarekin' },
          ].map((c) => (
            <g key={c.k}>
              <rect x={c.x} y={c.y} width="134" height="46" rx="9" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.8" />
              <text x={c.x + 67} y={c.y + 19} textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">{c.k}</text>
              <text x={c.x + 67} y={c.y + 37} textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A">{c.v}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case 'eus-t3':
      return (
        <SvgFrame title="Testu egitura eta antolatzaileak">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Testu on baten 3 atalak eta antolatzaileak</text>
          {[
            { y: 50, h: 52, title: '1. SARRERA', desc: 'Gaia aurkeztu · «Hasteko, lehenik eta behin...»', c: '#059669', bg: '#ECFDF5' },
            { y: 114, h: 58, title: '2. GARAPENA', desc: 'Ideiak eta adibideak · «Gainera, bestalde, hala ere...»', c: '#0284C7', bg: '#E0F2FE' },
            { y: 184, h: 52, title: '3. ONDORIOA', desc: 'Laburpena eta itxiera · «Beraz, azkenik, laburbilduz...»', c: '#4F46E5', bg: '#EEF2FF' },
          ].map((b) => (
            <g key={b.title}>
              <rect x="28" y={b.y} width="424" height={b.h} rx="10" fill={b.bg} stroke={b.c} strokeWidth="2" />
              <text x="46" y={b.y + 22} fontSize="12.5" fontWeight="700" fill={b.c}>{b.title}</text>
              <text x="46" y={b.y + 41} fontSize="12" fill="#1E293B">{b.desc}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case 'eus-t4':
      return (
        <SvgFrame title="Bertsolaritzaren neurria eta errima eskema">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Zortziko Txikia: 7 / 6 silabak eta errima bikoitietan</text>
          {[
            { y: 54, line: '1. lerroa — 7 silaba (librea)', badge: '7', rhyme: false },
            { y: 98, line: '2. lerroa — 6 silaba + ERRIMA A', badge: '6 A', rhyme: true },
            { y: 142, line: '3. lerroa — 7 silaba (librea)', badge: '7', rhyme: false },
            { y: 186, line: '4. lerroa — 6 silaba + ERRIMA A', badge: '6 A', rhyme: true },
          ].map((r, idx) => (
            <g key={idx}>
              <rect x="28" y={r.y} width="340" height="34" rx="8" fill={r.rhyme ? '#ECFDF5' : '#FFFFFF'} stroke={r.rhyme ? '#059669' : '#CBD5E1'} strokeWidth="1.8" />
              <text x="44" y={r.y + 21} fontSize="12" fontWeight={r.rhyme ? '700' : '500'} fill="#0F172A">{r.line}</text>
              <rect x="380" y={r.y} width="72" height="34" rx="8" fill={r.rhyme ? '#059669' : '#E2E8F0'} />
              <text x="416" y={r.y + 22} textAnchor="middle" fontSize="12" fontWeight="700" fill={r.rhyme ? '#FFFFFF' : '#334155'}>{r.badge}</text>
            </g>
          ))}
          <text x="240" y="244" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">Gogoratu: hitz bera erriman errepikatzea POTOA da!</text>
        </SvgFrame>
      );

    /* ==================== NATUR ZIENTZIAK (100% EUSKERA) ==================== */
    case 'nat-t1':
      return (
        <SvgFrame title="Animalia-zelula eta Landare-zelula eskema etiketatua">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Eukariotoen alderaketa: Animalia vs. Landarea</text>
          {/* Animal Cell */}
          <ellipse cx="122" cy="136" rx="76" ry="68" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <circle cx="122" cy="132" r="24" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="122" y="136" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0C4A6E">Nukleoa</text>
          <ellipse cx="78" cy="166" rx="14" ry="7" fill="#FB923C" />
          <text x="122" y="226" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">Animalia-zelula</text>
          <text x="122" y="242" textAnchor="middle" fontSize="10.5" fill="#64748B">Ez du paretik · Ez kloroplastorik</text>

          {/* Plant Cell */}
          <rect x="266" y="66" width="164" height="140" rx="14" fill="#059669" />
          <rect x="276" y="76" width="144" height="120" rx="10" fill="#D1FAE5" stroke="#047857" strokeWidth="2" />
          <ellipse cx="326" cy="136" rx="34" ry="44" fill="#BAE6FD" stroke="#0284C7" strokeWidth="1.5" />
          <text x="326" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">Bakuoloa</text>
          <circle cx="388" cy="116" r="18" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <text x="388" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0C4A6E">Nukleoa</text>
          <ellipse cx="386" cy="164" rx="18" ry="9" fill="#16A34A" />
          <text x="386" y="167" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">Kloropl.</text>
          <text x="348" y="226" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">Landare-zelula</text>
          <text x="348" y="242" textAnchor="middle" fontSize="10.5" fill="#065F46">Zelula-pareta + Kloroplastoak + Bakuoloa</text>
        </SvgFrame>
      );

    case 'nat-t2':
      return (
        <SvgFrame title="6 Erreinuen sailkapen zuhaitza">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Izaki bizidunen 6 Erreinuak (77/2023 Dekretua)</text>
          <rect x="24" y="50" width="146" height="186" rx="12" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
          <text x="97" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B45309">PROKARIOTOAK</text>
          <text x="97" y="92" textAnchor="middle" fontSize="10.5" fill="#78350F">(Nukleorik gabe)</text>
          <rect x="38" y="108" width="118" height="46" rx="8" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="97" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">1. Bakterioak</text>
          <text x="97" y="144" textAnchor="middle" fontSize="10" fill="#64748B">Zelulabakarrak</text>
          <rect x="38" y="168" width="118" height="46" rx="8" fill="#FFFFFF" stroke="#F59E0B" />
          <text x="97" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">2. Arkeoak</text>
          <text x="97" y="204" textAnchor="middle" fontSize="10" fill="#64748B">Muturreko lekuak</text>

          <rect x="186" y="50" width="270" height="186" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="321" y="74" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#047857">EUKARIOTOAK (Nukleo definitua)</text>
          {[
            { x: 200, y: 92, t: '3. Protistak', d: 'Algak & protozooak' },
            { x: 328, y: 92, t: '4. Onddoak', d: 'Heterotrofoak (ez landare!)' },
            { x: 200, y: 160, t: '5. Landareak', d: 'Autotrofoak · fotosintesia' },
            { x: 328, y: 160, t: '6. Animaliak', d: 'Ornodunak & ornogabeak' },
          ].map((k) => (
            <g key={k.t}>
              <rect x={k.x} y={k.y} width="116" height="58" rx="8" fill="#FFFFFF" stroke="#10B981" />
              <text x={k.x + 58} y={k.y + 24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{k.t}</text>
              <text x={k.x + 58} y={k.y + 42} textAnchor="middle" fontSize="9.5" fill="#475569">{k.d}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case 'nat-t3':
      return (
        <SvgFrame title="Harrien ziklo geologikoa">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Harrien Zikloa: etengabeko eraldaketa</text>
          <rect x="166" y="48" width="148" height="50" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="240" y="71" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#991B1B">MAGMATIKOAK</text>
          <text x="240" y="88" textAnchor="middle" fontSize="10.5" fill="#7F1D1D">Magma hoztua (Granitoa)</text>

          <rect x="28" y="172" width="164" height="54" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="110" y="196" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400E">SEDIMENTARIOAK</text>
          <text x="110" y="213" textAnchor="middle" fontSize="10.5" fill="#78350F">Kareharria · Fosilak!</text>

          <rect x="288" y="172" width="164" height="54" rx="10" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="370" y="196" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#3730A3">METAMORFIKOAK</text>
          <text x="370" y="213" textAnchor="middle" fontSize="10.5" fill="#312E81">Presioa + Beroa (Marmola)</text>

          <line x1="166" y1="90" x2="110" y2="170" stroke="#D97706" strokeWidth="2.5" />
          <text x="92" y="132" fontSize="10.5" fontWeight="700" fill="#B45309">Higadura</text>
          <line x1="194" y1="200" x2="284" y2="200" stroke="#4F46E5" strokeWidth="2.5" />
          <text x="240" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4338CA">Presioa+Beroa</text>
          <line x1="370" y1="170" x2="314" y2="90" stroke="#DC2626" strokeWidth="2.5" />
          <text x="382" y="132" fontSize="10.5" fontWeight="700" fill="#B91C1C">Urtzea</text>
        </SvgFrame>
      );

    case 'nat-t4':
      return (
        <SvgFrame title="Euskadiko piramide trofikoa">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Piramide Trofikoa (Euskadiko baso atlantikoa)</text>
          <polygon points="240,46 184,96 296,96" fill="#F43F5E" />
          <text x="240" y="83" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">3. Arranoa</text>
          <polygon points="180,102 300,102 344,152 136,152" fill="#F59E0B" />
          <text x="240" y="132" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">2. Kontsumitzaileak (Azeria, Oreina)</text>
          <polygon points="132,158 348,158 396,214 84,214" fill="#10B981" />
          <text x="240" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">1. EKOIZLEAK (Haritzak, Pagoak, Belarra)</text>
          <rect x="64" y="222" width="352" height="26" rx="6" fill="#ECFDF5" stroke="#10B981" />
          <text x="240" y="239" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">Deskonposatzaileak (Onddoak & Bakterioak) → lurrera itzultzen dute</text>
        </SvgFrame>
      );

    /* ==================== ENGLISH (100% ENGLISH) ==================== */
    case 'eng-t1':
      return (
        <SvgFrame title="Present Simple vs Present Continuous timeline">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Present Simple (Habits) vs. Present Continuous (NOW)</text>
          <rect x="24" y="48" width="432" height="86" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="40" y="72" fontSize="12.5" fontWeight="700" fill="#4338CA">PRESENT SIMPLE — Routine & Facts (always / every day)</text>
          <line x1="48" y1="104" x2="432" y2="104" stroke="#CBD5E1" strokeWidth="3" />
          {[80, 140, 200, 260, 320, 380].map((cx) => (
            <circle key={cx} cx={cx} cy="104" r="7" fill="#4F46E5" />
          ))}
          <text x="40" y="126" fontSize="11" fill="#475569">She plays football every Saturday · Does she play? (NO double -s!)</text>

          <rect x="24" y="148" width="432" height="88" rx="10" fill="#FFFFFF" stroke="#0D9488" strokeWidth="2" />
          <text x="40" y="172" fontSize="12.5" fontWeight="700" fill="#0F766E">PRESENT CONTINUOUS — Happening RIGHT NOW (am/is/are + -ing)</text>
          <line x1="48" y1="204" x2="432" y2="204" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="240" cy="204" r="14" fill="#14B8A6" />
          <text x="240" y="208" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#FFFFFF">NOW</text>
          <text x="40" y="228" fontSize="11" fill="#475569">Look! She is playing right now! (Don’t use -ing with know / like / want)</text>
        </SvgFrame>
      );

    case 'eng-t2':
      return (
        <SvgFrame title="Past Simple timeline and DID gate">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Past Simple: Finished Time & The Golden DID Rule</text>
          <line x1="40" y1="88" x2="440" y2="88" stroke="#94A3B8" strokeWidth="3" />
          <circle cx="148" cy="88" r="12" fill="#E11D48" />
          <text x="148" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#BE123C">FINISHED PAST</text>
          <text x="148" y="114" textAnchor="middle" fontSize="10.5" fill="#64748B">yesterday · last week · ago</text>
          <circle cx="348" cy="88" r="9" fill="#0F172A" />
          <text x="348" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">NOW</text>

          <rect x="24" y="134" width="208" height="102" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="38" y="158" fontSize="12" fontWeight="700" fill="#4338CA">Normal Verbs → DID Gate</text>
          <text x="38" y="182" fontSize="11.5" fill="#047857" fontWeight="600">(+) She went / played</text>
          <text x="38" y="202" fontSize="11.5" fill="#BE123C" fontWeight="600">(−) She didn’t GO (base!)</text>
          <text x="38" y="222" fontSize="11.5" fill="#1E293B" fontWeight="600">(?) Did she GO?</text>

          <rect x="248" y="134" width="208" height="102" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="262" y="158" fontSize="12" fontWeight="700" fill="#047857">Verb BE → Independent!</text>
          <text x="262" y="182" fontSize="11.5" fill="#1E293B">I / he / she / it → WAS</text>
          <text x="262" y="202" fontSize="11.5" fill="#1E293B">you / we / they → WERE</text>
          <text x="262" y="222" fontSize="11" fontWeight="700" fill="#BE123C">NEVER use didn’t with be!</text>
        </SvgFrame>
      );

    case 'eng-t3':
      return (
        <SvgFrame title="Comparatives, Superlatives and Quantifiers">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Adjective Stairs & Countable / Uncountable Guide</text>
          {/* Stairs */}
          <rect x="28" y="158" width="66" height="68" rx="6" fill="#C7D2FE" />
          <text x="61" y="196" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#312E81">tall</text>
          <rect x="100" y="122" width="76" height="104" rx="6" fill="#818CF8" />
          <text x="138" y="168" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">taller</text>
          <text x="138" y="184" textAnchor="middle" fontSize="10" fill="#EEF2FF">than (2)</text>
          <rect x="182" y="76" width="84" height="150" rx="6" fill="#4338CA" />
          <text x="224" y="138" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">the tallest</text>
          <text x="224" y="156" textAnchor="middle" fontSize="10" fill="#C7D2FE">in group (3+)</text>

          <rect x="282" y="54" width="174" height="172" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="296" y="78" fontSize="12" fontWeight="700" fill="#0284C7">Countable vs Uncountable</text>
          <text x="296" y="102" fontSize="11.5" fontWeight="700" fill="#047857">Countable (apples)</text>
          <text x="296" y="120" fontSize="11" fill="#334155">How MANY? · some / any</text>
          <line x1="296" y1="136" x2="442" y2="136" stroke="#E2E8F0" />
          <text x="296" y="158" fontSize="11.5" fontWeight="700" fill="#D97706">Uncountable (water)</text>
          <text x="296" y="176" fontSize="11" fill="#334155">How MUCH? · NO plural -s</text>
          <text x="296" y="206" fontSize="11" fontWeight="700" fill="#4338CA">good → better → the best</text>
        </SvgFrame>
      );

    case 'eng-t4':
      return (
        <SvgFrame title="Future forms and Modal Verbs Scale">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Future Choices & Modal Verb Ladder (+ BARE Verb!)</text>
          <rect x="24" y="48" width="206" height="82" rx="10" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="38" y="72" fontSize="12" fontWeight="700" fill="#3730A3">BE GOING TO + verb</text>
          <text x="38" y="94" fontSize="11.5" fill="#1E293B">Decided plans & clear clues</text>
          <text x="38" y="114" fontSize="11" fill="#4338CA">«We’re going to visit London.»</text>

          <rect x="250" y="48" width="206" height="82" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="264" y="72" fontSize="12" fontWeight="700" fill="#047857">WILL (’ll) + verb</text>
          <text x="264" y="94" fontSize="11.5" fill="#1E293B">Instant decision / prediction</text>
          <text x="264" y="114" fontSize="11" fill="#065F46">«Oh, I’ll answer the phone!»</text>

          {[
            { x: 24, m: 'CAN', u: 'Ability', c: '#0284C7' },
            { x: 136, m: 'SHOULD', u: 'Advice', c: '#059669' },
            { x: 248, m: 'MUST', u: 'Strong rule', c: '#D97706' },
            { x: 360, m: 'MUSTN’T', u: 'Forbidden!', c: '#E11D48' },
          ].map((md) => (
            <g key={md.m}>
              <rect x={md.x} y="150" width="96" height="82" rx="10" fill="#FFFFFF" stroke={md.c} strokeWidth="2" />
              <text x={md.x + 48} y="182" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={md.c}>{md.m}</text>
              <text x={md.x + 48} y="204" textAnchor="middle" fontSize="11" fill="#334155">{md.u}</text>
              <text x={md.x + 48} y="222" textAnchor="middle" fontSize="9.5" fill="#64748B">no "to"!</text>
            </g>
          ))}
        </SvgFrame>
      );

    /* ==================== FRANÇAIS (100% FRENCH) ==================== */
    case 'fra-t1':
      return (
        <SvgFrame title="Dialogue Tu vs Vous et présentation en français">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Choisir TU ou VOUS + Les 4 clés pour se présenter</text>
          <rect x="24" y="48" width="206" height="88" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="40" y="72" fontSize="12.5" fontWeight="700" fill="#92400E">TU (Amis & camarades)</text>
          <text x="40" y="96" fontSize="12" fill="#1E293B">« Salut ! Comment ça va ? »</text>
          <text x="40" y="118" fontSize="11.5" fill="#78350F">« Tu as quel âge ? »</text>

          <rect x="250" y="48" width="206" height="88" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="266" y="72" fontSize="12.5" fontWeight="700" fill="#3730A3">VOUS (Professeurs & adultes)</text>
          <text x="266" y="96" fontSize="12" fill="#1E293B">« Bonjour Madame ! »</text>
          <text x="266" y="118" fontSize="11.5" fill="#312E81">« Comment allez-vous ? »</text>

          <rect x="24" y="152" width="432" height="86" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="40" y="176" fontSize="12" fontWeight="700" fill="#B45309">Ma fiche modèle (Attention au verbe AVOIR !)</text>
          <text x="40" y="200" fontSize="12" fill="#0F172A" fontWeight="600">Je m’appelle Ane · J’ai douze ans · J’habite à Bilbao.</text>
          <text x="40" y="222" fontSize="11.5" fill="#475569">20 vingt · 30 trente · 40 quarante · 50 cinquante · 60 soixante</text>
        </SvgFrame>
      );

    case 'fra-t2':
      return (
        <SvgFrame title="Terminaisons -ER et sandwich de la négation NE PAS">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Verbes en -ER (1er groupe) + Sandwich NE ... PAS</text>
          <rect x="24" y="48" width="224" height="186" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="136" y="72" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B45309">Radical PARL- + terminaison</text>
          {[
            ['Je', 'parl-E (muet)', 98],
            ['Tu', 'parl-ES (muet)', 120],
            ['Il/Elle/On', 'parl-E (muet)', 142],
            ['Nous', 'parl-ONS', 164],
            ['Vous', 'parl-EZ', 186],
            ['Ils/Elles', 'parl-ENT (muet!)', 208],
          ].map(([p, f, y]) => (
            <g key={String(p)}>
              <text x="42" y={Number(y)} fontSize="11.5" fontWeight="700" fill="#334155">{p}</text>
              <text x="120" y={Number(y)} fontSize="11.5" fontWeight="600" fill="#0F172A">{f}</text>
            </g>
          ))}

          <rect x="266" y="48" width="190" height="186" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
          <text x="361" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400E">Le Sandwich Négatif</text>
          <rect x="282" y="96" width="44" height="34" rx="8" fill="#E11D48" />
          <text x="304" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">NE</text>
          <rect x="332" y="96" width="58" height="34" rx="8" fill="#4F46E5" />
          <text x="361" y="117" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">VERBE</text>
          <rect x="396" y="96" width="44" height="34" rx="8" fill="#E11D48" />
          <text x="418" y="117" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">PAS</text>
          <text x="361" y="158" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Je ne parle pas.</text>
          <text x="361" y="182" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Je n’aime pas.</text>
          <text x="361" y="210" textAnchor="middle" fontSize="10.5" fill="#78350F">(n’ devant voyelle ou h muet)</text>
        </SvgFrame>
      );

    case 'fra-t3':
      return (
        <SvgFrame title="Horloge parlante en français">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Dire l’heure exacte & règle « mon amie »</text>
          <circle cx="144" cy="142" r="76" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
          <circle cx="144" cy="142" r="4" fill="#0F172A" />
          <line x1="144" y1="142" x2="144" y2="90" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <line x1="144" y1="142" x2="188" y2="142" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <text x="144" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">12 · pile</text>
          <text x="200" y="146" textAnchor="end" fontSize="10" fontWeight="700" fill="#B45309">et quart</text>
          <text x="144" y="208" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A">et demie</text>
          <text x="82" y="146" fontSize="9.5" fontWeight="700" fill="#BE123C">moins le ¼</text>

          <rect x="244" y="54" width="212" height="174" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="260" y="78" fontSize="12" fontWeight="700" fill="#B45309">Possessifs & Articles</text>
          <text x="260" y="104" fontSize="11.5" fill="#1E293B">Masc: le / un / mon père</text>
          <text x="260" y="126" fontSize="11.5" fill="#1E293B">Fém: la / une / ma mère</text>
          <text x="260" y="148" fontSize="11.5" fill="#1E293B">Pluriel: les / des / mes amis</text>
          <rect x="256" y="166" width="188" height="46" rx="8" fill="#FEF3C7" />
          <text x="350" y="186" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">Voyelle féminine → MON !</text>
          <text x="350" y="203" textAnchor="middle" fontSize="11" fill="#78350F">mon amie · ton école</text>
        </SvgFrame>
      );

    case 'fra-t4':
      return (
        <SvgFrame title="Articles contractés au et du en français">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Fusion obligatoire : ALLER (au/aux) & FAIRE (du/des)</text>
          <rect x="24" y="52" width="432" height="86" rx="12" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="40" y="76" fontSize="12.5" fontWeight="700" fill="#B45309">ALLER + lieu (je vais, nous allons, ils vont)</text>
          <rect x="40" y="90" width="124" height="34" rx="8" fill="#FEF3C7" />
          <text x="102" y="111" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">à + le = AU</text>
          <rect x="176" y="90" width="128" height="34" rx="8" fill="#FEF3C7" />
          <text x="240" y="111" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">à + les = AUX</text>
          <rect x="316" y="90" width="124" height="34" rx="8" fill="#F1F5F9" />
          <text x="378" y="111" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">à la / à l’ (fixe)</text>

          <rect x="24" y="152" width="432" height="86" rx="12" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2" />
          <text x="40" y="176" fontSize="12.5" fontWeight="700" fill="#4338CA">FAIRE + sport (je fais, vous faites, ils font)</text>
          <rect x="40" y="190" width="124" height="34" rx="8" fill="#EEF2FF" />
          <text x="102" y="211" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3730A3">de + le = DU</text>
          <rect x="176" y="190" width="128" height="34" rx="8" fill="#EEF2FF" />
          <text x="240" y="211" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3730A3">de + les = DES</text>
          <rect x="316" y="190" width="124" height="34" rx="8" fill="#F1F5F9" />
          <text x="378" y="211" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">de la / de l’</text>
        </SvgFrame>
      );

    /* ==================== GEOGRAFÍA E HISTORIA ==================== */
    case 'gh-t1':
      return (
        <SvgFrame title="Red de paralelos, meridianos y escala cartográfica">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Latitud (Paralelos) vs. Longitud (Meridianos)</text>
          <circle cx="128" cy="140" r="78" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <line x1="50" y1="140" x2="206" y2="140" stroke="#D97706" strokeWidth="3" />
          <ellipse cx="128" cy="108" rx="68" ry="12" fill="none" stroke="#94A3B8" strokeDasharray="4 4" />
          <ellipse cx="128" cy="172" rx="68" ry="12" fill="none" stroke="#94A3B8" strokeDasharray="4 4" />
          <line x1="128" y1="62" x2="128" y2="218" stroke="#4F46E5" strokeWidth="3" />
          <text x="128" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">Polo Norte (90° N)</text>
          <text x="166" y="135" fontSize="10" fontWeight="700" fill="#B45309">Ecuador 0°</text>
          <circle cx="118" cy="100" r="5" fill="#E11D48" />
          <text x="72" y="96" fontSize="10" fontWeight="700" fill="#BE123C">Bilbao</text>

          <rect x="234" y="54" width="222" height="174" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="250" y="78" fontSize="12" fontWeight="700" fill="#B45309">Regla rápida de escalas</text>
          <text x="250" y="104" fontSize="11.5" fill="#1E293B" fontWeight="600">1:100.000 → quita 5 ceros</text>
          <text x="250" y="124" fontSize="12" fontWeight="700" fill="#047857">1 cm en mapa = 1 km real</text>
          <line x1="250" y1="142" x2="440" y2="142" stroke="#E2E8F0" />
          <text x="250" y="166" fontSize="11.5" fill="#334155">Latitud = Norte / Sur (Ecuador)</text>
          <text x="250" y="188" fontSize="11.5" fill="#334155">Longitud = Este / Oeste (Greenwich)</text>
          <text x="250" y="212" fontSize="11" fill="#64748B">Bilbao ≈ 43° N, 3° O</text>
        </SvgFrame>
      );

    case 'gh-t2':
      return (
        <SvgFrame title="Corte geográfico Norte-Sur de los 3 climas de Euskadi">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Perfil Norte → Sur de Euskadi: 3 Climas y 2 Vertientes</text>
          {/* Sea + Mountains + Valley */}
          <rect x="24" y="164" width="90" height="36" fill="#38BDF8" />
          <polygon points="114,200 184,84 252,150 326,110 384,174 456,174 456,200" fill="#10B981" />
          <polygon points="326,110 384,174 456,174 456,200 326,200" fill="#F59E0B" />
          <text x="68" y="186" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">Cantábrico</text>
          <text x="184" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">Montes Vascos</text>
          <text x="276" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E293B">Llanada</text>
          <text x="412" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">Rioja Alavesa</text>

          <rect x="24" y="206" width="138" height="40" rx="6" fill="#E0F2FE" />
          <text x="93" y="223" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">1. Oceánico</text>
          <text x="93" y="239" textAnchor="middle" fontSize="9.5" fill="#0C4A6E">&gt;1.000 mm · Nervión/Oria</text>

          <rect x="171" y="206" width="138" height="40" rx="6" fill="#ECFDF5" />
          <text x="240" y="223" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">2. Transición</text>
          <text x="240" y="239" textAnchor="middle" fontSize="9.5" fill="#065F46">~750 mm · Gasteiz</text>

          <rect x="318" y="206" width="138" height="40" rx="6" fill="#FEF3C7" />
          <text x="387" y="223" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">3. Mediterráneo</text>
          <text x="387" y="239" textAnchor="middle" fontSize="9.5" fill="#78350F">~450 mm · Río Ebro</text>
        </SvgFrame>
      );

    case 'gh-t3':
      return (
        <SvgFrame title="Línea temporal de la Prehistoria">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">De la Prehistoria a la Historia (invención de la escritura)</text>
          {[
            { x: 24, t: '1. Paleolítico', p1: 'Nómadas · Caza', p2: 'Piedra tallada + Fuego', e: 'Ekain / Santimamiñe', c: '#D97706' },
            { x: 174, t: '2. Neolítico', p1: 'Sedentarios · Poblados', p2: 'Agricultura + Cerámica', e: 'Revolución Neolítica', c: '#059669' },
            { x: 324, t: '3. Metales', p1: 'Cobre, Bronce, Hierro', p2: 'Rueda + Megalitos', e: 'Dolmen Sorginetxe', c: '#4F46E5' },
          ].map((s) => (
            <g key={s.t}>
              <rect x={s.x} y="54" width="132" height="134" rx="10" fill="#FFFFFF" stroke={s.c} strokeWidth="2" />
              <text x={s.x + 66} y="78" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={s.c}>{s.t}</text>
              <text x={s.x + 66} y="104" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E293B">{s.p1}</text>
              <text x={s.x + 66} y="124" textAnchor="middle" fontSize="10.5" fill="#475569">{s.p2}</text>
              <rect x={s.x + 10} y="144" width="112" height="30" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
              <text x={s.x + 66} y="163" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#0F172A">{s.e}</text>
            </g>
          ))}
          <rect x="24" y="204" width="432" height="36" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="240" y="226" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">
            ~3.500–3.000 a. C.: Invención de la ESCRITURA → Comienza la HISTORIA
          </text>
        </SvgFrame>
      );

    case 'gh-t4':
      return (
        <SvgFrame title="Las 4 grandes civilizaciones de la Edad Antigua">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Edad Antigua: De los ríos fértiles a Roma en Euskadi</text>
          {[
            { x: 24, y: 50, t: 'Mesopotamia', s: 'Tigris y Éufrates', k: 'Escritura cuneiforme · Hammurabi', c: '#D97706' },
            { x: 248, y: 50, t: 'Egipto', s: 'Río Nilo', k: 'Faraón · Jeroglíficos · Pirámides', c: '#0D9488' },
            { x: 24, y: 152, t: 'Grecia Clásica', s: 'Polis (Atenas/Esparta)', k: 'Democracia · Filosofía · Teatro', c: '#0284C7' },
            { x: 248, y: 152, t: 'Roma (+ Euskadi)', s: 'República → Imperio', k: 'Latín · Derecho · Oiasso & Iruña-Veleia', c: '#BE123C' },
          ].map((civ) => (
            <g key={civ.t}>
              <rect x={civ.x} y={civ.y} width="208" height="86" rx="10" fill="#FFFFFF" stroke={civ.c} strokeWidth="2" />
              <text x={civ.x + 14} y={civ.y + 24} fontSize="13" fontWeight="700" fill={civ.c}>{civ.t}</text>
              <text x={civ.x + 14} y={civ.y + 44} fontSize="11.5" fontWeight="600" fill="#1E293B">{civ.s}</text>
              <text x={civ.x + 14} y={civ.y + 66} fontSize="10.5" fill="#475569">{civ.k}</text>
            </g>
          ))}
        </SvgFrame>
      );

    /* ==================== VALORES CÍVICOS ==================== */
    case 've-t1':
      return (
        <SvgFrame title="Espectro de estilos de comunicación: Pasivo, Asertivo, Agresivo">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Estilos de comunicación ante un conflicto</text>
          <rect x="24" y="56" width="132" height="114" rx="10" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
          <text x="90" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="#475569">PASIVO</text>
          <text x="90" y="108" textAnchor="middle" fontSize="11" fill="#334155">Callo lo que siento</text>
          <text x="90" y="128" textAnchor="middle" fontSize="11" fill="#64748B">Me dejo pisar</text>

          <rect x="174" y="46" width="132" height="134" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
          <text x="240" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">ASERTIVO ✓</text>
          <text x="240" y="102" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#065F46">Respeto mis</text>
          <text x="240" y="120" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#065F46">derechos Y los</text>
          <text x="240" y="138" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#065F46">de los demás</text>

          <rect x="324" y="56" width="132" height="114" rx="10" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
          <text x="390" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="#BE123C">AGRESIVO</text>
          <text x="390" y="108" textAnchor="middle" fontSize="11" fill="#881337">Grito o impongo</text>
          <text x="390" y="128" textAnchor="middle" fontSize="11" fill="#9F1239">Falto al respeto</text>

          <rect x="24" y="196" width="432" height="44" rx="8" fill="#FFFFFF" stroke="#10B981" />
          <text x="240" y="222" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065F46">
            Fórmula «Yo»: Cuando pasa [hecho], me siento [emoción] y pido [solución]
          </text>
        </SvgFrame>
      );

    case 've-t2':
      return (
        <SvgFrame title="Escalera Estereotipo, Prejuicio y Discriminación">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Corta la cadena en el primer peldaño</text>
          <rect x="24" y="146" width="134" height="82" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="91" y="174" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#92400E">1. Estereotipo</text>
          <text x="91" y="196" textAnchor="middle" fontSize="10.5" fill="#78350F">Idea generalizada</text>
          <text x="91" y="212" textAnchor="middle" fontSize="10.5" fill="#78350F">sobre un grupo</text>

          <rect x="173" y="102" width="134" height="126" rx="10" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          <text x="240" y="134" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9A3412">2. Prejuicio</text>
          <text x="240" y="158" textAnchor="middle" fontSize="10.5" fill="#7C2D12">Juzgar antes de</text>
          <text x="240" y="174" textAnchor="middle" fontSize="10.5" fill="#7C2D12">conocer a la persona</text>

          <rect x="322" y="54" width="134" height="174" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
          <text x="389" y="88" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#9F1239">3. Discriminación</text>
          <text x="389" y="114" textAnchor="middle" fontSize="10.5" fill="#881337">Trato injusto o</text>
          <text x="389" y="130" textAnchor="middle" fontSize="10.5" fill="#881337">exclusión real</text>
          <text x="389" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE123C">Contra DD. HH.!</text>
        </SvgFrame>
      );

    case 've-t3':
      return (
        <SvgFrame title="Protocolo STOP ante el ciberacoso">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Protocolo STOP de 4 escudos ante el Ciberacoso</text>
          {[
            { x: 24, n: '1', t: 'NO reenvíes', d: 'No amplifiques', c: '#E11D48' },
            { x: 136, n: '2', t: 'GUARDA', d: 'Haz capturas', c: '#D97706' },
            { x: 248, n: '3', t: 'BLOQUEA', d: 'Denuncia en app', c: '#4F46E5' },
            { x: 360, n: '4', t: 'AVISA', d: 'Adulto / Tutor', c: '#059669' },
          ].map((s) => (
            <g key={s.n}>
              <rect x={s.x} y="54" width="96" height="114" rx="12" fill="#FFFFFF" stroke={s.c} strokeWidth="2.2" />
              <circle cx={s.x + 48} cy="84" r="16" fill={s.c} />
              <text x={s.x + 48} y="89" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF">{s.n}</text>
              <text x={s.x + 48} y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">{s.t}</text>
              <text x={s.x + 48} y="144" textAnchor="middle" fontSize="10.5" fill="#64748B">{s.d}</text>
            </g>
          ))}
          <rect x="24" y="186" width="432" height="52" rx="10" fill="#EEF2FF" stroke="#6366F1" />
          <text x="240" y="208" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#3730A3">
            Filtro anti-bulos: 1. ¿Quién firma? · 2. ¿Está en 2 medios serios? · 3. ¿Busca asustarte?
          </text>
          <text x="240" y="226" textAnchor="middle" fontSize="10.5" fill="#4338CA">
            Pide siempre consentimiento antes de subir una foto donde salga otra persona.
          </text>
        </SvgFrame>
      );

    case 've-t4':
      return (
        <SvgFrame title="Jerarquía 3R de Economía Circular y contenedores">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Orden de las 3R y separación correcta de residuos</text>
          <rect x="24" y="50" width="432" height="34" rx="8" fill="#059669" />
          <text x="240" y="72" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">1. REDUCIR (El mejor residuo es el que no se crea)</text>
          <rect x="54" y="92" width="372" height="34" rx="8" fill="#0D9488" />
          <text x="240" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">2. REUTILIZAR Y REPARAR (Cantimplora, fiambrera)</text>
          <rect x="94" y="134" width="292" height="34" rx="8" fill="#0284C7" />
          <text x="240" y="156" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">3. RECICLAR en el contenedor exacto</text>

          {[
            { x: 24, l: 'Envases', c: '#EAB308' },
            { x: 114, l: 'Papel', c: '#2563EB' },
            { x: 204, l: 'Vidrio', c: '#16A34A' },
            { x: 294, l: 'Orgánico', c: '#92400E' },
            { x: 384, l: 'Garbigune', c: '#475569' },
          ].map((b) => (
            <g key={b.l}>
              <rect x={b.x} y="186" width="76" height="52" rx="8" fill={b.c} />
              <text x={b.x + 38} y="216" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">{b.l}</text>
            </g>
          ))}
        </SvgFrame>
      );

    /* ==================== EDUCACIÓN FÍSICA ==================== */
    case 'ef-t1':
      return (
        <SvgFrame title="Zonas de frecuencia cardíaca para 12 años">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Frecuencia Cardíaca (12 años: FCmáx = 220 − 12 = 208 ppm)</text>
          <rect x="28" y="64" width="110" height="52" rx="8" fill="#BAE6FD" />
          <text x="83" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Suave (&lt;60%)</text>
          <text x="83" y="104" textAnchor="middle" fontSize="10.5" fill="#0C4A6E">&lt;125 ppm</text>

          <rect x="142" y="54" width="196" height="72" rx="10" fill="#10B981" />
          <text x="240" y="84" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">ZONA AERÓBICA SALUDABLE</text>
          <text x="240" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ECFDF5">60 % – 80 % · 125–166 ppm</text>

          <rect x="342" y="64" width="110" height="52" rx="8" fill="#FECDD3" />
          <text x="397" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#BE123C">Máxima</text>
          <text x="397" y="104" textAnchor="middle" fontSize="10.5" fill="#9F1239">&gt;175 ppm</text>

          <rect x="28" y="148" width="424" height="88" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="44" y="172" fontSize="12" fontWeight="700" fill="#047857">Calentamiento (8–12 min): 3 Fases</text>
          <text x="44" y="196" fontSize="11.5" fill="#1E293B">1. Movilidad articular  →  2. Trote suave  →  3. Estiramientos dinámicos</text>
          <text x="44" y="218" fontSize="11" fill="#64748B">Toma el pulso con dedos índice y corazón (15 segundos × 4 = ppm)</text>
        </SvgFrame>
      );

    case 'ef-t2':
      return (
        <SvgFrame title="Protocolo PAS 112 e higiene postural">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Primeros Auxilios: Orden estricto P → A → S (112)</text>
          {[
            { x: 24, l: 'P', t: 'PROTEGER', d: 'Asegura el lugar sin arriesgarte', c: '#D97706' },
            { x: 174, l: 'A', t: 'AVISAR 112', d: 'Dónde estás y qué ha pasado', c: '#E11D48' },
            { x: 324, l: 'S', t: 'SOCORRER', d: 'Calma al herido · NO moverlo', c: '#059669' },
          ].map((p) => (
            <g key={p.l}>
              <rect x={p.x} y="52" width="132" height="114" rx="12" fill="#FFFFFF" stroke={p.c} strokeWidth="2.5" />
              <circle cx={p.x + 66} cy="82" r="18" fill={p.c} />
              <text x={p.x + 66} y="88" textAnchor="middle" fontSize="16" fontWeight="700" fill="#FFFFFF">{p.l}</text>
              <text x={p.x + 66} y="122" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">{p.t}</text>
              <text x={p.x + 66} y="144" textAnchor="middle" fontSize="10" fill="#475569">{p.d}</text>
            </g>
          ))}
          <rect x="24" y="184" width="432" height="54" rx="10" fill="#ECFDF5" stroke="#10B981" />
          <text x="240" y="207" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">Higiene postural: mochila con 2 asas (≤ 10–15 % de tu peso)</text>
          <text x="240" y="226" textAnchor="middle" fontSize="11" fill="#047857">Para levantar peso del suelo: dobla siempre las rodillas y mantén la espalda recta.</text>
        </SvgFrame>
      );

    case 'ef-t3':
      return (
        <SvgFrame title="Matriz de dominios motrices y Jolasa vs Jokoa">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">4 Dominios Motrices + Cultura Vasca (Jolasa vs. Jokoa)</text>
          {[
            { x: 24, y: 48, t: 'Individual', d: 'Atletismo · Natación · Lokotxak', c: '#0284C7' },
            { x: 248, y: 48, t: 'Cooperación', d: 'Acrosport · Juegos cooperativos', c: '#059669' },
            { x: 24, y: 122, t: 'Oposición (1 vs 1)', d: 'Esku-pilota mano a mano · Judo', c: '#D97706' },
            { x: 248, y: 122, t: 'Coop.-Oposición', d: 'Baloncesto · Sokatira · Pelota 2v2', c: '#4F46E5' },
          ].map((m) => (
            <g key={m.t}>
              <rect x={m.x} y={m.y} width="208" height="62" rx="10" fill="#FFFFFF" stroke={m.c} strokeWidth="2" />
              <text x={m.x + 14} y={m.y + 24} fontSize="12.5" fontWeight="700" fill={m.c}>{m.t}</text>
              <text x={m.x + 14} y={m.y + 46} fontSize="11" fill="#334155">{m.d}</text>
            </g>
          ))}
          <rect x="24" y="198" width="432" height="42" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="240" y="223" textAnchor="middle" fontSize="11.8" fontWeight="700" fill="#92400E">
            JOLASA = disfrute libre sin marcador   ·   JOKOA = competición reglada a tantos
          </text>
        </SvgFrame>
      );

    case 'ef-t4':
      return (
        <SvgFrame title="Curvas de nivel y mapa de orientación">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Curvas de nivel: cómo leer una montaña en el mapa</text>
          {/* Steep vs Gentle contour */}
          <rect x="24" y="48" width="212" height="186" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <ellipse cx="130" cy="130" rx="76" ry="52" fill="none" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="116" cy="130" rx="54" ry="38" fill="none" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="102" cy="130" rx="34" ry="24" fill="none" stroke="#92400E" strokeWidth="2" />
          <ellipse cx="92" cy="130" rx="14" ry="10" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
          <text x="64" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE123C">Muy juntas =</text>
          <text x="64" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#BE123C">cuesta fuerte</text>
          <text x="176" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">Separadas =</text>
          <text x="176" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#047857">pendiente suave</text>

          <rect x="250" y="48" width="206" height="186" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="266" y="74" fontSize="12" fontWeight="700" fill="#0F172A">Colores de orientación</text>
          <text x="266" y="102" fontSize="11.5" fill="#1E293B">■ Negro: caminos y muros</text>
          <text x="266" y="126" fontSize="11.5" fill="#B45309">■ Amarillo: prados abiertos</text>
          <text x="266" y="150" fontSize="11.5" fill="#047857">■ Verde oscuro: maleza lenta</text>
          <text x="266" y="174" fontSize="11.5" fill="#0284C7">■ Azul: ríos y fuentes</text>
          <text x="266" y="208" fontSize="11" fontWeight="700" fill="#4338CA">Norte del mapa = Norte real</text>
        </SvgFrame>
      );

    /* ==================== PLÁSTICA ==================== */
    case 'pl-t1':
      return (
        <SvgFrame title="Expresividad de las líneas: horizontal, vertical, diagonal, curva">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Cómo comunica cada dirección de línea</text>
          {[
            { x: 24, t: 'Horizontal', m: 'Calma y paz', c: '#0284C7', draw: <g><line x1="40" y1="86" x2="112" y2="86" stroke="#0284C7" strokeWidth="3.5" /><line x1="40" y1="104" x2="112" y2="104" stroke="#38BDF8" strokeWidth="3.5" /><line x1="40" y1="122" x2="112" y2="122" stroke="#7DD3FC" strokeWidth="3.5" /></g> },
            { x: 136, t: 'Vertical', m: 'Fuerza y altura', c: '#4F46E5', draw: <g><line x1="164" y1="74" x2="164" y2="134" stroke="#4F46E5" strokeWidth="3.5" /><line x1="184" y1="74" x2="184" y2="134" stroke="#6366F1" strokeWidth="3.5" /><line x1="204" y1="74" x2="204" y2="134" stroke="#818CF8" strokeWidth="3.5" /></g> },
            { x: 248, t: 'Diagonal', m: 'Velocidad', c: '#E11D48', draw: <g><line x1="264" y1="130" x2="328" y2="76" stroke="#E11D48" strokeWidth="3.5" /><line x1="274" y1="136" x2="336" y2="86" stroke="#FB7185" strokeWidth="3.5" /></g> },
            { x: 360, t: 'Curva', m: 'Suavidad', c: '#059669', draw: <path d="M372,118 Q390,74 408,106 T444,92" fill="none" stroke="#059669" strokeWidth="3.5" /> },
          ].map((l) => (
            <g key={l.t}>
              <rect x={l.x} y="54" width="96" height="162" rx="10" fill="#FFFFFF" stroke={l.c} strokeWidth="2" />
              {l.draw}
              <text x={l.x + 48} y="172" textAnchor="middle" fontSize="12" fontWeight="700" fill={l.c}>{l.t}</text>
              <text x={l.x + 48} y="194" textAnchor="middle" fontSize="10.5" fill="#475569">{l.m}</text>
            </g>
          ))}
        </SvgFrame>
      );

    case 'pl-t2':
      return (
        <SvgFrame title="Mezcla sustractiva CMY vs mezcla aditiva RGB">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Pigmento CMY (Pintura) vs. Luz RGB (Pantallas)</text>
          {/* CMY */}
          <rect x="24" y="48" width="206" height="190" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="127" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">CMY · Sustractivo</text>
          <circle cx="105" cy="122" r="34" fill="#06B6D4" fillOpacity="0.65" />
          <circle cx="149" cy="122" r="34" fill="#EC4899" fillOpacity="0.65" />
          <circle cx="127" cy="158" r="34" fill="#FACC15" fillOpacity="0.7" />
          <circle cx="127" cy="134" r="12" fill="#1E293B" />
          <text x="127" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">C + M + Y → Negro</text>

          {/* RGB */}
          <rect x="250" y="48" width="206" height="190" rx="12" fill="#0F172A" />
          <text x="353" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">RGB · Aditivo (Luz)</text>
          <circle cx="331" cy="122" r="34" fill="#EF4444" fillOpacity="0.75" />
          <circle cx="375" cy="122" r="34" fill="#22C55E" fillOpacity="0.75" />
          <circle cx="353" cy="158" r="34" fill="#3B82F6" fillOpacity="0.75" />
          <circle cx="353" cy="134" r="12" fill="#FFFFFF" />
          <text x="353" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#E2E8F0">R + G + B → Luz Blanca</text>
        </SvgFrame>
      );

    case 'pl-t3':
      return (
        <SvgFrame title="Mediatriz de un segmento y escuadra con cartabón">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Mediatriz con compás y ángulos de Escuadra / Cartabón</text>
          <rect x="24" y="48" width="214" height="186" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <line x1="56" y1="142" x2="206" y2="142" stroke="#0F172A" strokeWidth="3" />
          <circle cx="56" cy="142" r="4" fill="#0F172A" />
          <circle cx="206" cy="142" r="4" fill="#0F172A" />
          <text x="44" y="146" fontSize="12" fontWeight="700" fill="#0F172A">A</text>
          <text x="214" y="146" fontSize="12" fontWeight="700" fill="#0F172A">B</text>
          <path d="M116,74 A88,88 0 0,1 116,210" fill="none" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />
          <path d="M146,74 A88,88 0 0,0 146,210" fill="none" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />
          <line x1="131" y1="62" x2="131" y2="220" stroke="#E11D48" strokeWidth="2.5" />
          <text x="140" y="84" fontSize="11" fontWeight="700" fill="#BE123C">Mediatriz (90°)</text>

          <rect x="252" y="48" width="204" height="186" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <polygon points="274,132 346,132 274,64" fill="#E0E7FF" stroke="#4F46E5" strokeWidth="2" />
          <text x="356" y="96" fontSize="12" fontWeight="700" fill="#4338CA">Escuadra</text>
          <text x="356" y="116" fontSize="11" fill="#334155">90° · 45° · 45°</text>
          <polygon points="274,218 378,218 274,158" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="382" y="188" fontSize="12" fontWeight="700" fill="#B45309">Cartabón</text>
          <text x="382" y="208" fontSize="11" fill="#334155">90° · 60° · 30°</text>
        </SvgFrame>
      );

    case 'pl-t4':
      return (
        <SvgFrame title="Escala de planos cinematográficos y ángulos de cámara">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Escala de planos de cine (PG → PD) y ángulos</text>
          {/* Silhouette */}
          <rect x="28" y="48" width="166" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <circle cx="100" cy="76" r="14" fill="#475569" />
          <rect x="82" y="94" width="36" height="54" rx="8" fill="#475569" />
          <line x1="90" y1="148" x2="90" y2="216" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="110" y1="148" x2="110" y2="216" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          {[
            { y: 98, t: 'PP (Rostro)', c: '#E11D48' },
            { y: 142, t: 'PM (Cintura)', c: '#D97706' },
            { y: 180, t: 'PA (Rodillas)', c: '#0284C7' },
            { y: 222, t: 'PG (Entero)', c: '#059669' },
          ].map((cut) => (
            <g key={cut.t}>
              <line x1="42" y1={cut.y} x2="132" y2={cut.y} stroke={cut.c} strokeWidth="2" strokeDasharray="4 2" />
              <text x="136" y={cut.y + 4} fontSize="9.5" fontWeight="700" fill={cut.c}>{cut.t}</text>
            </g>
          ))}

          <rect x="210" y="48" width="246" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="226" y="74" fontSize="12.5" fontWeight="700" fill="#4338CA">Ángulos de cámara</text>
          <rect x="226" y="88" width="214" height="40" rx="8" fill="#FEF3C7" />
          <text x="238" y="106" fontSize="11.5" fontWeight="700" fill="#92400E">PICADO (desde arriba ↓)</text>
          <text x="238" y="121" fontSize="10.5" fill="#78350F">Empequeñece y muestra fragilidad</text>
          <rect x="226" y="138" width="214" height="40" rx="8" fill="#EEF2FF" />
          <text x="238" y="156" fontSize="11.5" fontWeight="700" fill="#3730A3">CONTRAPICADO (desde abajo ↑)</text>
          <text x="238" y="171" fontSize="10.5" fill="#312E81">Engrandece y da poder o heroísmo</text>
          <text x="226" y="208" fontSize="11" fill="#475569">Plano Detalle (PD): objeto o pista clave</text>
        </SvgFrame>
      );

    /* ==================== MÚSICA ==================== */
    case 'mu-t1':
      return (
        <SvgFrame title="Ondas sonoras de altura e intensidad y límite seguro de 85 dB">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Altura (Frecuencia Hz) vs. Intensidad (Amplitud dB)</text>
          <rect x="24" y="46" width="212" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="38" y="68" fontSize="11.5" fontWeight="700" fill="#4338CA">Agudo (alta Hz) vs. Grave</text>
          <path d="M36,96 Q44,74 52,96 T68,96 T84,96 T100,96 T116,96 T132,96 T148,96 T164,96 T180,96 T196,96 T212,96" fill="none" stroke="#4F46E5" strokeWidth="2.5" />
          <path d="M36,134 Q68,112 100,134 T164,134 T224,134" fill="none" stroke="#0284C7" strokeWidth="2.5" />

          <rect x="248" y="46" width="208" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="262" y="68" fontSize="11.5" fontWeight="700" fill="#BE123C">Fuerte (f) vs. Suave (p)</text>
          <path d="M262,110 Q284,66 306,110 T350,110" fill="none" stroke="#E11D48" strokeWidth="3" />
          <path d="M360,110 Q382,98 404,110 T444,110" fill="none" stroke="#059669" strokeWidth="2.5" />

          <rect x="24" y="172" width="432" height="66" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="40" y="194" fontSize="11.5" fontWeight="700" fill="#0F172A">Semáforo de salud auditiva (Decibelios)</text>
          <rect x="40" y="204" width="180" height="22" rx="5" fill="#10B981" />
          <text x="130" y="219" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">Seguro (0–70 dB)</text>
          <rect x="226" y="204" width="90" height="22" rx="5" fill="#F59E0B" />
          <text x="271" y="219" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">85 dB</text>
          <rect x="322" y="204" width="118" height="22" rx="5" fill="#E11D48" />
          <text x="381" y="219" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#FFFFFF">Daño (&gt;85 dB)</text>
        </SvgFrame>
      );

    case 'mu-t2':
      return (
        <SvgFrame title="Árbol de duración de figuras musicales">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Árbol proporcional de figuras musicales (en compás x/4)</text>
          <rect x="150" y="46" width="180" height="36" rx="8" fill="#4F46E5" />
          <text x="240" y="69" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">1 Redonda = 4 pulsos</text>

          <rect x="64" y="96" width="160" height="34" rx="8" fill="#0284C7" />
          <text x="144" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Blanca (2)</text>
          <rect x="256" y="96" width="160" height="34" rx="8" fill="#0284C7" />
          <text x="336" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">Blanca (2)</text>

          {[40, 146, 252, 358].map((x) => (
            <g key={x}>
              <rect x={x} y="144" width="84" height="34" rx="8" fill="#059669" />
              <text x={x + 42} y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Negra (1)</text>
            </g>
          ))}

          <rect x="40" y="194" width="402" height="44" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="241" y="213" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">
            2 Corcheas (½ + ½) = 1 Negra · 4 Semicorcheas = 1 Negra
          </text>
          <text x="241" y="230" textAnchor="middle" fontSize="11" fill="#78350F">
            Puntillo suma la mitad: Blanca con puntillo = 2 + 1 = 3 pulsos (compás 3/4)
          </text>
        </SvgFrame>
      );

    case 'mu-t3':
      return (
        <SvgFrame title="Mapa de instrumentos de la orquesta y de Euskadi">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Familias instrumentales y patrimonio vasco</text>
          {[
            { x: 24, y: 48, t: 'Cuerda (Cordófonos)', d: 'Frotada (violín) · Pulsada (guitarra) · Percutida (piano)', c: '#D97706' },
            { x: 248, y: 48, t: 'Viento (Aerófonos)', d: 'Madera (flauta, clarinete, TXISTU) · Metal (trompeta)', c: '#0284C7' },
            { x: 24, y: 122, t: 'Percusión', d: 'Idiófonos (TXALAPARTA, xilófono) · Membranófonos (PANDERO)', c: '#E11D48' },
            { x: 248, y: 122, t: 'Folklore de Euskadi', d: 'Txistu + Danbolina · Trikitixa + Pandero · Alboka', c: '#059669' },
          ].map((f) => (
            <g key={f.t}>
              <rect x={f.x} y={f.y} width="208" height="62" rx="10" fill="#FFFFFF" stroke={f.c} strokeWidth="2" />
              <text x={f.x + 12} y={f.y + 23} fontSize="12" fontWeight="700" fill={f.c}>{f.t}</text>
              <text x={f.x + 12} y={f.y + 44} fontSize="10" fill="#334155">{f.d}</text>
            </g>
          ))}
          <rect x="24" y="198" width="432" height="40" rx="8" fill="#ECFDF5" stroke="#10B981" />
          <text x="240" y="222" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#065F46">
            El txistulari toca dos familias a la vez: viento (txistu) + percusión (tamboril)
          </text>
        </SvgFrame>
      );

    case 'mu-t4':
      return (
        <SvgFrame title="Las 6 voces humanas y las 3 texturas musicales">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Tesituras vocales (Aguda → Grave) y Texturas</text>
          <rect x="24" y="48" width="206" height="188" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="38" y="72" fontSize="12" fontWeight="700" fill="#BE123C">Voces femeninas</text>
          <text x="38" y="92" fontSize="11.5" fill="#1E293B">1. Soprano (más aguda)</text>
          <text x="38" y="110" fontSize="11.5" fill="#1E293B">2. Mezzosoprano</text>
          <text x="38" y="128" fontSize="11.5" fill="#1E293B">3. Contralto (más grave)</text>
          <line x1="38" y1="144" x2="214" y2="144" stroke="#E2E8F0" />
          <text x="38" y="164" fontSize="12" fontWeight="700" fill="#1D4ED8">Voces masculinas</text>
          <text x="38" y="184" fontSize="11.5" fill="#1E293B">1. Tenor · 2. Barítono · 3. Bajo</text>
          <text x="38" y="212" fontSize="10.5" fill="#64748B">Infantiles: Voces blancas</text>

          <rect x="248" y="48" width="208" height="188" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="262" y="72" fontSize="12" fontWeight="700" fill="#4338CA">3 Texturas visuales</text>
          <text x="262" y="96" fontSize="11" fontWeight="700" fill="#0F172A">Monodia (1 línea sola)</text>
          <path d="M262,108 Q300,98 340,108 T434,108" fill="none" stroke="#4F46E5" strokeWidth="3" />
          <text x="262" y="138" fontSize="11" fontWeight="700" fill="#0F172A">Polifonía (varias independientes)</text>
          <path d="M262,150 Q300,142 340,152 T434,148" fill="none" stroke="#059669" strokeWidth="2.5" />
          <path d="M262,162 Q305,170 350,158 T434,164" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <text x="262" y="192" fontSize="11" fontWeight="700" fill="#0F172A">Melodía acompañada (voz+acordes)</text>
          <path d="M262,204 Q300,194 340,204 T434,204" fill="none" stroke="#E11D48" strokeWidth="3" />
          <rect x="262" y="214" width="48" height="10" rx="3" fill="#CBD5E1" />
          <rect x="322" y="214" width="48" height="10" rx="3" fill="#CBD5E1" />
          <rect x="382" y="214" width="48" height="10" rx="3" fill="#CBD5E1" />
        </SvgFrame>
      );

    /* ==================== TECNOLOGÍA ==================== */
    case 'te-t1':
      return (
        <SvgFrame title="Triangulación estructural y 5 esfuerzos">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">¿Por qué triangulamos puentes y torres?</text>
          <rect x="24" y="48" width="196" height="122" rx="10" fill="#FFF1F2" stroke="#E11D48" strokeWidth="2" />
          <polygon points="84,82 164,82 146,144 66,144" fill="none" stroke="#BE123C" strokeWidth="4" />
          <line x1="40" y1="90" x2="72" y2="90" stroke="#E11D48" strokeWidth="3" />
          <polygon points="72,85 82,90 72,95" fill="#E11D48" />
          <text x="122" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9F1239">Cuadrado: se deforma ✗</text>

          <rect x="236" y="48" width="220" height="122" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <rect x="298" y="80" width="96" height="64" fill="none" stroke="#047857" strokeWidth="4" />
          <line x1="298" y1="144" x2="394" y2="80" stroke="#059669" strokeWidth="4" />
          <text x="346" y="162" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">Triangulado: RÍGIDO ✓</text>

          <rect x="24" y="186" width="432" height="52" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="240" y="207" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
            5 Esfuerzos: Tracción (estira) · Compresión (aplasta) · Flexión (dobla)
          </text>
          <text x="240" y="226" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#4338CA">
            Torsión (retuerce) · Cortadura / Cizalla (corta)
          </text>
        </SvgFrame>
      );

    case 'te-t2':
      return (
        <SvgFrame title="Triángulo mágico de la Ley de Ohm y circuitos Serie vs Paralelo">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Triángulo de Ohm (V = I · R) y Serie vs. Paralelo</text>
          {/* Ohm's Magic Triangle */}
          <polygon points="118,52 40,188 196,188" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <line x1="78" y1="122" x2="158" y2="122" stroke="#4F46E5" strokeWidth="2.5" />
          <line x1="118" y1="122" x2="118" y2="188" stroke="#4F46E5" strokeWidth="2.5" />
          <text x="118" y="106" textAnchor="middle" fontSize="22" fontWeight="700" fill="#312E81">V</text>
          <text x="86" y="168" textAnchor="middle" fontSize="20" fontWeight="700" fill="#047857">I</text>
          <text x="150" y="168" textAnchor="middle" fontSize="20" fontWeight="700" fill="#BE123C">R</text>
          <text x="118" y="214" textAnchor="middle" fontSize="11" fontWeight="700" fill="#4338CA">V=I·R | I=V/R | R=V/I</text>

          <rect x="224" y="50" width="232" height="84" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="2" />
          <text x="240" y="74" fontSize="12" fontWeight="700" fill="#B45309">Circuito en SERIE (1 camino)</text>
          <text x="240" y="96" fontSize="11" fill="#334155">Comparten voltaje → lucen menos</text>
          <text x="240" y="116" fontSize="11" fontWeight="700" fill="#BE123C">Se funde 1 → se apagan TODAS</text>

          <rect x="224" y="148" width="232" height="84" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="240" y="172" fontSize="12" fontWeight="700" fill="#047857">Circuito en PARALELO (ramas)</text>
          <text x="240" y="194" fontSize="11" fill="#334155">Cada bombilla recibe todo el voltaje</text>
          <text x="240" y="214" fontSize="11" fontWeight="700" fill="#065F46">Se funde 1 → las demás SIGUEN ✓</text>
        </SvgFrame>
      );

    case 'te-t3':
      return (
        <SvgFrame title="Diagrama de flujo y bloques de programación">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Diagramas de flujo y bloques lógicos (Scratch)</text>
          {/* Flowchart */}
          <rect x="54" y="48" width="110" height="30" rx="15" fill="#059669" />
          <text x="109" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">INICIO</text>
          <line x1="109" y1="78" x2="109" y2="96" stroke="#475569" strokeWidth="2" />
          <polygon points="109,96 172,130 109,164 46,130" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="109" y="134" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">¿Toca meta?</text>
          <line x1="109" y1="164" x2="109" y2="190" stroke="#475569" strokeWidth="2" />
          <rect x="44" y="190" width="130" height="34" rx="6" fill="#4F46E5" />
          <text x="109" y="211" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Sumar +10 a puntos</text>

          {/* Blocks */}
          <rect x="218" y="48" width="238" height="186" rx="12" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="234" y="72" fontSize="12" fontWeight="700" fill="#4338CA">4 bloques esenciales</text>
          <rect x="234" y="84" width="206" height="30" rx="6" fill="#F59E0B" />
          <text x="246" y="103" fontSize="11" fontWeight="700" fill="#FFFFFF">Repetir 4 veces [avanzar, girar 90°]</text>
          <rect x="234" y="122" width="206" height="30" rx="6" fill="#0284C7" />
          <text x="246" y="141" fontSize="11" fontWeight="700" fill="#FFFFFF">Si &lt;toca borde?&gt; entonces rebotar</text>
          <rect x="234" y="160" width="206" height="30" rx="6" fill="#EA580C" />
          <text x="246" y="179" fontSize="11" fontWeight="700" fill="#FFFFFF">Variable [vidas] ← cambiar en −1</text>
          <text x="234" y="216" fontSize="10.5" fill="#64748B">Giro polígono regular = 360° ÷ lados</text>
        </SvgFrame>
      );

    case 'te-t4':
      return (
        <SvgFrame title="Arquitectura del ordenador CPU, RAM, SSD y periféricos">
          <text x="24" y="28" fontSize="13" fontWeight="700" fill="#0F172A">Cómo fluyen los datos dentro de un ordenador</text>
          <rect x="24" y="64" width="100" height="96" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="74" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">ENTRADA</text>
          <text x="74" y="118" textAnchor="middle" fontSize="10" fill="#0C4A6E">Teclado</text>
          <text x="74" y="134" textAnchor="middle" fontSize="10" fill="#0C4A6E">Ratón / Micro</text>

          <rect x="162" y="54" width="156" height="116" rx="12" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
          <rect x="184" y="68" width="112" height="36" rx="6" fill="#4F46E5" />
          <text x="240" y="91" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">CPU (Cerebro)</text>
          <rect x="174" y="116" width="62" height="40" rx="6" fill="#FFFFFF" stroke="#6366F1" />
          <text x="205" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730A3">RAM</text>
          <text x="205" y="148" textAnchor="middle" fontSize="9" fill="#BE123C">Volátil</text>
          <rect x="244" y="116" width="62" height="40" rx="6" fill="#FFFFFF" stroke="#059669" />
          <text x="275" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">SSD</text>
          <text x="275" y="148" textAnchor="middle" fontSize="9" fill="#065F46">Fijo</text>

          <rect x="356" y="64" width="100" height="96" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="406" y="96" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">SALIDA</text>
          <text x="406" y="118" textAnchor="middle" fontSize="10" fill="#065F46">Monitor</text>
          <text x="406" y="134" textAnchor="middle" fontSize="10" fill="#065F46">Altavoces</text>

          <line x1="124" y1="112" x2="158" y2="112" stroke="#475569" strokeWidth="2.5" />
          <line x1="318" y1="112" x2="352" y2="112" stroke="#475569" strokeWidth="2.5" />

          <rect x="24" y="190" width="432" height="48" rx="8" fill="#FEF3C7" stroke="#F59E0B" />
          <text x="240" y="211" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">
            Creative Commons: BY (Citar autor) · NC (No comercial) · SA (Compartir igual)
          </text>
          <text x="240" y="228" textAnchor="middle" fontSize="10.5" fill="#78350F">
            Ciberseguridad: contraseña de 12+ caracteres + 2FA + no caer en phishing
          </text>
        </SvgFrame>
      );

    default:
      return (
        <SvgFrame title="Visual concept diagram">
          <rect x="40" y="40" width="400" height="180" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <text x="240" y="135" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">
            Visual Schema
          </text>
        </SvgFrame>
      );
  }
}
