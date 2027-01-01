<script lang="ts" module>
  export const meta = { title: 'Valve wheel' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();

</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-g" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="92" y2="92">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".26" stop-color="#f8e2a6" /><stop offset=".48" stop-color="#a98240" /><stop offset=".62" stop-color="#6f5126" /><stop offset=".8" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
    </defs>
    <g class="wheel">
      {#each [0, 72, 144, 216, 288] as turn (turn)}<path d="M46 50L47.5 14H52.5L54 50Z" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="1.5" transform="rotate({turn} 50 50)" />{/each}
      <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1108" stroke-width="15" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="url(#{uid}-g)" stroke-width="11" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="#fff3" stroke-width="1.5" />
      <circle cx="50" cy="50" r="13" fill="url(#{uid}-g)" stroke="#1a1108" stroke-width="2" />
      <rect x="45" y="45" width="10" height="10" fill="#2a1c10" stroke="#0b0709" />
    </g>
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.18); }
  .wheel { transform-origin: 50px 50px; transition: rotate .45s cubic-bezier(.3,.7,.3,1.3); }
  button:is(:hover, :focus-visible) .wheel { rotate: 72deg; }
  @media (prefers-reduced-motion: reduce) { .wheel { transition: none; } }
</style>
