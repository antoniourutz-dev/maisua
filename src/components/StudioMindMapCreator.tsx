import { useState } from 'react';
import {
  Check,
  Copy,
  GitBranch,
  ListTree,
  Network,
  Plus,
  Trash2,
} from 'lucide-react';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type { CustomMindMap, MindMapBranch } from '../types/studio';
import { exportMindMapAsOutline } from '../utils/studioEngine';
import { playGameSound } from '../utils/soundFx';

interface StudioMindMapCreatorProps {
  mindMaps: CustomMindMap[];
  onSaveMindMap: (map: CustomMindMap) => void;
  onDeleteMindMap: (id: string) => void;
}

const BRANCH_COLORS: {
  id: MindMapBranch['color'];
  cardCls: string;
  stroke: string;
  dotCls: string;
}[] = [
  { id: 'violet', cardCls: 'bg-violet-50 border-violet-300 text-violet-950', stroke: '#8b5cf6', dotCls: 'bg-violet-600' },
  { id: 'emerald', cardCls: 'bg-emerald-50 border-emerald-300 text-emerald-950', stroke: '#10b981', dotCls: 'bg-emerald-600' },
  { id: 'sky', cardCls: 'bg-sky-50 border-sky-300 text-sky-950', stroke: '#0ea5e9', dotCls: 'bg-sky-600' },
  { id: 'amber', cardCls: 'bg-amber-50 border-amber-300 text-amber-950', stroke: '#f59e0b', dotCls: 'bg-amber-500' },
  { id: 'rose', cardCls: 'bg-rose-50 border-rose-300 text-rose-950', stroke: '#f43f5e', dotCls: 'bg-rose-500' },
  { id: 'indigo', cardCls: 'bg-indigo-50 border-indigo-300 text-indigo-950', stroke: '#6366f1', dotCls: 'bg-indigo-600' },
];

function getBranchStyle(color: MindMapBranch['color']) {
  return BRANCH_COLORS.find((c) => c.id === color) ?? BRANCH_COLORS[0];
}

