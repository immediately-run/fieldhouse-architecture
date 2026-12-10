import type { Component, Side } from '../data/types';

export interface Point {
  x: number;
  y: number;
}

const NORMAL: Record<Side, Point> = {
  top: { x: 0, y: -1 },
  bottom: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

/** The side of `a` that faces `b`, judged by their centres. */
export function facingSide(a: Component, b: Component): Side {
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  // Weight by box shape so wide boxes prefer top/bottom exits.
  if (Math.abs(dx) / (a.w / 2 + b.w / 2) > Math.abs(dy) / (a.h / 2 + b.h / 2)) {
    return dx > 0 ? 'right' : 'left';
  }
  return dy > 0 ? 'bottom' : 'top';
}

function anchor(c: Component, side: Side): Point {
  switch (side) {
    case 'top':
      return { x: c.x + c.w / 2, y: c.y };
    case 'bottom':
      return { x: c.x + c.w / 2, y: c.y + c.h };
    case 'left':
      return { x: c.x, y: c.y + c.h / 2 };
    case 'right':
      return { x: c.x + c.w, y: c.y + c.h / 2 };
  }
}

export interface EdgePath {
  d: string;
  mid: Point;
  end: Point;
  /** Direction of travel at the end, for the arrowhead. */
  angle: number;
}

/** A cubic Bézier from one box's side to another's, bulging outward from each side. */
export function edgePath(a: Component, b: Component, fromSide?: Side, toSide?: Side): EdgePath {
  const sa = fromSide ?? facingSide(a, b);
  const sb = toSide ?? facingSide(b, a);
  const p0 = anchor(a, sa);
  const p3 = anchor(b, sb);
  const dist = Math.hypot(p3.x - p0.x, p3.y - p0.y);
  // Same-side loops hug their boxes, so they stay inside the zone they start in.
  const pull = sa === sb ? 26 + dist * 0.05 : Math.max(36, Math.min(160, dist * 0.4));
  const na = NORMAL[sa];
  const nb = NORMAL[sb];
  const p1 = { x: p0.x + na.x * pull, y: p0.y + na.y * pull };
  const p2 = { x: p3.x + nb.x * pull, y: p3.y + nb.y * pull };
  const mid = {
    x: 0.125 * p0.x + 0.375 * p1.x + 0.375 * p2.x + 0.125 * p3.x,
    y: 0.125 * p0.y + 0.375 * p1.y + 0.375 * p2.y + 0.125 * p3.y,
  };
  const angle = (Math.atan2(p3.y - p2.y, p3.x - p2.x) * 180) / Math.PI;
  return {
    d: `M${p0.x},${p0.y} C${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`,
    mid,
    end: p3,
    angle,
  };
}
