<script lang="ts" module>
  export const meta = {
    title: 'Artwork ratio',
    kind: 'study' as const,
    uses: ['card' as const],
    note: 'Proposal: paint 5:7, the card\'s own shape, with the subject inside the dashed square. Every window below crops from that one file. Use "Try an image".',
  };
</script>

<script lang="ts">
  import Artwork from '../../Artwork.svelte';
  import type { StudyProps } from '../../model.ts';

  let { card }: StudyProps = $props();
  const crops = [
    { title: '5:7 full card', width: 250, height: 350 },
    { title: '4:5 tall window', width: 250, height: 312 },
    { title: '1:1 circle or square', width: 250, height: 250 },
    { title: '4:3 short window', width: 250, height: 188 },
  ];
</script>

<ul>
  {#each crops as crop (crop.title)}
    <li>
      <div style:width="{crop.width}px" style:height="{crop.height}px">
        <Artwork {card} />
        <i></i>
      </div>
      <span>{crop.title}</span>
    </li>
  {/each}
</ul>

<style>
  ul { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: center; gap: 1.5rem; margin: 0; padding: 0; list-style: none; }
  li { display: grid; justify-items: center; gap: .6rem; }
  div { position: relative; overflow: hidden; border: 1px solid var(--gold); background: radial-gradient(circle at 50% 35%, #3b2b42, #0d090e); }
  i { position: absolute; left: 10%; right: 10%; top: 35%; translate: 0 -50%; aspect-ratio: 1; border: 1px dashed #fff8; }
  span { font-size: .85rem; color: var(--muted); }
</style>
