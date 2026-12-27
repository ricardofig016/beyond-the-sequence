<script lang="ts" module>
  export const meta = {
    title: 'Mirror shard',
    kind: 'front' as const,
    note: 'The whole card is a broken piece of a mirror, painting edge to edge. Smaller splinters carry Sequences on the right and the challenges on the left. Gold edge: upgraded.',
  };
</script>

<script lang="ts">
  import Shuffle from '@lucide/svelte/icons/shuffle';
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import type { FrontProps } from '../../model.ts';
  import Flame from '../../parts/artfirst/Flame.svelte';
  import Painting from '../../parts/artfirst/Painting.svelte';
  import { bands, colorsOf } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const effect = $derived(card.challenges[challenge]);
  const length = $derived(effect?.text.length ?? 0);

  const outline = 'M40 14L232 2L252 24L322 6L356 126L338 252L358 388L312 500L128 486L30 502L4 352L26 244L6 92Z';
</script>

<article class:dim={!effect} style:--tint={challengeInfo[challenge].tint} style:--bands={bands(colorsOf(card), 90)}>
  <div class="shadow">
    <div class="face" style:clip-path="path('{outline}')">
      <div class="art" class:poor={!card.affordable}><Painting {card} clear={300} /></div>
      <div class="scrim"></div>
      <div class="band"></div>
    </div>
  </div>

  <svg class="frame" viewBox="0 0 360 504" width="360" height="504" aria-hidden="true" fill="none" stroke-linejoin="bevel">
    <path d={outline} stroke={card.upgraded ? '#ffd766' : '#aebbc4'} stroke-width={card.upgraded ? 10 : 7} />
    <path d={outline} stroke="#fff" stroke-width="1.5" opacity=".85" />
    <!-- Cracks and the glint of the bevel, kept clear of the subject. -->
    <path d="M232 2L252 58L244 92M252 58L290 76M358 388L306 372L290 340M30 502L62 452L54 420M62 452L96 462" stroke="#e8f4fa" stroke-width="1.5" opacity=".6" />
    <path d="M46 24L212 13M15 100L32 236M346 134L329 248" stroke="#fff" stroke-width="3" opacity=".35" />
  </svg>

  {#each card.pathways as pathway, i (pathway.id)}
    <div class="splinter" style:top="{34 + i * 70}px" style:--path={pathway.color}
      title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
      <img src={pathway.symbol.color} alt={pathway.name} draggable="false" />
      <b>{pathway.sequence}</b>
    </div>
  {/each}

  <div class="modes" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:absent={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}>
        <Icon size={32} />
      </button>
    {/each}
  </div>

  <h4 data-fit class:long={card.name.length > 15} class:longest={card.name.length > 20}>{card.name}</h4>

  <div class="text" class:long={length > 58} data-fit>
    {#if effect}
      {#if effect.methods.length}
        <ul class:alone={!effect.text}>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={effect.text ? 25 : 42} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <p class="none">No use in {challengeInfo[challenge].label.toLowerCase()}</p>
    {/if}
  </div>

  {#if card.foreign}
    <div class="foreign" title="Foreign card"><Shuffle size={24} aria-label="Foreign" /></div>
  {/if}
  <div class="cost"><Flame {card} /></div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  .shadow { position: absolute; inset: 0; filter: drop-shadow(0 12px 14px #000b); }
  .face { position: absolute; inset: 0; background: #100c13; }
  .art { position: absolute; left: 0; top: 0; width: 360px; }
  .poor { filter: saturate(.35) brightness(.7); }
  .dim .art { filter: grayscale(1) brightness(.45); }
  .scrim { position: absolute; left: 0; right: 0; top: 230px; bottom: 0; background: linear-gradient(transparent, #0f0a11ee 30%, #120c12 55%, color-mix(in srgb, var(--tint) 40%, #120c12)); }
  .band { position: absolute; left: -10px; right: -10px; top: 334px; height: 6px; rotate: -2.5deg; background: var(--bands); box-shadow: 0 0 0 1.5px #000a; }
  .frame { position: absolute; inset: 0; overflow: visible; pointer-events: none; }

  .splinter { position: absolute; right: -10px; width: 84px; height: 66px; display: flex; align-items: center; justify-content: center; gap: 3px; padding-left: 5px; box-sizing: border-box; background: linear-gradient(135deg, color-mix(in srgb, var(--path) 90%, #fff), color-mix(in srgb, var(--path) 50%, #100a10) 70%); clip-path: polygon(0 46%, 30% 4%, 100% 0, 90% 100%, 24% 88%); }
  .splinter img { width: 40px; height: 40px; object-fit: contain; }
  .splinter b { font: 700 31px/1 var(--font-display); font-variant-numeric: lining-nums; color: #fff; text-shadow: 0 0 3px #000, 0 1px 3px #000; margin-right: 8px; }

  .modes { position: absolute; left: -12px; top: 108px; display: grid; gap: 4px; }
  button { display: grid; place-items: center; width: 58px; height: 56px; padding: 0 5px 0 0; border: 0; background: linear-gradient(90deg, var(--mode) 0 12px, #1b141e 12px); color: var(--mode); clip-path: polygon(0 8%, 68% 0, 100% 52%, 72% 100%, 6% 90%); }
  button[aria-pressed='true'] { width: 76px; background: var(--mode); color: #170f0d; }
  button.absent { color: #776e79; background: #1b141e99; clip-path: polygon(14% 14%, 60% 8%, 82% 50%, 62% 90%, 16% 84%); }
  button.absent[aria-pressed='true'] { background: #5a535d; color: #e5dde7; }

  h4 { position: absolute; left: 28px; right: 28px; top: 290px; height: 40px; margin: 0; overflow: hidden; white-space: nowrap; rotate: -2.5deg; text-align: center; font: 700 30px/38px var(--font-display); color: #fff0c9; text-shadow: 0 2px 3px #000, 0 0 10px #000; }
  h4.long { font-size: 26px; }
  h4.longest { left: 14px; right: 14px; font-size: 22px; }

  .text { position: absolute; left: 36px; width: 288px; top: 347px; height: 132px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 7px; text-align: center; }
  p { margin: 0; font-size: 25px; line-height: 29px; color: #fbf3df; text-wrap: balance; }
  .long p { font-size: 21px; line-height: 25px; }
  .none { font-style: italic; color: #a89faa; }
  ul { display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 2px solid #bfe4ff; background: #17344a; color: #eaf7ff; }
  .alone { gap: 16px; }
  .alone li { width: 68px; height: 68px; }

  .foreign { position: absolute; left: 150px; top: -8px; display: grid; place-items: center; width: 44px; height: 40px; background: #5b2c74; color: #fff; clip-path: polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%); }
  .cost { position: absolute; left: -10px; top: -14px; }
</style>
