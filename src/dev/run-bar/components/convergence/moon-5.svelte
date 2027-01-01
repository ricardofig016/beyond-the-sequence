<script lang="ts" module>
  export const meta = { title: 'Crimson moon V' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';
  import { litPath } from '../../../../ui/hud/moon.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  const uid = $props.id();
  // An almanac's copperplate: engraved lines that swell with the curve of the globe, printed in crimson.
  const lit = $derived(litPath(value / 10, 38));
  const parallels = Array.from({ length: 17 }, (_, i) => -34 + i * 4.25);
  const rays = Array.from({ length: 32 }, (_, i) => i * 11.25);
  // Seas: x, y, rx, ry, tilt. Craters: x, y, radius.
  const seas = [[-21, -3, 11, 20, 14], [-11, -19, 14, 10, -10], [9, -18, 9, 8, 0], [15, -5, 10, 9, 30], [29, -12, 4, 6, 20], [23, 8, 6, 9, -30], [-9, 14, 10, 7, 15]];
  const craters = [[-4, 25, 3.6], [10, 22, 2.2], [17, 27, 1.6], [-20, 21, 2], [5, -30, 2.2], [-27, -14, 1.8], [27, 20, 1.5]];
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  <svg viewBox="-50 -50 100 100" aria-hidden="true">
    <defs>
      <clipPath id="{uid}-disc"><circle r="38" /></clipPath>
      <clipPath id="{uid}-lit"><path d={lit} /></clipPath>
      <linearGradient id="{uid}-brass" gradientUnits="userSpaceOnUse" x1="-36" y1="-36" x2="36" y2="36">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".25" stop-color="#f8e2a6" /><stop offset=".5" stop-color="#a98240" /><stop offset=".62" stop-color="#6f5126" /><stop offset=".8" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
      <!-- The wobble of a hand-cut plate. -->
      <filter id="{uid}-hand" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
        <feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="5" />
        <feDisplacementMap in="SourceGraphic" scale="3" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="{uid}-shore" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
        <feTurbulence type="fractalNoise" baseFrequency=".11" numOctaves="4" seed="9" />
        <feDisplacementMap in="SourceGraphic" scale="9" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <!-- Engravers shade the seas with a second, crossing cut. -->
      <pattern id="{uid}-hatch" patternUnits="userSpaceOnUse" width="2.6" height="2.6" patternTransform="rotate(48)">
        <rect width="1.15" height="2.6" fill="#52091a" />
      </pattern>
      <radialGradient id="{uid}-sheen" gradientUnits="userSpaceOnUse" cx="-8" cy="-10" r="52">
        <stop offset="0" stop-color="#e8a079" /><stop offset=".55" stop-color="#c4493f" /><stop offset="1" stop-color="#98272d" />
      </radialGradient>
    </defs>

    <!-- A printer's sunburst inside a double rule. -->
    <circle r="49" fill="#170d12" stroke="url(#{uid}-brass)" stroke-width="2" />
    {#each rays as turn, i (turn)}<path d="M0 -40.5V{i % 2 ? -43.5 : -46.5}" stroke="#b89354" stroke-width={i % 2 ? .8 : 1.3} transform="rotate({turn})" />{/each}

    <circle r="38" fill="#1d0c13" />
    <!-- Night side: the same globe in faint line. -->
    <g clip-path="url(#{uid}-disc)" fill="none" stroke="#a45a56" filter="url(#{uid}-hand)">
      <g stroke-width=".7" opacity=".45">
        {#each parallels as y (y)}<path d="M-40 {y}Q0 {y + y * .24} 40 {y}" />{/each}
      </g>
      {#each seas as [x, y, rx, ry, tilt] (`${x},${y}`)}<ellipse cx={x} cy={y} {rx} {ry} transform="rotate({tilt} {x} {y})" stroke-width=".6" opacity=".22" />{/each}
    </g>

    <g clip-path="url(#{uid}-lit)">
      <g clip-path="url(#{uid}-disc)">
        <circle r="38" fill="url(#{uid}-sheen)" />
        <!-- The coastlines are ragged; the engraver's cuts inside them stay straight. -->
        <mask id="{uid}-seas" maskUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
          <g filter="url(#{uid}-shore)" fill="#fff">
            {#each seas as [x, y, rx, ry, tilt] (`${x},${y}`)}<ellipse cx={x} cy={y} {rx} {ry} transform="rotate({tilt} {x} {y})" />{/each}
          </g>
        </mask>
        <g mask="url(#{uid}-seas)">
          <rect x="-40" y="-40" width="80" height="80" fill="#93202a" opacity=".8" />
          <rect x="-40" y="-40" width="80" height="80" fill="url(#{uid}-hatch)" opacity=".75" />
        </g>
        <g fill="none" filter="url(#{uid}-hand)">
          <g stroke="#5a0c18" opacity=".65">
            {#each parallels as y (y)}<path d="M-40 {y}Q0 {y + y * .24} 40 {y}" stroke-width={.35 + Math.abs(y) / 48} />{/each}
          </g>
          {#each craters as [x, y, r] (`${x},${y}`)}
            <circle cx={x} cy={y} {r} fill="#d06050" stroke="#4a0b14" stroke-width=".7" />
            <path d="M{x} {y - r}A{r} {r} 0 0 0 {x} {y + r}A{r * .45} {r} 0 0 1 {x} {y - r}" fill="#4a0b14" />
          {/each}
          <!-- The rayed crater near the south pole. -->
          {#each [-160, -118, -84, -48, -8, 150] as turn (turn)}<path d="M5 0H17" stroke="#f0b08c" stroke-width=".8" transform="translate(-4 25) rotate({turn})" />{/each}
          <!-- Shading cut round the limb. -->
          <circle r="35.5" stroke="#4a0b14" stroke-width="5" stroke-dasharray=".7 2.1" opacity=".7" />
        </g>
      </g>
    </g>
    <circle r="38" fill="none" stroke="#0b0709" stroke-width="2.6" />
    <circle r="38" fill="none" stroke="url(#{uid}-brass)" stroke-width="1.5" />
    <text y="1.5">{value}</text>
  </svg>
</div>

<style>
  div { flex: none; width: var(--size); height: var(--size); pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  text { font: 700 46px var(--font-display); font-variant-numeric: lining-nums; text-anchor: middle; dominant-baseline: central; fill: #fbeeda; stroke: #1d070c; stroke-width: 8px; stroke-linejoin: round; paint-order: stroke; }
</style>
