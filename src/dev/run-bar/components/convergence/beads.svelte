<script lang="ts" module>
  export const meta = { title: 'Ten beads' };
</script>

<script lang="ts">
  import { convergenceTip, type ConvergenceProps } from '../../../../ui/hud/model.ts';

  let { value, size = 40 }: ConvergenceProps = $props();
  const beads = Array.from({ length: 10 }, (_, i) => i);
</script>

<div role="img" aria-label={convergenceTip(value)} data-tip={convergenceTip(value)} style:--size="{size}px">
  {#each beads as bead (bead)}<i class:lit={bead < value}></i>{/each}
</div>

<style>
  div { position: relative; flex: none; width: var(--size); height: var(--size); pointer-events: auto; font-family: var(--font-display); color: #f1e4c2; }
  div { display: grid; grid-template-columns: repeat(5, 1fr); align-content: center; place-items: center; row-gap: 7px; width: calc(var(--size) * 1.35); }
  i { width: 7px; height: 7px; rotate: 45deg; border: 1px solid #8d7a58; background: #1d161c; }
  i.lit { background: #e0525a; border-color: #f0cf86; box-shadow: 0 0 6px #e0525a; }
</style>
