<script lang="ts" module>
  export const meta = { title: 'Buttons', kind: 'lens' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import type { LensProps } from '../../model.ts';

  let { value, onread }: LensProps = $props();
</script>

<div role="group" aria-label="Read the cards as">
  {#each challengeTypes as type, index (type)}
    {@const info = challengeInfo[type]}
    <button type="button" style:--tint={info.tint} aria-pressed={value === type} aria-label={info.label} title={info.label} onclick={() => onread(type)}><info.icon size={22} /><kbd>{index + 1}</kbd></button>
  {/each}
</div>

<style>
  div { display: inline-flex; gap: .4rem; }
  button { display: flex; align-items: center; gap: .5rem; height: auto; padding: .5rem 1rem; border: 2px solid var(--tint); border-radius: 4px; background: var(--panel); color: var(--tint); }
  button[aria-pressed='true'] { background: var(--tint); color: #180f0b; }
  kbd { font: 700 .8rem var(--font-display); }
</style>
