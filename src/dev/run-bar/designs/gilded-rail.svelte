<script lang="ts" module>
  export const meta = { title: 'Gilded rail' };
</script>

<script lang="ts">
  import { Coins } from '@lucide/svelte';
  import SequenceCrest from '../../../ui/card/SequenceCrest.svelte';
  import Count from '../../../ui/hud/Count.svelte';
  import { parts } from '../picks.svelte.ts';
  import type { HudProps } from '../../../ui/hud/model.ts';

  let { hud, onDeck, onSettings }: HudProps = $props();
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <header>
    <div class="side left">
      <!-- The Sequence 1 halo reaches far above its emblem, so that one hangs lower. -->
      <div class="crest" class:haloed={hud.pathway.sequence === 1}><SequenceCrest pathway={hud.pathway} size={70} /></div>
      <div class="who">
        <strong>{hud.pathway.name}</strong>
        <span>Sequence {hud.pathway.sequence}: {hud.pathway.sequenceName}</span>
      </div>
      <i class="rule" aria-hidden="true"></i>
      <parts.Convergence value={hud.convergence} size={38} />
      <parts.Vitals {hud} icon={parts.stabilityIcon} />
    </div>

    <div class="floor"><div data-tip="Floor {hud.floor}"><small>Floor</small><Count value={hud.floor} /></div></div>

    <div class="side right">
      <div class="money" data-tip="Money · {hud.money}"><Coins size={20} /><Count value={hud.money} /></div>
      <i class="rule" aria-hidden="true"></i>
      <parts.Deck {hud} onclick={onDeck} width={30} />
      <parts.Settings onclick={onSettings} />
    </div>
  </header>
  <div class="held">
    <div class="items">
      {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
    </div>
    <div class="belt">
      {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
    </div>
  </div>
</div>

<style>
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font-family: var(--font-display); }
  header { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 68px; padding: 6px 20px; background: linear-gradient(#241b23, #150f15); border-bottom: 2px solid #c9a45c; box-shadow: 0 3px 0 #150f15, 0 4px 0 #c9a45c77, 0 10px 24px #000b; pointer-events: auto; }
  .side { display: flex; align-items: center; gap: 14px; }
  .left { padding-left: 90px; }
  .right { justify-content: flex-end; }
  .crest { position: absolute; left: 22px; top: 6px; filter: drop-shadow(0 6px 6px #000c); }
  .crest.haloed { top: 30px; }
  .who { display: flex; flex-direction: column; line-height: 1.25; white-space: nowrap; }
  strong { font-size: 17px; letter-spacing: .06em; color: oklch(from var(--way) .82 min(c, .11) h); }
  span { font: italic 15px var(--font-body); color: #c6b89e; }
  /* A fading brass line with a stud, between groups. */
  .rule { position: relative; flex: none; width: 1px; height: 40px; background: linear-gradient(transparent, #c9a45c99 30% 70%, transparent); }
  .rule::after { content: ''; position: absolute; left: -2.5px; top: calc(50% - 3px); width: 6px; height: 6px; rotate: 45deg; background: #c9a45c; box-shadow: 0 0 0 2px #1d161c; }
  .money { display: flex; align-items: center; justify-content: flex-end; gap: 7px; min-width: 66px; font-size: 18px; color: #e3c15a; pointer-events: auto; }
  .money :global(svg) { transition: rotate .2s cubic-bezier(.2,.8,.25,1.3); }
  .money:hover :global(svg) { rotate: -18deg; }
  /* Hangs from the middle of the rail. Only its tip reaches up into it, below the text. */
  .floor { position: absolute; left: 50%; top: calc(100% - 11px); translate: -50%; }
  .floor div { position: relative; isolation: isolate; display: grid; place-content: center; justify-items: center; width: 76px; height: 76px; }
  .floor div::before { content: ''; position: absolute; inset: 12px; z-index: -1; rotate: 45deg; background: #1d161c; border: 2px solid #c9a45c; box-shadow: inset 0 0 0 3px #1d161c, inset 0 0 0 4px #c9a45c66, 0 4px 10px #000b; transition: border-color .15s, box-shadow .15s; }
  .floor div:hover::before { border-color: #f0cf86; box-shadow: inset 0 0 0 3px #1d161c, inset 0 0 0 4px #f0cf86aa, 0 0 14px #c9a45c88; }
  .floor :global(span) { font: 21px/21px var(--font-display); color: #e8dab8; }
  .floor small { margin-top: 3px; font-size: 8px; line-height: 10px; letter-spacing: .1em; text-transform: uppercase; color: #c6b89e; }
  /* Both rows of possessions stop short of the middle, where the floor hangs. */
  .held { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding: 20px 20px 0 110px; }
  .items, .belt { display: flex; flex-wrap: wrap; gap: 14px 10px; }
  .items { max-width: calc(50% - 90px); }
  .belt { justify-content: flex-end; max-width: 33%; margin-left: auto; }
</style>
