import { useMemo, useState } from 'react';
import { components } from '../data/components';
import { CANVAS, containers, units } from '../data/units';
import { edgePath } from '../lib/geometry';
import Icon from './Icon';
import { componentById, drawnEdges, neighbours, unitById, visibleComponents } from '../lib/visibility';
import DiagramNode from './DiagramNode';
import DiagramUnit from './DiagramUnit';

interface Props {
  open: ReadonlySet<string>;
  selectedComponent: string | null;
  selectedUnit: string | null;
  onSelectComponent: (id: string) => void;
  onSelectUnit: (id: string) => void;
  onToggleUnit: (id: string) => void;
}

function Diagram({ open, selectedComponent, selectedUnit, onSelectComponent, onSelectUnit, onToggleUnit }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selectedComponent ?? selectedUnit;

  const visible = useMemo(() => visibleComponents(open, selectedComponent), [open, selectedComponent]);
  const drawn = useMemo(
    () => drawnEdges(visible).map((e) => ({ edge: e, path: edgePath(e.from, e.to, e.fromSide, e.toSide, e.labelAt) })),
    [visible],
  );
  // The component in focus and its neighbours; a unit in focus has none.
  const linked = useMemo(() => {
    if (!focus || !components.some((c) => c.id === focus)) return null;
    return neighbours(focus);
  }, [focus]);

  const focusUnit = focus !== null && unitById.has(focus) ? focus : null;
  const isActive = (e: (typeof drawn)[number]['edge']) => {
    if (focus === null) return false;
    if (e.from.id === focus || e.to.id === focus) return true;
    if (focusUnit) return [...e.members].some((m) => componentById.get(m)?.unit === focusUnit);
    return e.members.has(focus);
  };

  return (
    <svg
      className={`diagram${focus ? ' has-focus' : ''}`}
      viewBox={`0 0 ${CANVAS.w} ${CANVAS.h}`}
      role="group"
      aria-label="Fieldhouse and Baton architecture diagram"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" className="grid-line" />
        </pattern>
      </defs>
      <rect width={CANVAS.w} height={CANVAS.h} fill="url(#grid)" />

      {containers.map((z) => {
        return (
          <g key={z.id} className={`container container-${z.id}${z.boundary ? ' boundary' : ''}`}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={z.boundary ? 22 : 14} />
            {z.boundary ? (
              <>
                <Icon name={z.icon} className="container-icon" x={z.x + z.w - 16 - 15} y={z.y + 10} width={15} height={15} aria-hidden="true" />
                <text className="boundary-title" x={z.x + z.w - 38} y={z.y + 22} textAnchor="end">
                  {z.title.toUpperCase()} <tspan className="unit-sub">· {z.subtitle}</tspan>
                </text>
              </>
            ) : (
              <>
                <Icon name={z.icon} className="container-icon" x={z.x + 12} y={z.y + 9} width={17} height={17} strokeWidth={2} aria-hidden="true" />
                <text className="container-title" x={z.x + 35} y={z.y + 23}>
                  {z.title}
                  <tspan className="unit-sub"> · {z.subtitle}</tspan>
                </text>
              </>
            )}
          </g>
        );
      })}

      {units.map((u) => {
        const members = components.filter((c) => c.unit === u.id);
        const isOpen = open.has(u.id);
        return (
          <DiagramUnit
            key={u.id}
            unit={u}
            members={members}
            open={isOpen}
            partial={!isOpen && members.some((c) => visible.has(c.id))}
            selected={selectedUnit === u.id}
            focused={focus === u.id}
            onSelect={onSelectUnit}
            onToggle={onToggleUnit}
            onHover={setHovered}
          />
        );
      })}

      <g className="edges">
        {drawn.map(({ edge, path }) => {
          const active = isActive(edge);
          return (
            <g key={edge.key} className={`edge${edge.planned ? ' planned' : ''}${active ? ' active' : ''}`}>
              <path d={path.d} className="edge-line" />
              <polygon
                className="edge-head"
                points="0,0 -9,-4.5 -9,4.5"
                transform={`translate(${path.end.x},${path.end.y}) rotate(${path.angle})`}
              />
              {edge.both && (
                <polygon
                  className="edge-head"
                  points="0,0 -9,-4.5 -9,4.5"
                  transform={`translate(${path.start.x},${path.start.y}) rotate(${path.startAngle})`}
                />
              )}
            </g>
          );
        })}
      </g>

      {components
        .filter((c) => visible.has(c.id))
        .map((c) => (
          <DiagramNode
            key={c.id}
            c={c}
            selected={selectedComponent === c.id}
            linked={linked?.has(c.id) ?? false}
            dim={linked !== null && focus !== c.id && !linked.has(c.id)}
            revealed={!open.has(c.unit)}
            onSelect={onSelectComponent}
            onHover={setHovered}
          />
        ))}

      <g className="edge-labels" aria-hidden="true">
        {drawn
          // Labels only for a component in focus: a unit's many paths would pile their labels up.
          .filter(({ edge }) => linked !== null && edge.labels.length > 0 && isActive(edge))
          .map(({ edge, path }) => {
            const shown = edge.labels.slice(0, 2).join(' · ');
            const more = edge.labels.length > 2 ? ` +${edge.labels.length - 2}` : '';
            return (
              <text key={edge.key} className="edge-label" x={path.mid.x} y={path.mid.y} textAnchor="middle" dy="4">
                {shown + more}
              </text>
            );
          })}
      </g>
    </svg>
  );
}

export default Diagram;
