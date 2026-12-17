import { useState, type ReactNode } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Italic,
  Underline,
  Lock,
  Unlock,
  Trash2,
  Group,
  Ungroup,
  Copy,
  Layers,
  SlidersHorizontal,
  PenLine,
  CheckSquare,
  ArrowUpToLine,
  ArrowDownToLine,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  AlignStartHorizontal,
  AlignCenterHorizontal,
  AlignEndHorizontal,
  Grid3x3,
  Magnet,
  FlipHorizontal2,
  Upload,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
} from 'lucide-react';
import { clamp, fonts, shapes, series, type Layer } from './model';
import { splitLongText } from './classwork';
import { page } from './templates';
import type { Editor } from './useEditor';
import { typeset } from './Artwork';

export const palette = [
  '#ffffff',
  '#182f35',
  '#096e5d',
  '#86e6bb',
  '#c6eeff',
  '#2766d2',
  '#292153',
  '#a198fa',
  '#e96093',
  '#f95139',
  '#ffce46',
  '#fff2dd',
];
export function Btn({
  name,
  children,
  run,
  active,
  disabled = false,
  extra = '',
}: {
  name: string;
  children: ReactNode;
  run: () => void;
  active?: boolean;
  disabled?: boolean;
  extra?: string;
}) {
  return (
    <button
      type="button"
      className={'dbtn ' + extra}
      title={name}
      aria-label={name}
      aria-pressed={active}
      disabled={disabled}
      onClick={run}
    >
      {children}
    </button>
  );
}
export function Tint({ name, value, set }: { name: string; value: string; set: (c: string) => void }) {
  return (
    <label title={name} className="tint" style={{ background: value }}>
      <input type="color" aria-label={name} value={value} onChange={(ev) => set(ev.target.value)} />
    </label>
  );
}
export function Swatches({
  name,
  value,
  set,
}: {
  name: string;
  value: string;
  set: (c: string) => void;
}) {
  return (
    <>
      <h4>{name}</h4>
      <div className="swatches">
        <Tint name={name} value={value} set={set} />
        {palette.map((c) => (
          <button
            key={c}
            title={c}
            aria-label={name + ' ' + c}
            aria-pressed={c === value}
            style={{ background: c }}
            onClick={() => set(c)}
          />
        ))}
      </div>
    </>
  );
}
export function Range({
  name,
  value,
  min,
  max,
  step = 1,
  set,
}: {
  name: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  set: (n: number) => void;
}) {
  return (
    <label className="range">
      <span>
        {name}
        <b>{Number(value.toFixed(2))}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(ev) => set(Number(ev.target.value))}
      />
    </label>
  );
}
function Measure({
  name,
  value,
  set,
  min = -9999,
  max = 9999,
}: {
  name: string;
  value: number;
  set: (n: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <label className="measure">
      {name}
      <input
        type="number"
        key={Math.round(value)}
        defaultValue={Math.round(value)}
        min={min}
        max={max}
        onKeyDown={(ev) => {
          if (ev.key === 'Enter') ev.currentTarget.blur();
        }}
        onBlur={(ev) => {
          const el = ev.currentTarget;
          const n = el.value ? clamp(+el.value, min, max) : value;
          el.value = String(Math.round(n));
          if (n !== Math.round(value)) set(n);
        }}
      />
    </label>
  );
}
function FontRow({ ed: e, l }: { ed: Editor; l: Layer }) {
  return (
    <>
      <select
        aria-label="Tipografía"
        value={l.font}
        onChange={(ev) => e.patch({ font: ev.target.value as Layer['font'] })}
      >
        {Object.entries(fonts).map(([v, n]) => (
          <option key={v} value={v}>
            {n}
          </option>
        ))}
      </select>
      <Measure name="Tamaño" value={l.size ?? 36} min={5} max={480} set={(size) => e.patch({ size })} />
      <Btn name="Negrita" run={() => e.patch({ bold: !l.bold })} active={!!l.bold}>
        <Bold />
      </Btn>
      <Btn name="Cursiva" run={() => e.patch({ italic: !l.italic })} active={!!l.italic}>
        <Italic />
      </Btn>
      <Btn name="Subrayado" run={() => e.patch({ underline: !l.underline })} active={!!l.underline}>
        <Underline />
      </Btn>
      {(
        [
          ['left', AlignLeft, 'Izquierda'],
          ['center', AlignCenter, 'Centrado'],
          ['right', AlignRight, 'Derecha'],
        ] as const
      ).map(([align, Icon, label]) => (
        <Btn key={label} name={label} active={l.align === align} run={() => e.patch({ align })}>
          <Icon />
        </Btn>
      ))}
    </>
  );
}
export function ContextBar({ ed: e }: { ed: Editor }) {
  const l = e.selected,
    sel = e.selection,
    locked = sel.some((l) => l.locked);
  const grouped = sel.length > 1 && !!sel[0].group && sel.every((l) => l.group === sel[0].group);
  return (
    <div className="contextBar scrollbox">
      {e.draw ? (
        <>
          <Btn name="Terminar dibujo" run={() => e.open(null)} extra="accept">
            Terminar dibujo
          </Btn>
          <Tint name="Tinta" value={e.ink} set={e.setInk} />
          <Range name="Grosor" value={e.weight} min={1} max={64} set={e.setWeight} />
        </>
      ) : (
        <>
          <Btn
            name={sel.length ? 'Editar elemento' : 'Editar página'}
            run={() => e.open(sel.length ? 'Ajustes' : 'Diseño')}
          >
            <SlidersHorizontal />
            {sel.length ? 'Editar' : 'Página'}
          </Btn>
          {sel.length > 0 ? (
            <>
              {!locked && (
                <>
                  {l?.kind === 'text' && (
                    <Btn
                      name="Editar texto"
                      run={() => {
                        e.closeSmall();
                        e.edit(l.id);
                      }}
                    >
                      <PenLine />
                    </Btn>
                  )}
                  {l && l.kind !== 'image' && (
                    <Tint name="Color" value={l.fill} set={(fill) => e.patch({ fill }, 'fill')} />
                  )}
                  {sel.length > 1 && (
                    <Btn name={grouped ? 'Desagrupar' : 'Agrupar'} run={() => e.group(!!grouped)}>
                      {grouped ? <Ungroup /> : <Group />}
                      {grouped ? 'Desagrupar' : 'Agrupar'}
                    </Btn>
                  )}
                  <Btn name="Duplicar" run={e.duplicate}>
                    <Copy />
                  </Btn>
                  <Btn name="Eliminar" run={e.remove}>
                    <Trash2 />
                  </Btn>
                </>
              )}
              <Btn
                name={locked ? 'Desbloquear' : 'Bloquear'}
                run={() => e.patch({ locked: !locked }, '', sel)}
              >
                {locked ? <Unlock /> : <Lock />}
              </Btn>
              {!locked && l?.kind === 'text' && <FontRow ed={e} l={l} />}
            </>
          ) : (
            <>
              <Tint
                name="Fondo"
                value={e.art.background}
                set={(background) => e.updatePage({ ...e.art, background }, 'background')}
              />
              <Btn name="Mostrar cuadrícula" active={e.grid} run={() => e.setGrid(!e.grid)}>
                <Grid3x3 />
                Cuadrícula
              </Btn>
              <Btn name="Guías de ajuste" active={e.snapTo} run={() => e.setSnap(!e.snapTo)}>
                <Magnet />
                Guías
              </Btn>
            </>
          )}
          <Btn name="Selección múltiple" active={e.multi} run={() => e.setMulti(!e.multi)}>
            <CheckSquare />
            Selección múltiple
          </Btn>
          <Btn name="Ver capas" run={() => e.open('Capas')}>
            <Layers />
            Capas
          </Btn>
        </>
      )}
    </div>
  );
}
export function UploadImage({ ed: e, replace = false }: { ed: Editor; replace?: boolean }) {
  return (
    <label className="attach">
      <Upload />
      {replace ? 'Sustituir imagen' : 'Subir imagen'}
      <input
        type="file"
        accept="image/png,image/webp,image/jpeg"
        onChange={(ev) => {
          const f = ev.target.files?.[0];
          if (f) e.upload(f, replace);
          ev.target.value = '';
        }}
      />
    </label>
  );
}
function Data({ l, ed: e }: { l: Layer; ed: Editor }) {
  const data = l.bars!.map((b) => b.name + '; ' + b.value).join('\n');
  const [draft, setDraft] = useState(data);
  const bars = series(draft);
  const valid = bars.length && bars.length === draft.trim().split('\n').length;
  return (
    <>
      <label>
        Tipo de gráfico
        <select value={l.chart} onChange={(ev) => e.patch({ chart: ev.target.value as Layer['chart'] })}>
          <option value="columns">Columnas</option>
          <option value="curve">Línea</option>
          <option value="ring">Anillo</option>
        </select>
      </label>
      <label>
        Datos · una fila por categoría, como «Bilbao; 12»
        <textarea rows={6} value={draft} onChange={(ev) => setDraft(ev.target.value)} />
      </label>
      {valid ? (
        <button className="accept" onClick={() => e.patch({ bars })}>
          Aplicar datos
        </button>
      ) : (
        <p>Escribe hasta diez filas con valores positivos o cero.</p>
      )}
    </>
  );
}
export function Settings({ ed: e }: { ed: Editor }) {
  const l = e.selected;
  if (!e.selection.length) return <p>Selecciona un elemento del lienzo o de la lista de capas.</p>;
  if (e.selection.some((l) => l.locked))
    return (
      <button onClick={() => e.patch({ locked: false }, '', e.selection)}>
        <Unlock /> Desbloquear selección
      </button>
    );
  const common = (key: keyof Layer, value: number, min: number, max: number, name: string, step = 1) => (
    <Range
      name={name}
      value={value}
      min={min}
      max={max}
      step={step}
      set={(n) => e.patch({ [key]: n }, key)}
    />
  );
  return (
    <>
      {l?.kind === 'text' && (
        <>
          <label>
            Texto
            <textarea
              rows={3}
              value={l.text}
              onChange={(ev) => e.patch({ text: ev.target.value }, 'text')}
            />
          </label>
          <div className="drow">
            <FontRow ed={e} l={l} />
          </div>
          {common('leading', l.leading ?? 1.13, 0.9, 2, 'Interlineado', 0.01)}
          {(l.text?.length ?? 0) > 210 && (
            <button
              onClick={() => {
                const parts = splitLongText(l),
                  slides = [...e.doc.slides];
                const [head, ...rest] = parts;
                slides[e.index] = page(
                  { ...e.art, layers: e.layers.map((v) => (v.id === l.id ? head : v)) },
                  e.current,
                );
                slides.splice(
                  e.index + 1,
                  0,
                  ...rest.map((p) =>
                    page({
                      background: e.art.background,
                      layers: [
                        {
                          ...p,
                          x: 0.08 * e.dim.w,
                          y: 0.15 * e.dim.h,
                          w: 0.84 * e.dim.w,
                          h: 0.74 * e.dim.h,
                          angle: 0,
                        },
                      ],
                    }),
                  ),
                );
                e.change({ slides });
                e.closeSmall();
              }}
            >
              Repartir texto en varias páginas
            </button>
          )}
          {typeset(l).size < (l.size ?? 36) - 1 && (
            <p>Texto reducido para que quepa. Agranda el cuadro para usar el tamaño elegido.</p>
          )}
        </>
      )}
      {l?.kind === 'image' && (
        <>
          <UploadImage ed={e} replace />
          <label>
            Descripción de la imagen
            <input value={l.alt ?? ''} onChange={(ev) => e.patch({ alt: ev.target.value }, 'alt')} />
          </label>
          <div className="drow">
            <Btn name="Llenar" active={l.fit !== 'contain'} run={() => e.patch({ fit: 'cover' })}>
              Llenar
            </Btn>
            <Btn
              name="Encajar"
              active={l.fit === 'contain'}
              run={() => e.patch({ fit: 'contain', zoom: 1 })}
            >
              Encajar
            </Btn>
            <Btn name="Reflejar" active={!!l.flip} run={() => e.patch({ flip: !l.flip })}>
              <FlipHorizontal2 />
            </Btn>
          </div>
          {common('zoom', l.zoom ?? 1, 1, 5, 'Recorte', 0.05)}
          {common('focusX', l.focusX ?? 50, 0, 100, 'Encuadre horizontal')}
          {common('focusY', l.focusY ?? 50, 0, 100, 'Encuadre vertical')}
          {common('brightness', l.brightness ?? 1, 0.1, 2, 'Brillo', 0.05)}
          {common('saturation', l.saturation ?? 1, 0, 2, 'Saturación', 0.05)}
        </>
      )}
      {l?.kind === 'chart' && <Data key={l.id + JSON.stringify(l.bars)} ed={e} l={l} />}
      {l?.kind !== 'image' && (
        <Swatches
          name="Color del elemento"
          value={e.selection[0].fill}
          set={(fill) =>
            e.patch(
              { fill },
              'fill',
              e.unlocked.filter((l) => l.kind !== 'image'),
            )
          }
        />
      )}
      {l &&
        ['image', 'rect', 'line'].includes(l.kind) &&
        common('radius', l.radius ?? 0, 0, Math.round(Math.min(l.w, l.h) / 2), 'Esquinas')}
      {l && Object.hasOwn(shapes, l.kind) && (
        <>
          <div className="drow">
            Contorno
            <Tint
              name="Color del borde"
              value={l.stroke ?? '#17283c'}
              set={(stroke) => e.patch({ stroke, weight: l.weight || 3 }, 'stroke')}
            />
          </div>
          <Range
            name="Grosor del borde"
            min={0}
            max={30}
            value={l.weight ?? 0}
            set={(weight) => e.patch({ weight, stroke: l.stroke ?? '#17283c' }, 'stroke')}
          />
        </>
      )}
      {l?.kind === 'pen' && common('weight', l.weight ?? 8, 1, 70, 'Grosor')}
      {common('opacity', e.selection[0].opacity, 0, 1, 'Opacidad', 0.01)}
      <h4>Posición y tamaño</h4>
      {l && (
        <>
          <div className="drow">
            {(['x', 'y', 'w', 'h'] as const).map((k, i) => (
              <Measure
                key={k}
                name={['X', 'Y', 'Ancho', 'Alto'][i]}
                min={i < 2 ? -9999 : 1}
                value={l[k]}
                set={(n) => e.patch({ [k]: n })}
              />
            ))}
          </div>
          {common('angle', l.angle, -360, 360, 'Giro')}
        </>
      )}
      <h4>{l ? 'Alinear con la página' : 'Alinear selección'}</h4>
      <div className="drow">
        {(
          [
            ['left', AlignStartVertical, 'A la izquierda'],
            ['center', AlignCenterVertical, 'Centro horizontal'],
            ['right', AlignEndVertical, 'A la derecha'],
            ['top', AlignStartHorizontal, 'Arriba'],
            ['middle', AlignCenterHorizontal, 'Centro vertical'],
            ['bottom', AlignEndHorizontal, 'Abajo'],
          ] as const
        ).map(([k, Icon, label]) => (
          <Btn key={k} name={label} run={() => e.align(k)}>
            <Icon />
          </Btn>
        ))}
      </div>
      {e.unlocked.length > 2 && (
        <>
          <button onClick={() => e.distribute('x')}>Distribuir horizontalmente</button>
          <button onClick={() => e.distribute('y')}>Distribuir verticalmente</button>
        </>
      )}
      <div className="drow">
        <button onClick={() => e.stack(true)}>
          <ArrowUpToLine />
          Al frente
        </button>
        <button onClick={() => e.stack(false)}>
          <ArrowDownToLine />
          Al fondo
        </button>
      </div>
    </>
  );
}
export function LayerList({ ed: e }: { ed: Editor }) {
  return (
    <>
      <Btn name="Seleccionar varias capas" active={e.multi} run={() => e.setMulti(!e.multi)}>
        <CheckSquare />
        Seleccionar varias
      </Btn>
      {e.layers.length === 0 && (
        <p>Cada elemento que añadas aparecerá aquí. Los de arriba quedan en primer plano.</p>
      )}
      {[...e.layers].reverse().map((l, i) => {
        const j = e.layers.length - i - 1,
          n =
            l.kind === 'text'
              ? l.text
              : l.kind === 'pen'
                ? 'Dibujo'
                : l.kind === 'chart'
                  ? 'Gráfico'
                  : l.kind === 'image'
                    ? l.alt || 'Imagen'
                    : shapes[l.kind];
        return (
          <div key={l.id} className={'layerRow' + (e.ids.includes(l.id) ? ' chosen' : '')}>
            <button
              className="layerName"
              disabled={l.hidden}
              onClick={(ev) => {
                if (l.group && !e.multi && !ev.shiftKey) e.select([l.id]);
                else e.pick(l, e.multi || ev.shiftKey);
              }}
            >
              <i style={{ background: l.fill }} />
              {l.group ? '↳ ' : ''}
              {n || 'Texto'}
            </button>
            <Btn name="Subir capa" run={() => e.reorder(l.id, j + 1)} disabled={i === 0}>
              <ChevronUp />
            </Btn>
            <Btn name="Bajar capa" run={() => e.reorder(l.id, j - 1)} disabled={j === 0}>
              <ChevronDown />
            </Btn>
            <Btn
              name={l.locked ? 'Desbloquear capa' : 'Bloquear capa'}
              run={() => e.patch({ locked: !l.locked }, '', [l])}
            >
              {l.locked ? <Lock /> : <Unlock />}
            </Btn>
            <Btn
              name={l.hidden ? 'Mostrar capa' : 'Ocultar capa'}
              run={() => {
                e.patch({ hidden: !l.hidden }, '', [l]);
                e.clear();
              }}
            >
              {l.hidden ? <EyeOff /> : <Eye />}
            </Btn>
          </div>
        );
      })}
    </>
  );
}
