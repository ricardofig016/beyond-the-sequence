<script lang="ts" module>
  export const meta = { title: 'Card pile II' };
</script>

<script lang="ts">
  import type { DeckProps } from '../../model.ts';

  let { hud, onclick, width = 34 }: DeckProps = $props();
</script>

<button type="button" style:--w="{width}px" style:--way={hud.pathway.color} {onclick} data-tip="Deck · {hud.deck} cards" aria-label="Open deck, {hud.deck} cards">
  <i></i><i></i>
  <i><img src={hud.pathway.symbol.line} alt="" /></i>
  <b>{hud.deck}</b>
</button>

<style>
  button { position: relative; flex: none; width: calc(var(--w) + 6px); height: calc(var(--w) * 1.4 + 6px); padding: 0; border: 0; background: none; pointer-events: auto; }
  i { position: absolute; left: 0; top: 0; display: grid; place-items: center; width: var(--w); height: calc(var(--w) * 1.4); border: 1.5px solid #c9a45c; border-radius: 4px; background: oklch(from var(--way) .26 min(c, .09) h); box-shadow: 0 2px 4px #000a; transition: transform .16s cubic-bezier(.2,.8,.25,1.3); }
  i:nth-of-type(1) { translate: 6px 6px; }
  i:nth-of-type(2) { translate: 3px 3px; }
  i:nth-of-type(3)::after { content: ''; position: absolute; inset: 2px; border: 1px solid #c9a45c66; border-radius: 2px; }
  img { width: 114%; max-width: none; opacity: .95; filter: brightness(0) invert(.86) sepia(.65) drop-shadow(0 1px 1px #000); }
  button:is(:hover, :focus-visible) i:nth-of-type(1) { transform: rotate(9deg) translateX(3px); }
  button:is(:hover, :focus-visible) i:nth-of-type(3) { transform: rotate(-7deg) translate(-2px, -2px); }
  b { position: absolute; right: -4px; bottom: -4px; min-width: 22px; padding: 0 4px; border: 1px solid #120c08; border-radius: 11px; font: 700 13px/20px var(--font-display); font-variant-numeric: lining-nums; color: #1a1210; background: #f0cf86; }
</style>