export function StudioMindMapCreator({
  mindMaps,
  onSaveMindMap,
  onDeleteMindMap,
}: StudioMindMapCreatorProps) {
  const [selectedId, setSelectedId] = useState<string>(mindMaps[0]?.id ?? '');
  const [viewMode, setViewMode] = useState<'radial' | 'outline'>('radial');
  const [newBranchTitle, setNewBranchTitle] = useState('');
  const [newBranchColor, setNewBranchColor] = useState<MindMapBranch['color']>('sky');
  const [itemDrafts, setItemDrafts] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const activeMap = mindMaps.find((m) => m.id === selectedId) ?? mindMaps[0];

  const handleCreateNewMap = () => {
    const fresh: CustomMindMap = {
      id: `map-${Date.now()}`,
      title: 'Nuevo esquema de repaso',
      centerTopic: 'TEMA PRINCIPAL',
      subjectId: 'lengua',
      updatedAt: Date.now(),
      branches: [
        {
          id: `b-${Date.now()}-1`,
          title: 'Idea clave 1',
          color: 'violet',
          items: ['Definición breve', 'Ejemplo fácil'],
        },
        {
          id: `b-${Date.now()}-2`,
          title: 'Idea clave 2',
          color: 'emerald',
          items: ['Regla o fórmula'],
        },
      ],
    };
    onSaveMindMap(fresh);
    setSelectedId(fresh.id);
    playGameSound('snap', true);
  };

  const updateActive = (patch: Partial<CustomMindMap>) => {
    if (!activeMap) return;
    onSaveMindMap({ ...activeMap, ...patch, updatedAt: Date.now() });
  };

  const handleAddBranch = () => {
    if (!activeMap || !newBranchTitle.trim()) return;
    const nextBranch: MindMapBranch = {
      id: `br-${Date.now()}`,
      title: newBranchTitle.trim(),
      color: newBranchColor,
      items: [],
    };
    updateActive({ branches: [...activeMap.branches, nextBranch] });
    setNewBranchTitle('');
    playGameSound('snap', true);
  };

  const handleRemoveBranch = (branchId: string) => {
    if (!activeMap) return;
    updateActive({ branches: activeMap.branches.filter((b) => b.id !== branchId) });
  };

  const handleAddSubItem = (branchId: string) => {
    if (!activeMap) return;
    const text = (itemDrafts[branchId] ?? '').trim();
    if (!text) return;
    updateActive({
      branches: activeMap.branches.map((b) =>
        b.id === branchId ? { ...b, items: [...b.items, text] } : b
      ),
    });
    setItemDrafts((prev) => ({ ...prev, [branchId]: '' }));
    playGameSound('snap', true);
  };

  const handleRemoveSubItem = (branchId: string, itemIdx: number) => {
    if (!activeMap) return;
    updateActive({
      branches: activeMap.branches.map((b) =>
        b.id === branchId
          ? { ...b, items: b.items.filter((_, idx) => idx !== itemIdx) }
          : b
      ),
    });
  };

  const handleCopyOutline = async () => {
    if (!activeMap) return;
    try {
      await navigator.clipboard.writeText(exportMindMapAsOutline(activeMap));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!activeMap) {
    return (
      <section className="bg-white rounded-3xl border border-violet-200 p-8 text-center space-y-4">
        <p className="text-slate-600">Aún no tienes esquemas guardados.</p>
        <button
          type="button"
          onClick={handleCreateNewMap}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-violet-700 text-white font-semibold text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Crear mi primer esquema</span>
        </button>
      </section>
    );
  }

  const leftBranches = activeMap.branches.filter((_, i) => i % 2 === 0);
  const rightBranches = activeMap.branches.filter((_, i) => i % 2 === 1);

  return (
    <div className="space-y-6">
      {/* Saved Mind Maps Selector Bar */}
      <section className="bg-white rounded-2xl border border-violet-200/80 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {mindMaps.map((m) => {
            const active = m.id === activeMap.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors min-h-[40px] ${
                  active
                    ? 'bg-violet-700 text-white border-violet-700'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-violet-300'
                }`}
              >
                {m.title}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCreateNewMap}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold min-h-[40px]"
        >
          <Plus className="w-4 h-4" />
          <span>Nuevo esquema</span>
        </button>
      </section>

      {/* Visual Canvas + Editor Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visual Preview Stage (7 cols) */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-violet-200/80 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <div className="text-xs font-mono font-bold text-violet-700">
                {ALL_SUBJECTS_CATALOG.find((s) => s.id === activeMap.subjectId)?.shortTitle ??
                  activeMap.subjectId}
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900">{activeMap.title}</h3>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setViewMode('radial')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    viewMode === 'radial'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>Mapa visual</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('outline')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                    viewMode === 'outline'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ListTree className="w-3.5 h-3.5" />
                  <span>Esquema</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyOutline}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 min-h-[36px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copiado' : 'Copiar texto'}</span>
              </button>
            </div>
          </div>

          {viewMode === 'radial' ? (
            <div
              className="rounded-2xl border-2 border-emerald-200/80 p-5 sm:p-6 space-y-2"
              style={{
                backgroundColor: '#fefce8',
                backgroundImage: 'radial-gradient(#cbd5e1 1.25px, transparent 1.25px)',
                backgroundSize: '20px 20px',
              }}
            >
              {/* Central Hub Cloud Node */}
              <div className="flex justify-center">
                <div className="px-7 py-4 rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 text-white font-display text-lg sm:text-2xl font-bold text-center shadow-md border-4 border-white">
                  {activeMap.centerTopic || 'Tema central'}
                </div>
              </div>

              {/* Colorful Organic SVG Curved Branches Fan */}
              <svg
                viewBox="0 0 400 54"
                className="w-full max-w-md mx-auto h-12 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M 200 2 C 200 30, 80 18, 65 52"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 200 2 C 200 32, 165 26, 155 52"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 200 2 C 200 32, 235 26, 245 52"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 200 2 C 200 30, 320 18, 335 52"
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="65" cy="51" r="4.5" fill="#8b5cf6" />
                <circle cx="155" cy="51" r="4.5" fill="#10b981" />
                <circle cx="245" cy="51" r="4.5" fill="#f59e0b" />
                <circle cx="335" cy="51" r="4.5" fill="#0ea5e9" />
              </svg>

              {/* Balanced Two-Column Radiating Branch Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {[...leftBranches, ...rightBranches].map((branch, idx) => {
                  const st = getBranchStyle(branch.color);
                  return (
                    <div
                      key={branch.id}
                      data-testid="mindmap-branch-card"
                      className={`rounded-2xl border-2 p-4 space-y-2 shadow-xs transition-transform hover:-translate-y-0.5 ${st.cardCls}`}
                    >
                      <div className="flex items-center gap-2 font-display font-bold text-base">
                        <span
                          className={`w-6 h-6 rounded-lg ${st.dotCls} text-white text-xs font-mono font-bold flex items-center justify-center shrink-0`}
                        >
                          {idx + 1}
                        </span>
                        <span>{branch.title}</span>
                      </div>
                      {branch.items.length === 0 ? (
                        <p className="text-xs opacity-75">Añade sub-ideas en el panel editor →</p>
                      ) : (
                        <ul className="space-y-1.5 text-xs sm:text-sm pl-1">
                          {branch.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <GitBranch className="w-3.5 h-3.5 mt-0.5 shrink-0 opacity-70" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl bg-amber-50/50 border-2 border-amber-200/80 p-5 font-mono text-xs sm:text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
              {exportMindMapAsOutline(activeMap)}
            </div>
          )}
        </section>

        {/* Branch & Idea Builder Form (5 cols) */}
        <section className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 space-y-5">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-base font-bold text-slate-900">
              Editor del esquema
            </h4>
            {mindMaps.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  const remaining = mindMaps.filter((m) => m.id !== activeMap.id);
                  onDeleteMindMap(activeMap.id);
                  if (remaining[0]) setSelectedId(remaining[0].id);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Borrar esquema</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="mm-title" className="text-xs font-semibold text-slate-600">
                Título del esquema
              </label>
              <input
                id="mm-title"
                type="text"
                value={activeMap.title}
                onChange={(e) => updateActive({ title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="mm-center" className="text-xs font-semibold text-slate-600">
                  Nodo central
                </label>
                <input
                  id="mm-center"
                  type="text"
                  value={activeMap.centerTopic}
                  onChange={(e) => updateActive({ centerTopic: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:border-violet-500"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="mm-subject" className="text-xs font-semibold text-slate-600">
                  Asignatura
                </label>
                <select
                  id="mm-subject"
                  value={activeMap.subjectId}
                  onChange={(e) => updateActive({ subjectId: e.target.value as SubjectId })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-violet-500"
                >
                  {ALL_SUBJECTS_CATALOG.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Add New Branch */}
          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <label htmlFor="mm-new-branch" className="text-xs font-bold text-slate-700 block">
              Añadir rama principal
            </label>
            <div className="flex gap-2">
              <input
                id="mm-new-branch"
                type="text"
                value={newBranchTitle}
                onChange={(e) => setNewBranchTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddBranch();
                  }
                }}
                placeholder="Ej: 4. Ejemplos de examen"
                className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500"
              />
              <button
                type="button"
                onClick={handleAddBranch}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-bold shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Añadir rama</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              {BRANCH_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Color ${c.id}`}
                  onClick={() => setNewBranchColor(c.id)}
                  className={`w-6 h-6 rounded-full ${c.dotCls} ${
                    newBranchColor === c.id ? 'ring-2 ring-offset-2 ring-slate-900' : 'opacity-65 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Edit Existing Branches & Sub-items */}
          <div className="pt-3 border-t border-slate-100 space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {activeMap.branches.map((branch) => (
              <div
                key={branch.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs sm:text-sm text-slate-900">{branch.title}</span>
                  <button
                    type="button"
                    aria-label={`Eliminar rama ${branch.title}`}
                    onClick={() => handleRemoveBranch(branch.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <ul className="space-y-1">
                  {branch.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center justify-between gap-2 text-xs bg-white rounded-lg border border-slate-200 px-2.5 py-1.5"
                    >
                      <span className="text-slate-700">{item}</span>
                      <button
                        type="button"
                        aria-label={`Quitar punto ${item}`}
                        onClick={() => handleRemoveSubItem(branch.id, idx)}
                        className="text-slate-400 hover:text-rose-600"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>

                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={itemDrafts[branch.id] ?? ''}
                    onChange={(e) =>
                      setItemDrafts((prev) => ({ ...prev, [branch.id]: e.target.value }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSubItem(branch.id);
                      }
                    }}
                    placeholder="Añadir dato o fórmula..."
                    aria-label={`Añadir idea a ${branch.title}`}
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSubItem(branch.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                  >
                    + Idea
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
