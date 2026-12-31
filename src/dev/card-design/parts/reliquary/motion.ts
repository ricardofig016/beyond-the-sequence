// How the Reliquary fronts move when the shown challenge changes. Svelte skips these on first mount.
import { cubicInOut, cubicOut } from 'svelte/easing';

const span = (ms: number) => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms);

/** A page turning on a drum: `from` is 1 when it travels from below, -1 from above. */
export function roll(_: Element, { from }: { from: number }) {
  return {
    duration: span(380),
    easing: cubicOut,
    css: (t: number, u: number) => `transform: perspective(600px) translateY(${u * 62 * from}px) rotateX(${-u * 80 * from}deg); opacity: ${t}`,
  };
}

/** The new page spreads from the pressed wax drop, like wax running over the old one. */
export function bloom(_: Element, { x, y }: { x: number; y: number }) {
  return { duration: span(440), easing: cubicInOut, css: (t: number) => `clip-path: circle(${t * 400}px at ${x}px ${y}px)` };
}

/** Holds the old page underneath until the new one has covered it, its words gone early so the two never read as one. */
export function linger(_: Element) {
  return { duration: span(440), css: (t: number) => `--words: ${Math.max(0, (t - .7) / .3)}` };
}
