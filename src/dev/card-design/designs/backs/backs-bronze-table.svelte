<script lang="ts" module>
  export const meta = {
    title: 'The long bronze table',
    kind: 'back' as const,
    note: 'Sefirah Castle seen from the dome: ten high-backed chairs a side, each lit with a constellation that does not exist.',
  };
</script>

<script lang="ts">
  import { grain, seeded } from '../../parts/backs/backs-shared.ts';

  const uid = $props.id();
  const random = seeded(1349);

  const chairs = Array.from({ length: 20 }, (_, i) => {
    const stars = Array.from({ length: 5 }, (_, s) => [11 + s * 9 + random() * 6, -13 + random() * 26]);
    return { right: i > 9, y: 70 + (i % 10) * 43.5, stars };
  });
</script>

<div class="back" style:--grain={grain(0.65, 0.55)} style:--fog={grain(0.012, 0.6)}>
  <svg viewBox="0 0 360 504" fill="none" aria-label="Card back">
    <defs>
      <linearGradient id="{uid}-bronze" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#d9ad68" /><stop offset=".25" stop-color="#7d5830" /><stop offset=".55" stop-color="#b3874b" /><stop offset=".8" stop-color="#4d3a26" /><stop offset="1" stop-color="#a98049" />
      </linearGradient>
      <radialGradient id="{uid}-patina"><stop offset="0" stop-color="#4f9b88" stop-opacity=".7" /><stop offset="1" stop-color="#4f9b88" stop-opacity="0" /></radialGradient>
    </defs>
    {#each chairs as chair, i (i)}
      <!-- Drawn pointing right from the table edge, mirrored for the left side. -->
      <g transform="translate({chair.right ? 278 : 82} {chair.y}) scale({chair.right ? 1 : -1} 1)">
        <path d="M-6-19H42Q58-19 71 0Q58 19 42 19H-6Z" fill="#000" opacity=".4" transform="translate(5 6)" />
        <path d="M-6-19H42Q58-19 71 0Q58 19 42 19H-6Z" fill="#22191b" stroke="url(#{uid}-bronze)" stroke-width="3" />
        <path d="M2-14H41Q52-14 62 0Q52 14 41 14H2Z" stroke="#8f6c3f" stroke-width="1" />
        <polyline points={chair.stars.join(' ')} stroke="#b8273b" stroke-width="1.6" />
        {#each chair.stars as [x, y], s (s)}
          <circle cx={x} cy={y} r={s % 2 ? 4.5 : 6} fill="#e3374e" opacity=".28" /><circle cx={x} cy={y} r={s % 2 ? 1.8 : 2.6} fill="#ff9a95" />
        {/each}
      </g>
    {/each}
    <!-- The head of the table. -->
    <g transform="translate(180 62)">
      <path d="M-36 0V-26Q-30-48 0-58Q30-48 36-26V0Z" fill="#22191b" stroke="url(#{uid}-bronze)" stroke-width="4" />
      <path d="M-27-4V-24Q-22-40 0-48Q22-40 27-24V-4" stroke="#8f6c3f" />
      <path d="M-18-18L-8-34L2-22L13-37L19-16L3-10Z" stroke="#b8273b" stroke-width="1.6" />
      <g fill="#ffb0a8"><circle cx="-18" cy="-18" r="2.6" /><circle cx="-8" cy="-34" r="3.4" /><circle cx="2" cy="-22" r="2" /><circle cx="13" cy="-37" r="2.6" /><circle cx="19" cy="-16" r="3.4" /><circle cx="3" cy="-10" r="2" /></g>
    </g>
    <rect x="88" y="54" width="196" height="440" rx="30" fill="#000" opacity=".45" />
    <rect x="80" y="45" width="200" height="440" rx="30" fill="url(#{uid}-bronze)" stroke="#2a1d12" stroke-width="3" />
    <ellipse cx="112" cy="90" rx="46" ry="80" fill="url(#{uid}-patina)" /><ellipse cx="260" cy="390" rx="56" ry="110" fill="url(#{uid}-patina)" /><ellipse cx="120" cy="456" rx="60" ry="40" fill="url(#{uid}-patina)" />
    <g stroke="#f1d093" stroke-width="1.5">
      <rect x="88" y="53" width="184" height="424" rx="23" />
      <rect x="100" y="65" width="160" height="400" rx="12" stroke="#33220f" stroke-width="5" />
      <rect x="102" y="67" width="160" height="400" rx="12" opacity=".6" />
    </g>
    <rect x="94" y="59" width="172" height="412" rx="18" stroke="#3b2814" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round" />
    <!-- The dome above, engraved into the table: pillars around an opening. -->
    {#each ['#2d1d0d', '#f4d799'] as color, shift (color)}
      <g stroke={color} transform="translate({shift * 1.5} {shift * 1.5})">
        <circle cx="180" cy="265" r="68" stroke-width="3" /><circle cx="180" cy="265" r="58" stroke-width="1" /><circle cx="180" cy="265" r="27" stroke-width="2.5" />
        {#each Array(12) as _, i (i)}
          <path d="M174 207L177 238M186 207L183 238M172 206H188M175 240H185" transform="rotate({i * 30} 180 265)" stroke-width="2" />
        {/each}
        <path d="M180 70V195M180 335V460" stroke-width="1.5" />
        {#each [118, 412] as y (y)}
          <path d="M180 {y - 36}L210 {y}L180 {y + 36}L150 {y}ZM180 {y - 20}L196 {y}L180 {y + 20}L164 {y}ZM114 {y}H150M210 {y}H246" stroke-width="1.8" />
          <circle cx="180" cy={y} r="6" stroke-width="2" /><circle cx="124" cy={y} r="9" stroke-width="1.5" /><circle cx="236" cy={y} r="9" stroke-width="1.5" />
        {/each}
        <path d="M114 160Q114 190 144 190M246 160Q246 190 216 190M114 370Q114 340 144 340M246 370Q246 340 216 340" stroke-width="2" />
      </g>
    {/each}
    <circle cx="180" cy="265" r="21" fill="#2a1a22" />
    <path d="M164 270C170 250 194 248 196 262C198 276 176 280 176 266C176 259 186 257 188 263" stroke="#d9d6d2" stroke-width="2.5" stroke-linecap="round" />
    <rect x="7" y="7" width="346" height="490" rx="16" stroke="url(#{uid}-bronze)" stroke-width="7" />
    <rect x="15" y="15" width="330" height="474" rx="10" stroke="#e8cc8e" stroke-width="1" opacity=".7" />
  </svg>
</div>

<style>
  .back { width: 360px; height: 504px; overflow: hidden; border-radius: 20px; background: #6e6b73; background-image: var(--grain), var(--fog), radial-gradient(ellipse at 50% 45%, #a9a6ab, #5d5a64 55%, #25222c); }
  svg { display: block; width: 360px; height: 504px; }
</style>
