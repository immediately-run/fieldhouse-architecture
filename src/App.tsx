// Root component: immediately.run renders the default export of THIS file, so global
// CSS is imported here (not in main.tsx).
import './index.css';
import './App.css';
import { useCallback, useState } from 'react';
import Diagram from './components/Diagram';
import DetailPanel from './components/DetailPanel';
import Legend from './components/Legend';
import ComponentIndex from './components/ComponentIndex';
import PrincipleGrid from './components/PrincipleGrid';
import ThemeSwitch from './components/ThemeSwitch';
import { components } from './data/components';
import { axioms, batonValues, goals, guarantees, outOfScope, practices, stageNote } from './data/principles';

const GH = 'https://github.com/immediately-run';

function App() {
  const [selected, setSelected] = useState<string | null>(null);
  const current = components.find((c) => c.id === selected) ?? null;
  const close = useCallback(() => setSelected(null), []);
  const select = useCallback((id: string) => setSelected((s) => (s === id ? null : id)), []);

  return (
    <div className={`page${current ? ' panel-open' : ''}`}>
      <nav className="top">
        <span className="logo">
          <span className="mark" aria-hidden="true" />
          Fieldhouse <span className="amp">+</span> Baton
        </span>
        <div className="links">
          <a href="#diagram">Diagram</a>
          <a href="#goals">Goals</a>
          <a href="#values">Values</a>
          <a href="#security">Security</a>
        </div>
        <div className="cta">
          <ThemeSwitch />
        </div>
      </nav>

      <header className="hero wrap">
        <p className="eyebrow">Architecture · irfldhv1 reference deployment · December 2026</p>
        <h1>
          A software factory where <span className="grad-text">no single agent is trusted</span>.
        </h1>
        <p className="lede">
          <strong>Fieldhouse</strong> is the building the agent factory runs in: KVM hosts, the Baton runners on
          them, a fresh Firecracker sandbox for every leg, and the host services that hold every credential.{' '}
          <strong>Baton</strong> is the coordinator: the lock and the live record, which checks every move against a
          course no agent can talk its way out of. Select any component for what it does, its security role, the rules
          that govern it and its code on GitHub.
        </p>
      </header>

      <section id="diagram" className="diagram-section">
        <div className="wrap wide">
          <Legend />
        </div>
        <div className="diagram-scroll">
          <Diagram selected={selected} onSelect={select} />
        </div>
        <div className="wrap wide">
          <p className="hint">
            Hover a component to trace and label its paths; select it for details. On a small screen, scroll the diagram
            sideways or use the index below.
          </p>
          <ComponentIndex onSelect={select} />
        </div>
      </section>

      <section id="goals" className="wrap band">
        <h2 className="section-title">Design goals.</h2>
        <p className="section-lede">
          Fieldhouse is a product: the axioms, practices, component slots and specifications for the full development
          and operations lifecycle. irfldhv1, the factory that builds immediately.run, is its first instance.
        </p>
        <PrincipleGrid items={goals} />
      </section>

      <section id="values" className="wrap band">
        <h2 className="section-title">Product values.</h2>
        <div className="two-col">
          <div>
            <h3 className="col-title">Fieldhouse axioms</h3>
            <p className="col-lede">One measure, seven derivations: each removes a way of spending the human minutes Axiom 0 protects.</p>
            <PrincipleGrid items={axioms} variant="compact" />
            <h3 className="col-title spaced">Standing practices</h3>
            <PrincipleGrid items={practices} variant="compact" />
          </div>
          <div>
            <h3 className="col-title">Baton values</h3>
            <p className="col-lede">The decisions that settle every design question. Each is an owner decision; none is reopened by a review.</p>
            <PrincipleGrid items={batonValues} variant="compact" />
          </div>
        </div>
      </section>

      <section id="security" className="wrap band">
        <h2 className="section-title">Security guarantees.</h2>
        <p className="section-lede">
          The trust hierarchy is explicit: sandbox, then KVM host, then humans. Every credential sits at the lowest
          level that may hold it, and Baton holds what no push may decide.
        </p>
        <PrincipleGrid items={guarantees} />
        <div className="callouts">
          <p className="callout">{stageNote}</p>
          <p className="callout muted">{outOfScope}</p>
        </div>
      </section>

      <footer className="wrap foot">
        <p>
          Sources: <a href={`${GH}/fieldhouse/blob/main/spec/FIELDHOUSE_SPEC.md`}>FIELDHOUSE_SPEC</a> and{' '}
          <a href={`${GH}/fieldhouse/blob/main/docs/context/product.mdx`}>What Fieldhouse is</a> (private) ·{' '}
          <a href={`${GH}/baton/tree/main/spec/BATON_SPEC`}>BATON_SPEC</a>,{' '}
          <a href={`${GH}/baton/blob/main/docs/context/values.mdx`}>Baton values</a> and{' '}
          <a href={`${GH}/baton/blob/main/docs/security-model.mdx`}>security model</a>. Where this page and a spec
          differ, the spec wins.
        </p>
        <p>
          <a href={`${GH}/fieldhouse-architecture`}>immediately-run/fieldhouse-architecture</a>
        </p>
      </footer>

      {current && <DetailPanel key={current.id} component={current} onClose={close} />}
    </div>
  );
}

export default App;
