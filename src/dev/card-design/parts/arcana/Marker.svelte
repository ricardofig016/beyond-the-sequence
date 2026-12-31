<script lang="ts">
  import type { PathwayRef } from '../../model.ts';
  import { GENERIC, roman } from '../palette.ts';

  /** The pathway on a silk marker, grey and short for generic cards. */
  let { pathway }: { pathway: PathwayRef | undefined } = $props();
  const label = $derived(pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic');
</script>

<div class="marker" class:generic={!pathway} style:--path={pathway?.color ?? GENERIC} role="img" aria-label={label} title={label}>
  <i></i>
  {#if pathway}<span><img src={pathway.symbol.color} alt="" draggable="false" /></span><b>{roman[pathway.sequence]}</b>{/if}
</div>

<style>
  .marker { position: relative; width: 52px; height: 134px; }
  .generic { height: 92px; }
  i { position: absolute; inset: 0; background: #160d09; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); }
  i::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(90deg, #0004, #fff3 40%, #0003), var(--path); border-inline: 3px double #f3e7c6; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%); }
  span { position: absolute; left: 5px; top: 38px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: #140d14; border: 2px solid #f3e7c6; box-sizing: border-box; }
  img { width: 30px; height: 30px; object-fit: contain; }
  b { position: absolute; left: 6px; right: 6px; top: 86px; font: 700 17px/22px var(--font-display); text-align: center; color: #fff6de; background: #140d14; border-radius: 3px; }
</style>
