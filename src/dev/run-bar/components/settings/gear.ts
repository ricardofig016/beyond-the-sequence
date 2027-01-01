/** A cog outline in a 100×100 box, centred. */
export function gear(teeth: number, outer: number, root: number) {
  const at = (turn: number, radius: number) =>
    `${(50 + Math.cos(turn * 2 * Math.PI) * radius).toFixed(2)} ${(50 + Math.sin(turn * 2 * Math.PI) * radius).toFixed(2)}`;
  return `M${Array.from({ length: teeth }, (_, i) =>
    [[0, root], [.17, outer], [.45, outer], [.62, root]].map(([part, radius]) => at((i + part) / teeth, radius)).join('L')).join('L')}Z`;
}
