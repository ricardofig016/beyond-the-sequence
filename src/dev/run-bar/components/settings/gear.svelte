<script lang="ts" module>
  export const meta = { title: 'Brass gear' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';
  import { gear } from '../../../../ui/hud/gear.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  const cog = gear(12, 49, 40);
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".26" stop-color="#f8e2a6" /><stop offset=".48" stop-color="#a98240" /><stop offset=".62" stop-color="#6f5126" /><stop offset=".8" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
    </defs>
    <g class="wheel">
      <path d={cog} fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="2.5" stroke-linejoin="round" />
      <circle cx="50" cy="50" r="31" fill="#1b1318" stroke="#0b0709" stroke-width="2" />
      {#each [0, 60, 120] as turn (turn)}<rect x="19" y="46" width="62" height="8" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="1" transform="rotate({turn} 50 50)" />{/each}
      <circle cx="50" cy="50" r="13" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="2" />
      <circle cx="50" cy="50" r="4.5" fill="#1b1318" />
    </g>
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.18); }
  .wheel { transform-origin: 50px 50px; transition: rotate .5s cubic-bezier(.3,.7,.3,1.2); }
  button:is(:hover, :focus-visible) .wheel { rotate: 60deg; }
  @media (prefers-reduced-motion: reduce) { .wheel { transition: none; } }
</style>
