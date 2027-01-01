<script lang="ts" module>
  export const meta = { title: 'Pressure gauge' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  const ticks = Array.from({ length: 11 }, (_, i) => -125 + i * 25);
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".26" stop-color="#f8e2a6" /><stop offset=".48" stop-color="#a98240" /><stop offset=".62" stop-color="#6f5126" /><stop offset=".8" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
    </defs>
    <rect x="43" y="0" width="14" height="12" rx="2" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="1.5" />
    <circle cx="50" cy="54" r="45" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="2.5" />
    <circle cx="50" cy="54" r="35" fill="#e6d8b4" stroke="#1a1108" stroke-width="3" />
    {#each ticks as turn (turn)}<line x1="50" y1="23" x2="50" y2="29" stroke={turn > 70 ? '#9c2a30' : '#2a1c10'} stroke-width="2.5" transform="rotate({turn} 50 54)" />{/each}
    <g class="needle"><path d="M47.5 58L50 26L52.5 58Z" fill="#1c1210" /></g>
    <circle cx="50" cy="54" r="6" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="1.5" />
    <path d="M24 44A28 28 0 0 1 56 24" fill="none" stroke="#fff8" stroke-width="4" stroke-linecap="round" />
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.18); }
  .needle { transform-origin: 50px 54px; rotate: -70deg; transition: rotate .5s cubic-bezier(.3,.6,.3,1.6); }
  button:is(:hover, :focus-visible) .needle { rotate: 85deg; }
  @media (prefers-reduced-motion: reduce) { .needle { transition: none; } }
</style>
