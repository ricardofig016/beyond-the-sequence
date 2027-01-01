<script lang="ts" module>
  export const meta = { title: 'Crown' };
</script>

<script lang="ts">
  import { Coins, Heart } from '@lucide/svelte';
  import SequenceCrest from '../../../ui/card/SequenceCrest.svelte';
  import Count from '../../../ui/hud/Count.svelte';
  import { parts } from '../picks.svelte.ts';
  import type { HudProps } from '../../../ui/hud/model.ts';

  let { hud, onDeck, onSettings }: HudProps = $props();
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <div class="crown">
    <div class="wing left" style:--tint="#a82c36" style:--fill="{(hud.hp / hud.maxHp) * 100}%" data-tip="Health · {hud.hp} of {hud.maxHp}">
      <div class="blade"><Heart size={15} /><Count value={hud.hp} /></div>
      <span class="money" data-tip="Money"><Coins size={15} /><Count value={hud.money} /></span>
    </div>
    <div class="heart">
      <SequenceCrest pathway={hud.pathway} size={88} />
      <parts.Convergence value={hud.convergence} size={32} />
    </div>
    <div class="wing right" style:--tint="#3f619c" style:--fill="{(hud.stability / hud.maxStability) * 100}%" data-tip="Stability · {hud.stability} of {hud.maxStability}">
      <div class="blade"><Count value={hud.stability} /><parts.stabilityIcon size={15} /></div>
      <span class="floor" data-tip="Floor">Floor <Count value={hud.floor} /></span>
    </div>
    <p>{hud.pathway.name} · {hud.pathway.sequenceName}</p>
  </div>

  <div class="items">
    {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
  </div>

  <div class="tools">
    <div class="row">
      <parts.Deck {hud} onclick={onDeck} />
      <parts.Settings onclick={onSettings} />
    </div>
    <div class="belt">
      {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
    </div>
  </div>
</div>

<style>
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font: 16px var(--font-display); text-shadow: 0 1px 3px #000; }
  .crown { position: absolute; left: 50%; top: 8px; translate: -50%; display: grid; grid-template-columns: 250px 100px 250px; align-items: start; }
  .heart { position: relative; z-index: 1; display: grid; justify-items: center; pointer-events: auto; filter: drop-shadow(0 6px 8px #000d); }
  .wing { display: grid; gap: 6px; margin-top: 24px; pointer-events: auto; }
  .blade { display: flex; align-items: center; gap: 6px; height: 26px; padding: 0 22px; border-block: 1px solid #c9a45c; box-shadow: 0 4px 10px #0009; }
  .left .blade { justify-content: flex-start; margin-right: -14px; background: linear-gradient(270deg, var(--tint) var(--fill), #0d090d var(--fill)); clip-path: polygon(0 50%, 16px 0, 100% 0, 100% 100%, 16px 100%); }
  .right .blade { justify-content: flex-end; margin-left: -14px; background: linear-gradient(90deg, var(--tint) var(--fill), #0d090d var(--fill)); clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 50%, calc(100% - 16px) 100%, 0 100%); }
  .money, .floor { display: flex; align-items: center; gap: 5px; }
  .money { justify-self: end; margin-right: 8px; color: #e3c15a; }
  .floor { justify-self: start; margin-left: 8px; font-size: 13px; letter-spacing: .12em; text-transform: uppercase; }
  p { grid-column: 1 / -1; justify-self: center; margin: 6px 0 0; font: italic 16px var(--font-body); color: #c6b89e; }
  .items { position: absolute; left: 18px; top: 108px; display: flex; flex-wrap: wrap; gap: 10px; max-width: 34%; }
  .tools { position: absolute; right: 18px; top: 14px; display: grid; justify-items: end; gap: 14px; max-width: calc(50% - 340px); min-width: 108px; }
  .row { display: flex; align-items: center; gap: 14px; }
  .belt { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px; }
</style>
