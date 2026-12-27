<script lang="ts" module>
  export const meta = {
    title: "Roselle's engraving",
    kind: 'back' as const,
    note: 'A Card of Blasphemy: banknote lathe-work, the 22 arcana numbered in a ring, and the miniature book a card unfolds into.',
  };
</script>

<script lang="ts">
  import { grain } from '../../parts/backs/backs-shared.ts';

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

  function braid(length: number, phase: number) {
    let path = '';
    for (let x = 0; x <= length; x += 2) path += `${x ? 'L' : 'M'}${x} ${(7 * Math.sin((x / 20) * Math.PI + phase)).toFixed(1)}`;
    return path;
  }
  const across = [0, 2.09, 4.19].map((phase) => braid(280, phase)).join('');
  const down = [0, 2.09, 4.19].map((phase) => braid(424, phase)).join('');

  const numerals = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
</script>

<div class="back" style:--grain={grain(0.8, 0.5)}>
  <svg viewBox="0 0 360 504" fill="none" aria-label="Card back">
    <defs>
      <linearGradient id="{uid}-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".32" stop-color="#f6dc9a" /><stop offset=".5" stop-color="#a98240" /><stop offset=".72" stop-color="#eecf88" /><stop offset="1" stop-color="#7d5c2a" />
      </linearGradient>
      <radialGradient id="{uid}-well"><stop offset="0" stop-color="#1d5a52" /><stop offset="1" stop-color="#071a1c" /></radialGradient>
    </defs>
    <g stroke="url(#{uid}-gold)">
      <rect x="9" y="9" width="342" height="486" rx="14" stroke-width="5" />
      <rect x="40" y="40" width="280" height="424" rx="4" stroke-width="2.5" />
      <g stroke-width="1">
        <path d={across} transform="translate(40 27)" /><path d={across} transform="translate(40 477)" />
        <path d={down} transform="translate(27 464) rotate(-90)" /><path d={down} transform="translate(333 40) rotate(90)" />
      </g>
      <!-- Field lines behind the medallion. -->
      <g stroke-width=".9" opacity=".34">
        {#each Array(20) as _, i (i)}<path d={ring(180, 252, 150 + i * 9, 5, 22, i * 0.5)} style="clip-path: view-box inset(42px 42px)" />{/each}
      </g>
      {#each [[72, 72], [288, 72], [72, 432], [288, 432]] as [x, y] (`${x},${y}`)}
        <circle cx={x} cy={y} r="31" fill="#0a2224" stroke-width="2" />
        <path d={lace(x, y, 20, 8, 8, 5)} stroke-width=".8" />
        <circle cx={x} cy={y} r="7" fill="url(#{uid}-gold)" />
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
    <!-- The unfolded card: a miniature book, its pages still turning. -->
    <g transform="translate(180 260)" stroke="#3a2410" stroke-width="2" stroke-linejoin="round">
      <path d="M0 40C-24 24-52 24-70 34V-30C-50-42-22-40 0-24C22-40 50-42 70-30V34C52 24 24 24 0 40Z" fill="#6b1d28" stroke="url(#{uid}-gold)" stroke-width="4" />
      <path d="M0 33C-22 18-44 18-62 26V-37C-42-47-18-43 0-27Z" fill="#ead9ae" />
      <path d="M0 33C22 18 44 18 62 26V-37C42-47 18-43 0-27Z" fill="#f4e6bf" />
      <path d="M0 -27C8-52 24-64 46-62C30-48 24-30 26 -2C14 6 6 16 0 33Z" fill="#fff4d2" />
      <path d="M0 -27C-3-48 4-66 18-76C14-58 14-40 18-22C10-10 4 8 0 33Z" fill="#dfca98" />
      <g stroke="#8b6b42" stroke-width="1.5"><path d="M-52-28Q-32-34-10-22M-52-16Q-32-22-10-10M-52-4Q-32-10-10 2M-52 8Q-32 2-10 14M32-22Q42-28 54-28M32-10Q42-16 54-16M34 2Q42-4 54-4M30 14Q42 8 54 8" /></g>
    </g>
    <!-- Starlight condensing above the pages. -->
    <g fill="#fff0c4">
      {#each [[180, 176, 9], [146, 198, 5], [222, 196, 6], [128, 222, 3], [234, 226, 3]] as [x, y, r] (x)}
        <path d="M{x} {y - r}Q{x} {y} {x + r} {y}Q{x} {y} {x} {y + r}Q{x} {y} {x - r} {y}Q{x} {y} {x} {y - r}Z" />
      {/each}
    </g>
  </svg>
</div>

<style>
  .back { width: 360px; height: 504px; overflow: hidden; border-radius: 20px; background: var(--grain), radial-gradient(circle, #143b3a, #081719 75%); box-shadow: inset 0 0 0 3px #040a0b; }
  svg { display: block; width: 360px; height: 504px; }
</style>
