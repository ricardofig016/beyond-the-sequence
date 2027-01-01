<script lang="ts" module>
  export const meta = { title: 'Meshed gears IV' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';
  import { gear } from '../../../../ui/hud/gear.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  // Two machined brass cogs (10 and 7 teeth): pierced faces, bevels and bolted hubs.
  const wheel = gear(10, 34.5, 25.5);
  const pinion = gear(7, 25.5, 16.5);
  const hex = (r: number) => Array.from({ length: 6 }, (_, i) => `${(Math.cos(i * Math.PI / 3) * r).toFixed(2)},${(Math.sin(i * Math.PI / 3) * r).toFixed(2)}`).join(' ');
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-brass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d6a32" /><stop offset=".24" stop-color="#f8e2a6" /><stop offset=".46" stop-color="#b08a45" /><stop offset=".6" stop-color="#6f5126" /><stop offset=".79" stop-color="#eecf88" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
      <linearGradient id="{uid}-iron" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#5c565a" /><stop offset=".25" stop-color="#d3cbc2" /><stop offset=".47" stop-color="#787074" /><stop offset=".62" stop-color="#48424a" /><stop offset=".8" stop-color="#a59c98" /><stop offset="1" stop-color="#423c41" />
      </linearGradient>
    </defs>
    <g transform="translate(34.8 62.5)">
      <g class="turn" style:--by="108deg">
        <g transform="rotate(-51.16)">
          <path d={wheel} transform="translate(-50 -50)" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.4" stroke-linejoin="round" />
        </g>
      </g>
      <!-- The sunk face and its lit lip stay put, so the light never moves. -->
      <circle r="21" fill="#5a401c" stroke="#2a1c0c" stroke-width="1.4" />
      <circle r="19.6" fill="url(#{uid}-brass)" opacity=".5" />
      <g class="turn" style:--by="108deg">
        {#each [0, 90, 180, 270] as turn (turn)}<circle cy="-14" r="4.6" fill="#1b1318" stroke="#eecf8899" stroke-width=".9" transform="rotate({turn + 20})" />{/each}
      </g>
      <circle r="9.5" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.4" />
      <polygon points={hex(5.4)} fill="url(#{uid}-iron)" stroke="#1a1108" stroke-width="1.2" />
    </g>
    <g transform="translate(74.2 29.5)">
      <g class="turn" style:--by="-154.2857deg">
        <g transform="rotate(47.04)">
          <path d={pinion} transform="translate(-50 -50)" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.4" stroke-linejoin="round" />
        </g>
      </g>
      <circle r="11.5" fill="#5a401c" stroke="#2a1c0c" stroke-width="1.2" />
      <circle r="8.6" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1" />
      <g class="turn" style:--by="-154.2857deg"><polygon points={hex(4.6)} fill="url(#{uid}-iron)" stroke="#1a1108" stroke-width="1.2" /></g>
    </g>
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.18); }
  /* One shared duration and curve keeps the teeth engaged through the whole turn. */
  .turn { transition: rotate .8s cubic-bezier(.35,.6,.3,1); }
  button:is(:hover, :focus-visible) .turn { rotate: var(--by); }
  @media (prefers-reduced-motion: reduce) { .turn { transition: none; } }
</style>
