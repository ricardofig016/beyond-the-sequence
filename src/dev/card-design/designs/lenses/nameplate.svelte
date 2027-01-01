<script lang="ts" module>
  export const meta = { title: 'Nameplate', kind: 'lens' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import '../../../../ui/hud/material.ts';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<div class="m-plate" role="group" aria-label="Read the cards as">
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}>
      <info.icon size={22} strokeWidth={2.2} />
      <span><b>{info.label}</b></span>
      <kbd>{index + 1}</kbd>
    </button>
  {/each}
</div>

<style>
  .m-plate { display: inline-flex; }
  button { padding: 0; border: 0; background: none; }
  kbd { font: 700 .75rem var(--font-display); color: var(--muted); }
  button[aria-pressed='true'] kbd { color: var(--gold-bright); }
  button { position: relative; display: flex; align-items: center; justify-content: center; height: 38px; min-width: 64px; padding: 0 .9rem; color: var(--muted); }
  button + button { border-left: 1px solid #c9a45c44; }
  button:hover { color: var(--ink); }
  button[aria-pressed='true'] { color: var(--tint); background: radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--tint) 30%, transparent), transparent 70%); }
  button::after { content: ''; position: absolute; left: 12px; right: 12px; bottom: 0; height: 2px; background: var(--tint); scale: 0 1; transition: scale .2s; }
  button[aria-pressed='true']::after { scale: 1 1; }
  /* Only the chosen challenge spells out its name. */
  span { display: grid; grid-template-columns: 0fr; transition: grid-template-columns .25s; }
  b { overflow: hidden; white-space: nowrap; font: 700 .8rem var(--font-display); letter-spacing: .12em; text-transform: uppercase; }
  button[aria-pressed='true'] span { grid-template-columns: 1fr; }
  button[aria-pressed='true'] b { padding-left: .55rem; }
  kbd { position: absolute; right: 4px; top: -2px; font-size: .6rem; opacity: .7; }
</style>
