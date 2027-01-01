<script lang="ts" module>
  export const meta = { title: 'Wax seals', kind: 'lens' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import '../../../../ui/hud/material.ts';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<div role="group" aria-label="Read the cards as">
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}>
      <span><info.icon size={28} strokeWidth={2.4} /></span>
      <kbd>{index + 1}</kbd>
    </button>
  {/each}
</div>

<style>
  div { display: inline-flex; gap: 1.25rem; }
  button { padding: 0; border: 0; background: none; }
  kbd { font: 700 .75rem var(--font-display); color: var(--muted); }
  button[aria-pressed='true'] kbd { color: var(--gold-bright); }
  button { display: grid; justify-items: center; gap: 6px; }
  span { display: grid; place-items: center; width: 50px; height: 50px; color: #241510; background: var(--tint); border-radius: 46% 54% 50% 50% / 55% 48% 52% 45%; box-shadow: inset 0 0 0 4px #0003, inset 0 2px 3px #fff5, 0 3px 6px #000a; filter: saturate(.5) brightness(.6); transition: scale .14s, filter .14s; }
  button:nth-of-type(2) span { rotate: 40deg; }
  button:nth-of-type(3) span { rotate: -25deg; }
  button:nth-of-type(2) span :global(svg) { rotate: -40deg; }
  button:nth-of-type(3) span :global(svg) { rotate: 25deg; }
  button:hover span { filter: saturate(.8) brightness(.85); }
  button[aria-pressed='true'] span { scale: 1.18; filter: none; box-shadow: inset 0 0 0 4px #0003, inset 0 2px 3px #fff5, 0 0 0 3px #23161d, 0 0 18px var(--tint); }
</style>
