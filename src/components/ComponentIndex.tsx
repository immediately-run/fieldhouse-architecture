import { components } from '../data/components';
import { units } from '../data/units';
import { STATUS_LABEL } from '../data/labels';
import Icon from './Icon';

interface Props {
  onSelectComponent: (id: string) => void;
  onSelectUnit: (id: string) => void;
}

function ComponentIndex({ onSelectComponent, onSelectUnit }: Props) {
  return (
    <details className="index-wrap">
      <summary>
        <Icon name="ListChecks" className="summary-icon" /> All {components.length} components, by unit
      </summary>
      <div className="index">
        {units.map((u) => (
          <div key={u.id} className="index-group">
            <h3>
              <button type="button" className={`unit-link trust-${u.trust}`} onClick={() => onSelectUnit(u.id)}>
                <Icon name={u.icon} className="index-unit-icon" /> {u.title}
              </button>
            </h3>
            <ul>
              {components
                .filter((c) => c.unit === u.id)
                .map((c) => (
                  <li key={c.id}>
                    <button type="button" onClick={() => onSelectComponent(c.id)} className={`status-${c.status}`}>
                      <Icon name={c.icon} className="index-icon" />
                      <span>{c.name}</span>
                      <i className="dot" aria-hidden="true" title={STATUS_LABEL[c.status]} />
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}

export default ComponentIndex;
