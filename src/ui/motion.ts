import gsap from 'gsap';

export const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) gsap.globalTimeline.timeScale(1000);

const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
window.addEventListener('pointermove', (event) => {
  pointer.x = event.clientX;
  pointer.y = event.clientY;
});

export function parallax(maxX: number, maxY: number) {
  return (layer: HTMLElement) => {
    if (reduceMotion || !matchMedia('(hover: hover)').matches) return;
    const offsetX = () => (1 - (2 * pointer.x) / innerWidth) * maxX;
    const offsetY = () => (1 - (2 * pointer.y) / innerHeight) * maxY;
    gsap.set(layer, { x: offsetX(), y: offsetY() });
    const x = gsap.quickTo(layer, 'x', { duration: 0.45, ease: 'power2.out' });
    const y = gsap.quickTo(layer, 'y', { duration: 0.45, ease: 'power2.out' });
    function move() {
      x(offsetX());
      y(offsetY());
    }
    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      x.tween.kill();
      y.tween.kill();
    };
  };
}
