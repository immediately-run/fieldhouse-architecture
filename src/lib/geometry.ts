import type { Box, Side } from '../data/types';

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
export function facingSide(a: Box, b: Box): Side {
  const dx = b.x + b.w / 2 - (a.x + a.w / 2);
  const dy = b.y + b.h / 2 - (a.y + a.h / 2);
  // Weight by box shape so wide boxes prefer top/bottom exits.
  if (Math.abs(dx) / (a.w / 2 + b.w / 2) > Math.abs(dy) / (a.h / 2 + b.h / 2)) {
    return dx > 0 ? 'right' : 'left';
  }
  return dy > 0 ? 'bottom' : 'top';
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * Where a line leaves a box's side: level with the other box where the two overlap along
 * that side, so a line between a tall box and a short one runs straight across.
 */
function anchor(c: Box, side: Side, toward: Box): Point {
  const inset = Math.min(18, c.w / 4, c.h / 4);
  const ty = clamp(toward.y + toward.h / 2, Math.max(c.y, toward.y), Math.min(c.y + c.h, toward.y + toward.h));
  const tx = clamp(toward.x + toward.w / 2, Math.max(c.x, toward.x), Math.min(c.x + c.w, toward.x + toward.w));
  switch (side) {
    case 'top':
      return { x: clamp(tx, c.x + inset, c.x + c.w - inset), y: c.y };
    case 'bottom':
      return { x: clamp(tx, c.x + inset, c.x + c.w - inset), y: c.y + c.h };
    case 'left':
      return { x: c.x, y: clamp(ty, c.y + inset, c.y + c.h - inset) };
    case 'right':
      return { x: c.x + c.w, y: clamp(ty, c.y + inset, c.y + c.h - inset) };
  }
}

export interface EdgePath {
  d: string;
  mid: Point;
  start: Point;
  end: Point;
  /** Direction of travel at the end, for the arrowhead. */
  angle: number;
  /** Direction pointing out of the start, for a second arrowhead. */
  startAngle: number;
}

/** A cubic Bézier from one box's side to another's, bulging outward from each side. */
export function edgePath(a: Box, b: Box, fromSide?: Side, toSide?: Side, labelAt = 0.5): EdgePath {
  const sa = fromSide ?? facingSide(a, b);
  const sb = toSide ?? facingSide(b, a);
  const p0 = anchor(a, sa, b);
  const p3 = anchor(b, sb, a);
  const dist = Math.hypot(p3.x - p0.x, p3.y - p0.y);
  // Same-side loops hug their boxes, so they stay inside the zone they start in.
  const pull = sa === sb ? 26 + dist * 0.05 : Math.max(36, Math.min(160, dist * 0.4));
  const na = NORMAL[sa];
  const nb = NORMAL[sb];
  const p1 = { x: p0.x + na.x * pull, y: p0.y + na.y * pull };
  const p2 = { x: p3.x + nb.x * pull, y: p3.y + nb.y * pull };
  const t = labelAt;
  const [k0, k1, k2, k3] = [(1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t ** 2, t ** 3];
  const mid = {
    x: k0 * p0.x + k1 * p1.x + k2 * p2.x + k3 * p3.x,
    y: k0 * p0.y + k1 * p1.y + k2 * p2.y + k3 * p3.y,
  };
  const angle = (Math.atan2(p3.y - p2.y, p3.x - p2.x) * 180) / Math.PI;
  const startAngle = (Math.atan2(p0.y - p1.y, p0.x - p1.x) * 180) / Math.PI;
  return {
    start: p0,
    startAngle,
    d: `M${p0.x},${p0.y} C${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`,
    mid,
    end: p3,
    angle,
  };
}
