<script lang="ts" module>
  export const meta = { title: 'Fanned hand' };
</script>

<script lang="ts">
  import type { DeckProps } from '../../../../ui/hud/model.ts';

  let { hud, onclick, width = 34 }: DeckProps = $props();
</script>

<button type="button" style:--w="{width}px" style:--way={hud.pathway.color} {onclick} data-tip="Deck · {hud.deck} cards" aria-label="Open deck, {hud.deck} cards">
  <i></i><i></i><i><b>{hud.deck}</b></i>
</button>

<style>
  button { position: relative; flex: none; width: calc(var(--w) * 1.5); height: calc(var(--w) * 1.4 + 6px); padding: 0; border: 0; background: none; pointer-events: auto; }
  i { position: absolute; left: calc(var(--w) * .25); top: 2px; display: grid; place-items: center; width: var(--w); height: calc(var(--w) * 1.4); border: 1.5px solid #c9a45c; border-radius: 4px; background: oklch(from var(--way) .28 min(c, .1) h); box-shadow: 0 2px 5px #000b; transform-origin: 50% 130%; transition: rotate .16s cubic-bezier(.2,.8,.25,1.3); }
  i:nth-of-type(1) { rotate: -15deg; }
  i:nth-of-type(2) { rotate: 15deg; }
  button:is(:hover, :focus-visible) i:nth-of-type(1) { rotate: -24deg; }
  button:is(:hover, :focus-visible) i:nth-of-type(2) { rotate: 24deg; }
  b { font: 700 15px var(--font-display); font-variant-numeric: lining-nums; color: #f1e4c2; }
</style>
