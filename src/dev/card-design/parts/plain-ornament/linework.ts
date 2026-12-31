// Engraved line geometry for the Ritual filigree front, in card coordinates.

/** The centre and radius of the art circle everything else is drawn around. */
export const hub = { x: 194, y: 162, r: 122 };

/** A point on a circle around the hub. Degrees run clockwise from three o'clock. */
export function around(degrees: number, r: number) {
  const a = (degrees * Math.PI) / 180;
  return [hub.x + Math.cos(a) * r, hub.y + Math.sin(a) * r] as const;
}

const at = (degrees: number, r: number) => around(degrees, r).map((v) => v.toFixed(1)).join(' ');

export const arc = (from: number, to: number, r: number) =>
  `M${at(from, r)}A${r} ${r} 0 ${(to - from + 360) % 360 > 180 ? 1 : 0} 1 ${at(to, r)}`;

export const ticks = (from: number, to: number, step: number, inner: number, outer: number) =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => {
    const d = from + i * step;
    return `M${at(d, inner)}L${at(d, i % 5 ? (inner + outer) / 2 : outer)}`;
  }).join('');

export const polygon = (degrees: number[], r: number) => `M${degrees.map((d) => at(d, r)).join('L')}Z`;

/** A scroll that tightens from radius `r` around (x, y). `turn` is 1 for clockwise, -1 against. */
export function curl(x: number, y: number, r: number, start: number, turn: 1 | -1, sweep = 500) {
  const points = Array.from({ length: 48 }, (_, i) => {
    const t = i / 47;
    const a = ((start + turn * sweep * t) * Math.PI) / 180;
    const radius = r * (1 - .82 * t);
    return `${(x + Math.cos(a) * radius).toFixed(1)} ${(y + Math.sin(a) * radius).toFixed(1)}`;
  });
  return `M${points.join('L')}`;
}

/** A pointed leaf from one end to the other. */
export function leaf(x1: number, y1: number, x2: number, y2: number, width: number) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, length = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / length) * width, ny = ((x2 - x1) / length) * width;
  return `M${x1} ${y1}Q${mx + nx} ${my + ny} ${x2} ${y2}Q${mx - nx} ${my - ny} ${x1} ${y1}Z`;
}
