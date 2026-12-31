// Paper and leather grain, painted once. SVG noise filters on every card made the lab slow to draw.
function tile() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 192;
  const context = canvas.getContext('2d')!;
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Soft blots, wrapped at the edges so the tile repeats without seams.
  for (let i = 0; i < 70; i++) {
    const x = random() * 192, y = random() * 192, r = 8 + random() * 34, alpha = .04 + random() * .1;
    for (const dx of [-192, 0, 192]) for (const dy of [-192, 0, 192]) {
      const blot = context.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      blot.addColorStop(0, `rgb(70 40 15 / ${alpha})`);
      blot.addColorStop(1, 'rgb(70 40 15 / 0)');
      context.fillStyle = blot;
      context.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    }
  }
  for (let i = 0; i < 2600; i++) {
    context.fillStyle = random() > .4 ? 'rgb(50 30 12 / .22)' : 'rgb(255 248 224 / .22)';
    context.fillRect(random() * 192, random() * 192, 1.4, 1.4);
  }
  return canvas.toDataURL();
}

/** A transparent 192px tile, for a CSS background or an SVG \<pattern\> laid over a flat colour. */
export const grain = tile();
