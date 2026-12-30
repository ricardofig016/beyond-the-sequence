<script lang="ts">
  import { methodInfo } from '../../../../ui/challenges.ts';
  import type { InvestigationMethod } from '../../model.ts';
  import { methodEffects } from '../challenges/challenges-methods.ts';

  /** An investigation method as a struck amulet or a black divining stone. */
  let { method, look }: { method: InvestigationMethod; look: 'amulet' | 'stone' } = $props();
  const info = $derived(methodInfo[method]);
</script>

<span class={look} role="img" aria-label="{info.label}. {methodEffects[method]}" title="{info.label}: {methodEffects[method]}">
  <info.icon size={27} strokeWidth={2.3} />
</span>

<style>
  span { display: grid; place-items: center; width: 44px; height: 44px; cursor: help; }
  .amulet { border-radius: 50%; color: #24170a; background: radial-gradient(circle at 35% 28%, #fbe9b4, #b08a45 55%, #6c4c1f); border: 2px solid #1d1207; box-shadow: inset 0 0 0 3px #7d5b28, inset 0 0 0 4px #ecd08e99, 0 3px 6px #0009; }
  .stone { color: #f4ecd9; background: radial-gradient(circle at 35% 25%, #5b5360, #17121a 70%); border: 2px solid #f4ecd9; border-radius: 48% 52% 44% 56% / 55% 46% 54% 45%; box-shadow: 0 0 0 2px #17121a, 0 4px 6px #0008; }
</style>
