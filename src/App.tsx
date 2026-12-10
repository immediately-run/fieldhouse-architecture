// Root component: immediately.run renders the default export of THIS file, so global
// CSS is imported here (not in main.tsx).
import './index.css';
import './App.css';
import { useCallback, useState } from 'react';
import Diagram from './components/Diagram';
import DetailPanel from './components/DetailPanel';
import UnitPanel from './components/UnitPanel';
import Legend from './components/Legend';
import ComponentIndex from './components/ComponentIndex';
import PrincipleGrid from './components/PrincipleGrid';
import ThemeSwitch from './components/ThemeSwitch';
import Icon from './components/Icon';
import { components } from './data/components';
import { units } from './data/units';
import { axioms, batonValues, goals, guarantees, outOfScope, practices, stageNote } from './data/principles';

const GH = 'https://github.com/immediately-run';

type Selection = { kind: 'unit' | 'component'; id: string } | null;

function App() {
  // Units start closed: the first view is ten labelled units, and detail arrives as the
  // reader asks for it (a unit opens on click; a selection reveals what it links to).
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const [selection, setSelection] = useState<Selection>(null);

  const selectedComponent = selection?.kind === 'component' ? selection.id : null;
  const selectedUnit = selection?.kind === 'unit' ? selection.id : null;
  const component = components.find((c) => c.id === selectedComponent) ?? null;
  const unit = units.find((u) => u.id === selectedUnit) ?? null;

  const close = useCallback(() => setSelection(null), []);
  const selectComponent = useCallback(
    (id: string) => setSelection((s) => (s?.kind === 'component' && s.id === id ? null : { kind: 'component', id })),
    [],
  );
  const selectUnit = useCallback((id: string) => {
    setOpen((o) => new Set(o).add(id));
    setSelection({ kind: 'unit', id });
  }, []);
  const toggleUnit = useCallback((id: string) => {
    setOpen((o) => {
      const next = new Set(o);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const openAll = useCallback(() => setOpen(new Set(units.map((u) => u.id))), []);
  const closeAll = useCallback(() => {
    setOpen(new Set());
    setSelection(null);
  }, []);

  return (
    <div className="page">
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
          course no agent can talk its way out of. Start from the ten units below and open the ones you care about.
        </p>
      </header>

      <section id="diagram" className="diagram-section">
        <div className="wrap wide toolbar">
          <Legend />
          <div className="toolbar-actions">
            <button type="button" className="tbtn" onClick={openAll} disabled={open.size === units.length}>
              <Icon name="Layers" size={15} /> Open all
            </button>
            <button type="button" className="tbtn" onClick={closeAll} disabled={open.size === 0 && !selection}>
              <Icon name="Box" size={15} /> Close all
            </button>
          </div>
        </div>
        <p className="wrap wide hint">
          <Icon name="Target" size={14} /> Select a unit to open it. Select a component to see what it links to, in
          every unit.
        </p>
        <div className="diagram-scroll">
          <Diagram
            open={open}
            selectedComponent={selectedComponent}
            selectedUnit={selectedUnit}
            onSelectComponent={selectComponent}
            onSelectUnit={selectUnit}
            onToggleUnit={toggleUnit}
          />
        </div>
        <div className="wrap wide">
          <ComponentIndex onSelectComponent={selectComponent} onSelectUnit={selectUnit} />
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

      {component && (
        <DetailPanel
          key={component.id}
          component={component}
          onSelectComponent={selectComponent}
          onSelectUnit={selectUnit}
          onClose={close}
        />
      )}
      {unit && (
        <UnitPanel
          key={unit.id}
          unit={unit}
          members={components.filter((c) => c.unit === unit.id)}
          onSelectComponent={selectComponent}
          onClose={close}
        />
      )}
    </div>
  );
}

export default App;
