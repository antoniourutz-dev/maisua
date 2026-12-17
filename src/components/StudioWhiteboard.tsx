import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Circle,
  Download,
  Eraser,
  Highlighter,
  Minus,
  PenTool,
  Redo2,
  Save,
  Square,
  Star,
  Trash2,
  Triangle,
  Undo2,
} from 'lucide-react';
import { ALL_SUBJECTS_CATALOG } from '../data/subjectsCatalog';
import type { SubjectId } from '../types/subjects';
import type { SavedWhiteboardNote, WhiteboardPaper } from '../types/studio';
import type { Stroke, Point, DrawTool } from '../types/studio';
import { get, set } from 'idb-keyval';
import { deck, slide } from '../utils/presentations';
import { useLearning } from './Learning';
import { boardStroke } from '../design/classwork';
import { layer as makeLayer, type Layer } from '../design/model';
import { page } from '../design/templates';
import { Type, Presentation, Maximize2, Minimize2, Shapes } from 'lucide-react';
const draftKey = 'maisua.pizarra.v1';
type Draft = {
  paper: WhiteboardPaper;
  strokes: Stroke[];
  loadedBackdropUrl: string | null;
  boardTitle: string;
  boardSubject: SubjectId;
};

interface StudioWhiteboardProps {
  targetId?: string;
  savedBoards: SavedWhiteboardNote[];
  onSaveBoard: (board: SavedWhiteboardNote) => void;
  onDeleteBoard: (id: string) => void;
}

const PAPER_OPTIONS: { id: WhiteboardPaper; label: string }[] = [
  { id: 'grid', label: 'Cuadrícula' },
  { id: 'blank', label: 'Blanca' },
  { id: 'lined', label: 'Rayas' },
  { id: 'axes', label: 'Ejes X/Y' },
  { id: 'chalkboard', label: 'Pizarra verde' },
];

const INK_COLORS = [
  { hex: '#0f172a', label: 'Negro tinta' },
  { hex: '#ffffff', label: 'Tiza blanca' },
  { hex: '#6d28d9', label: 'Violeta' },
  { hex: '#0284c7', label: 'Azul' },
  { hex: '#059669', label: 'Verde' },
  { hex: '#dc2626', label: 'Rojo' },
  { hex: '#d97706', label: 'Naranja' },
  { hex: '#eab308', label: 'Amarillo flúor' },
];

const CANVAS_W = 1040;
const CANVAS_H = 540;

function drawPaperBackground(ctx: CanvasRenderingContext2D, paper: WhiteboardPaper) {
  ctx.save();
  if (paper === 'chalkboard') {
    ctx.fillStyle = '#143d2c';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = 40; x < CANVAS_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  if (paper === 'grid') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    for (let x = 26; x < CANVAS_W; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 26; y < CANVAS_H; y += 26) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }
  } else if (paper === 'lined') {
    ctx.strokeStyle = '#dbeafe';
    ctx.lineWidth = 1;
    for (let y = 36; y < CANVAS_H; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }
    // Red vertical notebook margin
    ctx.strokeStyle = '#fda4af';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(76, 0);
    ctx.lineTo(76, CANVAS_H);
    ctx.stroke();
  } else if (paper === 'axes') {
    // Light grid
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let x = 20; x < CANVAS_W; x += 30) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CANVAS_H);
      ctx.stroke();
    }
    for (let y = 20; y < CANVAS_H; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CANVAS_W, y);
      ctx.stroke();
    }
    // X and Y axes
    const cx = Math.round(CANVAS_W / 2);
    const cy = Math.round(CANVAS_H / 2);
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(24, cy);
    ctx.lineTo(CANVAS_W - 24, cy);
    ctx.moveTo(cx, 24);
    ctx.lineTo(cx, CANVAS_H - 24);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 14px monospace';
    ctx.fillText('X (+)', CANVAS_W - 60, cy - 10);
    ctx.fillText('Y (+)', cx + 10, 38);
    ctx.fillText('O (0,0)', cx + 8, cy + 18);
  }
  ctx.restore();
}

