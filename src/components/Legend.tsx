import { STATUS_LABEL } from '../data/labels';
import type { Status } from '../data/types';

const TRUSTS = [
  ['human', 'People'],
  ['host', 'KVM host'],
  ['sandbox', 'Sandbox'],
  ['baton', 'Baton'],
  ['forge', 'Forge'],
  ['provider', 'Outside'],
] as const;

const STATUSES: Status[] = ['built', 'partial', 'designed', 'external'];

function Legend() {
  return (
    <div className="legend" aria-label="Legend">
      <div className="legend-row">
        {TRUSTS.map(([t, label]) => (
          <span key={t} className="legend-item">
            <i className={`swatch swatch-${t}`} aria-hidden="true" />
            {label}
          </span>
        ))}
      </div>
      <div className="legend-row">
        {STATUSES.map((s) => (
          <span key={s} className={`legend-item status-${s}`}>
            <i className="dot" aria-hidden="true" />
            {STATUS_LABEL[s]}
          </span>
        ))}
        <span className="legend-item">
          <i className="line" aria-hidden="true" /> path
        </span>
        <span className="legend-item">
          <i className="line planned" aria-hidden="true" /> planned path
        </span>
      </div>
    </div>
  );
}

export default Legend;
