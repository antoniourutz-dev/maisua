import { useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  Globe2,
  Newspaper,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { UNIT5_TABLES } from '../data/unit5LanguagesEuskadi';

/* ==================== UNIT 5 VISUAL LAB: EUSKADI Y LENGUAS ==================== */
const LANG_CARDS = [
  {
    id: 'euskera',
    name: 'Euskera',
    badge: 'Prerromana · Única en Europa',
    territory: 'Cooficial en Euskadi (Álava, Bizkaia, Gipuzkoa) y zona vascófona de Navarra.',
    words: 'etxe (casa) · ura (agua) · liburu (libro) · lagun (amiga)',
    fact: '¡Ojo al examen! Es la ÚNICA lengua oficial de España que NO procede del latín. Euskaltzaindia creó el euskera batua.',
    tone: 'emerald',
  },
  {
    id: 'castellano',
    name: 'Castellano',
    badge: 'Romance · Del latín',
    territory: 'Lengua oficial en toda España y hablada por más de 500 millones de personas.',
    words: 'casa · agua · libro · amiga',
    fact: 'En Euskadi convive a diario con el euskera y ha tomado préstamos tan cotidianos como «izquierda», «mochila» o «sirimiri».',
    tone: 'violet',
  },
  {
    id: 'catalan',
    name: 'Catalán / Valenciano',
    badge: 'Romance · Del latín',
    territory: 'Cooficial en Cataluña, Comunitat Valenciana e Illes Balears.',
    words: 'casa · aigua · llibre · amiga',
    fact: 'Comparte raíz latina con el castellano, pero tiene su propia historia, literatura y ortografía.',
    tone: 'amber',
  },
  {
    id: 'gallego',
    name: 'Gallego',
    badge: 'Romance · Del latín',
    territory: 'Cooficial en Galicia (hermano histórico del portugués).',
    words: 'casa · auga · libro · amiga',
    fact: 'Es una lengua propia (NO un dialecto del castellano) con una tradición lírica medieval riquísima.',
    tone: 'sky',
  },
  {
    id: 'aranes',
    name: 'Aranés (Occitano)',
    badge: 'Romance · Del latín',
    territory: 'Cooficial en el Valle de Arán (Pirineos de Cataluña).',
    words: 'casa · aigua · libre · amiga',
    fact: 'Demuestra la enorme riqueza plurilingüe de España: ¡cinco lenguas oficiales en un mismo país!',
    tone: 'rose',
  },
];

export function VisualUnit5() {
  const [selectedLang, setSelectedLang] = useState(LANG_CARDS[0]);
  const [fixedConditional, setFixedConditional] = useState(false);

  return (
    <div className="space-y-6">
      {/* Lab 1: Interactive Map of Languages of Euskadi & Spain */}
      <section className="bg-white rounded-2xl border border-emerald-200/80 p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-emerald-700 inline-flex items-center gap-1.5">
              <Globe2 className="w-4 h-4" />
              <span>Explorador plurilingüe · Bloque 1 (Euskadi)</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Toca cada lengua de España y compara su origen
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">4 romances + 1 prerromana</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {LANG_CARDS.map((lang) => {
            const active = lang.id === selectedLang.id;
            return (
              <button
                key={lang.id}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-emerald-50/50 text-emerald-950 border-emerald-200 hover:bg-emerald-100/70'
                }`}
              >
                {lang.name}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200 p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-2xl font-bold text-emerald-950">
              {selectedLang.name}
            </h3>
            <span className="text-xs font-mono font-bold text-emerald-800">
              {selectedLang.badge}
            </span>
          </div>
          <p className="text-sm sm:text-base text-slate-700">{selectedLang.territory}</p>
          <div className="rounded-xl bg-white border border-emerald-200 px-4 py-3 font-mono text-sm text-emerald-900">
            {selectedLang.words}
          </div>
          <p className="text-sm sm:text-base font-medium text-emerald-950">{selectedLang.fact}</p>
        </div>
      </section>

      {/* Lab 2: Basque Conditional Anti-Trap Switcher */}
      <section className="bg-white rounded-2xl border border-emerald-200/80 p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-emerald-700">
              Trampa típica en Euskadi resuelta en 5 segundos
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Interruptor del «si» condicional: ¿«tendría» o «tuviera»?
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setFixedConditional((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <ArrowLeftRight className="w-4 h-4" />
            <span>{fixedConditional ? 'Ver fallo habitual' : 'Corregir a norma de 10'}</span>
          </button>
        </div>

        <div
          className={`rounded-2xl border-2 p-5 sm:p-6 space-y-2 transition-colors ${
            fixedConditional
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}
        >
          <div className="text-xs font-mono font-bold">
            {fixedConditional
              ? 'CORRECTO EN EXAMEN · Pretérito imperfecto de Subjuntivo'
              : 'FALLO FRECUENTE EN EUSKADI · Condicional tras «si»'}
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold">
            {fixedConditional ? (
              <>
                «Si <span className="underline decoration-emerald-600">tuviera</span> tiempo, iría
                a Donostia.»
              </>
            ) : (
              <>
                «Si <span className="line-through decoration-rose-600">tendría</span> tiempo, iría a
                Donostia.»
              </>
            )}
          </div>
          <p className="text-sm sm:text-base pt-1">
            {fixedConditional
              ? '¡Perfecto! Detrás de «SI» condicional SIEMPRE usamos -ra / -se (tuviera, pudiera, viniera). El condicional (-ría) solo va en la segunda parte.'
              : 'En el habla coloquial del País Vasco se escucha a menudo, pero en redacciones y exámenes de Lengua Castellana resta nota. ¡Pulsa el botón para corregirlo!'}
          </p>
        </div>

        {/* Vasquismos Mini-Showcase */}
        <div className="space-y-2.5 pt-2">
          <div className="text-sm font-semibold text-slate-800">
            Palabras del castellano cotidiano que vienen del euskera (vasquismos):
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {UNIT5_TABLES.vasquismos.map((item) => (
              <div
                key={item.word}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-0.5"
              >
                <div className="font-display font-bold text-slate-900">{item.word}</div>
                <div className="text-xs font-mono text-emerald-700">{item.origin}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== UNIT 6 VISUAL LAB: COMUNICACIÓN Y ANTIBULOS ==================== */
const COMM_NODES = [
  {
    id: 'emisor',
    label: 'Emisor',
    value: 'Nerea (tu compañera)',
    explain: 'Es quien crea y envía el mensaje.',
  },
  {
    id: 'receptor',
    label: 'Receptor',
    value: 'El grupo de 1º ESO',
    explain: 'Quien recibe e interpreta la información.',
  },
  {
    id: 'mensaje',
    label: 'Mensaje',
    value: '«¡Mañana traed el cuaderno de Lengua!»',
    explain: 'El contenido exacto que se quiere comunicar.',
  },
  {
    id: 'codigo',
    label: 'Código',
    value: 'Lengua castellana escrita + emojis',
    explain: '¡Clave de examen! El sistema de signos que ambos entienden.',
  },
  {
    id: 'canal',
    label: 'Canal',
    value: 'Pantalla del móvil / internet',
    explain: '¡No lo confundas con el código! Es el soporte físico/técnico.',
  },
  {
    id: 'contexto',
    label: 'Contexto',
    value: 'Domingo por la tarde antes de volver a clase',
    explain: 'Las circunstancias que ayudan a entender el mensaje.',
  },
];

const NEWS_CHECKS = [
  {
    id: 'nc-1',
    headline: '«¡¡URGENTE!! Cierran todos los institutos de Bizkaia mañana por invasión de gaviotas gigantes. ¡Reenvíalo ya!»',
    source: 'Cadena anónima sin fecha ni medio',
    isFake: true,
    reason: '¡ES UN BULO! Tiene mayúsculas alarmistas, no cita ninguna fuente oficial y te mete prisa para reenviarlo.',
  },
  {
    id: 'nc-2',
    headline: '«Alumnado de 1º de ESO de Vitoria-Gasteiz planta 80 robles en el Anillo Verde este sábado.»',
    source: 'Diario local · Fecha verificada · Cita a la profesora coordinadora',
    isFake: false,
    reason: '¡NOTICIA FIABLE! Responde a Qué, Quién, Dónde y Cuándo, usa tono objetivo y cita fuentes comprobables.',
  },
  {
    id: 'nc-3',
    headline: '«Un científico secreto descubre que beber refresco azul aprueba exámenes sin estudiar. ¡Compártelo antes de que lo borren!»',
    source: 'Perfil desconocido en redes',
    isFake: true,
    reason: '¡ES UN BULO! Promete algo imposible, habla de un «científico secreto» sin nombre y usa el truco «antes de que lo borren».',
  },
];

export function VisualUnit6() {
  const [activeNode, setActiveNode] = useState(COMM_NODES[3]);
  const [newsIdx, setNewsIdx] = useState(0);
  const [newsPick, setNewsPick] = useState<boolean | null>(null);

  const currentNews = NEWS_CHECKS[newsIdx];

  return (
    <div className="space-y-6">
      {/* Lab 1: Communication Circuit */}
      <section className="bg-white rounded-2xl border border-sky-200/80 p-6 sm:p-7 space-y-5">
        <div>
          <p className="text-sm font-semibold text-sky-700">
            Radiografía de la comunicación · Bloque 2
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
            Toca cada pieza del circuito para no confundir Código y Canal
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {COMM_NODES.map((node) => {
            const active = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node)}
                className={`p-3.5 rounded-xl border text-left transition-colors ${
                  active
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-sky-50/50 text-slate-800 border-sky-200 hover:bg-sky-100/60'
                }`}
              >
                <div className={`text-xs font-mono ${active ? 'text-sky-200' : 'text-sky-700'}`}>
                  Elemento
                </div>
                <div className="font-display font-bold text-base mt-0.5">{node.label}</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-sky-50/70 border border-sky-200 p-5 space-y-1.5">
          <div className="text-xs font-mono font-bold text-sky-800">{activeNode.label}</div>
          <div className="font-display text-xl font-bold text-slate-900">{activeNode.value}</div>
          <p className="text-sm sm:text-base text-slate-700">{activeNode.explain}</p>
        </div>
      </section>

      {/* Lab 2: Interactive Fake-News / Bulo Verifier */}
      <section className="bg-white rounded-2xl border border-sky-200/80 p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-sky-700 inline-flex items-center gap-1.5">
              <Newspaper className="w-4 h-4" />
              <span>Laboratorio Antibulos · Alfabetización mediática</span>
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              ¿Noticia fiable o Bulo? Pon a prueba tu ojo crítico
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            {NEWS_CHECKS.map((n, idx) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  setNewsIdx(idx);
                  setNewsPick(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                  idx === newsIdx
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                Caso {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2">
          <div className="text-lg sm:text-xl font-display font-bold text-slate-900 leading-snug">
            {currentNews.headline}
          </div>
          <div className="text-xs font-mono text-slate-500">Fuente: {currentNews.source}</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setNewsPick(false)}
            className={`px-5 py-3.5 rounded-xl border-2 text-base font-bold inline-flex items-center justify-center gap-2 transition-colors ${
              newsPick === false
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Noticia fiable (6W)</span>
          </button>
          <button
            type="button"
            onClick={() => setNewsPick(true)}
            className={`px-5 py-3.5 rounded-xl border-2 text-base font-bold inline-flex items-center justify-center gap-2 transition-colors ${
              newsPick === true
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span>¡Es un Bulo!</span>
          </button>
        </div>

        {newsPick !== null && (
          <div
            role="status"
            className={`rounded-xl border p-4 text-sm sm:text-base font-medium ${
              newsPick === currentNews.isFake
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-amber-50 border-amber-300 text-amber-950'
            }`}
          >
            {newsPick === currentNews.isFake ? '¡Acertaste! ' : '¡Casi te la cuela! '}
            {currentNews.reason}
          </div>
        )}
      </section>
    </div>
  );
}

/* ==================== UNIT 7 VISUAL LAB: ESCÁNER DE VERSOS Y FIGURAS ==================== */
const VERSE_SAMPLES = [
  {
    id: 'v1',
    author: 'Antonio Machado',
    text: 'Se hace camino al andar',
    syllables: ['Se_ha', 'ce', 'ca', 'mi', 'no_al', 'an', 'dar'],
    sinalefaIndices: [0, 4],
    endingType: 'Aguda (+1)',
    rawCount: 7,
    finalCount: 8,
    note: 'Tiene dos sinalefas («Se_ha» y «no_al») → 7 sílabas + 1 porque «andar» es aguda = 8 sílabas (octosílabo).',
  },
  {
    id: 'v2',
    author: 'José de Espronceda',
    text: 'Viento en popa, a toda vela',
    syllables: ['Vien', 'to_en', 'po', 'pa,_a', 'to', 'da', 've', 'la'],
    sinalefaIndices: [1, 3],
    endingType: 'Llana (+0)',
    rawCount: 8,
    finalCount: 8,
    note: 'La coma NO corta la sinalefa («pa,_a»). Como «vela» es llana, se queda igual = 8 sílabas (octosílabo).',
  },
  {
    id: 'v3',
    author: 'Ejemplo con esdrújula',
    text: 'Canta el pájaro mágico',
    syllables: ['Can', 'ta_el', 'pá', 'ja', 'ro', 'má', 'gi', 'co'],
    sinalefaIndices: [1],
    endingType: 'Esdrújula (-1)',
    rawCount: 8,
    finalCount: 7,
    note: 'Con la sinalefa «ta_el» salen 8 sílabas, pero como «mágico» es esdrújula restamos -1 = 7 sílabas (heptasílabo).',
  },
];

const FIGURE_CARDS = [
  {
    name: 'Comparación (Símil)',
    formula: 'A + COMO / PARECE + B',
    example: '«Sus ojos brillan COMO dos estrellas.»',
    trick: 'Si aparece «como» o «parece», siempre es comparación.',
  },
  {
    name: 'Metáfora',
    formula: 'A = B (sin «como»)',
    example: '«Sus ojos son dos estrellas en la noche.»',
    trick: 'Identificación directa y poética sin nexo comparativo.',
  },
  {
    name: 'Personificación',
    formula: 'Objeto / Naturaleza + acción humana',
    example: '«La luna nos sonreía desde la ría.»',
    trick: 'Cosas, animales o paisajes sienten, hablan o actúan como personas.',
  },
  {
    name: 'Hipérbole',
    formula: 'Exageración imposible',
    example: '«He caminado un millón de kilómetros hoy.»',
    trick: 'Exagera muchísimo para dar emoción o humor.',
  },
  {
    name: 'Anáfora',
    formula: 'Repetición al PRINCIPIO de versos',
    example: '«Verde que te quiero verde. / Verde viento...»',
    trick: 'Mira la primera palabra de cada verso: si se repite, es anáfora.',
  },
  {
    name: 'Epíteto',
    formula: 'Adjetivo propio y evidente',
    example: '«La blanca nieve cubrió el monte Gorbea.»',
    trick: 'La nieve ya es blanca: el adjetivo sirve para embellecer.',
  },
];

export function VisualUnit7() {
  const [verseIdx, setVerseIdx] = useState(0);
  const [activeFig, setActiveFig] = useState(FIGURE_CARDS[0]);
  const verse = VERSE_SAMPLES[verseIdx];

  return (
    <div className="space-y-6">
      {/* Lab 1: Live Verse Meter Scanner */}
      <section className="bg-white rounded-2xl border border-fuchsia-200/80 p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-fuchsia-700 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Escáner de versos en vivo · Bloque 3</span>
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
              Mira cómo funcionan la sinalefa y la regla de la última palabra
            </h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {VERSE_SAMPLES.map((v, i) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVerseIdx(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  i === verseIdx
                    ? 'bg-fuchsia-700 text-white border-fuchsia-700'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-fuchsia-50'
                }`}
              >
                Verso {i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-fuchsia-50/50 border border-fuchsia-200 p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              «{verse.text}»
            </span>
            <span className="text-xs font-mono text-fuchsia-800">{verse.author}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {verse.syllables.map((syl, idx) => {
              const isSinalefa = verse.sinalefaIndices.includes(idx);
              return (
                <div
                  key={`${verse.id}-${idx}`}
                  className={`px-3.5 py-2 rounded-xl border text-center min-w-[54px] ${
                    isSinalefa
                      ? 'bg-amber-100 border-amber-400 text-amber-950'
                      : 'bg-white border-fuchsia-200 text-slate-900'
                  }`}
                >
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums">{idx + 1}</div>
                  <div className="font-display font-bold text-base">{syl}</div>
                  {isSinalefa && (
                    <div className="text-[10px] font-mono font-bold text-amber-800">sinalefa</div>
                  )}
                </div>
              );
            })}
            <div className="px-4 py-2 rounded-xl bg-fuchsia-700 text-white text-center flex flex-col justify-center">
              <div className="text-[11px] font-mono text-fuchsia-200">{verse.endingType}</div>
              <div className="font-display font-bold text-lg tabular-nums">
                = {verse.finalCount} sílabas
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{verse.note}</p>
        </div>
      </section>

      {/* Lab 2: Interactive Rhetorical Figures Deck */}
      <section className="bg-white rounded-2xl border border-fuchsia-200/80 p-6 sm:p-7 space-y-5">
        <div>
          <p className="text-sm font-semibold text-fuchsia-700">
            Laboratorio de figuras retóricas
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Pulsa cada recurso literario para ver su fórmula y su truco
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {FIGURE_CARDS.map((fig) => {
            const active = fig.name === activeFig.name;
            return (
              <button
                key={fig.name}
                type="button"
                onClick={() => setActiveFig(fig)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-fuchsia-700 text-white border-fuchsia-700'
                    : 'bg-fuchsia-50/40 text-fuchsia-950 border-fuchsia-200 hover:bg-fuchsia-100/60'
                }`}
              >
                {fig.name}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-fuchsia-50/70 to-violet-50/70 border border-fuchsia-200 p-5 sm:p-6 space-y-2.5">
          <div className="text-xs font-mono font-bold text-fuchsia-800">{activeFig.formula}</div>
          <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            {activeFig.example}
          </div>
          <p className="text-sm sm:text-base text-slate-700">
            <strong className="text-fuchsia-900">Truco de examen:</strong> {activeFig.trick}
          </p>
        </div>
      </section>
    </div>
  );
}
