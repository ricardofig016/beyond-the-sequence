<script lang="ts" module>
  export const meta = {
    title: 'Spirituality cost',
    kind: 'study' as const,
    note: 'Four SVG emblems, each from something in the novel. Shown normal, reduced, raised and at small sizes.',
  };
</script>

<script lang="ts">
  import type { StudyProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';

  let { card }: StudyProps = $props();
  const variants = [
    { id: 'flame', title: 'Ritual flame', note: 'Spirituality as what a ritual burns. Reads as a shape even when tiny.' },
    { id: 'eye', title: 'Spirit Vision', note: 'An open eye in an astrological dial.' },
    { id: 'cogitation', title: 'Cogitation', note: 'The imagined sphere a Beyonder concentrates on.' },
    { id: 'threads', title: 'Spirit Body Threads', note: 'Thin black lines running out from a crystal.' },
  ] as const;
</script>

<ul>
  {#each variants as variant (variant.id)}
    <li>
      <h2>{variant.title}</h2>
      <Cost {card} variant={variant.id} size={150} />
      <div>
        <Cost card={{ ...card, cost: 0, baseCost: 1 }} variant={variant.id} size={64} />
        <Cost card={{ ...card, cost: 3, baseCost: 1 }} variant={variant.id} size={64} />
        <Cost {card} variant={variant.id} size={40} />
        <Cost {card} variant={variant.id} size={28} />
      </div>
      <span>{variant.note}</span>
    </li>
  {/each}
</ul>

<style>
  ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
  li { display: grid; justify-items: center; align-content: start; gap: 1.25rem; padding: 1.25rem; border: 1px solid var(--line); border-radius: 6px; background: var(--panel); text-align: center; }
  h2 { font-size: 1rem; }
  li > div { display: flex; align-items: center; gap: .9rem; min-height: 64px; }
  span { color: var(--muted); }
</style>
