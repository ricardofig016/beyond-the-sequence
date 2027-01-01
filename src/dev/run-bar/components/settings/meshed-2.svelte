<script lang="ts" module>
  export const meta = { title: 'Meshed gears II' };
</script>

<script lang="ts">
  import type { SettingsProps } from '../../../../ui/hud/model.ts';
  import { gear } from '../../../../ui/hud/gear.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
  const uid = $props.id();
  // Pitch radii follow the tooth counts, so the two wheels mesh and turn at the right ratio.
  const flywheel = gear(14, 31, 25);
  const pinion = gear(9, 21, 15);
  const rivets = [[14, 45], [13, 83], [55, 87], [86, 53], [89, 15], [56, 13]];
</script>

<button type="button" style:--size="{size * 1.25}px" {onclick} data-tip="Settings" aria-label="Settings">
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="{uid}-brass" gradientUnits="userSpaceOnUse" x1="50" y1="8" x2="94" y2="56">
        <stop offset="0" stop-color="#a47c3c" /><stop offset=".3" stop-color="#f8e2a6" /><stop offset=".55" stop-color="#a98240" /><stop offset=".8" stop-color="#e0bd74" /><stop offset="1" stop-color="#6d4f23" />
      </linearGradient>
      <linearGradient id="{uid}-iron" gradientUnits="userSpaceOnUse" x1="14" y1="36" x2="62" y2="90">
        <stop offset="0" stop-color="#6c6668" /><stop offset=".28" stop-color="#b9b0a8" /><stop offset=".5" stop-color="#5d575a" /><stop offset=".75" stop-color="#857d7b" /><stop offset="1" stop-color="#332e33" />
      </linearGradient>
      <linearGradient id="{uid}-plate" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#4a4044" /><stop offset=".45" stop-color="#2a2327" /><stop offset="1" stop-color="#141013" />
      </linearGradient>
    </defs>

    <!-- A riveted boiler plate carries both axles. -->
    <path d="M4 38L46 4H96L97 62L64 97H6Z" fill="url(#{uid}-plate)" stroke="#0b0709" stroke-width="3" stroke-linejoin="round" />
    <path d="M8 40L47.5 8H92.5L93 60L62.5 93H10Z" fill="none" stroke="#b08a4566" stroke-width="1.2" stroke-linejoin="round" />
    {#each rivets as [x, y] (`${x} ${y}`)}
      <circle cx={x} cy={y} r="3" fill="url(#{uid}-brass)" stroke="#0b0709" stroke-width="1" />
    {/each}

    <g transform="translate(36 62)">
      <g class="big"><g transform="rotate(3.5)">
        <g transform="translate(-50 -50)"><path d={flywheel} fill="url(#{uid}-iron)" stroke="#120d10" stroke-width="2" stroke-linejoin="round" /></g>
        <circle r="19.5" fill="#1b1518" stroke="#0b0709" stroke-width="1.5" />
        {#each [0, 60, 120, 180, 240, 300] as turn (turn)}<path d="M-2.6 0L-1.6 -20H1.6L2.6 0Z" fill="#8a827e" transform="rotate({turn})" />{/each}
      </g></g>
    </g>
    <g transform="translate(71.2 32.4)">
      <g class="small"><g transform="rotate(27.6)">
        <g transform="translate(-50 -50)"><path d={pinion} fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="2" stroke-linejoin="round" /></g>
        {#each [0, 90, 180, 270] as turn (turn)}<circle cy="-9" r="3.2" fill="#1b1318" transform="rotate({turn})" />{/each}
      </g></g>
      <circle r="4.5" fill="url(#{uid}-brass)" stroke="#1a1108" stroke-width="1.5" />
    </g>

    <!-- The connecting rod rides a crank pin on the flywheel and drives it like an engine. -->
    <g transform="translate(36 62)">
      <g class="big">
        <path d="M0 0L13 7" stroke="#120d10" stroke-width="8" stroke-linecap="round" />
        <path d="M0 0L13 7" stroke="url(#{uid}-brass)" stroke-width="5" stroke-linecap="round" />
        <circle cx="13" cy="7" r="3" fill="#2a1c10" stroke="#f0cf86" stroke-width="1.2" />
      </g>
      <circle r="6.5" fill="url(#{uid}-brass)" stroke="#120d10" stroke-width="1.8" />
      <path d="M-3 0H3M0 -3V3" stroke="#3a2812" stroke-width="1.6" />
    </g>

    <g class="steam" fill="#e9e2d6">
      <circle cx="20" cy="26" r="6" /><circle cx="12" cy="17" r="8" /><circle cx="23" cy="9" r="5" />
    </g>
  </svg>
</button>

<style>
  button { flex: none; width: var(--size); height: var(--size); padding: 0; border: 0; background: none; pointer-events: auto; }
  svg { display: block; width: 100%; height: 100%; overflow: visible; filter: drop-shadow(0 3px 3px #000c); }
  button:is(:hover, :focus-visible) svg { filter: drop-shadow(0 3px 3px #000c) brightness(1.15); }
  .big, .small { transition: rotate .9s cubic-bezier(.35,.6,.3,1); }
  /* Three teeth of the flywheel: 3/14 of a turn, which is 3/9 of the pinion's. */
  button:is(:hover, :focus-visible) .big { rotate: 77.14deg; }
  button:is(:hover, :focus-visible) .small { rotate: -120deg; }
  .steam { opacity: 0; }
  @media (prefers-reduced-motion: no-preference) {
    button:is(:hover, :focus-visible) .steam { animation: puff .9s ease-out; }
  }
  @media (prefers-reduced-motion: reduce) { .big, .small { transition: none; } }
  @keyframes puff { from { opacity: .45; translate: 4px 8px; } to { opacity: 0; translate: -5px -9px; } }
</style>
