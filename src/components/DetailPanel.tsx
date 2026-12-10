import { useEffect, useRef } from 'react';
import type { Component } from '../data/types';
import { STATUS_LABEL, TRUST_LABEL } from '../data/labels';

interface Props {
  component: Component;
  onClose: () => void;
}

function DetailPanel({ component: c, onClose }: Props) {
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
    <aside className={`detail detail-${c.trust}`} aria-label={`${c.name} details`}>
      <header className="detail-head">
        <div className="detail-kicker">
          <span className={`pill pill-${c.trust}`}>{TRUST_LABEL[c.trust]}</span>
          <span className={`pill status status-${c.status}`}>
            <i aria-hidden="true" /> {STATUS_LABEL[c.status]}
          </span>
          <span className="pill owner">{c.owner}</span>
        </div>
        <button ref={closeRef} className="detail-close" type="button" onClick={onClose} aria-label="Close details">
          ×
        </button>
        <h2>{c.name}</h2>
        <p className="detail-tag">{c.tag}</p>
      </header>

      <div className="detail-body">
        <p className="detail-summary">{c.summary}</p>

        <h3>What it does</h3>
        <ul>
          {c.does.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <h3>Security role</h3>
        <ul className="sec">
          {c.security.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        {c.refs.length > 0 && (
          <>
            <h3>Rules & references</h3>
            <div className="refs">
              {c.refs.map((r) => (
                <code key={r}>{r}</code>
              ))}
            </div>
          </>
        )}

        {c.links.length > 0 && (
          <>
            <h3>On GitHub</h3>
            <ul className="links">
              {c.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noreferrer noopener">
                    <span>{l.label}</span>
                    <span className="link-url">{l.url.replace('https://github.com/', '')}</span>
                  </a>
                  {l.private && <span className="private" title="Private repository: opens for organisation members only">private</span>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </aside>
  );
}

export default DetailPanel;
