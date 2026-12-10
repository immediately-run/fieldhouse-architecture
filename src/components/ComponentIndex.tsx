import { components } from '../data/components';
import { TRUST_LABEL, STATUS_LABEL } from '../data/labels';
import type { Trust } from '../data/types';

interface Props {
  onSelect: (id: string) => void;
}

const ORDER: Trust[] = ['human', 'baton', 'host', 'sandbox', 'forge', 'provider'];

function ComponentIndex({ onSelect }: Props) {
  return (
    <div className="index">
      {ORDER.map((t) => (
        <div key={t} className="index-group">
          <h3>
            <i className={`swatch swatch-${t}`} aria-hidden="true" /> {TRUST_LABEL[t]}
          </h3>
          <ul>
            {components
              .filter((c) => c.trust === t)
              .map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => onSelect(c.id)} className={`status-${c.status}`}>
                    <i className="dot" aria-hidden="true" title={STATUS_LABEL[c.status]} />
                    <span>{c.name}</span>
                  </button>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default ComponentIndex;
