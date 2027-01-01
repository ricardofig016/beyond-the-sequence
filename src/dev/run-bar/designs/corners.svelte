<script lang="ts" module>
  export const meta = { title: 'Four corners' };
</script>

<script lang="ts">
  import { Coins, Heart } from '@lucide/svelte';
  import SequenceCrest from '../../../ui/card/SequenceCrest.svelte';
  import Count from '../../../ui/hud/Count.svelte';
  import { parts } from '../picks.svelte.ts';
  import type { HudProps } from '../../../ui/hud/model.ts';

  let { hud, onDeck, onSettings }: HudProps = $props();
  // Two half rings around the emblem, both filling from the bottom up.
  const left = 'M60 114A54 54 0 0 1 60 6';
  const right = 'M60 114A54 54 0 0 0 60 6';
  const rest = (value: number, max: number) => 100 - Math.max(0, Math.min(1, value / max)) * 100;
</script>

<div class="hud" style:--way={hud.pathway.color}>
  <div class="self">
    <div class="orb">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="54" />
        <path class="hp" d={left} pathLength="100" style:stroke-dashoffset={rest(hud.hp, hud.maxHp)} />
        <path class="stability" d={right} pathLength="100" style:stroke-dashoffset={rest(hud.stability, hud.maxStability)} />
      </svg>
      <SequenceCrest pathway={hud.pathway} size={74} />
      <div class="convergence"><parts.Convergence value={hud.convergence} size={34} /></div>
    </div>
    <div class="numbers">
      <span class="hp" data-tip="Health · {hud.hp} of {hud.maxHp}"><Heart size={17} /><Count value={hud.hp} /></span>
      <span class="stability" data-tip="Stability · {hud.stability} of {hud.maxStability}"><parts.stabilityIcon size={17} /><Count value={hud.stability} /></span>
    </div>
  </div>
  <div class="items">
    {#each hud.items as item (item.id)}<parts.Item {item} />{/each}
  </div>

  <div class="floor" data-tip="Floor {hud.floor}">Floor <Count value={hud.floor} /></div>

  <div class="tools">
    <div class="row">
      <span class="money" data-tip="Money"><Coins size={20} /><Count value={hud.money} /></span>
      <parts.Deck {hud} onclick={onDeck} />
      <parts.Settings onclick={onSettings} />
    </div>
    <div class="belt">
      {#each hud.consumables as item (item.id)}<parts.Item {item} />{/each}
    </div>
  </div>
</div>

<style>
  .hud { position: absolute; inset: 0; pointer-events: none; color: #e8dab8; font: 18px var(--font-display); text-shadow: 0 1px 4px #000; }
  .self { position: absolute; left: 18px; top: 16px; display: grid; justify-items: center; gap: 6px; }
  .orb { position: relative; display: grid; place-items: center; width: 122px; height: 122px; border-radius: 50%; background: radial-gradient(circle, #241b23 55%, #120d12); box-shadow: 0 6px 18px #000c; pointer-events: auto; }
  svg { position: absolute; inset: 0; width: 100%; fill: none; }
  circle { stroke: #0a070a; stroke-width: 9; }
  path { stroke-width: 7; stroke-dasharray: 100 100; transition: stroke-dashoffset .5s ease-out; }
  path.hp { stroke: #b6313b; }
  path.stability { stroke: #4a70b4; }
  .convergence { position: absolute; bottom: -12px; }
  .numbers { display: flex; gap: 12px; }
  .numbers span, .money { display: flex; align-items: center; gap: 5px; pointer-events: auto; }
  .numbers .hp { color: #ee8b90; }
  .numbers .stability { color: #a9c4ee; }
  .items { position: absolute; left: 160px; top: 28px; display: flex; flex-wrap: wrap; gap: 10px; max-width: 34%; }
  .floor { position: absolute; left: 50%; top: 0; translate: -50%; padding: 6px 30px 10px; font-size: 15px; letter-spacing: .14em; text-transform: uppercase; background: #171117; clip-path: polygon(0 0, 100% 0, 86% 100%, 14% 100%); border-top: 3px double #c9a45c; pointer-events: auto; }
  .tools { position: absolute; right: 18px; top: 16px; display: grid; justify-items: end; gap: 14px; }
  .row { display: flex; align-items: center; gap: 16px; }
  .money { color: #e3c15a; }
  .belt { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px; max-width: 220px; }
</style>
