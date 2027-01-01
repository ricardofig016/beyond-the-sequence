<script lang="ts" module>
  export const meta = { title: 'Gilded rail II' };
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
    <div class="who-side">
      <div class="crest" class:haloed={hud.pathway.sequence === 1}><SequenceCrest pathway={hud.pathway} size={72} /></div>
      <div class="who m-stamp">
        <strong>{hud.pathway.name}</strong>
        <span>Sequence {hud.pathway.sequence}: {hud.pathway.sequenceName}</span>
      </div>
      <parts.Convergence value={hud.convergence} size={40} />
      <parts.Vitals {hud} icon={parts.stabilityIcon} />
    </div>
    <div class="tools">
      <div class="money m-plate" data-tip="Money · {hud.money}"><Coins size={18} /><Count value={hud.money} /></div>
      <parts.Deck {hud} onclick={onDeck} width={30} />
      <parts.Settings onclick={onSettings} />
    </div>
    <i class="moulding" aria-hidden="true"></i>
    <div class="floor m-plate m-stamp" data-tip="Floor {hud.floor}"><small>Floor</small><Count value={hud.floor} /></div>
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
  /* Smoked leather in the pathway's colour at the crest, fading to plain ink. */
  header { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 74px; padding: 6px 20px 12px; background: radial-gradient(ellipse 34% 180% at 6% 50%, oklch(from var(--way) .3 min(c, .08) h / .9), #0000), linear-gradient(#0000 60%, #0008), linear-gradient(#1b141ad6 0 0), var(--grain), #1b141a; box-shadow: 0 12px 24px #000c; pointer-events: auto; }
  header::before { content: ''; position: absolute; inset: 0 0 auto; height: 2px; background: #ffffff14; }
  /* A turned brass moulding with a groove under it, in place of a ruled line. */
  .moulding { position: absolute; inset: auto 0 -5px; height: 9px; background: linear-gradient(90deg, #0006, #0000 12% 30%, #ffffff55 38%, #0000 48% 70%, #ffffff3a 80%, #0005), var(--brass-rod); box-shadow: 0 -1px 0 #0b0709, 0 1px 0 #0b0709, 0 4px 0 #1b141a, 0 5px 0 #7d5c2a, 0 6px 0 #0b0709, 0 10px 14px #0009; }
  .who-side { display: flex; align-items: center; gap: 22px; padding-left: 92px; }
  .crest { position: absolute; z-index: 2; left: 20px; top: 8px; filter: drop-shadow(0 6px 6px #000c); }
  .crest.haloed { top: 30px; }
  .who { display: flex; flex-direction: column; line-height: 1.25; white-space: nowrap; }
  strong { font-size: 18px; letter-spacing: .08em; color: oklch(from var(--way) .85 min(c, .1) h); }
  .who span { font: italic 16px var(--font-body); color: #d9cbac; }
  .tools { display: flex; align-items: center; gap: 16px; }
  .money { display: flex; align-items: center; justify-content: center; gap: 7px; min-width: 104px; height: 44px; font-size: 18px; color: #f0cf86; pointer-events: auto; }
  .floor { position: absolute; z-index: 1; left: 50%; top: calc(100% - 8px); translate: -50%; display: grid; place-content: center; justify-items: center; width: 82px; height: 60px; font-size: 21px; line-height: 22px; filter: drop-shadow(0 6px 6px #000b); }
  .floor small { font-size: 8px; line-height: 9px; letter-spacing: .14em; text-transform: uppercase; color: #d9c08a; }
  .held { display: flex; justify-content: space-between; align-items: flex-start; gap: 24px; padding: 22px 20px 0 112px; }
  .items, .belt { display: flex; flex-wrap: wrap; gap: 14px 8px; }
  .items { max-width: calc(50% - 90px); }
  .belt { justify-content: flex-end; max-width: 33%; margin-left: auto; }
</style>
