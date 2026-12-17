import { useState } from 'react';
import type { UnitId } from '../types/course';
import {
  ALL_23_PREPOSITIONS,
  UNIT1_CATEGORY_TABLE,
} from '../data/unit1Morphology';
import {
  IRREGULAR_VERBS_TABLE,
  MODEL_CONJUGATIONS,
  PRONOUN_LABELS,
} from '../data/unit2Verbs';
import {
  UNIT3_COMPLEMENTS_TABLE,
  UNIT3_SINTAGMAS_TABLE,
} from '../data/unit3Syntax';
import {
  UNIT4_DIACRITICA_TABLE,
  UNIT4_VOCAL_COMBINATIONS,
} from '../data/unit4Accentuation';
import { UNIT5_TABLES } from '../data/unit5LanguagesEuskadi';
import { UNIT6_TABLES } from '../data/unit6Communication';
import { UNIT7_TABLES } from '../data/unit7Literature';

interface UnitTablesProps {
  unitId: UnitId;
}

export function UnitTables({ unitId }: UnitTablesProps) {
  if (unitId === 'u1') return <Unit1Tables />;
  if (unitId === 'u2') return <Unit2Tables />;
  if (unitId === 'u3') return <Unit3Tables />;
  if (unitId === 'u4') return <Unit4Tables />;
  if (unitId === 'u5') return <Unit5Tables />;
  if (unitId === 'u6') return <Unit6Tables />;
  return <Unit7Tables />;
}

