import { useMemo, useState } from 'react';
import { components } from '../data/components';
import { edges } from '../data/edges';
import { CANVAS, zones } from '../data/zones';
import { STATUS_LABEL } from '../data/labels';
import { edgePath } from '../lib/geometry';

interface Props {
  selected: string | null;
  onSelect: (id: string) => void;
}

const byId = new Map(components.map((c) => [c.id, c]));

function Diagram({ selected, onSelect }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const focus = hovered ?? selected;

  const paths = useMemo(
    () =>
      edges.map((e) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) throw new Error(`edge ${e.from} → ${e.to} names an unknown component`);
        return { edge: e, path: edgePath(a, b, e.fromSide, e.toSide) };
      }),
    [],
  );

  const linked = useMemo(() => {
    const set = new Set<string>();
    if (!focus) return set;
    for (const e of edges) {
      if (e.from === focus) set.add(e.to);
      if (e.to === focus) set.add(e.from);
    }
    return set;
  }, [focus]);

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

      {zones.map((z) => (
        <g key={z.id} className={`zone zone-${z.trust} zone-id-${z.id}${z.boundary ? ' boundary' : ''}`}>
          <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={z.boundary ? 22 : 14} />
          {z.boundary ? (
            <text className="zone-title boundary-title" x={z.x + z.w - 16} y={z.y + 22} textAnchor="end">
              {z.title.toUpperCase()} <tspan className="zone-sub">· {z.subtitle}</tspan>
            </text>
          ) : z.h < 240 ? (
            <text className="zone-title" x={z.x + 14} y={z.y + 22}>
              {z.title}
              {z.subtitle && <tspan className="zone-sub"> · {z.subtitle}</tspan>}
            </text>
          ) : (
            <>
              <text className="zone-title" x={z.x + 14} y={z.y + 22}>
                {z.title}
              </text>
              {z.subtitle && (
                <text className="zone-sub" x={z.x + 14} y={z.y + 38}>
                  {z.subtitle}
                </text>
              )}
            </>
          )}
        </g>
      ))}

      <g className="edges">
        {paths.map(({ edge, path }) => {
          const active = focus !== null && (edge.from === focus || edge.to === focus);
          return (
            <g
              key={`${edge.from}-${edge.to}`}
              className={`edge${edge.planned ? ' planned' : ''}${active ? ' active' : ''}`}
            >
              <path d={path.d} className="edge-line" />
              <polygon
                className="edge-head"
                points="0,0 -9,-4.5 -9,4.5"
                transform={`translate(${path.end.x},${path.end.y}) rotate(${path.angle})`}
              />
            </g>
          );
        })}
      </g>

      {components.map((c) => {
        const isSel = selected === c.id;
        const dim = focus !== null && focus !== c.id && !linked.has(c.id);
        return (
          <g
            key={c.id}
            className={`node node-${c.trust} status-${c.status}${isSel ? ' selected' : ''}${dim ? ' dim' : ''}${linked.has(c.id) ? ' linked' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${c.name}: ${c.tag}. ${STATUS_LABEL[c.status]}.`}
            aria-pressed={isSel}
            onClick={() => onSelect(c.id)}
            onKeyDown={(ev) => {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                onSelect(c.id);
              }
            }}
            onMouseEnter={() => setHovered(c.id)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(c.id)}
            onBlur={() => setHovered(null)}
          >
            <rect className="node-box" x={c.x} y={c.y} width={c.w} height={c.h} rx={9} />
            <rect className="node-rail" x={c.x} y={c.y + 10} width={3} height={c.h - 20} rx={1.5} />
            <text className="node-name" x={c.x + 14} y={c.y + c.h / 2 - 3}>
              {c.name}
            </text>
            <text className="node-tag" x={c.x + 14} y={c.y + c.h / 2 + 15}>
              {c.tag}
            </text>
            <circle className="node-status" cx={c.x + c.w - 13} cy={c.y + 13} r={4.5}>
              <title>{STATUS_LABEL[c.status]}</title>
            </circle>
          </g>
        );
      })}
      <g className="edge-labels" aria-hidden="true">
        {paths
          .filter(({ edge }) => edge.label && focus !== null && (edge.from === focus || edge.to === focus))
          .map(({ edge, path }) => (
            <text
              key={`${edge.from}-${edge.to}`}
              className="edge-label"
              x={path.mid.x}
              y={path.mid.y}
              textAnchor="middle"
              dy="4"
            >
              {edge.label}
            </text>
          ))}
      </g>
    </svg>
  );
}

export default Diagram;
