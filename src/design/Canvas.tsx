import { useLayoutEffect, useRef, useState, type PointerEvent, type CSSProperties } from 'react';
import { RotateCw } from 'lucide-react';
import { Artwork, family, typeset } from './Artwork';
import {
  bounds,
  clamp,
  uid,
  outer,
  remap,
  resize,
  snapAxis,
  type Layer,
  type Point,
  type Box,
} from './model';
import { penLayer } from './classwork';
import type { Editor } from './useEditor';

type Gesture = {
  pid: number;
  mode: string;
  start: Point;
  items: Layer[];
  box?: Box;
  angle: number;
  line?: Point[];
  source?: string;
  result?: Layer[];
  id?: string;
  area?: Box;
};
const axes = (b: Box) => ({ x: [b.x, b.x + b.w / 2, b.x + b.w], y: [b.y, b.y + b.h / 2, b.y + b.h] });
export function Canvas({ ed: e }: { ed: Editor }) {
  const ref = useRef<HTMLDivElement>(null),
    paper = useRef<HTMLDivElement>(null);
  const touches = useRef(new Map<number, Point>());
  const pinch = useRef<{ zoom: number; span: number; anchor: Point; center: Point } | null>(null);
  function fingers() {
    const [a, b] = Array.from(touches.current.values());
    return {
      span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
      center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
    };
  }
  function centerPinch() {
    const p = pinch.current;
    if (!p) return;
    const r = paper.current!.getBoundingClientRect(),
      el = ref.current!;
    el.scrollLeft += r.left + p.anchor.x * r.width - p.center.x;
    el.scrollTop += r.top + p.anchor.y * r.height - p.center.y;
  }
  const drag = useRef<Gesture | null>(null),
    tap = useRef({ id: '', time: 0 });
  const [preview, setPreview] = useState<Layer[] | null>(null);
  const [guide, guides] = useState<Partial<Point>>({}),
    [area, marquee] = useState<Box>();
  const [space, setSpace] = useState({ w: 1, h: 1 });
  const { w, h } = e.dim;
  const inset = space.w < 640 ? 20 : 42;
  const scale = Math.max(0.02, Math.min((space.w - inset * 2) / w, (space.h - inset * 2) / h)) * e.zoom;
  useLayoutEffect(() => {
    const el = ref.current!;
    const measure = () => setSpace({ w: el.clientWidth, h: el.clientHeight });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(() => {
    const el = ref.current!;
    if (pinch.current) {
      centerPinch();
      return;
    }
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [e.zoom, e.index, w, h]);
  const layers = preview ?? e.layers;
  const items = layers.filter((l) => e.ids.includes(l.id) && !l.hidden);
  const box = items.length ? e.boundsOf(items) : null;
  const angle = items.length === 1 ? items[0].angle : 0;
  const style = (b: Box, rotation = 0): CSSProperties => ({
    position: 'absolute',
    left: b.x * scale,
    top: b.y * scale,
    width: b.w * scale,
    height: b.h * scale,
    transform: 'rotate(' + rotation + 'deg)',
  });
  function coords(ev: PointerEvent) {
    const r = paper.current!.getBoundingClientRect();
    return { x: (ev.clientX - r.left) / scale, y: (ev.clientY - r.top) / scale };
  }
  function start(ev: PointerEvent<HTMLDivElement>) {
    if (ev.pointerType === 'touch' && !(ev.target as HTMLElement).closest('textarea')) {
      const points = touches.current;
      points.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (points.size >= 2) {
        ev.currentTarget.setPointerCapture(ev.pointerId);
        if (points.size === 2) {
          const { span, center } = fingers(),
            r = paper.current!.getBoundingClientRect();
          pinch.current = {
            span,
            center,
            zoom: e.zoom,
            anchor: { x: (center.x - r.left) / r.width, y: (center.y - r.top) / r.height },
          };
          drag.current = null;
          setPreview(null);
          guides({});
          marquee(undefined);
        }
        return;
      }
    }
    if (drag.current || ev.button > 1) return;
    const target = ev.target as HTMLElement;
    if (target.closest('textarea')) return;
    const point = coords(ev),
      handle = target.closest<HTMLElement>('[data-handle]')?.dataset.handle;
    const obj = layers.find((l) => l.id === target.closest('[data-layer]')?.getAttribute('data-layer'));
    const hand = e.pan || ev.button === 1;
    if (!hand && !paper.current!.contains(target)) {
      e.clear();
      return;
    }
    ev.preventDefault();
    ref.current!.focus({ preventScroll: true });
    e.edit('');
    const mode = hand ? 'pan' : e.draw ? 'pen' : (handle ?? (obj ? 'move' : 'select'));
    let selection = items;
    if (mode === 'move' && obj) {
      if (ev.shiftKey || e.multi) {
        e.pick(obj, true);
        return;
      }
      if (!e.ids.includes(obj.id)) {
        const ids = e.pick(obj);
        selection = layers.filter((l) => ids.includes(l.id));
      }
      if (e.panel === 'Plantillas' || e.panel === 'Diseño') e.closeSmall();
    }
    if (mode === 'select') e.clear();
    if (mode === 'pen') e.select([]);
    if (selection.some((l) => l.locked) && !['pan', 'select', 'pen'].includes(mode)) return;
    ev.currentTarget.setPointerCapture(ev.pointerId);
    drag.current = {
      pid: ev.pointerId,
      start: point,
      mode,
      items: selection,
      box: selection.length ? e.boundsOf(selection) : undefined,
      angle: selection.length === 1 ? selection[0].angle : 0,
      source: obj?.id,
    };
    if (mode === 'pen') {
      drag.current.line = [point];
      drag.current.id = uid();
    }
  }
  function update(ev: PointerEvent<HTMLDivElement>) {
    if (touches.current.has(ev.pointerId) && ev.pointerType === 'touch') {
      touches.current.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pinch.current && touches.current.size === 2) {
        const { span, center } = fingers();
        pinch.current.center = center;
        const zoom = clamp((pinch.current.zoom * span) / pinch.current.span, 0.25, 5);
        if (zoom === e.zoom) centerPinch();
        else e.setZoom(zoom);
        return;
      }
    }
    const g = drag.current;
    if (!g || ev.pointerId !== g.pid) return;
    const p = coords(ev),
      b = g.box!,
      dx = p.x - g.start.x,
      dy = p.y - g.start.y;
    if (g.mode === 'pan') {
      const el = ref.current!;
      el.scrollLeft -= dx * scale;
      el.scrollTop -= dy * scale;
      return;
    }
    if (Math.hypot(dx, dy) * scale < 2 && !g.result && !g.area) return;
    if (g.mode === 'select') {
      g.area = {
        x: Math.min(g.start.x, p.x),
        y: Math.min(g.start.y, p.y),
        w: Math.abs(dx),
        h: Math.abs(dy),
      };
      marquee(g.area);
      return;
    }
    if (g.mode === 'pen') {
      if (Math.hypot(p.x - g.line!.at(-1)!.x, p.y - g.line!.at(-1)!.y) * scale < 1) return;
      g.line!.push(p);
      g.result = [...e.layers, penLayer(g.line!, e.ink, e.weight, g.id!)];
      setPreview(g.result);
      return;
    }
    let transform: (l: Layer) => Layer;
    if (g.mode === 'move') {
      const a = axes(bounds(g.items.map(outer)));
      const targets = [
        axes({ x: 0, y: 0, w, h }),
        ...e.layers.filter((l) => !g.items.includes(l) && !l.hidden).map((l) => axes(outer(l))),
      ];
      const threshold = e.snapTo && !ev.altKey ? 5 / scale : 0;
      const sx = snapAxis(
        a.x.map((x) => x + dx),
        targets.flatMap((t) => t.x),
        threshold,
      );
      const sy = snapAxis(
        a.y.map((y) => y + dy),
        targets.flatMap((t) => t.y),
        threshold,
      );
      guides({ x: sx.guide, y: sy.guide });
      const x = clamp(b.x + dx + sx.delta, 8 - b.w, w - 8) - b.x,
        y = clamp(b.y + dy + sy.delta, 8 - b.h, h - 8) - b.y;
      transform = (l) => ({ ...l, x: l.x + x, y: l.y + y });
    } else if (g.mode === 'rotate') {
      const theta = (v: Point) => Math.atan2(v.y - b.y - b.h / 2, v.x - b.x - b.w / 2);
      const value = g.angle + ((theta(p) - theta(g.start)) * 180) / Math.PI;
      const step = ev.shiftKey ? 15 : 1;
      transform = (l) => ({ ...l, angle: (Math.round(value / step) * step) % 360 });
    } else {
      const next = resize(
        b,
        g.angle,
        g.mode,
        dx,
        dy,
        g.items.length > 1 || (g.mode.length === 2 && !ev.shiftKey),
      );
      transform = (l) => {
        const item = remap(l, b, next);
        return g.mode.length === 1 ? { ...item, size: l.size } : item;
      };
    }
    g.result = e.layers.map((l) => (g.items.includes(l) ? transform(l) : l));
    setPreview(g.result);
  }
  function end(ev: PointerEvent, cancel = false) {
    touches.current.delete(ev.pointerId);
    if (touches.current.size < 2) pinch.current = null;
    const g = drag.current;
    if (!g || ev.pointerId !== g.pid) return;
    drag.current = null;
    setPreview(null);
    guides({});
    marquee(undefined);
    if (cancel) return;
    if (g.area) {
      const b = g.area;
      const hits = e.layers.filter(
        (l) =>
          !l.hidden &&
          !l.locked &&
          l.x >= b.x &&
          l.x + l.w <= b.x + b.w &&
          l.y >= b.y &&
          l.y + l.h <= b.y + b.h,
      );
      e.select(
        e.layers
          .filter((l) => hits.includes(l) || (l.group && hits.some((o) => o.group === l.group)))
          .map((l) => l.id),
      );
    }
    if (g.result) {
      e.setLayers(g.result);
      return;
    }
    if (g.mode === 'pen') {
      e.setLayers([...e.layers, penLayer([g.start, g.start], e.ink, e.weight)]);
      return;
    }
    if (g.mode === 'move' && g.source) {
      if (
        tap.current.id === g.source &&
        Date.now() - tap.current.time < 450 &&
        g.items.find((l) => l.id === g.source)?.kind === 'text'
      ) {
        e.select([g.source]);
        e.edit(g.source);
        tap.current.time = 0;
      } else tap.current = { id: g.source, time: Date.now() };
    }
  }
  const editing = e.selected?.id === e.editing ? e.selected : undefined;
  const locked = items.some((l) => l.locked);
  const corners =
    items.length === 1
      ? [
          'nw',
          'ne',
          'se',
          'sw',
          ...(box!.w * scale > 76 ? ['n', 's'] : []),
          ...(box!.h * scale > 76 ? ['e', 'w'] : []),
        ]
      : ['nw', 'ne', 'se', 'sw'];
  return (
    <div
      ref={ref}
      className={'artViewport' + (e.pan ? ' panning' : e.draw ? ' drawing' : '')}
      tabIndex={0}
      aria-label="Lienzo de edición"
      onPointerDown={start}
      onPointerMove={update}
      onPointerUp={(ev) => end(ev)}
      onPointerCancel={(ev) => end(ev, true)}
      onLostPointerCapture={(ev) => end(ev, true)}
      onDragOver={(ev) => ev.preventDefault()}
      onDrop={(ev) => {
        ev.preventDefault();
        const f = ev.dataTransfer.files[0];
        if (f) e.upload(f);
      }}
    >
      <div className="mat" style={{ width: w * scale + inset * 2, height: h * scale + inset * 2 }}>
        <div ref={paper} className="artPaper" style={{ width: w * scale, height: h * scale }}>
          <Artwork
            art={preview ? { ...e.art, layers: preview } : e.art}
            w={w}
            h={h}
            edit
            editing={editing?.id}
          />
          {e.grid && (
            <div
              className="artGrid"
              style={{ backgroundSize: 50 * scale + 'px ' + 50 * scale + 'px' }}
            />
          )}
          {guide.x !== undefined && (
            <i className="guide" style={{ left: guide.x * scale, height: '100%', width: 1 }} />
          )}
          {guide.y !== undefined && (
            <i className="guide" style={{ top: guide.y * scale, width: '100%', height: 1 }} />
          )}
          {area && <div className="selection area" style={style(area)} />}
          {items.length > 1 &&
            items.map((l) => <div key={l.id} className="selection member" style={style(l, l.angle)} />)}
          {box && !e.draw && !e.pan && !editing && (
            <div className={'selection' + (locked ? ' locked' : '')} style={style(box, angle)}>
              {!locked &&
                corners.map((pos) => (
                  <span
                    data-handle={pos}
                    key={pos}
                    style={{
                      left: pos.includes('w') ? 0 : pos.includes('e') ? '100%' : '50%',
                      top: pos.includes('n') ? 0 : pos.includes('s') ? '100%' : '50%',
                      cursor: pos + '-resize',
                    }}
                  />
                ))}
              {!locked && items.length === 1 && (
                <span
                  data-handle="rotate"
                  style={{
                    left: '50%',
                    top: box.y + box.h > h - 34 / scale ? ' -28px' : 'calc(100% + 28px)',
                  }}
                >
                  <RotateCw />
                </span>
              )}
            </div>
          )}
          {editing && (
            <textarea
              autoFocus
              aria-label="Editar texto en el lienzo"
              className="directText"
              onFocus={(ev) => ev.target.select()}
              value={editing.text ?? ''}
              onChange={(ev) => e.patch({ text: ev.target.value }, 'text')}
              onBlur={() => e.edit('')}
              style={{
                ...style(editing, editing.angle),
                fontFamily: family(editing),
                fontSize: typeset(editing).size * scale,
                lineHeight: editing.leading ?? 1.13,
                textAlign: editing.align,
                fontWeight: editing.bold ? 700 : 400,
                fontStyle: editing.italic ? 'italic' : 'normal',
                color: editing.fill,
                textDecoration: editing.underline ? 'underline' : 'none',
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
