/**
 * The sunlit part of a waxing moon of radius `r` centred on 0,0, lit from the right.
 * `k` is the lit fraction of the disc: 0 new, .5 first quarter, 1 full.
 *
 * The outline is the right limb (a half circle) closed by the terminator, which is a half ellipse
 * with x radius r·|1−2k|: it bulges into the lit side while a crescent, is straight at the quarter,
 * and bulges into the dark side when gibbous.
 *
 * `bleed` pushes the limb outward so that a blurred mask, clipped to the disc, softens only the terminator.
 */
export function litPath(k: number, r: number, bleed = 0) {
  const R = r + bleed;
  if (k <= 0) return '';
  if (k >= 1) return `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${R} ${R} 0 0 1 0 ${-R}Z`;
  return `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}L0 ${r}A${+(r * Math.abs(1 - 2 * k)).toFixed(2)} ${r} 0 0 ${k < 0.5 ? 0 : 1} 0 ${-r}Z`;
}