function Unit1Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Cuadro maestro de las 9 categorías gramaticales
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Las 5 primeras son variables (cambian de género, número o persona) y las 4 últimas son invariables.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-4">Categoría</th>
                <th className="py-3.5 px-4">Variabilidad</th>
                <th className="py-3.5 px-4">¿Qué hace?</th>
                <th className="py-3.5 px-4">Subtipos clave</th>
                <th className="py-3.5 px-4">Ejemplos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT1_CATEGORY_TABLE.map((row) => (
                <tr key={row.category} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.category}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.variable}</td>
                  <td className="py-3.5 px-4">{row.function}</td>
                  <td className="py-3.5 px-4">{row.types}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-blue-800">{row.examples}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div>
          <h3 className="font-display text-xl font-bold text-slate-900">
            Lista completa de las 23 preposiciones oficiales (RAE)
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Apréndetelas en orden alfabético: son una lista cerrada y te ayudarán tanto en morfología como para localizar sintagmas preposicionales.
          </p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 gap-2.5">
          {ALL_23_PREPOSITIONS.map((prep, idx) => (
            <div
              key={prep}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-center"
            >
              <div className="text-[11px] font-mono text-slate-400 tabular-nums">{idx + 1}</div>
              <div className="font-semibold text-slate-900 text-base">{prep}</div>
            </div>
          ))}
        </div>
        <p className="text-sm text-slate-600 pt-1">
          Nota: <strong className="text-slate-900">cabe</strong> («junto a») y{' '}
          <strong className="text-slate-900">so</strong> («bajo», ej. <em>so pena de</em>) son de uso culto/antiguo, pero siguen en la lista oficial. Y recuerda las contracciones:{' '}
          <span className="font-mono font-semibold text-blue-700">al = a + el</span> ·{' '}
          <span className="font-mono font-semibold text-blue-700">del = de + el</span>.
        </p>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900">
          Esquema rápido: Grados del adjetivo
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-semibold text-slate-900">1. Grado Positivo</div>
            <p className="text-sm text-slate-600">Expresa la cualidad sin intensidad ni comparación.</p>
            <p className="text-sm font-mono text-blue-800 pt-1">un museo precioso</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-semibold text-slate-900">2. Grado Comparativo</div>
            <p className="text-sm text-slate-600">Superioridad (más... que), Igualdad (tan... como), Inferioridad (menos... que).</p>
            <p className="text-sm font-mono text-blue-800 pt-1">más alto que · tan listo como</p>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-semibold text-slate-900">3. Grado Superlativo</div>
            <p className="text-sm text-slate-600">Absoluto (muy + adj, -ísimo, super-) y Relativo (el más + adj + de).</p>
            <p className="text-sm font-mono text-blue-800 pt-1">preciosísimo · el mejor de clase</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Unit2Tables() {
  const [selectedVerb, setSelectedVerb] = useState<'amar' | 'temer' | 'partir'>('amar');
  const [selectedMood, setSelectedMood] = useState<
    'indicativo' | 'subjuntivo' | 'imperativo' | 'nopersonales'
  >('indicativo');

  const model = MODEL_CONJUGATIONS[selectedVerb];

  return (
    <div className="space-y-8">
      {/* Interactive 3-Conjugation Model Verb Explorer */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Tablas completas de las 3 conjugaciones modelo
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Elige conjugación y modo para consultar cada persona y cada tiempo verbal.
            </p>
          </div>

          <div
            role="group"
            aria-label="Seleccionar verbo modelo"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl self-start"
          >
            {(['amar', 'temer', 'partir'] as const).map((verb, i) => (
              <button
                key={verb}
                type="button"
                onClick={() => setSelectedVerb(verb)}
                className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  selectedVerb === verb
                    ? 'bg-white text-blue-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {i + 1}ª · {verb}
              </button>
            ))}
          </div>
        </div>

        {/* Mood Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              ['indicativo', 'Modo Indicativo (10 tiempos)'],
              ['subjuntivo', 'Modo Subjuntivo (4 tiempos)'],
              ['imperativo', 'Modo Imperativo'],
              ['nopersonales', 'Formas no personales'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedMood(id)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                selectedMood === id
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {selectedMood === 'indicativo' && (
          <div className="space-y-6">
            <div>
              <h4 className="font-display text-lg font-bold text-slate-900 mb-3">
                5 Tiempos Simples · {model.infinitive.toUpperCase()} ({model.conjugationLabel})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {model.indicativo
                  .filter((t) => t.group === 'Simple')
                  .map((tense) => (
                    <div
                      key={tense.name}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{tense.name}</div>
                        <p className="text-xs text-slate-600 mt-0.5">{tense.usage}</p>
                      </div>
                      <dl className="divide-y divide-slate-200/70 text-sm">
                        {tense.forms.map((form, idx) => (
                          <div key={PRONOUN_LABELS[idx]} className="py-1.5 flex justify-between gap-2">
                            <dt className="text-slate-500">{PRONOUN_LABELS[idx]}</dt>
                            <dd className="font-mono font-semibold text-slate-900">{form}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg font-bold text-slate-900 mb-3">
                5 Tiempos Compuestos (HABER + participio «{model.nonPersonal.participio}»)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {model.indicativo
                  .filter((t) => t.group === 'Compuesto')
                  .map((tense) => (
                    <div
                      key={tense.name}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{tense.name}</div>
                        <p className="text-xs text-slate-600 mt-0.5">{tense.usage}</p>
                      </div>
                      <dl className="divide-y divide-slate-200/70 text-sm">
                        {tense.forms.map((form, idx) => (
                          <div key={PRONOUN_LABELS[idx]} className="py-1.5 flex justify-between gap-2">
                            <dt className="text-slate-500">{PRONOUN_LABELS[idx]}</dt>
                            <dd className="font-mono font-semibold text-blue-900">{form}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {selectedMood === 'subjuntivo' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              Truco: antepón <strong>«Ojalá...»</strong> o <strong>«Quizá...»</strong> para comprobar que suena natural en Subjuntivo.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {model.subjuntivo.map((tense) => (
                <div
                  key={tense.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{tense.name}</span>
                    <span className="text-xs font-mono text-slate-500">{tense.group}</span>
                  </div>
                  <p className="text-xs text-slate-600">{tense.usage}</p>
                  <dl className="divide-y divide-slate-200/70 text-sm">
                    {tense.forms.map((form, idx) => (
                      <div key={PRONOUN_LABELS[idx]} className="py-1.5 flex justify-between gap-2">
                        <dt className="text-slate-500">{PRONOUN_LABELS[idx]}</dt>
                        <dd className="font-mono font-semibold text-slate-900 text-right">{form}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-1">
              Nota completa: existen también el Futuro simple (<em>amare / temiere / partiere</em>) y Futuro compuesto (<em>hubiere amado</em>) de subjuntivo, hoy casi limitados a textos legales y refranes.
            </p>
          </div>
        )}

        {selectedMood === 'imperativo' && (
          <div className="space-y-4">
            <p className="text-sm text-slate-600">
              El Imperativo solo se usa en afirmativo para dar órdenes, peticiones o consejos. No tiene 1ª persona singular («yo»). Para dar órdenes en negativo se usa el Presente de Subjuntivo (<em>¡No ames! ¡No temas! ¡No partas!</em>).
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                ['2ª singular', model.imperativo.tu],
                ['2ª plural', model.imperativo.vosotros],
                ['Cortesía sing.', model.imperativo.usted],
                ['Cortesía pl.', model.imperativo.ustedes],
                ['1ª plural', model.imperativo.nosotros],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">{label}</div>
                  <div className="mt-1 font-mono text-base font-bold text-slate-900">{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedMood === 'nopersonales' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
              <div className="font-semibold text-slate-900">Infinitivo</div>
              <p className="text-sm text-slate-600">Nombra la acción; puede actuar como sustantivo.</p>
              <div className="pt-2 space-y-1 text-sm">
                <div>Simple: <strong className="font-mono text-blue-800">{model.nonPersonal.infSimple}</strong></div>
                <div>Compuesto: <strong className="font-mono text-blue-800">{model.nonPersonal.infCompuesto}</strong></div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
              <div className="font-semibold text-slate-900">Gerundio</div>
              <p className="text-sm text-slate-600">Indica acción en curso; suele funcionar como adverbio.</p>
              <div className="pt-2 space-y-1 text-sm">
                <div>Simple: <strong className="font-mono text-blue-800">{model.nonPersonal.gerSimple}</strong></div>
                <div>Compuesto: <strong className="font-mono text-blue-800">{model.nonPersonal.gerCompuesto}</strong></div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-2">
              <div className="font-semibold text-slate-900">Participio</div>
              <p className="text-sm text-slate-600">Forma tiempos compuestos, voz pasiva y funciona como adjetivo.</p>
              <div className="pt-2 text-sm">
                Forma única: <strong className="font-mono text-blue-800">{model.nonPersonal.participio}</strong>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Irregular Verbs Table */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Verbos irregulares imprescindibles en 1º de ESO
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Fíjate en cómo cambian su raíz, sus desinencias o su participio.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Infinitivo</th>
                <th className="py-3 px-4">Presente Ind.</th>
                <th className="py-3 px-4">Pret. Perf. Simple</th>
                <th className="py-3 px-4">Futuro</th>
                <th className="py-3 px-4">Participio</th>
                <th className="py-3 px-4">Clave de examen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {IRREGULAR_VERBS_TABLE.map((row) => (
                <tr key={row.verb} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.verb}</td>
                  <td className="py-3 px-4 font-mono text-xs">{row.present}</td>
                  <td className="py-3 px-4 font-mono text-xs text-blue-800">{row.pastSimple}</td>
                  <td className="py-3 px-4 font-mono text-xs">{row.future}</td>
                  <td className="py-3 px-4 font-mono text-xs font-semibold">{row.participle}</td>
                  <td className="py-3 px-4 text-slate-600">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Official 8-Field Template Banner */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 space-y-3">
        <h3 className="font-display text-lg font-bold">
          Plantilla oficial de análisis verbal (8 campos en orden)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-center font-mono text-xs">
          {[
            '1. Infinitivo',
            '2. Conjugación',
            '3. Persona',
            '4. Número',
            '5. Tiempo',
            '6. Modo',
            '7. Forma',
            '8. Voz',
          ].map((step) => (
            <div key={step} className="rounded-lg bg-slate-800 border border-slate-700 px-2 py-2.5 text-slate-100">
              {step}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Unit3Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Los 5 tipos de sintagmas y su núcleo
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Identifica la palabra jefa (Núcleo) y sabrás inmediatamente de qué sintagma se trata.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-4">Sintagma</th>
                <th className="py-3.5 px-4">Núcleo</th>
                <th className="py-3.5 px-4">Estructura típica</th>
                <th className="py-3.5 px-4">Ejemplos</th>
                <th className="py-3.5 px-4">Funciones habituales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT3_SINTAGMAS_TABLE.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.type}</td>
                  <td className="py-3.5 px-4">{row.nucleus}</td>
                  <td className="py-3.5 px-4 font-mono text-xs">{row.structure}</td>
                  <td className="py-3.5 px-4 text-blue-800">{row.examples}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.roles}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Tabla de preguntas-truco y pruebas definitivas para los complementos
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            La pregunta-truco te da una pista, pero la prueba de sustitución es la que te garantiza el 10.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-4">Complemento</th>
                <th className="py-3.5 px-4">Con qué verbos</th>
                <th className="py-3.5 px-4">Pregunta-truco</th>
                <th className="py-3.5 px-4">Prueba definitiva</th>
                <th className="py-3.5 px-4">Ejemplo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT3_COMPLEMENTS_TABLE.map((row) => (
                <tr key={row.complement} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.complement}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.verbs}</td>
                  <td className="py-3.5 px-4 font-medium text-blue-800">{row.question}</td>
                  <td className="py-3.5 px-4">{row.proof}</td>
                  <td className="py-3.5 px-4 text-slate-600">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Unit4Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Todas las combinaciones: Diptongo, Hiato y Triptongo
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Recuerda: vocales abiertas/fuertes = <strong>a, e, o</strong> · vocales cerradas/débiles = <strong>i, u</strong>.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3.5 px-4">Fenómeno</th>
                <th className="py-3.5 px-4">Fórmula</th>
                <th className="py-3.5 px-4">Combinaciones</th>
                <th className="py-3.5 px-4">Ejemplos separados</th>
                <th className="py-3.5 px-4">Regla de la tilde</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT4_VOCAL_COMBINATIONS.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-semibold text-slate-900">{row.phenomenon}</td>
                  <td className="py-3.5 px-4">{row.formula}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{row.combos}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-blue-800">{row.examples}</td>
                  <td className="py-3.5 px-4">{row.accentRule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-display text-xl font-bold text-slate-900">
          Reglas generales de acentuación
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: 'Agudas',
              pos: 'Tónica: ÚLTIMA sílaba',
              rule: 'Llevan tilde si acaban en vocal, -n o -s.',
              ex: 'ca-mión, so-fá · Sin tilde: re-loj, le-ed',
            },
            {
              title: 'Llanas (graves)',
              pos: 'Tónica: PENÚLTIMA sílaba',
              rule: 'Llevan tilde si NO acaban en vocal, -n ni -s.',
              ex: 'ár-bol, lá-piz · Sin tilde: a-gua, e-xa-men',
            },
            {
              title: 'Esdrújulas',
              pos: 'Tónica: ANTEPENÚLTIMA',
              rule: 'Llevan tilde SIEMPRE sin excepción.',
              ex: 'mú-si-ca, e-xá-me-nes, mur-cié-la-go',
            },
            {
              title: 'Sobreesdrújulas',
              pos: 'Tónica: anterior a antepenúltima',
              rule: 'Llevan tilde SIEMPRE sin excepción.',
              ex: 'dí-ga-me-lo, cóm-pra-se-lo',
            },
          ].map((card) => (
            <div key={card.title} className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
              <div className="font-display text-lg font-bold text-slate-900">{card.title}</div>
              <div className="text-xs font-mono text-blue-700">{card.pos}</div>
              <p className="text-sm text-slate-700 pt-1">{card.rule}</p>
              <p className="text-xs font-mono text-slate-500 pt-1">{card.ex}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Tabla de la tilde diacrítica (los 8 pares de monosílabos)
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Añade también los interrogativos y exclamativos: <strong>qué, quién, cuál, cómo, cuándo, dónde, cuánto</strong> (con tilde en preguntas directas e indirectas).
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Con tilde</th>
                <th className="py-3 px-4">Significado y ejemplo</th>
                <th className="py-3 px-4">Sin tilde</th>
                <th className="py-3 px-4">Significado y ejemplo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT4_DIACRITICA_TABLE.map((row) => (
                <tr key={row.withTilde} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-mono font-bold text-blue-800 text-base">{row.withTilde}</td>
                  <td className="py-3 px-4">{row.withMeaning}</td>
                  <td className="py-3 px-4 font-mono font-bold text-slate-700 text-base">{row.withoutTilde}</td>
                  <td className="py-3 px-4 text-slate-600">{row.withoutMeaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Unit5Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-emerald-200/80 overflow-hidden">
        <div className="p-6 border-b border-emerald-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Las 5 lenguas oficiales de España (y el lugar único del euskera)
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Compara su origen histórico, territorio oficial y cómo cambia la misma palabra en cada lengua.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="bg-emerald-50/70 border-b border-emerald-100 text-xs font-semibold text-emerald-950">
                <th className="py-3.5 px-4">Lengua</th>
                <th className="py-3.5 px-4">Origen</th>
                <th className="py-3.5 px-4">Territorio oficial</th>
                <th className="py-3.5 px-4">Ejemplos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT5_TABLES.spainLanguages.map((row) => (
                <tr key={row.language} className="hover:bg-emerald-50/30">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{row.language}</td>
                  <td className="py-3.5 px-4 font-medium text-emerald-800">{row.origin}</td>
                  <td className="py-3.5 px-4">{row.territory}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-slate-800">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-emerald-200/80 overflow-hidden">
        <div className="p-6 border-b border-emerald-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Tabla de vasquismos cotidianos en el castellano
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">En castellano</th>
                <th className="py-3 px-4">Origen en euskera</th>
                <th className="py-3 px-4">Significado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT5_TABLES.vasquismos.map((row) => (
                <tr key={row.word} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.word}</td>
                  <td className="py-3 px-4 font-mono text-emerald-800">{row.origin}</td>
                  <td className="py-3 px-4">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Unit6Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-sky-200/80 overflow-hidden">
        <div className="p-6 border-b border-sky-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Los 6 elementos de la comunicación
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-sky-50/70 border-b border-sky-100 text-xs font-semibold text-sky-950">
                <th className="py-3.5 px-4">Elemento</th>
                <th className="py-3.5 px-4">Pregunta truco</th>
                <th className="py-3.5 px-4">Ejemplo cotidiano</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT6_TABLES.communicationElements.map((row) => (
                <tr key={row.element} className="hover:bg-sky-50/30">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{row.element}</td>
                  <td className="py-3.5 px-4 text-sky-800 font-medium">{row.question}</td>
                  <td className="py-3.5 px-4">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-sky-200/80 overflow-hidden">
        <div className="p-6 border-b border-sky-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Caja de conectores textuales para sacar un 10 en redacción
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">¿Para qué sirven?</th>
                <th className="py-3 px-4">Conectores estrella</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT6_TABLES.connectors.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.type}</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm text-sky-900">{row.list}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Unit7Tables() {
  return (
    <div className="space-y-8">
      <section className="bg-white rounded-2xl border border-fuchsia-200/80 overflow-hidden">
        <div className="p-6 border-b border-fuchsia-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Cuadro comparativo de los 3 grandes géneros literarios
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[660px]">
            <thead>
              <tr className="bg-fuchsia-50/70 border-b border-fuchsia-100 text-xs font-semibold text-fuchsia-950">
                <th className="py-3.5 px-4">Género</th>
                <th className="py-3.5 px-4">Objetivo</th>
                <th className="py-3.5 px-4">Rasgos clave</th>
                <th className="py-3.5 px-4">Subgéneros</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT7_TABLES.genres.map((row) => (
                <tr key={row.genre} className="hover:bg-fuchsia-50/30">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{row.genre}</td>
                  <td className="py-3.5 px-4">{row.purpose}</td>
                  <td className="py-3.5 px-4">{row.keyElements}</td>
                  <td className="py-3.5 px-4 font-mono text-xs text-fuchsia-800">{row.subgenres}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-fuchsia-200/80 overflow-hidden">
        <div className="p-6 border-b border-fuchsia-100">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Las 7 figuras retóricas imprescindibles de 1º ESO
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Figura retórica</th>
                <th className="py-3 px-4">Truco para reconocerla</th>
                <th className="py-3 px-4">Ejemplo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {UNIT7_TABLES.rhetoricalFigures.map((row) => (
                <tr key={row.figure} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4 font-bold text-slate-900">{row.figure}</td>
                  <td className="py-3 px-4 text-fuchsia-800 font-medium">{row.trick}</td>
                  <td className="py-3 px-4 italic text-slate-800">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
