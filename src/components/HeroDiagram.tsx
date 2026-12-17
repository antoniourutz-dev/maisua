import { useState } from 'react';

export function HeroDiagram() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className="w-full h-full rounded-2xl bg-white border border-violet-200/80 overflow-hidden flex flex-col justify-between shadow-sm"
      aria-label="Ilustración de estudio y los 4 bloques oficiales del currículo de Lengua 1º ESO de Euskadi"
    >
      {/* Custom Editorial Mascot Illustration */}
      <div className="relative w-full aspect-[4/3] bg-violet-50 overflow-hidden">
        {!imgFailed ? (
          <img
            src="/src/assets/images/mascot_study_hero_1797485759954.jpg"
            alt="Búho simpático con gafas redondas estudiando con cuadernos y rotuladores pastel"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-violet-100 via-rose-50 to-amber-50">
            <p className="font-display text-xl font-bold text-violet-900">
              Tu cuaderno visual de Lengua · 1º ESO Euskadi
            </p>
          </div>
        )}
      </div>

      {/* 4 Official Euskadi Curriculum Blocks Preview Strip */}
      <div className="p-4 sm:p-5 bg-white space-y-3 border-t border-violet-100">
        <div className="flex items-center justify-between gap-2 text-xs font-mono text-violet-700">
          <span>7 unidades · 4 bloques Euskadi</span>
          <span>6 juegos · Examen /10</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl bg-emerald-50/75 border border-emerald-200/80 px-3 py-2">
            <div className="font-mono font-semibold text-emerald-800">Bloque 1 · Euskadi</div>
            <div className="text-slate-600 mt-0.5 truncate">Euskera, lenguas y norma</div>
          </div>
          <div className="rounded-xl bg-sky-50/75 border border-sky-200/80 px-3 py-2">
            <div className="font-mono font-semibold text-sky-800">Bloque 2 · Textos</div>
            <div className="text-slate-600 mt-0.5 truncate">Comunicación, 6W y bulos</div>
          </div>
          <div className="rounded-xl bg-fuchsia-50/75 border border-fuchsia-200/80 px-3 py-2">
            <div className="font-mono font-semibold text-fuchsia-800">Bloque 3 · Literatura</div>
            <div className="text-slate-600 mt-0.5 truncate">Géneros, métrica y figuras</div>
          </div>
          <div className="rounded-xl bg-violet-50/75 border border-violet-200/80 px-3 py-2">
            <div className="font-mono font-semibold text-violet-800">Bloque 4 · Lengua</div>
            <div className="text-slate-600 mt-0.5 truncate">Categorías, verbo y sintaxis</div>
          </div>
        </div>
      </div>
    </div>
  );
}
