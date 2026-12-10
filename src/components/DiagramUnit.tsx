import type { Component, Unit } from '../data/types';
import Icon from './Icon';
import { wrap } from '../lib/text';

interface Props {
  unit: Unit;
  members: Component[];
  /** The unit is open: all its components are drawn. */
  open: boolean;
  /** Some of its components are drawn because they link to the selection. */
  partial: boolean;
  selected: boolean;
  focused: boolean;
  onSelect: (id: string) => void;
  onToggle: (id: string) => void;
  onHover: (id: string | null) => void;
}

function activate(fn: () => void) {
  return {
    onClick: (ev: { stopPropagation: () => void }) => {
      ev.stopPropagation();
      fn();
    },
    onKeyDown: (ev: { key: string; preventDefault: () => void }) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        fn();
      }
    },
  };
}

function DiagramUnit({ unit: u, members, open, partial, selected, focused, onSelect, onToggle, onHover }: Props) {
  const closed = !open && !partial;
  const cls = [
    'unit',
    `unit-${u.trust}`,
    closed ? 'closed' : 'opened',
    selected && 'selected',
    focused && 'focused',
  ]
    .filter(Boolean)
    .join(' ');

  const rect = <rect className="unit-box" x={u.x} y={u.y} width={u.w} height={u.h} rx={14} />;

  if (closed) {
    const cx = u.x + u.w / 2;
    const cy = u.y + u.h / 2;
    const wide = u.h < 150;
    const dots = members.map((m, i) => (
      <circle key={m.id} className={`tile-dot status-${m.status}`} cx={i * 12} cy={0} r={3.6}>
        <title>{`${m.name}: ${m.status}`}</title>
      </circle>
    ));
    const count = `${members.length} component${members.length === 1 ? '' : 's'}`;
    let body;
    if (wide) {
      const blurb = wrap(u.blurb, Math.floor((u.w - 90) / 6.6), 1)[0];
      body = (
        <>
          <Icon name={u.icon} className="tile-icon" x={u.x + 22} y={cy - 16} width={32} height={32} strokeWidth={1.6} aria-hidden="true" />
          <text className="tile-title" x={u.x + 68} y={cy - 6}>
            {u.title}
            <tspan className="tile-count" dx={10}>
              {count} · open
            </tspan>
          </text>
          <text className="tile-blurb" x={u.x + 68} y={cy + 15}>
            {blurb}
          </text>
          <g transform={`translate(${u.x + u.w - 20 - (members.length - 1) * 12},${u.y + 18})`}>{dots}</g>
        </>
      );
    } else {
      const lines = wrap(u.blurb, Math.max(18, Math.floor((u.w - 44) / 7)), 3);
      const stack = 38 + 14 + 22 + 8 + lines.length * 18 + 16 + 14;
      const top = cy - stack / 2;
      const titleY = top + 38 + 14 + 18;
      const blurbY = titleY + 8 + 16;
      const dotsY = blurbY + (lines.length - 1) * 18 + 26;
      body = (
        <>
          <Icon name={u.icon} className="tile-icon" x={cx - 19} y={top} width={38} height={38} strokeWidth={1.5} aria-hidden="true" />
          <text className="tile-title big" x={cx} y={titleY} textAnchor="middle">
            {u.title}
          </text>
          <text className="tile-blurb" x={cx} y={blurbY} textAnchor="middle">
            {lines.map((l, i) => (
              <tspan key={l} x={cx} dy={i === 0 ? 0 : 18}>
                {l}
              </tspan>
            ))}
          </text>
          <g transform={`translate(${cx - ((members.length - 1) * 12) / 2},${dotsY})`}>{dots}</g>
          <text className="tile-count" x={cx} y={dotsY + 22} textAnchor="middle">
            {count} · open
          </text>
        </>
      );
    }
    return (
      <g
        className={cls}
        role="button"
        tabIndex={0}
        aria-label={`${u.title}: ${u.blurb} ${count}. Open.`}
        {...activate(() => onSelect(u.id))}
        onMouseEnter={() => onHover(u.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(u.id)}
        onBlur={() => onHover(null)}
      >
        {rect}
        {body}
      </g>
    );
  }

  const inline = u.h < 240;
  const actionLabel = open ? 'close' : `show all ${members.length}`;
  return (
    <g className={cls}>
      {rect}
      <g
        className="unit-head"
        role="button"
        tabIndex={0}
        aria-label={`${u.title}: details`}
        {...activate(() => onSelect(u.id))}
        onMouseEnter={() => onHover(u.id)}
        onMouseLeave={() => onHover(null)}
      >
        <rect className="unit-head-hit" x={u.x} y={u.y} width={u.w - 110} height={inline ? 34 : 46} />
        <Icon name={u.icon} className="unit-head-icon" x={u.x + 12} y={u.y + 9} width={17} height={17} strokeWidth={2} aria-hidden="true" />
        <text className="unit-title" x={u.x + 35} y={u.y + 23}>
          {u.title}
          {inline && <tspan className="unit-sub"> · {u.subtitle}</tspan>}
        </text>
        {!inline && (
          <text className="unit-sub" x={u.x + 35} y={u.y + 39}>
            {u.subtitle}
          </text>
        )}
      </g>
      <g
        className="unit-action"
        role="button"
        tabIndex={0}
        aria-label={open ? `Close ${u.title}` : `Show all of ${u.title}`}
        {...activate(() => onToggle(u.id))}
      >
        <rect x={u.x + u.w - 12 - actionLabel.length * 7 - 18} y={u.y + 8} width={actionLabel.length * 7 + 18} height={20} rx={10} />
        <text x={u.x + u.w - 12 - (actionLabel.length * 7 + 18) / 2} y={u.y + 22} textAnchor="middle">
          {actionLabel}
        </text>
      </g>
    </g>
  );
}

export default DiagramUnit;
