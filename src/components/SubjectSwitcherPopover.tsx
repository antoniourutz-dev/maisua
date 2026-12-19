import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, LayoutGrid, X } from 'lucide-react';
import type { SubjectAccent, SubjectAreaId, SubjectId, SubjectLanguage } from '../types/subjects';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';

interface SubjectSwitcherPopoverProps {
  currentSubjectId: SubjectId;
  language: SubjectLanguage;
  onSelectSubject: (id: SubjectId) => void;
}

interface SwitcherStrings {
  triggerPrefix: string;
  panelTitle: string;
  panelSubtitle: string;
  closeLabel: string;
  optativaTag: string;
  areas: Record<SubjectAreaId, string>;
}

const SWITCHER_STRINGS: Record<SubjectLanguage, SwitcherStrings> = {
  castellano: {
    triggerPrefix: 'Cambiar materia',
    panelTitle: 'Las 13 materias de 1º ESO · Euskadi',
    panelSubtitle: 'Agrupadas por área para cambiar sin desplazamientos laterales.',
    closeLabel: 'Cerrar selector de materias',
    optativaTag: 'Optativa',
    areas: {
      lenguas: 'Lenguas (4)',
      ciencias: 'Ciencias y Tecnología (4)',
      sociales: 'Sociales y Ética (2)',
      artes: 'Artes y Deporte (3)',
    },
  },
  euskera: {
    triggerPrefix: 'Aldatu irakasgaia',
    panelTitle: '1. DBHko 13 irakasgaiak · Euskadi',
    panelSubtitle: 'Arloka antolatuta, alboko korritzerik gabe aldatzeko.',
    closeLabel: 'Itxi irakasgai-hautatzailea',
    optativaTag: 'Aukerakoa',
    areas: {
      lenguas: 'Hizkuntzak (4)',
      ciencias: 'Zientziak eta Teknologia (4)',
      sociales: 'Gizarte eta Etika (2)',
      artes: 'Arteak eta Kirola (3)',
    },
  },
  english: {
    triggerPrefix: 'Switch subject',
    panelTitle: 'All 13 Subjects · 1º ESO Euskadi',
    panelSubtitle: 'Grouped by area so you can jump straight to any subject.',
    closeLabel: 'Close subject switcher',
    optativaTag: 'Elective',
    areas: {
      lenguas: 'Languages (4)',
      ciencias: 'Sciences & Tech (4)',
      sociales: 'Social & Ethics (2)',
      artes: 'Arts & Sports (3)',
    },
  },
  francais: {
    triggerPrefix: 'Changer de matière',
    panelTitle: 'Les 13 matières · 1º ESO Euskadi',
    panelSubtitle: 'Classées par domaine pour naviguer sans défilement latéral.',
    closeLabel: 'Fermer le sélecteur de matières',
    optativaTag: 'Option',
    areas: {
      lenguas: 'Langues (4)',
      ciencias: 'Sciences et Tech (4)',
      sociales: 'Sciences sociales et Éthique (2)',
      artes: 'Arts et Sport (3)',
    },
  },
};

const AREA_ORDER: SubjectAreaId[] = ['lenguas', 'ciencias', 'sociales', 'artes'];

const DOT_COLOR: Record<SubjectAccent, string> = {
  violet: 'bg-violet-600',
  indigo: 'bg-indigo-600',
  emerald: 'bg-emerald-600',
  teal: 'bg-teal-600',
  sky: 'bg-sky-600',
  rose: 'bg-rose-600',
  amber: 'bg-amber-500',
};

export function SubjectSwitcherPopover({
  currentSubjectId,
  language,
  onSelectSubject,
}: SubjectSwitcherPopoverProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dismiss = () => {
    dialogRef.current?.close();
    setOpen(false);
    triggerRef.current?.focus();
  };

  const currentMeta =
    ALL_SUBJECTS_CATALOG.find((s) => s.id === currentSubjectId) ?? ALL_SUBJECTS_CATALOG[0];
  const t = SWITCHER_STRINGS[language];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
  }, [open]);


  return (
    <div className="relative">
      <button
        type="button"
        ref={triggerRef}
        aria-label={t.triggerPrefix + ' · ' + currentMeta.shortTitle}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors min-h-[44px] ${
          open
            ? 'bg-violet-700 border-violet-700 text-white shadow-xs'
            : 'bg-white border-violet-200 text-slate-800 hover:bg-violet-50 hover:border-violet-300'
        }`}
      >
        <LayoutGrid className="w-4 h-4 shrink-0" />
        <span className="text-opacity-80">{t.triggerPrefix}</span>
        <span className="hidden sm:inline font-bold truncate max-w-[180px]">
          {currentMeta.shortTitle}
        </span>
        <span
          className={`text-[11px] font-mono ${
            open ? 'text-white/80' : 'text-slate-400'
          }`}
        >
          (13)
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label={t.panelTitle}
          onCancel={(event) => {
            event.preventDefault();
            dismiss();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              const bounds = event.currentTarget.getBoundingClientRect();
              if (event.clientX < bounds.left || event.clientX > bounds.right ||
                  event.clientY < bounds.top || event.clientY > bounds.bottom) dismiss();
            }
          }}
          className="subject-picker rounded-2xl border border-slate-200 bg-white shadow-xl p-4 sm:p-5 space-y-4"
        >
          <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                {t.panelTitle}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.panelSubtitle}</p>
            </div>
            <button
              type="button"
              ref={closeRef}
              onClick={dismiss}
              aria-label={t.closeLabel}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 subject-picker-list overflow-y-auto pr-0.5">
            {AREA_ORDER.map((areaId) => {
              const items = ALL_SUBJECTS_CATALOG.filter((s) => s.area === areaId);
              return (
                <div key={areaId} className="space-y-1.5">
                  <div className="text-[11px] font-mono font-bold text-slate-500 px-1">
                    {t.areas[areaId]}
                  </div>
                  <div className="space-y-1">
                    {items.map((subj) => {
                      const isCurrent = subj.id === currentSubjectId;
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          aria-current={isCurrent ? 'true' : undefined}
                          onClick={() => {
                            if (isCurrent) return dismiss();
                            dialogRef.current?.close();
                            setOpen(false);
                            onSelectSubject(subj.id);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl border transition-colors flex items-center justify-between gap-2 min-h-[44px] ${
                            isCurrent
                              ? 'bg-violet-50 border-violet-300 text-violet-950'
                              : 'bg-slate-50/60 border-transparent hover:bg-slate-100 hover:border-slate-200 text-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 ${DOT_COLOR[subj.accent]}`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-semibold truncate leading-tight">
                                {subj.shortTitle}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {subj.languageLabel}
                                {subj.isOptativa ? ` · ${t.optativaTag}` : ''}
                              </div>
                            </div>
                          </div>
                          {isCurrent && (
                            <Check className="w-4 h-4 text-violet-700 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </dialog>
      )}
    </div>
  );
}
