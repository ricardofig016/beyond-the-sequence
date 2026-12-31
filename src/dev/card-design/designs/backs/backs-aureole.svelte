<script lang="ts" module>
  export const meta = {
    title: 'Aureole back',
    kind: 'back' as const,
  };
</script>

<script lang="ts">
  import { grain } from '../../parts/backs/backs-shared.ts';
  import type { BackProps } from '../../model.ts';
  import { GENERIC } from '../../parts/palette.ts';
  import Border from '../../parts/plain-art/Border.svelte';
  import { outline } from '../../parts/plain-art/shape.ts';

  let { pathway }: BackProps = $props();

  const uid = $props.id();
  const TAU = Math.PI * 2;

  /** A closed wavy ring, the basic stroke of a rose-engine lathe. */
  function ring(cx: number, cy: number, radius: number, wave: number, lobes: number, phase = 0) {
    let path = '';
    for (let i = 0; i <= 360; i++) {
      const t = (i / 360) * TAU;
      const r = radius + wave * Math.sin(lobes * t + phase);
      path += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    }
    return path;
  }

  const lace = (cx: number, cy: number, radius: number, wave: number, lobes: number, strands: number) =>
    Array.from({ length: strands }, (_, i) => ring(cx, cy, radius, wave, lobes, (i / strands) * TAU)).join('');

  // The six-pointed star of Aureole's ring.
  function star(cx: number, cy: number, r: number) {
    const at = (step: number) => `${(cx + r * Math.sin((step * Math.PI) / 3)).toFixed(1)} ${(cy - r * Math.cos((step * Math.PI) / 3)).toFixed(1)}`;
    return `M${at(0)}L${at(2)}L${at(4)}ZM${at(1)}L${at(3)}L${at(5)}Z`;
  }

  const numerals = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
</script>

<div class="back" style:--grain={grain(0.8, 0.5)} style:--way={pathway?.color ?? GENERIC}>
  <div class="ground" style:clip-path="path('{outline}')"></div>
  <svg viewBox="0 0 360 504" fill="none" aria-label="Card back">
    <defs>
      <linearGradient id="{uid}-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".32" stop-color="#f6dc9a" /><stop offset=".5" stop-color="#a98240" /><stop offset=".72" stop-color="#eecf88" /><stop offset="1" stop-color="#7d5c2a" />
      </linearGradient>
      <radialGradient id="{uid}-well"><stop offset="0" class="well" /><stop offset="1" class="deep" /></radialGradient>
    </defs>
    <g stroke="url(#{uid}-gold)">
      <Border gold="url(#{uid}-gold)" braided={{ centre: 27, swing: 7, step: 20, rule: 40 }} />
      <!-- Field lines behind the medallion. -->
      <g stroke-width=".9" opacity=".34">
        {#each Array(20) as _, i (i)}<path d={ring(180, 252, 150 + i * 9, 5, 22, i * 0.5)} style="clip-path: view-box inset(42px 42px)" />{/each}
      </g>
      {#each [[72, 72], [288, 72], [72, 432], [288, 432]] as [x, y] (`${x},${y}`)}
        <circle class="seat" cx={x} cy={y} r="31" stroke-width="2" />
        <circle cx={x} cy={y} r="26" stroke-width=".8" />
        <path d={star(x, y, 26)} stroke-width="1.5" />
        {#each Array(6) as _, i (i)}<circle cx={x + 26 * Math.sin((i * Math.PI) / 3)} cy={y - 26 * Math.cos((i * Math.PI) / 3)} r="2.6" fill="url(#{uid}-gold)" />{/each}
      {/each}
      <circle cx="180" cy="252" r="137" fill="url(#{uid}-well)" stroke-width="4" />
      <path d={lace(180, 252, 123, 9, 22, 6)} stroke-width=".8" />
      <circle cx="180" cy="252" r="111" stroke-width="1.5" /><circle cx="180" cy="252" r="84" stroke-width="3" />
      <path d={lace(180, 252, 64, 16, 11, 7)} stroke-width=".7" opacity=".75" />
    </g>
    <g fill="#f3d995" font-family="Cinzel, serif" font-size="12" font-weight="700" text-anchor="middle">
      {#each numerals as numeral, i (numeral)}
        <text transform="rotate({(i * 360) / 22} 180 252) translate(180 158.5)">{numeral}</text>
      {/each}
    </g>
    {#if pathway}
      <image href={pathway.symbol.color} x="98" y="170" width="164" height="164" />
    {:else}
      <path d={star(180, 252, 62)} stroke="url(#{uid}-gold)" stroke-width="3" /><circle cx="180" cy="252" r="62" stroke="url(#{uid}-gold)" stroke-width="1.5" />
    {/if}
  </svg>
</div>

<style>
  .back { position: relative; width: 360px; height: 504px; }
  .ground { position: absolute; inset: 0; background: var(--grain), radial-gradient(circle, oklch(from var(--way) .33 min(calc(c * 1.4), .12) h), oklch(from var(--way) .19 min(c, .07) h) 75%); }
  .well { stop-color: oklch(from var(--way) .44 min(calc(c * 1.4), .13) h); }
  .deep { stop-color: oklch(from var(--way) .17 min(c, .06) h); }
  .seat { fill: oklch(from var(--way) .22 min(c, .08) h); }
  svg { position: relative; display: block; overflow: visible; width: 360px; height: 504px; }
</style>
