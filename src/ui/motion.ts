import gsap from 'gsap';

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Finite animations still run so callbacks fire, just near-instantly; loops are skipped by callers.
if (reduceMotion) gsap.globalTimeline.timeScale(20);

/** Svelte attachment that fades an element in when it mounts. */
export function enter(vars: gsap.TweenVars = {}) {
  return (element: HTMLElement) => {
    const tween = gsap.from(element, {
      opacity: 0, y: 24, duration: 0.3, ease: 'power3.out', clearProps: 'opacity,transform', ...vars,
    });
    return () => tween.kill();
  };
}
