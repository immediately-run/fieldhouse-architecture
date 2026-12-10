import type { Principle } from '../data/principles';
import Icon from './Icon';

interface Props {
  items: Principle[];
  variant?: 'cards' | 'compact';
}

function PrincipleGrid({ items, variant = 'cards' }: Props) {
  return (
    <ol className={`principles ${variant}`}>
      {items.map((p) => (
        <li key={p.id}>
          {p.icon && variant === 'cards' ? (
            <span className="picon">
              <Icon name={p.icon} size={20} strokeWidth={1.8} />
            </span>
          ) : (
            <span className="pid">{p.id}</span>
          )}
          <div>
            <strong>{p.title}</strong> <span>{p.body}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default PrincipleGrid;
