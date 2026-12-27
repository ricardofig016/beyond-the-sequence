<script lang="ts">
  import type { PathwayRef } from '../model.ts';

  /** A wax seal carrying the pathway symbol and the Sequence number. */
  let { pathway, size = 64 }: { pathway: PathwayRef; size?: number } = $props();
</script>

<span class="seal" style:--tint={pathway.color} style:--size="{size}px" title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
  <img src={pathway.symbol.line} alt={pathway.name} draggable="false" />
  <b>{pathway.sequence}</b>
</span>

<style>
  .seal {
    position: relative; flex: none; display: grid; place-items: center;
    width: var(--size); height: var(--size);
    border-radius: 47% 53% 50% 50% / 52% 48% 52% 48%;
    background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--tint) 55%, #5a3a3a), color-mix(in srgb, var(--tint) 30%, #140b0d) 75%);
    box-shadow: inset 0 0 0 2px rgb(255 255 255 / .12), inset 0 0 0 calc(var(--size) / 11) rgb(0 0 0 / .2), 0 3px 7px rgb(0 0 0 / .7);
  }
  img { width: 72%; height: 72%; object-fit: contain; filter: brightness(0) invert(.92); }
  b {
    position: absolute; right: -4px; bottom: -4px; display: grid; place-items: center;
    width: calc(var(--size) * .46); height: calc(var(--size) * .46);
    border: 2px solid var(--tint); border-radius: 50%; background: #120d10; color: #fff3d6;
    font: 700 calc(var(--size) * .26)/1 var(--font-display);
  }
</style>
