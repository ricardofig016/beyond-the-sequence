<script lang="ts" module>
  export const meta = { title: 'Strung beads', kind: 'lens' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import '../../../../ui/hud/material.ts';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<div role="group" aria-label="Read the cards as">
  <i aria-hidden="true"></i>
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}>
      <span><info.icon size={26} strokeWidth={2.3} /></span>
      <kbd>{index + 1}</kbd>
    </button>
  {/each}
</div>

<style>
  div { position: relative; display: inline-flex; gap: 1.5rem; padding: 0 1.25rem; }
  /* The rod runs through the middle of the beads. */
  i { position: absolute; left: 0; right: 0; top: 22px; height: 5px; border-radius: 3px; background: var(--brass-rod); box-shadow: 0 2px 4px #000c; }
  button { padding: 0; border: 0; background: none; }
  kbd { font: 700 .75rem var(--font-display); color: var(--muted); }
  button[aria-pressed='true'] kbd { color: var(--gold-bright); }
  button { position: relative; display: grid; justify-items: center; gap: 8px; }
  span { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; border: 3px solid #d9c9a0; background: #241a1f; color: var(--tint); box-shadow: 0 0 0 3px #0d080b, 0 4px 6px #000a; transition: scale .16s, background-color .16s; }
  button:hover span { scale: 1.08; }
  button[aria-pressed='true'] span { scale: 1.16; background: var(--tint); color: #180e0b; border-color: #fff3c8; box-shadow: 0 0 0 3px #0d080b, 0 0 16px var(--tint); }
</style>
