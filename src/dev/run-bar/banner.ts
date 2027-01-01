// The pennant, painted on a canvas so the cloth can ripple: the cloth is drawn once, then shown in slices that sway.
import { grain } from '../../ui/card/grain.ts';

export const BANNER = { width: 200, height: 320, rod: 30, cloth: 148, length: 270 };
const { width: W, cloth: C, length: L, rod: R } = BANNER;
const LEFT = (W - C) / 2;

function load(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function canvas(width: number, height: number, ratio: number) {
  const element = document.createElement('canvas');
  element.width = width * ratio;
  element.height = height * ratio;
  const context = element.getContext('2d')!;
  context.scale(ratio, ratio);
  return [element, context] as const;
}

/** The cloth's outline: straight sides into a long point with two shoulders. */
function outline(inset: number) {
  const path = new Path2D();
  const points: [number, number][] = [
    [inset, 0], [C - inset, 0], [C - inset, L - 74], [C - 24 - inset * .4, L - 46 - inset * .6], [C - 30 - inset * .3, L - 56 - inset],
    [C / 2, L - inset * 1.7], [30 + inset * .3, L - 56 - inset], [24 + inset * .4, L - 46 - inset * .6], [inset, L - 74],
  ];
  points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
  return path;
}

function gold(context: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) {
  const gradient = context.createLinearGradient(x0, y0, x1, y1);
  ['#6d4f23', '#f6dc9a', '#a98240', '#5f4520', '#eecf88', '#8a6630', '#f2d794', '#6d4f23']
    .forEach((color, i, all) => gradient.addColorStop(i / (all.length - 1), color));
  return gradient;
}

async function paintCloth(color: string, symbol: string, ratio: number) {
  const [element, context] = canvas(C, L, ratio);
  const [mark, weave] = await Promise.all([load(symbol), load(grain)]);
  context.save();
  context.clip(outline(0));
  context.fillStyle = color;
  context.fillStyle = `oklch(from ${color} .3 min(c, .11) h)`;
  context.fillRect(0, 0, C, L);

  // Damask: the pathway's symbol woven large into the lower cloth.
  const [tint, paint] = canvas(C, C, ratio);
  paint.drawImage(mark, 12, 12, C - 24, C - 24);
  paint.globalCompositeOperation = 'source-in';
  paint.fillStyle = '#f0d9a0';
  paint.fillRect(0, 0, C, C);
  context.globalAlpha = .13;
  context.drawImage(tint, 0, L - C - 52, C, C);

  // Weave.
  context.globalAlpha = .55;
  context.fillStyle = context.createPattern(weave, 'repeat')!;
  context.fillRect(0, 0, C, L);
  context.globalAlpha = .07;
  for (let y = 0; y < L; y += 3) { context.fillStyle = y % 6 ? '#000' : '#fff'; context.fillRect(0, y, C, 1); }
  context.globalAlpha = 1;

  // The hem: a broad band of gold, embroidered with a running vine of stitches.
  context.lineJoin = 'miter';
  context.strokeStyle = '#0b0709';
  context.lineWidth = 2;
  context.stroke(outline(13));
  context.strokeStyle = gold(context, 0, 0, C, L);
  context.lineWidth = 18;
  context.stroke(outline(0));
  context.strokeStyle = '#3a2610';
  context.lineWidth = 1.4;
  context.stroke(outline(1.5));
  context.stroke(outline(8));
  context.lineWidth = 1.1;
  context.setLineDash([1.5, 5]);
  context.lineCap = 'round';
  context.stroke(outline(3.5));
  context.setLineDash([5, 6]);
  context.stroke(outline(6));
  context.setLineDash([]);
  context.strokeStyle = gold(context, C, 0, 0, L);
  context.lineWidth = 1.2;
  context.stroke(outline(15));

  // Shadow cast by the rod onto the top of the cloth.
  const shade = context.createLinearGradient(0, 0, 0, 46);
  shade.addColorStop(0, '#000c');
  shade.addColorStop(1, '#0000');
  context.fillStyle = shade;
  context.fillRect(0, 0, C, 46);
  context.restore();
  return element;
}

/** Cords, rod, finials and the sleeves that loop the cloth over the rod. All of it hangs still. */
function paintRod(color: string, ratio: number) {
  const [element, context] = canvas(W, 60, ratio);
  context.lineCap = 'round';
  for (const [stroke, width] of [['#120b05', 3], ['#a98a4c', 1.4]] as const) {
    context.strokeStyle = stroke;
    context.lineWidth = width;
    context.beginPath();
    context.moveTo(20, R);
    context.lineTo(W / 2, 3);
    context.lineTo(W - 20, R);
    context.stroke();
  }
  const ball = (x: number, y: number, radius: number) => {
    const shine = context.createRadialGradient(x - radius * .4, y - radius * .45, 0, x, y, radius);
    shine.addColorStop(0, '#fff0c4');
    shine.addColorStop(.45, '#b08a45');
    shine.addColorStop(1, '#33230d');
    context.fillStyle = shine;
    context.beginPath();
    context.arc(x, y, radius, 0, 7);
    context.fill();
  };
  const cylinder = (x: number, y: number, width: number, height: number, stops: string[]) => {
    const gradient = context.createLinearGradient(0, y, 0, y + height);
    stops.forEach((stop, i) => gradient.addColorStop(i / (stops.length - 1), stop));
    context.fillStyle = gradient;
    context.fillRect(x, y, width, height);
  };
  ball(W / 2, 4, 4);
  // A dark iron rod with brass collars and a spearhead at each end, as on a processional banner.
  cylinder(14, R - 4.5, W - 28, 9, ['#1d1512', '#9a8470', '#4a3a30', '#120c0a']);
  for (const side of [-1, 1]) {
    const end = W / 2 + side * (W / 2 - 16);
    context.save();
    context.translate(end, R);
    context.scale(side, 1);
    cylinder(-9, -7, 5, 14, ['#6d4f23', '#f6dc9a', '#a98240', '#3f2c12']);
    context.fillStyle = gold(context, 0, -10, 12, 12);
    context.strokeStyle = '#1a1108';
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(-4, -3);
    context.quadraticCurveTo(1, -12, 5, -8);
    context.lineTo(15, 0);
    context.lineTo(5, 8);
    context.quadraticCurveTo(1, 12, -4, 3);
    context.closePath();
    context.fill();
    context.stroke();
    ball(-1, 0, 4.5);
    context.restore();
  }
  // One sleeve of cloth wraps the rod, gathered into shallow creases, with gold piping and a hem band.
  context.save();
  context.beginPath();
  context.roundRect(LEFT - 1, R - 8, C + 2, 18, 3);
  context.clip();
  context.fillStyle = color;
  context.fillStyle = `oklch(from ${color} .32 min(c, .11) h)`;
  context.fillRect(LEFT - 1, R - 8, C + 2, 18);
  for (let x = 0; x < C; x += 2) {
    const crease = Math.sin(x / 5.2) + Math.sin(x / 2.7) * .4;
    context.fillStyle = crease > 0 ? `rgb(255 236 200 / ${crease * .09})` : `rgb(0 0 0 / ${-crease * .3})`;
    context.fillRect(LEFT + x, R - 8, 2, 18);
  }
  cylinder(LEFT - 1, R - 8, C + 2, 18, ['#000a', '#ffffff38', '#0000', '#000c']);
  context.restore();
  for (const [y, height] of [[R - 8, 1.5], [R + 8, 3]]) {
    context.fillStyle = gold(context, LEFT, 0, LEFT + C, 0);
    context.fillRect(LEFT - 1, y, C + 2, height);
  }
  return element;
}

/** Hangs the pennant in `target` and keeps it swaying. `follow` receives the sway at a height, for what rides on the cloth. */
export function hang(target: HTMLCanvasElement, color: string, symbol: string, follow: (sway: (y: number) => number) => void) {
  const ratio = Math.min(2, devicePixelRatio || 1);
  target.width = W * ratio;
  target.height = BANNER.height * ratio;
  const context = target.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let dead = false;

  void paintCloth(color, symbol, ratio).then((cloth) => {
    if (dead) return;
    const rod = paintRod(color, ratio);
    const [folded, fold] = canvas(C, L, ratio);
    function draw(time: number) {
      const t = still ? 0 : time / 1000;
      // The top is held by the rod; the further down, the more the cloth is free to move.
      const sway = (y: number) => (still ? 0 : (y / L) ** 1.6 * (Math.sin(t * 1.15 - y / 62) * 4.2 + Math.sin(t * 2.3 - y / 31) * 1.1));

      // Deep folds drift slowly across the cloth.
      fold.globalCompositeOperation = 'source-over';
      fold.clearRect(0, 0, C, L);
      fold.drawImage(cloth, 0, 0, C, L);
      fold.globalCompositeOperation = 'source-atop';
      const folds = fold.createLinearGradient(0, 0, C, 0);
      for (let i = 0; i <= 24; i++) {
        const wave = Math.sin((i / 24) * Math.PI * 7 + Math.sin(t * .7) * .9);
        folds.addColorStop(i / 24, wave > 0 ? `rgb(255 236 200 / ${wave * .13})` : `rgb(0 0 0 / ${-wave * .42})`);
      }
      fold.fillStyle = folds;
      fold.fillRect(0, 0, C, L);

      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, W, BANNER.height);
      context.save();
      context.shadowColor = '#000c';
      context.shadowBlur = 14;
      context.shadowOffsetY = 8;
      for (let y = 0; y < L; y += 2) {
        context.drawImage(folded, 0, y * ratio, C * ratio, Math.min(3, L - y) * ratio, LEFT + sway(y), R + 6 + y, C, Math.min(3, L - y));
        // One shadow pass is enough; a shadow per slice would darken the overlaps.
        if (y === 0) context.shadowColor = 'transparent';
      }
      context.restore();
      context.drawImage(rod, 0, 0, W, 60);
      // A tassel swings from the point.
      const x = W / 2 + sway(L);
      const y = R + 6 + L - 2;
      const swing = sway(L) - sway(L - 18);
      context.strokeStyle = '#c9a45c';
      context.lineWidth = 1.2;
      for (let i = -4; i <= 4; i++) {
        context.beginPath();
        context.moveTo(x, y + 5);
        context.quadraticCurveTo(x + i * .9, y + 10, x + i * 1.5 + swing * 1.6, y + 19 - Math.abs(i) * .5);
        context.stroke();
      }
      context.fillStyle = gold(context, x - 5, y - 5, x + 5, y + 7);
      context.beginPath();
      context.arc(x, y + 3, 4.5, 0, 7);
      context.fill();
      follow(sway);
      if (!still) frame = requestAnimationFrame(draw);
    }
    draw(performance.now());
  });

  return () => {
    dead = true;
    cancelAnimationFrame(frame);
  };
}