function drawStrokeOnCtx(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  if (stroke.points.length === 0) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = stroke.width * 4.5;
  } else if (stroke.tool === 'highlighter') {
    ctx.strokeStyle = stroke.color;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = stroke.width * 5;
  } else {
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = stroke.width;
  }

  const pts = stroke.points;
  if (stroke.tool === 'text') {
    const c = pts[pts.length - 1];
    const px = 18 + stroke.width * 3;
    ctx.font = '600 ' + px + 'px sans-serif';
    ctx.fillStyle = stroke.color;
    ctx.fillText(stroke.text ?? '', c.x, Math.max(px, c.y), Math.max(1, CANVAS_W - c.x));
  } else if (stroke.tool === 'stamp-star') {
    const c = pts[pts.length - 1];
    const outerR = 24 + stroke.width * 2;
    const innerR = outerR * 0.45;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const x = c.x + Math.cos(angle) * r;
      const y = c.y + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = stroke.color === '#0f172a' ? '#facc15' : stroke.color;
    ctx.fill();
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  } else if (stroke.tool === 'stamp-check') {
    const c = pts[pts.length - 1];
    const sz = 18 + stroke.width * 1.5;
    ctx.beginPath();
    ctx.arc(c.x, c.y, sz, 0, Math.PI * 2);
    ctx.fillStyle = '#d1fae5';
    ctx.fill();
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(c.x - sz * 0.45, c.y + sz * 0.05);
    ctx.lineTo(c.x - sz * 0.1, c.y + sz * 0.4);
    ctx.lineTo(c.x + sz * 0.48, c.y - sz * 0.35);
    ctx.strokeStyle = '#047857';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (stroke.tool === 'stamp-circle') {
    const c = pts[pts.length - 1];
    const r = 24 + stroke.width * 2;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = Math.max(3, stroke.width);
    ctx.stroke();
  } else if (stroke.tool === 'stamp-triangle') {
    const c = pts[pts.length - 1];
    const r = 28 + stroke.width * 2;
    ctx.beginPath();
    ctx.moveTo(c.x, c.y - r);
    ctx.lineTo(c.x + r * 0.92, c.y + r * 0.72);
    ctx.lineTo(c.x - r * 0.92, c.y + r * 0.72);
    ctx.closePath();
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = Math.max(3, stroke.width);
    ctx.stroke();
  } else if (stroke.tool === 'line' && pts.length >= 2) {
    const start = pts[0];
    const end = pts[pts.length - 1];
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  } else if (stroke.tool === 'rect' && pts.length >= 2) {
    const start = pts[0];
    const end = pts[pts.length - 1];
    ctx.strokeRect(start.x, start.y, end.x - start.x, end.y - start.y);
  } else if (pts.length === 1) {
    ctx.fillStyle = ctx.strokeStyle;
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function StudioWhiteboard({
  savedBoards,
  targetId,
  onSaveBoard,
  onDeleteBoard,
}: StudioWhiteboardProps) {
  useEffect(() => {
    if (targetId) document.getElementById(targetId)?.scrollIntoView({ block: 'center' });
  }, [targetId]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);

  const [expanded, expand] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    function close(ev: KeyboardEvent) {
      if (ev.key === 'Escape') expand(false);
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [expanded]);
  const [paper, setPaper] = useState<WhiteboardPaper>('grid');
  const [tool, setTool] = useState<DrawTool>('pen');
  const [color, setColor] = useState('#0f172a');
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [redoStack, setRedoStack] = useState<Stroke[]>([]);
  const [loadedBackdropUrl, setLoadedBackdropUrl] = useState<string | null>(null);
  const [boardTitle, setBoardTitle] = useState('');
  const [boardSubject, setBoardSubject] = useState<SubjectId>('matematicas');
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const { present } = useLearning();
  const [caption, label] = useState('');
  const [ready, start] = useState(false);
  const [error, warn] = useState(false);
  const [base, setBase] = useState<HTMLImageElement>();
  const [layer] = useState(() => {
    const c = document.createElement('canvas');
    c.width = CANVAS_W;
    c.height = CANVAS_H;
    return c;
  });
  useEffect(() => {
    let current = true;
    get<Draft>(draftKey)
      .then((d) => {
        if (!current || !d) return;
        setBoardTitle(d.boardTitle);
        setBoardSubject(d.boardSubject);
        setPaper(d.paper);
        if (d.paper === 'chalkboard') setColor('#ffffff');
        setLoadedBackdropUrl(d.loadedBackdropUrl);
        setStrokes(d.strokes);
      })
      .catch(() => warn(true))
      .finally(() => start(true));
    return () => {
      current = false;
    };
  }, []);
  useEffect(() => {
    if (ready)
      set(draftKey, { boardTitle, boardSubject, paper, loadedBackdropUrl, strokes }).catch(() =>
        warn(true),
      );
  }, [ready, boardTitle, boardSubject, paper, loadedBackdropUrl, strokes]);
  useEffect(() => {
    setBase(undefined);
    if (!loadedBackdropUrl) return;
    const img = new Image();
    img.onload = () => setBase(img);
    img.src = loadedBackdropUrl;
    return () => {
      img.onload = null;
    };
  }, [loadedBackdropUrl]);
  const renderAll = useCallback(
    (strokeList: Stroke[], preview?: Stroke) => {
      const ctx = canvasRef.current?.getContext('2d');
      if (!ctx) return;
      const ink = layer.getContext('2d')!;
      ink.clearRect(0, 0, CANVAS_W, CANVAS_H);
      for (const s of strokeList) drawStrokeOnCtx(ink, s);
      if (preview) drawStrokeOnCtx(ink, preview);
      drawPaperBackground(ctx, paper);
      if (base) ctx.drawImage(base, 0, 0, CANVAS_W, CANVAS_H);
      ctx.drawImage(layer, 0, 0);
    },
    [base, layer, paper],
  );
  useEffect(() => {
    renderAll(strokes);
  }, [renderAll, strokes, ready]);

  const handlePaperSwitch = (nextPaper: WhiteboardPaper) => {
    setPaper(nextPaper);
    if (nextPaper === 'chalkboard' && color === '#0f172a') {
      setColor('#ffffff');
    } else if (nextPaper !== 'chalkboard' && color === '#ffffff') {
      setColor('#0f172a');
    }
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_W / rect.width;
    const scaleY = CANVAS_H / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary || (tool === 'text' && !caption.trim())) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback for synthetic or non-captured pointer events
    }
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    const newStroke: Stroke = {
      tool,
      text: tool === 'text' ? caption : undefined,
      color,
      width: strokeWidth,
      points: [pt],
    };
    activeStrokeRef.current = newStroke;
    renderAll(strokes, newStroke);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary || !isDrawingRef.current || !activeStrokeRef.current) return;
    const pt = getCanvasPoint(e);
    activeStrokeRef.current.points.push(pt);
    renderAll(strokes, activeStrokeRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary || !isDrawingRef.current || !activeStrokeRef.current) return;
    isDrawingRef.current = false;
    const finishedStroke = activeStrokeRef.current;
    activeStrokeRef.current = null;
    setStrokes((prev) => [...prev, finishedStroke]);
    setRedoStack([]);
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const last = strokes[strokes.length - 1];
    setStrokes((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [last, ...prev]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const [next, ...rest] = redoStack;
    setStrokes((prev) => [...prev, next]);
    setRedoStack(rest);
  };

  const handleClear = () => {
    if (
      (strokes.length || loadedBackdropUrl) &&
      !confirm('¿Limpiar el borrador? Las copias guardadas se conservarán.')
    )
      return;
    setBoardTitle('');
    setStrokes([]);
    setRedoStack([]);
    setLoadedBackdropUrl(null);
  };

  function designBoard() {
    // Freeze only the prefix affected by the last eraser, keeping subsequent strokes editable.
    const last = strokes.map((s) => s.tool).lastIndexOf('eraser');
    renderAll(strokes.slice(0, last + 1));
    const src = canvasRef.current!.toDataURL('image/png');
    renderAll(strokes);
    const title = boardTitle.trim() || 'Mi pizarra';
    const items: Layer[] = [
      makeLayer('image', 80, 67.5, CANVAS_W, CANVAS_H, '#ffffff', { src, alt: title, locked: true }),
    ];
    for (const s of strokes.slice(last + 1)) {
      const item = boardStroke(s, 80, 67.5);
      if (item) items.push(item);
    }
    expand(false);
    present({
      ...deck(title, boardSubject, [page({ background: '#ffffff', layers: items })]),
      format: 'wide',
    });
  }
  const handleSaveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const subjName = ALL_SUBJECTS_CATALOG.find((s) => s.id === boardSubject)?.shortTitle ?? 'Apuntes';
    const note: SavedWhiteboardNote = {
      id: `wb-${Date.now()}`,
      title: boardTitle.trim() || `Pizarra de ${subjName}`,
      subjectId: boardSubject,
      paper,
      dataUrl,
      strokes,
      backdrop: loadedBackdropUrl,
      updatedAt: Date.now(),
    };
    onSaveBoard(note);

    setSaveFeedback(`Copia creada · «${note.title}»`);
    window.setTimeout(() => setSaveFeedback(null), 2600);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `${(boardTitle.trim() || 'pizarra-1eso').toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleLoadSaved = (note: SavedWhiteboardNote) => {
    if (
      (strokes.length || loadedBackdropUrl) &&
      !confirm('¿Sustituir el borrador actual por esta copia?')
    )
      return;
    handlePaperSwitch(note.paper);
    setBoardSubject(note.subjectId);
    setBoardTitle(note.title);
    setStrokes(note.strokes ?? []);
    setRedoStack([]);
    setLoadedBackdropUrl(note.strokes ? (note.backdrop ?? null) : note.dataUrl);
    canvasRef.current?.scrollIntoView({ block: 'center' });
  };

  return (
    <div className="space-y-6">
      {error && <p role="alert">No se pudo guardar el borrador. Descarga el dibujo en PNG.</p>}
      <section className={'sheet space-y-4 drawing' + (expanded ? ' fullBoard' : '')} inert={!ready}>
        <div className="actions boardModes">
          <button onClick={() => expand(!expanded)}>
            {expanded ? <Minimize2 /> : <Maximize2 />}
            {expanded ? 'Salir de pantalla completa' : 'Ampliar pizarra'}
          </button>
          <button disabled={!!loadedBackdropUrl && !base} onClick={designBoard}>
            <Shapes />
            Editar como diseño
          </button>
        </div>
        {/* Top Row: Tools + Paper Templates */}
        <div className="boardTools flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-sky-100">
          {/* Drawing & Quick-Stamp Tools */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Herramientas de dibujo"
          >
            {[
              { id: 'pen' as const, label: 'Bolígrafo', Icon: PenTool },
              { id: 'highlighter' as const, label: 'Subrayador', Icon: Highlighter },
              { id: 'line' as const, label: 'Línea', Icon: Minus },
              { id: 'text' as const, label: 'Texto', Icon: Type },
              { id: 'rect' as const, label: 'Cuadro', Icon: Square },
              { id: 'eraser' as const, label: 'Goma', Icon: Eraser },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                aria-label={label}
                title={label}
                aria-pressed={tool === id}
                type="button"
                onClick={() => {
                  setTool(id);
                  if (id === 'highlighter' && color === '#0f172a') {
                    setColor('#eab308');
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border-2 transition-all min-h-[40px] ${
                  tool === id
                    ? 'bg-sky-600 text-white border-sky-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}

            <div className="w-px h-6 bg-sky-200 mx-0.5 hidden sm:block" aria-hidden="true" />

            {[
              { id: 'stamp-star' as const, label: 'Estrella', Icon: Star },
              { id: 'stamp-check' as const, label: '¡Bien!', Icon: Check },
              { id: 'stamp-circle' as const, label: 'Círculo', Icon: Circle },
              { id: 'stamp-triangle' as const, label: 'Triángulo', Icon: Triangle },
            ].map(({ id, label, Icon }) => (
              <button
                key={id}
                aria-label={label}
                title={label}
                aria-pressed={tool === id}
                type="button"
                onClick={() => {
                  setTool(id);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border-2 transition-all min-h-[40px] ${
                  tool === id
                    ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                    : 'bg-amber-50/80 text-amber-900 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Paper Template Switcher */}
          <div
            className="flex flex-wrap items-center gap-1 bg-sky-100/70 p-1 rounded-xl border border-sky-200/70"
            role="group"
            aria-label="Tipo de hoja"
          >
            {PAPER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                aria-pressed={paper === opt.id}
                type="button"
                onClick={() => handlePaperSwitch(opt.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  paper === opt.id
                    ? 'bg-white text-sky-900 shadow-xs'
                    : 'text-sky-900/70 hover:text-sky-950'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Second Row: Ink Colors, Stroke Thickness, Undo/Redo/Clear */}
        <div className="boardInk flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5" role="group" aria-label="Color de tinta">
              {INK_COLORS.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  aria-label={c.label}
                  title={c.label}
                  onClick={() => setColor(c.hex)}
                  style={{ backgroundColor: c.hex }}
                  className={`w-7 h-7 rounded-full border-2 transition-transform ${
                    color === c.hex
                      ? 'border-violet-600 scale-115 ring-2 ring-violet-200'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                />
              ))}
            </div>

            <div
              className="flex items-center gap-1 border-l border-slate-200 pl-3"
              role="group"
              aria-label="Grosor"
            >
              {[
                { w: 2, label: 'Fino' },
                { w: 4, label: 'Medio' },
                { w: 7, label: 'Grueso' },
              ].map((sz) => (
                <button
                  key={sz.w}
                  type="button"
                  onClick={() => setStrokeWidth(sz.w)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                    strokeWidth === sz.w
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              aria-label="Deshacer trazo"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-700 min-h-[38px]"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Deshacer</span>
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={redoStack.length === 0}
              aria-label="Rehacer trazo"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-700 min-h-[38px]"
            >
              <Redo2 className="w-3.5 h-3.5" />
              <span>Rehacer</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-700 min-h-[38px]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpiar</span>
            </button>
          </div>
        </div>

        {tool === 'text' && (
          <label>
            Escribe una etiqueta y toca la pizarra para colocarla
            <input
              className="field"
              placeholder="Texto del dibujo"
              value={caption}
              maxLength={70}
              onChange={(e) => label(e.target.value)}
            />
          </label>
        )}
        {loadedBackdropUrl && (
          <p className="fine">Este dibujo antiguo es un fondo fijo. Puedes anotar y borrar encima.</p>
        )}
        <div className="boardPaper rounded-2xl overflow-hidden border border-slate-300 bg-white shadow-sm">
          <canvas
            ref={canvasRef}
            aria-label="Pizarra para dibujar con ratón, dedo o lápiz"
            width={CANVAS_W}
            height={CANVAS_H}
            data-testid="whiteboard-canvas"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="w-full h-auto block touch-none cursor-crosshair select-none"
          />
        </div>

        {/* Save & Export Footer */}
        <div className="boardFooter flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
            <input
              type="text"
              value={boardTitle}
              onChange={(e) => setBoardTitle(e.target.value)}
              placeholder="Título de tu pizarra (ej: Problema Pitágoras)"
              aria-label="Título de tu pizarra"
              className="flex-1 min-w-[180px] px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-violet-500"
            />
            <select
              value={boardSubject}
              onChange={(e) => setBoardSubject(e.target.value as SubjectId)}
              aria-label="Asignatura de la pizarra"
              className="px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 focus:outline-none focus:border-violet-500"
            >
              {ALL_SUBJECTS_CATALOG.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!!loadedBackdropUrl && !base}
              onClick={handleSaveSnapshot}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold min-h-[42px]"
            >
              <Save className="w-4 h-4" />
              <span>Guardar pizarra</span>
            </button>
            <button
              type="button"
              disabled={!!loadedBackdropUrl && !base}
              onClick={handleDownloadPng}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold min-h-[42px]"
            >
              <Download className="w-4 h-4" />
              <span>Descargar PNG</span>
            </button>
          </div>
        </div>

        {saveFeedback && (
          <p className="text-xs font-semibold text-emerald-700 animate-pop-in">{saveFeedback}</p>
        )}
      </section>

      {/* Saved Whiteboards Gallery */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-slate-900">
            Mis pizarras guardadas ({savedBoards.length})
          </h3>
          <span className="text-xs text-slate-500">
            Borrador automático · Guarda una copia para añadirla aquí
          </span>
        </div>

        {savedBoards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-500">
            Dibuja operaciones, geometría o esquemas arriba y pulsa <strong>Guardar pizarra</strong> para
            conservar tus notas visuales.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedBoards.map((note) => {
              const subjLabel =
                ALL_SUBJECTS_CATALOG.find((s) => s.id === note.subjectId)?.shortTitle ?? note.subjectId;
              return (
                <article
                  key={note.id}
                  id={note.id}
                  style={targetId === note.id ? { outline: '2px solid var(--green)' } : {}}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                >
                  <img
                    src={note.dataUrl}
                    alt={`Pizarra guardada: ${note.title}`}
                    className="w-full h-36 object-contain border-b border-slate-100"
                  />
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-violet-700">{subjLabel}</div>
                      <div className="font-display font-bold text-sm text-slate-900 truncate">
                        {note.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadSaved(note)}
                        className="px-2.5 py-1.5 rounded-lg bg-violet-50 hover:bg-violet-100 text-xs font-semibold text-violet-800"
                      >
                        Abrir
                      </button>
                      <button
                        type="button"
                        aria-label={`Borrar pizarra ${note.title}`}
                        onClick={() => onDeleteBoard(note.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    className="link"
                    onClick={() =>
                      present(
                        deck(
                          note.title,
                          note.subjectId,
                          [{ ...slide('image', note.title), image: note.dataUrl, alt: note.title }],
                          'board:' + note.id,
                        ),
                      )
                    }
                  >
                    <Presentation />
                    Crear presentación
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
