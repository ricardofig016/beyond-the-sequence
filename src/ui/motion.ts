import gsap from 'gsap';

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) gsap.globalTimeline.timeScale(1000);

export function parallax(layer: HTMLElement) {
  if (reduceMotion || !matchMedia('(hover: hover)').matches) return;
  const x = gsap.quickTo(layer, 'x', { duration: 0.45, ease: 'power2.out' });
  const y = gsap.quickTo(layer, 'y', { duration: 0.45, ease: 'power2.out' });
  function move(event: PointerEvent) {
    x((0.5 - event.clientX / innerWidth) * 18);
    y((0.5 - event.clientY / innerHeight) * 10);
  }
  window.addEventListener('pointermove', move);
  return () => {
    window.removeEventListener('pointermove', move);
    x.tween.kill();
    y.tween.kill();
  };
}
