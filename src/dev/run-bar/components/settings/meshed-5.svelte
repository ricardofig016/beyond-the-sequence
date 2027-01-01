<script lang="ts" module>
  export const meta = { title: 'Meshed gears V' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';
  import { gear } from '../../../../ui/hud/gear.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  // A small gear train: one iron wheel (11 teeth) turning two brass pinions (7 each).
  const wheel = gear(11, 31.25, 23.75);
  const pinion = gear(7, 21.25, 13.75);
  const pinions = [{ x: 44.3, y: 22.1, turn: 32.52 }, { x: 77.8, y: 69.9, turn: 32.2 }];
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
    <g transform="translate(32.5 66)">
      <g class="turn" style:--by="98.1818deg">
        <g transform="rotate(0)">
          <path d={wheel} transform="translate(-50 -50)" fill="url(#{uid}-iron)" stroke="#120d10" stroke-width="1.4" stroke-linejoin="round" />
          {#each [0, 60, 120, 180, 240, 300] as turn (turn)}<circle cy="-13" r="4" fill="#1b1318" transform="rotate({turn})" />{/each}
        </g>
      </g>
      <circle r="7" fill="url(#{uid}-brass)" stroke="#120d10" stroke-width="1.6" />
      <circle r="2.6" fill="#1b1318" />
    </g>
    {#each pinions as { x, y, turn } (x)}
      <g transform="translate({x} {y})">
        <g class="turn" style:--by="-154.2857deg">
          <g transform="rotate({turn})">
            <path d={pinion} transform="translate(-50 -50)" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.4" stroke-linejoin="round" />
          </g>
        </g>
        <circle r="7" fill="#5a401c" stroke="#2a1c0c" stroke-width="1" />
        <circle r="4.6" fill="url(#{uid}-iron)" stroke="#120d10" stroke-width="1.2" />
        <circle r="1.7" fill="#1b1318" />
      </g>
    {/each}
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
