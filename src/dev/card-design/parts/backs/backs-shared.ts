/** Paper and metal grain. An image is rasterised once and cached, unlike a live filter on every copy of a back. */
export const grain = (frequency: number, alpha: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='360' height='504'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${frequency}' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${alpha * 3} ${-alpha}'/></filter><rect width='360' height='504' filter='url(#n)'/></svg>`,
  )}")`;

/** Repeatable scatter, so every copy of a back is identical. */
export function seeded(seed: number) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
