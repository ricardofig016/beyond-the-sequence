<script lang="ts">
  import HeartCrack from '@lucide/svelte/icons/heart-crack';
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps, InvestigationMethod } from '../../model.ts';
  import { methodEffects, tokens } from './states-terms.ts';

  interface Props extends FrontProps {
    /** Upgrade count. Upgrades are repeatable, so a flag is not enough. */
    level?: number;
    /** Golden border (idea: upgrades are capped). */
    mastered?: boolean;
    /** Change applied to the first number in the text. */
    bonus?: number;
    /** The method shared with the node under the card. */
    matched?: InvestigationMethod | null;
  }
  let { card, challenge, onchallenge, level, mastered = false, bonus = 0, matched = null }: Props = $props();
  const id = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const upgrades = $derived(level ?? (card.upgraded ? 1 : 0));
  const costChange = $derived(card.cost < card.baseCost ? 'down' : card.cost > card.baseCost ? 'up' : '');

  // Torn fore edge: fixed offsets, so every copy has the same outline.
  const tear = [0, 5, 2, 7, 3, 6, 1, 4, 0, 6, 2, 5, 1, 7, 3, 4, 0, 5];
  const outline = `M22 4H348${tear.map((dx, i) => `L${350 + dx} ${18 + i * 27}`).join('')}L346 500H22Q4 500 4 482V22Q4 4 22 4Z`;
  const long = $derived((effect?.text.length ?? 0) > 62);
</script>

