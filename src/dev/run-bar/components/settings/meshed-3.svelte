<script lang="ts" module>
  export const meta = { title: 'Meshed gears III' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../model.ts';
  import { gear } from './gear.ts';

  // As tall as the deck's card pile beside it; the two wheels sit on a diagonal, so a smaller box reads as undersized.
  let { onclick, size = 54 }: SettingsProps = $props();
  const uid = $props.id();
  // A spoked cast-iron wheel (12 teeth) driving a brass pinion (8). Both have a tooth pitch of 5.4 units radius per tooth.
  const wheel = gear(12, 36.45, 28.35);
  const pinion = gear(8, 25.65, 17.55);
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
    <g transform="translate(36.5 63.5)">
      <g class="turn" style:--by="90deg">
        <g transform="rotate(-54.3)">
          <!-- Spokes first, so the cut-out rim closes over their ends. -->
          {#each [0, 72, 144, 216, 288] as turn (turn)}
            <path d="M-4.6 0L-3 -23H3L4.6 0Z" fill="#8b8286" stroke="#120d10" stroke-width="1.2" transform="rotate({turn})" />
            <path d="M-1.6 -8L-1 -20" stroke="#d3cbc2" stroke-width="1.4" stroke-linecap="round" transform="rotate({turn})" />
          {/each}
          <path d="{wheel}M71 50a21 21 0 1 0-42 0a21 21 0 1 0 42 0Z" transform="translate(-50 -50)" fill="url(#{uid}-iron)" fill-rule="evenodd" stroke="#120d10" stroke-width="1.4" stroke-linejoin="round" />
        </g>
      </g>
      <circle r="23.6" fill="none" stroke="#fff3" stroke-width="1" stroke-dasharray="40 108" stroke-dashoffset="-82" />
      <circle r="9" fill="url(#{uid}-brass)" stroke="#120d10" stroke-width="1.8" />
      <circle r="3.4" fill="#1b1318" />
    </g>
    <g transform="translate(74.9 25.1)">
      <g class="turn" style:--by="-135deg">
        <g transform="rotate(53.55)">
          <path d={pinion} transform="translate(-50 -50)" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.4" stroke-linejoin="round" />
          {#each [0, 90, 180, 270] as turn (turn)}<circle cy="-11" r="2.6" fill="#1b1318" transform="rotate({turn})" />{/each}
        </g>
      </g>
      <circle r="6.4" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.5" />
      <circle r="2.6" fill="#1b1318" />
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
