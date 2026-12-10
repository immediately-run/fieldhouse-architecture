import { components } from '../data/components';
import { edges } from '../data/edges';
import { units } from '../data/units';
import type { Box, Component, Edge, Side, Unit } from '../data/types';

export const componentById = new Map(components.map((c) => [c.id, c]));
export const unitById = new Map(units.map((u) => [u.id, u]));

/** The components linked to `id` by any edge, either direction. */
export function neighbours(id: string): Set<string> {
  const set = new Set<string>();
  for (const e of edges) {
    if (e.from === id) set.add(e.to);
    if (e.to === id) set.add(e.from);
  }
  return set;
}

/**
 * Which components are drawn: every component of an open unit, the selected component,
 * and every component linked to it, wherever it lives.
 */
export function visibleComponents(open: ReadonlySet<string>, selected: string | null): Set<string> {
  const set = new Set<string>();
  for (const c of components) if (open.has(c.unit)) set.add(c.id);
  if (selected) {
    set.add(selected);
    for (const n of neighbours(selected)) set.add(n);
  }
  return set;
}

/** One drawn line: between two components, a component and a closed unit, or two units. */
export interface DrawnEdge {
  key: string;
  from: Box & { id: string };
  to: Box & { id: string };
  labels: string[];
  planned: boolean;
  /** The line carries traffic both ways: arrowheads at both ends. */
  both: boolean;
  fromSide?: Side;
  toSide?: Side;
  labelAt?: number;
  /** The ids of the components at either end, for highlighting. */
  members: Set<string>;
}

function rep(c: Component, visible: Set<string>): (Box & { id: string }) {
  return visible.has(c.id) ? c : (unitById.get(c.unit) as Unit);
}

/**
 * Edges as drawn: an edge whose end is hidden is drawn to that end's unit instead, and
 * parallel edges between the same two boxes merge into one line.
 */
export function drawnEdges(visible: Set<string>): DrawnEdge[] {
  const byKey = new Map<string, DrawnEdge>();
  for (const e of edges as Edge[]) {
    const ca = componentById.get(e.from);
    const cb = componentById.get(e.to);
    if (!ca || !cb) throw new Error(`edge ${e.from} → ${e.to} names an unknown component`);
    const a = rep(ca, visible);
    const b = rep(cb, visible);
    if (a.id === b.id) continue;
    // A component drawn inside its own unit needs no line to that unit.
    if (a.id === cb.unit || b.id === ca.unit) continue;
    const exact = a.id === ca.id && b.id === cb.id;
    const [k1, k2] = [a.id, b.id].sort();
    const key = `${k1}|${k2}`;
    const existing = byKey.get(key);
    if (existing) {
      if (existing.from.id !== a.id) existing.both = true;
      if (e.label && !existing.labels.includes(e.label)) existing.labels.push(e.label);
      existing.planned = existing.planned && !!e.planned;
      existing.members.add(ca.id).add(cb.id);
      continue;
    }
    byKey.set(key, {
      key,
      from: a,
      to: b,
      labels: e.label ? [e.label] : [],
      planned: !!e.planned,
      both: false,
      fromSide: exact ? e.fromSide : undefined,
      toSide: exact ? e.toSide : undefined,
      labelAt: exact ? e.labelAt : undefined,
      members: new Set([ca.id, cb.id]),
    });
  }
  return [...byKey.values()];
}
