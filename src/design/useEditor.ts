import { useState, useRef, useEffect } from 'react';
import { useCourseWorkshop } from '../components/WorkshopContext';
import { move, type Deck } from '../utils/presentations';
import {
  bounds,
  cloneLayers,
  fitArt,
  frame,
  outer,
  uid,
  type Art,
  type Format,
  type Layer,
} from './model';
import { page, prepare, copyPage, type Design, type Page } from './templates';
import { photo } from './export';

export type Panel =
  | 'Plantillas'
  | 'Texto'
  | 'Elementos'
  | 'Imágenes'
  | 'Dibujo'
  | 'Mis cosas'
  | 'Capas'
  | 'Ajustes'
  | 'Notas'
  | 'Descargar'
  | 'Diseño'
  | 'Ayuda';
type Snapshot = { doc: Design; index: number };
type Change = Partial<Layer> | ((l: Layer) => Partial<Layer>);
export const mobile = () => window.matchMedia('(max-width: 899px), (max-height: 540px)').matches;

export function useEditor(initial: Deck) {
  const { library, updateStudio } = useCourseWorkshop();
  const [snap, setSnapshot] = useState<Snapshot>(() => ({ doc: prepare(initial), index: 0 }));
  const latest = useRef(snap),
    past = useRef<Snapshot[]>([]),
    future = useRef<Snapshot[]>([]);
  const merge = useRef({ key: '', time: 0 });
  const [ids, select] = useState<string[]>([]),
    [editing, edit] = useState(''),
    [multi, setMulti] = useState(false);
  const [panel, show] = useState<Panel | null>(() => (mobile() ? null : 'Plantillas'));
  const [zoom, setZoom] = useState(1),
    [pan, setPan] = useState(false),
    [grid, setGrid] = useState(false),
    [snapTo, setSnap] = useState(true);
  const [ink, setInk] = useState('#176950'),
    [weight, setWeight] = useState(8),
    [draw, setDraw] = useState(false);
  const [info, tell] = useState('');
  const clipboard = useRef<Layer[]>([]);
  const [stage, play] = useState<'ensayo' | 'presentar' | null>(null);
  const { doc, index } = snap,
    current = doc.slides[index],
    { art } = current,
    { layers } = art,
    dim = frame(doc.format);
  const selection = layers.filter((l) => ids.includes(l.id) && !l.hidden);
  const selected = selection.length === 1 ? selection[0] : undefined;
  const unlocked = selection.filter((l) => !l.locked);
  const boundsOf = (sel: Layer[]) => (sel.length === 1 ? sel[0] : bounds(sel.map(outer)));
  function clear() {
    select([]);
    edit('');
    setMulti(false);
  }
  function closeSmall() {
    if (mobile()) show(null);
  }
  function open(p: Panel | null) {
    show(p);
    setPan(false);
    edit('');
    setDraw(p === 'Dibujo');
    if (p === 'Dibujo') select([]);
  }
  function persist(next: Snapshot) {
    const before = latest.current.doc;
    const d = { ...next.doc, updated: Date.now() };
    latest.current = { doc: d, index: next.index };
    setSnapshot(latest.current);
    library.save(d);
    if (before.title !== d.title || before.subject !== d.subject)
      updateStudio((prev) =>
        prev.tasks.some((t) => t.deckId === d.id)
          ? {
              ...prev,
              tasks: prev.tasks.map((t) =>
                t.deckId !== d.id
                  ? t
                  : {
                      ...t,
                      subjectId: d.subject,
                      title: t.title === 'Ensayar · ' + before.title ? 'Ensayar · ' + d.title : t.title,
                    },
              ),
            }
          : prev,
      );
  }
  function change(patch: Partial<Design>, at = index, key = '') {
    const old = latest.current;
    if (!key || key !== merge.current.key || Date.now() - merge.current.time > 900) {
      past.current = [...past.current.slice(-49), old];
    }
    merge.current = { key, time: Date.now() };
    future.current = [];
    persist({ doc: { ...old.doc, ...patch }, index: at });
  }
  function undo(redo = false) {
    const to = redo ? future : past,
      from = redo ? past : future;
    const s = to.current.pop();
    if (!s) return;
    merge.current.key = '';
    from.current.push(latest.current);
    persist(s);
    clear();
  }
  function jump(i: number) {
    const state = { ...latest.current, index: i };
    latest.current = state;
    setSnapshot(state);
    clear();
    merge.current.key = '';
  }
  function updatePage(a: Art, key = '', notes?: string) {
    const slides = [...doc.slides];
    slides[index] = page(a, { ...current, notes: notes ?? current.notes });
    change({ slides }, index, key ? current.id + key : '');
  }
  const setLayers = (items: Layer[], key = '') => updatePage({ ...art, layers: items }, key);
  function patch(ch: Change, key = '', targets = unlocked) {
    const members = new Set(targets.map((l) => l.id));
    setLayers(
      layers.map((l) => (members.has(l.id) ? { ...l, ...(typeof ch === 'function' ? ch(l) : ch) } : l)),
      key ? key + targets.map((l) => l.id).join('-') : '',
    );
  }
  function insert(items: Layer[]) {
    setLayers([...layers, ...items]);
    select(items.map((l) => l.id));
    edit('');
    setDraw(false);
    setPan(false);
    closeSmall();
  }
  function groupIds(l: Layer) {
    return l.group ? layers.filter((x) => x.group === l.group && !x.hidden).map((x) => x.id) : [l.id];
  }
  function pick(l: Layer, add = false) {
    const list = groupIds(l);
    const next = add
      ? ids.includes(l.id)
        ? ids.filter((i) => !list.includes(i))
        : [...ids, ...list]
      : list;
    select(next);
    edit('');
    return next;
  }
  function group(split = false) {
    patch({ group: split ? undefined : uid() });
    setMulti(false);
  }
  function reorder(id: string, to: number) {
    setLayers(
      move(
        layers,
        layers.findIndex((l) => l.id === id),
        to,
      ),
    );
  }
  function stack(front: boolean) {
    const others = layers.filter((l) => !unlocked.includes(l));
    setLayers(front ? [...others, ...unlocked] : [...unlocked, ...others]);
  }
  function align(pos: string) {
    const horizontal = ['left', 'center', 'right'].includes(pos);
    const target = unlocked.length > 1 ? bounds(unlocked.map(outer)) : { ...dim, x: 0, y: 0 };
    const f = ['left', 'top'].includes(pos) ? 0 : ['center', 'middle'].includes(pos) ? 0.5 : 1;
    patch((l) => {
      const b = outer(l);
      return horizontal
        ? { x: l.x + target.x - b.x + (target.w - b.w) * f }
        : { y: l.y + target.y - b.y + (target.h - b.h) * f };
    });
  }
  function distribute(axis: 'x' | 'y') {
    const size = axis === 'x' ? 'w' : 'h';
    const sorted = unlocked.map(outer).sort((a, b) => a[axis] - b[axis]),
      last = sorted.at(-1)!;
    const gap =
      (last[axis] + last[size] - sorted[0][axis] - sorted.reduce((n, b) => n + b[size], 0)) /
      (sorted.length - 1);
    let next = sorted[0][axis];
    const places = sorted.map((b) => {
      const start = next;
      next += gap + b[size];
      return start;
    });
    const order = [...unlocked].sort((a, b) => outer(a)[axis] - outer(b)[axis]);
    patch((l) => ({ [axis]: l[axis] + places[order.indexOf(l)] - outer(l)[axis] }));
  }
  function remove() {
    if (!unlocked.length) return;
    setLayers(layers.filter((l) => !unlocked.includes(l)));
    clear();
  }
  function duplicate() {
    if (selection.length) insert(cloneLayers(selection, 20).map((l) => ({ ...l, locked: false })));
  }
  function addPages(items: Page[]) {
    const slides = [...doc.slides];
    slides.splice(index + 1, 0, ...items);
    change({ slides }, index + 1);
    clear();
    closeSmall();
  }
  function dropPage() {
    if (doc.slides.length < 2) return;
    const slides = doc.slides.filter((_, i) => i !== index);
    change({ slides }, Math.min(index, slides.length - 1));
    clear();
  }
  function movePage(i: number, j: number) {
    change({ slides: move(doc.slides, i, j) }, j);
    clear();
  }
  function format(f: Format) {
    if (f === doc.format) return;
    change({ format: f, slides: doc.slides.map((s) => page(fitArt(s.art, doc.format, f), s)) });
    setZoom(1);
    clear();
  }
  function apply(s: Page, f: Format, replace: boolean) {
    const item = copyPage(s, f, doc.format);
    if (replace) {
      updatePage(item.art);
      clear();
      closeSmall();
    } else addPages([item]);
  }
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  async function upload(file: File, replace = false) {
    const start = latest.current;
    try {
      const { src, ratio } = await photo(file);
      if (!mounted.current) return;
      if (start !== latest.current) {
        tell('La página ha cambiado. Vuelve a elegir la foto.');
        return;
      }
      if (replace && selected?.kind === 'image') {
        patch({ src, ratio, alt: '', zoom: 1, focusX: 50, focusY: 50 });
        return;
      }
      const w = Math.min(dim.w * 0.62, dim.h * 0.72 * ratio),
        h = w / ratio;
      insert([
        {
          id: uid(),
          kind: 'image',
          src,
          ratio,
          fill: '#ffffff',
          x: (dim.w - w) / 2,
          y: (dim.h - h) / 2,
          w,
          h,
          angle: 0,
          opacity: 1,
          fit: 'cover',
          alt: '',
        },
      ]);
    } catch {
      tell('Utiliza una imagen JPG, PNG o WebP de hasta 12 MB.');
    }
  }
  useEffect(() => {
    if (!info) return;
    const t = setTimeout(() => tell(''), 3600);
    return () => clearTimeout(t);
  }, [info]);
  useEffect(() => {
    if (stage) return;
    const field = (e: Event) =>
      (e.target as HTMLElement)?.closest?.('input,textarea,select,[contenteditable]');
    function onPaste(e: ClipboardEvent) {
      if (document.querySelector('dialog[open]') || field(e)) return;
      const file = e.clipboardData?.files[0];
      if (file) {
        e.preventDefault();
        upload(file);
      } else if (clipboard.current.length) {
        e.preventDefault();
        insert(cloneLayers(clipboard.current, 22).map((l) => ({ ...l, locked: false })));
      }
    }
    function key(e: KeyboardEvent) {
      if (document.querySelector('dialog[open]')) return;
      if (field(e)) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
          edit('');
        }
        return;
      }
      const cmd = e.metaKey || e.ctrlKey,
        k = e.key.toLowerCase(),
        step = e.shiftKey ? 10 : 1;
      if (k === 'escape') {
        clear();
        open(null);
      } else if (cmd && k === 'z') undo(e.shiftKey);
      else if (cmd && k === 'y') undo(true);
      else if (cmd && k === 'a') select(layers.filter((l) => !l.hidden && !l.locked).map((l) => l.id));
      else if (cmd && k === 'd') duplicate();
      else if (cmd && (k === 'c' || k === 'x')) {
        clipboard.current = selection;
        if (k === 'x') remove();
      } else if (cmd && k === 's') open('Descargar');
      else if ((k === 'delete' || k === 'backspace') && selection.length) remove();
      else if (cmd && k === 'g' && unlocked.length > 1) group(e.shiftKey);
      else if (
        k === 'enter' &&
        selected?.kind === 'text' &&
        !selected.locked &&
        !(e.target as HTMLElement).closest?.('button')
      )
        edit(selected.id);
      else if (k.startsWith('arrow') && unlocked.length)
        patch(
          (l) => ({
            x: l.x + step * (k === 'arrowright' ? 1 : k === 'arrowleft' ? -1 : 0),
            y: l.y + step * (k === 'arrowdown' ? 1 : k === 'arrowup' ? -1 : 0),
          }),
          'nudge',
        );
      else return;
      e.preventDefault();
    }
    window.addEventListener('keydown', key);
    window.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('paste', onPaste);
    };
  });
  return {
    doc,
    index,
    current,
    art,
    layers,
    selection,
    unlocked,
    selected,
    ids,
    select,
    editing,
    edit,
    multi,
    setMulti,
    stage,
    play,
    panel,
    show,
    open,
    zoom,
    setZoom,
    pan,
    setPan,
    grid,
    setGrid,
    snapTo,
    setSnap,
    ink,
    setInk,
    weight,
    setWeight,
    draw,
    setDraw,
    info,
    tell,
    dim,
    clear,
    change,
    undo,
    canUndo: !!past.current.length,
    canRedo: !!future.current.length,
    jump,
    updatePage,
    setLayers,
    patch,
    insert,
    pick,
    group,
    reorder,
    stack,
    align,
    distribute,
    remove,
    duplicate,
    addPages,
    dropPage,
    movePage,
    format,
    apply,
    upload,
    boundsOf,
    closeSmall,
  };
}
export type Editor = ReturnType<typeof useEditor>;
