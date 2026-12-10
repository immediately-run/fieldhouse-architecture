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

export interface Zone {
  id: string;
  title: string;
  subtitle?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  trust: Trust;
  /** Drawn as a dashed boundary rather than a filled area. */
  boundary?: boolean;
}

export interface Component {
  id: string;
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
}

export type Side = 'top' | 'bottom' | 'left' | 'right';
