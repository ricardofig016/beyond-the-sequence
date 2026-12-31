/** A ragged run of points between two ends, the same on every draw. Returns `L` commands. */
export function ragged(x1: number, y1: number, x2: number, y2: number, steps: number, depth: number, seed = 1) {
  const length = Math.hypot(x2 - x1, y2 - y1);
  let commands = '';
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const off = i === steps ? 0 : Math.sin((i + seed) * 12.9898) * Math.cos((i + seed) * 4.1414) * depth * 2;
    commands += `L${(x1 + (x2 - x1) * t - ((y2 - y1) / length) * off).toFixed(1)} ${(y1 + (y2 - y1) * t + ((x2 - x1) / length) * off).toFixed(1)}`;
  }
  return commands;
}
