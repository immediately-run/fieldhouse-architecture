// Shared shapes for the diagram's data. Types only: erased at compile time.

/** How far a component is from running. */
export type Status = 'built' | 'partial' | 'designed' | 'external';

/** Axiom 6's trust levels, plus the places outside the factory. */
export type Trust = 'human' | 'host' | 'sandbox' | 'baton' | 'forge' | 'provider';

export interface Link {
  label: string;
  url: string;
  /** The repository is private: the link opens only for its members. */
  private?: boolean;
}

/** A box with a position on the canvas: a unit, a container or a component. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A group of components that opens and closes as one: the diagram's first level. */
export interface Unit extends Box {
  id: string;
  title: string;
  /** One line under the title when the unit is open. */
  subtitle: string;
  /** Two or three short lines shown on the closed tile and in the unit's panel. */
  blurb: string;
  points: string[];
  icon: string;
  trust: Trust;
}

/** A drawn boundary that groups units and never opens (the tailnet, the host). */
export interface Container extends Box {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  trust: Trust;
  boundary?: boolean;
}

export interface Component {
  id: string;
  /** The unit this component belongs to. */
  unit: string;
  icon: string;
  name: string;
  /** One line under the name on the diagram. */
  tag: string;
  x: number;
  y: number;
  w: number;
  h: number;
  trust: Trust;
  status: Status;
  /** Which product the component belongs to. */
  owner: 'Fieldhouse' | 'Baton' | 'GitHub' | 'Third party' | 'People';
  summary: string;
  does: string[];
  security: string[];
  refs: string[];
  links: Link[];
}

export interface Edge {
  from: string;
  to: string;
  label: string;
  /** A path the design has not built yet, or that only a later stage uses. */
  planned?: boolean;
  /** Which side of each box the line leaves and enters by, when the default is wrong. */
  fromSide?: Side;
  toSide?: Side;
  /** Where along the line its label sits, 0 to 1 (default 0.5): to keep two labels apart. */
  labelAt?: number;
}

export type Side = 'top' | 'bottom' | 'left' | 'right';
