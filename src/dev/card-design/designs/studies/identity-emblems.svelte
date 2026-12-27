<script lang="ts" module>
  export const meta = {
    title: 'Spirit pendulum and others',
    kind: 'study' as const,
    note: 'Three new cost emblems from the novel in every cost state. The spirit pendulum is the one on the front.',
  };
</script>

<script lang="ts">
  import type { StudyProps } from '../../model.ts';
  import Cost from '../../parts/identity/identity-Cost.svelte';

  let { card }: StudyProps = $props();
  const base = $derived({ ...card, cost: 2, baseCost: 2, affordable: true });
  const states = $derived([
    ['Normal', base],
    ['Reduced', { ...base, cost: 1 }],
    ['Raised', { ...base, cost: 3 }],
    ['Cannot pay', { ...base, affordable: false }],
    ['Two digits', { ...base, cost: 10, baseCost: 10 }],
  ] as const);
  const variants = [
    { id: 'pendulum', title: 'Spirit pendulum', note: 'Klein’s topaz pendulum. Divination reads clockwise as good and counterclockwise as bad, so the arrow explains a changed cost. It hangs crooked and grey when you cannot pay.', source: 'https://lordofmysteries.wiki.gg/wiki/Divination_Art#Spirit_Pendulum_Divination' },
    { id: 'wall', title: 'Wall of spirituality', note: 'The sealed dome a performer raises with a silver dagger before a ritual. Good silhouette, but it reads as a helmet or bell when tiny.', source: 'https://lordofmysteries.wiki.gg/wiki/Ritualistic_Magic' },
    { id: 'aura', title: 'Ether Body aura', note: 'Spirit Vision shows a healthy aura thick and bright, an exhausted one thin and dark. The best "cannot pay" state of the three.', source: 'https://lordofmysteries.wiki.gg/wiki/Soul#Ether_Body' },
  ] as const;
</script>

{#each variants as variant (variant.id)}
  <section>
    <h2>{variant.title}</h2>
    <p>{variant.note} <a href={variant.source} target="_blank" rel="noreferrer">Wiki</a></p>
    <ul>
      {#each states as [label, state] (label)}
        <li><Cost card={state} variant={variant.id} size={90} /><Cost card={state} variant={variant.id} size={44} /><small>{label}</small></li>
      {/each}
    </ul>
  </section>
{/each}

<style>
  section { margin-bottom: 2rem; }
  h2 { font-size: 1.15rem; margin: 0 0 .25rem; }
  p { max-width: 44rem; margin: 0 0 .75rem; color: var(--muted); }
  ul { display: flex; flex-wrap: wrap; gap: .75rem; margin: 0; padding: 0; list-style: none; }
  li { display: grid; justify-items: center; align-content: end; gap: 14px; width: 130px; padding: 18px 8px 10px; background: #231d1f; border-radius: 4px; }
  small { color: var(--muted); }
</style>
