import type { Component } from '../data/types';
import { STATUS_LABEL } from '../data/labels';
import Icon from './Icon';

interface Props {
  c: Component;
  selected: boolean;
  linked: boolean;
  dim: boolean;
  /** Shown only because it links to the selection; its unit is closed. */
  revealed: boolean;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

function DiagramNode({ c, selected, linked, dim, revealed, onSelect, onHover }: Props) {
  const compact = c.h < 60;
  const cy = c.y + c.h / 2;
  const cls = [
    'node',
    `node-${c.trust}`,
    `status-${c.status}`,
    selected && 'selected',
    linked && 'linked',
    dim && 'dim',
    revealed && 'revealed',
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <g
      className={cls}
      role="button"
      tabIndex={0}
      aria-label={`${c.name}: ${c.tag}. ${STATUS_LABEL[c.status]}.`}
      aria-pressed={selected}
      onClick={(ev) => {
        ev.stopPropagation();
        onSelect(c.id);
      }}
      onKeyDown={(ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          onSelect(c.id);
        }
      }}
      onMouseEnter={() => onHover(c.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(c.id)}
      onBlur={() => onHover(null)}
    >
      <rect className="node-box" x={c.x} y={c.y} width={c.w} height={c.h} rx={9} />
      <rect className="node-rail" x={c.x} y={c.y + 8} width={3} height={c.h - 16} rx={1.5} />
      <Icon name={c.icon} className="node-icon" x={c.x + 13} y={cy - 9} width={18} height={18} strokeWidth={1.9}  />
      <text className="node-name" x={c.x + 40} y={compact ? cy - 2 : cy - 3}>
        {c.name}
      </text>
      <text className="node-tag" x={c.x + 40} y={compact ? cy + 13 : cy + 15}>
        {c.tag}
      </text>
      <circle className="node-status" cx={c.x + c.w - 12} cy={c.y + 12} r={4.5}>
        <title>{STATUS_LABEL[c.status]}</title>
      </circle>
    </g>
  );
}

export default DiagramNode;
