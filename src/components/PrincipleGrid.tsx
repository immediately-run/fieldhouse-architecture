import type { Principle } from '../data/principles';

interface Props {
  items: Principle[];
  variant?: 'cards' | 'compact';
}

function PrincipleGrid({ items, variant = 'cards' }: Props) {
  return (
    <ol className={`principles ${variant}`}>
      {items.map((p) => (
        <li key={p.id}>
          <span className="pid">{p.id}</span>
          <div>
            <strong>{p.title}</strong> <span>{p.body}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default PrincipleGrid;
