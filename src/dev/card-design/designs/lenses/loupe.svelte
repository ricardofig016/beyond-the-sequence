<script lang="ts" module>
  export const meta = { title: 'Loupe', kind: 'lens' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import '../../../../ui/hud/material.ts';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<div class="lens">
  <div class="m-plate" role="group" aria-label="Read the cards as" style:--at={challengeTypes.indexOf(value)}>
    {#each challengeTypes as type, index (type)}
      {@const info = challengeInfo[type]}
      <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}>
        <info.icon size={24} strokeWidth={2.2} />
        <kbd>{index + 1}</kbd>
      </button>
    {/each}
    <i aria-hidden="true" style:--tint={challengeInfo[value].tint}></i>
  </div>
  <strong class="m-stamp">{challengeInfo[value].label}</strong>
</div>

<style>
  .lens { display: grid; justify-items: center; gap: 14px; }
  .m-plate { display: flex; }
  button { padding: 0; border: 0; background: none; }
  kbd { font: 700 .75rem var(--font-display); color: var(--muted); }
  button[aria-pressed='true'] kbd { color: var(--gold-bright); }
  button { display: grid; justify-items: center; align-content: center; gap: 4px; width: 68px; height: 56px; color: var(--muted); }
  button :global(svg) { transition: scale .25s, color .2s; }
  button:hover { color: var(--ink); }
  button[aria-pressed='true'] { color: var(--tint); }
  button[aria-pressed='true'] :global(svg) { scale: 1.3; }
  button kbd { font-size: .65rem; translate: 0 5px; }
  /* A brass magnifying glass that slides over the chosen challenge. */
  i { position: absolute; left: 10px; top: -8px; width: 48px; height: 48px; border-radius: 50%; translate: calc(var(--at) * 68px) 0; pointer-events: none; transition: translate .35s cubic-bezier(.3,1.4,.5,1); filter: drop-shadow(0 4px 4px #000c); }
  i::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: var(--brass); -webkit-mask: radial-gradient(closest-side, #0000 82%, #000 84%); mask: radial-gradient(closest-side, #0000 82%, #000 84%); }
  i::after { content: ''; position: absolute; left: 39px; top: 39px; width: 24px; height: 7px; border-radius: 2px 4px 4px 2px; background: var(--brass-rod); transform-origin: 0 50%; rotate: 45deg; translate: 1px -3px; }
  strong { font: 700 .8rem var(--font-display); letter-spacing: .2em; text-transform: uppercase; }
</style>
