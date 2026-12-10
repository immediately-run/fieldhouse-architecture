import { useEffect, useRef } from 'react';
import type { Component, Unit } from '../data/types';
import { STATUS_LABEL, TRUST_LABEL } from '../data/labels';
import Icon from './Icon';

interface Props {
  unit: Unit;
  members: Component[];
  onSelectComponent: (id: string) => void;
  onClose: () => void;
}

function UnitPanel({ unit: u, members, onSelectComponent, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <aside className={`detail detail-${u.trust}`} aria-label={`${u.title} overview`}>
      <header className="detail-head">
        <div className="detail-kicker">
          <span className={`pill pill-${u.trust}`}>{TRUST_LABEL[u.trust]}</span>
          <span className="pill owner">
            {members.length} component{members.length === 1 ? '' : 's'}
          </span>
        </div>
        <button ref={closeRef} className="detail-close" type="button" onClick={onClose} aria-label="Close overview">
          ×
        </button>
        <h2>
          <Icon name={u.icon} className="detail-icon" />
          {u.title}
        </h2>
        <p className="detail-tag">{u.subtitle}</p>
      </header>

      <div className="detail-body">
        <p className="detail-summary">{u.blurb}</p>
        <ul className="sec">
          {u.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <h3>Inside</h3>
        <ul className="members">
          {members.map((c) => {
            return (
              <li key={c.id}>
                <button type="button" onClick={() => onSelectComponent(c.id)} className={`status-${c.status}`}>
                  <Icon name={c.icon} className="member-icon" />
                  <span className="member-text">
                    <strong>{c.name}</strong>
                    <span>{c.tag}</span>
                  </span>
                  <i className="dot" aria-hidden="true" title={STATUS_LABEL[c.status]} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

export default UnitPanel;