<article class:idle={!effect} style:--tint={challengeInfo[challenge].tint}>
  <svg class="body" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <linearGradient id="{id}-gilt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0b8" /><stop offset=".3" stop-color="#b9862f" /><stop offset=".55" stop-color="#ffe391" /><stop offset="1" stop-color="#8f6420" />
      </linearGradient>
    </defs>
    <path d={outline} fill="#d9c9a3" stroke="#120c09" stroke-width="3" />
    <path d="M22 4H52V500H22Q4 500 4 482V22Q4 4 22 4Z" fill="#2b1e1a" />
    <path d="M10 26V478" stroke="#8b715a" stroke-width="2" stroke-dasharray="7 5" />
    {#if mastered}
      <path d={outline} fill="none" stroke="url(#{id}-gilt)" stroke-width="12" />
      <path d={outline} fill="none" stroke="#4a3210" stroke-width="1.5" />
      <path d="M350 -10L366 8 350 26 334 8ZM346 482L362 500 346 518 330 500Z" fill="url(#{id}-gilt)" stroke="#4a3210" stroke-width="2" />
    {/if}
  </svg>

  <div class="art"><Artwork {card} /></div>

  <ul class="spine">
    {#each card.pathways as pathway (pathway.id)}
      <li style:--path={pathway.color} title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
        <img src={pathway.symbol.line} alt={pathway.name} draggable="false" /><b>{pathway.sequence}</b>
      </li>
    {/each}
  </ul>

  {#if card.foreign}
    <!-- A leaf sewn into a book it does not belong to. -->
    <svg class="stitches" viewBox="0 0 22 504" role="img" aria-label="Foreign card">
      {#each Array(13) as _, i (i)}<path d="M4 {22 + i * 37}l14 14M18 {22 + i * 37}l-14 14" />{/each}
    </svg>
    <div class="toll" title="Foreign: costs Stability when played (proposed, amount illustrative)"><HeartCrack size={26} />−2</div>
  {/if}

  <h4 data-fit class:small={card.name.length > 18}>{card.name}</h4>

  <div class="ribbons" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:off={!card.challenges[type]} aria-pressed={challenge === type}
        title={card.challenges[type] ? challengeInfo[type].label : `No ${challengeInfo[type].label.toLowerCase()} effect`}
        aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><Icon size={28} /></button>
    {/each}
  </div>

  <div class="text" data-fit class:long>
    {#if effect}
      {#if effect.methods.length}
        <ul>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li class:matched={matched === method} title="{info.label}: {methodEffects[method]}"><info.icon size={26} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
      {#if effect.text}
        <p>{#each tokens(effect.text, bonus) as token, i (i)}{#if token.change}<em class={token.change}>{token.change === 'up' ? '▲' : '▼'}{token.text}</em>{:else if token.term}<span class="term" title={token.term.explain}>{token.text}</span>{:else}{token.text}{/if}{/each}</p>
      {/if}
    {:else}
      <p class="none">No {challengeInfo[challenge].label.toLowerCase()} effect.</p>
    {/if}
  </div>

  {#if upgrades}
    <div class="level" title="Upgraded {upgrades} times">+{upgrades}</div>
  {/if}

  <div class="cost" class:broke={!card.affordable} role="img" aria-label="Cost {card.cost} Spirituality{card.affordable ? '' : ', not enough'}">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path class="wax" d="M50 3C62 2 66 11 76 13S95 22 93 35s7 20 2 31-15 10-20 19-16 14-28 11-21 1-30-9-3-16-10-26 0-18 2-29 11-10 18-18S39 4 50 3Z" />
      <circle cx="50" cy="50" r="32" />
      {#if !card.affordable}<path class="crack" d="M62 2L52 22 61 31M27 95L40 78 35 68" />{/if}
    </svg>
    <strong class={costChange}>{card.cost}</strong>
    {#if costChange}<span class="was">was {card.baseCost}</span>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #241810; }
  ul { margin: 0; padding: 0; list-style: none; }
  .body { position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 8px 10px rgb(0 0 0 / .5)); }
  .art { position: absolute; left: 52px; top: 14px; width: 290px; height: 244px; overflow: hidden; background: radial-gradient(circle at 50% 45%, #4a3347, #0e090f 78%);
    clip-path: polygon(0 0, 100% 0, 100% 93%, 86% 96%, 70% 92%, 52% 98%, 33% 94%, 16% 99%, 0 95%); }
  .idle .art { filter: grayscale(1) brightness(.45); }
  .spine { position: absolute; left: 0; top: 92px; width: 52px; display: grid; gap: 6px; }
  .spine li { display: grid; justify-items: center; align-content: center; height: 66px; background: color-mix(in srgb, var(--path) 72%, #000); border: 2px solid #120c09; border-width: 2px 0; }
  .spine img { width: 38px; height: 36px; object-fit: contain; filter: brightness(0) invert(.95); }
  .spine b { font: 700 24px/24px var(--font-display); color: #fff6e0; text-shadow: 0 1px 3px #000; }
  .stitches { position: absolute; left: 49px; top: 0; width: 22px; height: 504px; fill: none; stroke: #c43f7c; stroke-width: 4.5; stroke-linecap: round; filter: drop-shadow(0 1px 1px #000); }
  .toll { position: absolute; right: -10px; top: 24px; display: flex; align-items: center; gap: 4px; padding: 6px 12px 6px 22px; background: #6b1f46; color: #ffdbe9; font: 700 28px/30px var(--font-display); clip-path: polygon(14px 0, 100% 0, 100% 100%, 14px 100%, 0 50%); }
  h4 { position: absolute; left: 62px; right: 16px; top: 236px; height: 46px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font: 700 27px/42px var(--font-display); background: #efe3c2; border: 2px solid #4a3320; rotate: -1.2deg; box-shadow: 0 4px 6px rgb(0 0 0 / .35); }
  h4.small { font-size: 18px; }
  .ribbons { position: absolute; left: 62px; right: 16px; top: 284px; display: flex; justify-content: center; align-items: flex-start; gap: 10px; }
  button { display: grid; justify-items: center; align-content: start; width: 74px; height: 46px; padding: 6px 0 0; border: 0; cursor: pointer; background: color-mix(in srgb, var(--mode) 62%, #6b5a48); color: #1b100b; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%); }
  button[aria-pressed='true'] { height: 58px; background: var(--mode); box-shadow: inset 0 5px 0 #1b100b; }
  button.off { background: transparent; color: #95866b; box-shadow: inset 0 0 0 2px #b4a482; }
  button.off[aria-pressed='true'] { background: #4d473f; color: #d8d0c0; }
  button:focus-visible { outline: 3px solid #fff; outline-offset: -5px; }
  .text { position: absolute; left: 60px; right: 14px; top: 345px; height: 148px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; padding: 0 8px; text-align: center;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--tint) 48%, transparent), color-mix(in srgb, var(--tint) 12%, transparent)); }
  p { margin: 0; font-size: 27px; line-height: 31px; font-weight: 600; }
  .long p { font-size: 22px; line-height: 25px; }
  .text ul { display: flex; gap: 10px; }
  .text li { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; border: 2px solid #16324a; background: #27506e; color: #e7f5ff; }
  .text li.matched { background: #fff; color: #174466; box-shadow: 0 0 0 4px #2f86c4, 0 0 18px 8px #8fd0ff; }
  .term { text-decoration: underline dotted 2px; text-underline-offset: 5px; }
  em { font-style: normal; font-weight: 800; }
  .up { color: #11571f; }
  .down { color: #9d1c14; }
  .none { font-style: italic; color: #4c4238; }
  .level { position: absolute; left: 3px; bottom: 14px; width: 48px; height: 42px; display: grid; place-items: center; font: 800 23px var(--font-display); color: #241608; background: #9fd28c; border: 0; clip-path: polygon(50% 0, 100% 30%, 100% 100%, 0 100%, 0 30%); padding-top: 4px; }
  .cost { position: absolute; left: -18px; top: -18px; width: 92px; height: 92px; }
  .cost svg { display: block; overflow: visible; filter: drop-shadow(0 4px 4px rgb(0 0 0 / .6)); }
  .wax { fill: #53338c; stroke: #c6a8f5; stroke-width: 3; }
  circle { fill: #2b1750; stroke: #8f6fc8; stroke-width: 2; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 800 46px var(--font-display); color: #fff8ea; }
  strong.down { color: #a9f59a; }
  strong.up { color: #ffaaa0; }
  .broke .wax { fill: #4a4346; stroke: #e0564a; stroke-width: 5; }
  .broke circle { fill: #231a1c; stroke: #6d5558; }
  .broke strong { color: #ff7b6e; }
  .crack { fill: none; stroke: #120a0b; stroke-width: 5; }
  .was { position: absolute; left: 70px; top: 26px; padding: 0 8px; white-space: nowrap; background: #efe3c2; border: 2px solid #241810; border-radius: 4px; font: 700 23px/28px var(--font-display); color: #241810; }
</style>
