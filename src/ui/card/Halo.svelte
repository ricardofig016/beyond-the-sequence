<script lang="ts">
  /** The ring around the painting's subject: a six-pointed star in a ticked circle, turned by `turn` degrees, centred at height `y` with radius `r`. */
  let { turn, y, r }: { turn: number; y: number; r: number } = $props();

  const at = (step: number, r: number) =>
    `${(180 + Math.sin((step * Math.PI) / 3) * r).toFixed(1)} ${(174 - Math.cos((step * Math.PI) / 3) * r).toFixed(1)}`;
  const triangle = (first: number) => `M${at(first, 147)}L${at(first + 2, 147)}L${at(first + 4, 147)}Z`;
  const ticks = Array.from({ length: 72 }, (_, i) => `M180 ${27}v${i % 6 ? 5 : 11}`);
  const lines = `${triangle(0)}${triangle(1)}`;
</script>

<svg viewBox="0 0 360 504" width="360" height="504" aria-hidden="true" fill="none">
  <g transform="translate(180 {y}) scale({r / 147}) translate(-180 -174)">
  <g class="ring" style:transform="rotate({turn}deg)">
    <circle cx="180" cy="174" r="147" class="under" />
    <circle cx="180" cy="174" r="147" class="line" />
    <circle cx="180" cy="174" r="134" class="fine" />
    <path d={lines} class="fine star" />
    {#each ticks as d, i (i)}<path {d} class="fine" transform="rotate({i * 5} 180 174)" />{/each}
    {#each { length: 6 } as _, i (i)}
      <circle cx="180" cy="27" r={i ? 3.5 : 7} class="bead" transform="rotate({i * 60} 180 174)" />
    {/each}
  </g>
  </g>
</svg>

<style>
  svg { display: block; }
  .ring { transform-origin: 180px 174px; transition: transform .45s cubic-bezier(.3, 1.25, .5, 1); }
  .under { stroke: #140d12; stroke-width: 6; opacity: .5; }
  .line { stroke: var(--lit); stroke-width: 2.5; opacity: .9; }
  .fine { stroke: var(--lit); stroke-width: 1.2; opacity: .55; }
  .star { opacity: .34; }
  .bead { fill: var(--lit); stroke: #140d12; stroke-width: 2; }
  @media (prefers-reduced-motion: reduce) { .ring { transition: none; } }
</style>
