/** A ragged edge from (x0,y0) to (x1,y1) as `L` commands; deterministic, so every copy tears alike. */
export function tear(x0: number, y0: number, x1: number, y1: number, steps: number, depth: number) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const jag = i === 0 || i === steps ? 0 : (((i * 7919) % 13) / 13 - 0.5) * depth * 2;
    const across = Math.abs(x1 - x0) > Math.abs(y1 - y0);
    return `L${(x0 + (x1 - x0) * t + (across ? 0 : jag)).toFixed(1)} ${(y0 + (y1 - y0) * t + (across ? jag : 0)).toFixed(1)}`;
  }).join('');
}
