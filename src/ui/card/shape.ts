// Aureole's silhouette, shared by the front and the back so a flipped card keeps its shape.
// Each corner is a quarter circle cut out around the corner point, so an inner line stays parallel
// by keeping that centre and growing the radius.
const corner = (inset: number) => {
  const radius = 18 + inset;
  return { radius, reach: Math.sqrt(radius ** 2 - inset ** 2) };
};

export function notched(inset: number) {
  const { radius, reach } = corner(inset);
  const [left, top, right, bottom] = [2 + inset, 2 + inset, 358 - inset, 502 - inset];
  const [x0, x1, y0, y1] = [2 + reach, 358 - reach, 2 + reach, 502 - reach];
  const cut = `A${radius} ${radius} 0 0 0`;
  return `M${x0} ${top}H${x1}${cut} ${right} ${y0}V${y1}${cut} ${x1} ${bottom}H${x0}${cut} ${left} ${y1}V${y0}${cut} ${x0} ${top}Z`;
}

export const outline = notched(0);
export const window_ = notched(9);

/** The lower part of the window, under an arc that starts at height `y` and peaks towards `peak`. */
export function lowerWindow(y: number, peak: number) {
  const { radius, reach } = corner(9);
  const cut = `A${radius} ${radius} 0 0 0`;
  return `M11 ${y}Q180 ${peak} 349 ${y}V${502 - reach}${cut} ${358 - reach} 493H${2 + reach}${cut} 11 ${502 - reach}Z`;
}
