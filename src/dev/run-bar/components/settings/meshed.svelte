<script lang="ts" module>
  export const meta = { title: 'Meshed gears' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';
  import { gear } from '../../../../ui/hud/gear.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  const big = gear(11, 49, 39);
  const small = gear(8, 49, 35);
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".26" stop-color="#f8e2a6" /><stop offset=".48" stop-color="#a98240" /><stop offset=".62" stop-color="#6f5126" /><stop offset=".8" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
    </defs>
    <g transform="translate(-6 10) scale(.82)"><g class="big">
      <path d={big} fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="3" stroke-linejoin="round" />
      <circle cx="50" cy="50" r="22" fill="#1b1318" />
      <circle cx="50" cy="50" r="9" fill="url(#{uid}-g)" />
    </g></g>
    <g transform="translate(58 -4) scale(.48)"><g class="small">
      <path d={small} fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="5" stroke-linejoin="round" />
      <circle cx="50" cy="50" r="13" fill="#1b1318" />
    </g></g>
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.18); }
  .big, .small { transform-origin: 50px 50px; transition: rotate .6s cubic-bezier(.3,.7,.3,1.15); }
  button:is(:hover, :focus-visible) .big { rotate: 65deg; }
  button:is(:hover, :focus-visible) .small { rotate: -90deg; }
  @media (prefers-reduced-motion: reduce) { .big, .small { transition: none; } }
</style>
