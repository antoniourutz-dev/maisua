import { useCourseWorkshop } from '../components/WorkshopContext';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Hand,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FileText,
  FolderOpen,
  Grid2x2,
  Image,
  Layers,
  Maximize2,
  Minus,
  NotebookPen,
  PenTool,
  Play,
  Plus,
  Shapes,
  Trash2,
  Type,
  Undo2,
  Redo2,
  X,
  HelpCircle,
  Expand,
  LayoutTemplate,
} from 'lucide-react';
import type { Deck } from '../utils/presentations';
import { formatTimerSeconds } from '../utils/studioEngine';
import { useEditor, type Editor } from './useEditor';
import { Canvas } from './Canvas';
import { Artwork } from './Artwork';
import { copyPage, page } from './templates';
import { Btn, ContextBar } from './Controls';
import { Tools } from './Panels';
import { clamp } from './model';

function Stage({ ed: e }: { ed: Editor }) {
  const ref = useRef<HTMLDialogElement>(null),
    touch = useRef(0);
  const [n, set] = useState(0),
    [seconds, tick] = useState(0);
  const last = e.doc.slides.length - 1,
    slide = e.doc.slides[n];
  function step(k: number) {
    set((i) => clamp(i + k, 0, last));
  }
  useEffect(() => {
    const el = ref.current!,
      start = Date.now();
    el.showModal();
    const t = setInterval(() => tick(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => {
      clearInterval(t);
      el.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className="designStage"
      aria-label={e.stage === 'ensayo' ? 'Ensayo' : 'Presentación'}
      onCancel={(ev) => {
        ev.preventDefault();
        e.play(null);
      }}
      onKeyDown={(ev) => {
        if (
          ['ArrowRight', 'PageDown'].includes(ev.key) ||
          (ev.key === ' ' && ev.target === ref.current)
        ) {
          ev.preventDefault();
          step(1);
        }
        if (['ArrowLeft', 'PageUp'].includes(ev.key)) {
          ev.preventDefault();
          step(-1);
        }
        if (ev.key === 'Home') set(0);
        if (ev.key === 'End') set(last);
      }}
    >
      <div className="stageShell">
        <div
          key={slide.id}
          className="stageArt"
          data-transition={e.doc.transition}
          onTouchStart={(ev) => (touch.current = ev.touches[0].clientX)}
          onTouchEnd={(ev) => {
            const dx = ev.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <Artwork art={slide.art} {...e.dim} />
        </div>
        {e.stage === 'ensayo' && (
          <aside>
            <b>Ensayo · {formatTimerSeconds(seconds)}</b>
            <p>{slide.notes || 'Explica tu idea con un ejemplo.'}</p>
            {n < last && <small>Después · {e.doc.slides[n + 1].title}</small>}
          </aside>
        )}
        <div className="drow">
          <Btn name="Anterior" run={() => step(-1)} disabled={n === 0}>
            <ChevronLeft />
          </Btn>
          <span aria-live="polite">
            {n + 1} / {last + 1}
          </span>
          <Btn name="Siguiente" run={() => step(1)} disabled={n === last}>
            <ChevronRight />
          </Btn>
          {document.fullscreenEnabled && (
            <Btn
              name="Pantalla completa"
              run={() => {
                if (document.fullscreenElement) document.exitFullscreen();
                else ref.current?.firstElementChild?.requestFullscreen().catch(() => {});
              }}
            >
              <Expand />
            </Btn>
          )}
          <Btn name="Salir" run={() => e.play(null)}>
            <X />
            Salir
          </Btn>
        </div>
      </div>
    </dialog>
  );
}

function Pages({ ed: e }: { ed: Editor }) {
  const i = e.index,
    n = e.doc.slides.length;
  const active = useRef<HTMLButtonElement>(null),
    from = useRef<number | undefined>(undefined);
  useEffect(() => {
    active.current?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  }, [i, n]);
  const add = () => e.addPages([page({ background: e.art.background, layers: [] })]);
  return (
    <section className="pagesBar" aria-label="Páginas del diseño">
      <div className="drow">
        <Btn name="Añadir página" run={add}>
          <Plus />
        </Btn>
        <Btn name="Duplicar página" run={() => e.addPages([copyPage(e.current, e.doc.format)])}>
          <Copy />
        </Btn>
        <Btn name="Eliminar página" run={e.dropPage} disabled={n <= 1}>
          <Trash2 />
        </Btn>
      </div>
      <div className="pageStrip scrollbox">
        {e.doc.slides.map((s, j) => (
          <button
            key={s.id}
            ref={i === j ? active : undefined}
            aria-current={i === j ? 'page' : undefined}
            aria-label={'Página ' + (j + 1)}
            onClick={() => e.jump(j)}
            draggable
            onDragStart={(ev) => {
              from.current = j;
              ev.dataTransfer.setData('text/plain', String(j));
            }}
            onDragEnd={() => (from.current = undefined)}
            onDragOver={(ev) => ev.preventDefault()}
            onDrop={(ev) => {
              ev.preventDefault();
              if (from.current !== undefined) e.movePage(from.current, j);
              from.current = undefined;
            }}
          >
            <Artwork art={s.art} {...e.dim} />
            <span>{j + 1}</span>
          </button>
        ))}
      </div>
      <div className="drow">
        <Btn name="Mover página a la izquierda" disabled={i === 0} run={() => e.movePage(i, i - 1)}>
          <ChevronLeft />
        </Btn>
        <span>
          {i + 1} / {n}
        </span>
        <Btn name="Mover página a la derecha" disabled={i === n - 1} run={() => e.movePage(i, i + 1)}>
          <ChevronRight />
        </Btn>
      </div>
    </section>
  );
}
const tools = [
  ['Plantillas', LayoutTemplate],
  ['Texto', Type],
  ['Elementos', Shapes],
  ['Imágenes', Image],
  ['Dibujo', PenTool],
  ['Mis cosas', FolderOpen],
  ['Capas', Layers],
  ['Diseño', Grid2x2],
] as const;
export function Designer({ initial }: { initial: Deck }) {
  const e = useEditor(initial),
    { library, go } = useCourseWorkshop();
  const back = () => go({ type: 'studio', tab: 'presentaciones' });
  const origin = e.doc.source?.startsWith('project:') ? e.doc.source.slice(8) : null;
  useEffect(() => {
    const el = document.documentElement;
    function fit() {
      const v = window.visualViewport;
      if (v && v.scale === 1) el.style.setProperty('--editor-height', v.height + 'px');
    }
    fit();
    window.visualViewport?.addEventListener('resize', fit);
    return () => {
      window.visualViewport?.removeEventListener('resize', fit);
      el.style.removeProperty('--editor-height');
    };
  }, []);
  return (
    <div className="designer">
      <header className="designTop">
        <Btn name="Volver a mis diseños" run={back}>
          <ArrowLeft />
          <b>Maisua</b>
        </Btn>
        <input
          aria-label="Nombre del diseño"
          placeholder="Sin título"
          value={e.doc.title}
          onChange={(ev) => e.change({ title: ev.target.value }, e.index, 'name')}
        />
        {library.failed ? (
          <button className="retrySave" onClick={library.retry}>
            Error · Reintentar
          </button>
        ) : (
          <span role="status">
            {library.pending ? (
              'Guardando…'
            ) : (
              <>
                <Check />
                Guardado aquí
              </>
            )}
          </span>
        )}
        <Btn name="Deshacer" run={() => e.undo()} disabled={!e.canUndo}>
          <Undo2 />
        </Btn>
        <Btn name="Rehacer" run={() => e.undo(true)} disabled={!e.canRedo}>
          <Redo2 />
        </Btn>
        <div className="dspacer" />
        {origin && (
          <Btn
            name="Volver al proyecto"
            extra="desktop"
            run={() => go({ type: 'projects', id: origin })}
          >
            Proyecto
          </Btn>
        )}
        <Btn name="Ensayar" extra="desktop" run={() => e.play('ensayo')}>
          Ensayar
        </Btn>
        <Btn name="Presentar" run={() => e.play('presentar')}>
          <Play />
          <span>Presentar</span>
        </Btn>
        <Btn
          name="Descargar"
          run={() => e.open(e.panel === 'Descargar' ? null : 'Descargar')}
          extra="light"
        >
          <Download />
          <span>Descargar</span>
        </Btn>
      </header>
      <div className="designBody">
        <nav className="designRail scrollbox" aria-label="Herramientas de diseño">
          {tools.map(([name, Icon]) => (
            <Btn
              key={name}
              name={name}
              active={e.panel === name}
              run={() => e.open(e.panel === name ? null : name)}
            >
              <Icon />
              {name}
            </Btn>
          ))}
        </nav>
        {e.panel && (
          <aside className={e.panel === 'Descargar' ? 'designPanel designPanelDownload' : 'designPanel'} aria-label={e.panel}>
            <div className="panelTitle">
              <h2>{e.panel}</h2>
              <Btn name="Cerrar panel" run={() => e.open(null)}>
                <X />
              </Btn>
            </div>
            <div className="panelContent" key={e.panel}>
              <Tools ed={e} />
            </div>
          </aside>
        )}
        <div className="designDesk">
          <ContextBar ed={e} />
          <Canvas ed={e} />
          <Pages ed={e} />
          <footer className="designBottom scrollbox">
            <Btn
              name="Notas y revisión"
              active={e.panel === 'Notas'}
              run={() => e.open(e.panel === 'Notas' ? null : 'Notas')}
            >
              <NotebookPen />
              Notas
            </Btn>
            <span className="desktop">
              <FileText />
              {e.dim.name} · {e.dim.detail}
            </span>
            <div className="dspacer" />
            <Btn
              name="Mover vista"
              active={e.pan}
              run={() => {
                e.setPan(!e.pan);
                e.setDraw(false);
              }}
            >
              <Hand />
            </Btn>
            <Btn
              name="Alejar"
              disabled={e.zoom <= 0.25}
              run={() => e.setZoom(Math.max(0.25, e.zoom - 0.25))}
            >
              <Minus />
            </Btn>
            <button
              title="Ajustar a la pantalla"
              aria-label="Ajustar"
              onClick={() => {
                e.setZoom(1);
                e.setPan(false);
              }}
            >
              {Math.round(e.zoom * 100)}%<Maximize2 />
            </button>
            <Btn name="Acercar" disabled={e.zoom >= 5} run={() => e.setZoom(Math.min(5, e.zoom + 0.25))}>
              <Plus />
            </Btn>
            <Btn name="Ayuda" run={() => e.open('Ayuda')}>
              <HelpCircle />
            </Btn>
          </footer>
        </div>
      </div>
      {e.info && (
        <div role="alert" className="designToast">
          {e.info}
        </div>
      )}
      {e.stage && <Stage ed={e} />}
      <style>
        {'@media print{@page{size:A4 ' +
          (e.dim.w > e.dim.h ? 'landscape' : 'portrait') +
          ';margin:5mm}}'}
      </style>
      <div className="printedDesign">
        {e.doc.slides.map((s) => (
          <Artwork key={s.id} art={s.art} {...e.dim} />
        ))}
      </div>
    </div>
  );
}
