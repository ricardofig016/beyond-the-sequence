<script lang="ts" module>
  export const meta = { title: 'Crimson star', group: 'Occult and ritual', kind: 'front' as const };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Marker from '../../parts/arcana/Marker.svelte';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import WaxDrops from '../../parts/selectors/WaxDrops.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const effect = $derived(card.challenges[challenge]);
  const methods = $derived(effect?.methods ?? []);
  const size = $derived(card.name.length > 18 ? 20 : card.name.length > 15 ? 23 : card.name.length > 13 ? 26 : 31);

  // The dial turns the short way round instead of unwinding.
  let previous = -1;
  let steps = 0;
  const turn = $derived.by(() => {
    const at = challengeTypes.indexOf(challenge);
    if (previous < 0) steps = at;
    else {
      const delta = (at - previous + 3) % 3;
      steps += delta === 2 ? -1 : delta;
    }
    previous = at;
    return steps * -120;
  });
  const swing = $derived({ combat: -11, social: 0, investigation: 11 }[challenge]);

  const sheet = 'M20 8H322L342 30L338 250L344 478L326 497L24 493L8 474L13 250L7 26Z';
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable}>
  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <path d={sheet} fill="#000" opacity=".4" transform="translate(3 5)" />
    <path d={sheet} fill="#34242a" stroke="#140b0c" stroke-width="10" />
    <path d={sheet} fill="none" stroke={card.upgraded ? '#ffd36a' : '#cdb57e'} stroke-width={card.upgraded ? 6 : 3} />
    <!-- Gray fog, drifting below the dial. -->
    <g fill="#b9b3ad">
      <path opacity=".16" d="M12 210Q70 168 128 204T252 196T340 188V290H12Z" />
      <path opacity=".22" d="M12 244Q62 214 120 240T240 236T340 228V300H12Z" />
    </g>
  </svg>

  <div class="paper" style:background-image="url({grain})">
    <svg viewBox="0 0 312 208" aria-hidden="true" fill="none" stroke="#6b3b22" stroke-width="2" opacity=".17">
      <circle cx="150" cy="96" r="76" /><circle cx="150" cy="96" r="66" /><path d="M150 30L207 129H93ZM150 162L93 63H207Z" />
    </svg>
  </div>

  <div class="dial">
    <div class="rim" style:transform="rotate({turn}deg)">
      <svg viewBox="-140 -140 280 280" aria-hidden="true">
        <circle r="126" fill="#1d1117" stroke="#140b0c" stroke-width="6" />
        <circle r="122" fill="none" stroke="#c9a764" stroke-width="3" />
        <circle r="102" fill="none" stroke="#c9a764" stroke-width="2" />
        {#each Array(36) as _, i (i)}<path d="M0 -119V{i % 3 ? -114 : -108}" stroke="#a8874c" stroke-width="2" transform="rotate({i * 10})" />{/each}
      </svg>
      {#each challengeTypes as type, i (type)}
        {@const Icon = challengeInfo[type].icon}
        <div class="spoke" style:transform="rotate({i * 120}deg)">
          <div class="star" class:absent={!card.challenges[type]} class:on={type === challenge}>
            <svg viewBox="-30 -30 60 60" aria-hidden="true">
              <path d="M0 -28L8 -10L27 -14L15 1L27 17L8 13L0 28L-8 13L-27 17L-15 1L-27 -14L-8 -10Z" fill="#8f2430" stroke="#f0d9a0" stroke-width="2" stroke-linejoin="round" />
            </svg>
            <span style:transform="rotate({-(i * 120) - turn}deg)"><Icon size={19} strokeWidth={2.5} /></span>
          </div>
        </div>
      {/each}
    </div>
    <div class="eye">
      <div class="art" style:transform="rotate({swing}deg)"><Artwork {card} /></div>
    </div>
  </div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <path d="M22 262L318 252L304 279L320 304L26 312L40 287Z" fill="#000" opacity=".4" transform="translate(2 5)" />
    <path d="M22 262L318 252L304 279L320 304L26 312L40 287Z" fill="#23151a" stroke="#c9a764" stroke-width="3" />
    {#if card.foreign}
      <g fill="#e9e1cf" stroke="#140b0c" stroke-width="3" stroke-linejoin="round">
        {#each [90, 150, 210, 340, 400, 455] as y (y)}<path d="M11 {y - 13}L-8 {y}L11 {y + 13}ZM341 {y - 13}L360 {y}L341 {y + 13}Z" />{/each}
      </g>
    {/if}
  </svg>

  <h4 data-fit class:two={card.name.length > 18} style:font-size="{size}px">{card.name}</h4>

  <div class="text" class:long={(effect?.text.length ?? 0) > 60} class:beside={methods.length} data-fit>
    {#if !effect}
      <AbsentMark {challenge} size={58} />
    {:else if effect.text}
      <p>{effect.text}</p>
    {:else}
      <p class="rite">{methods.map((method) => methodInfo[method].label).join(' and ')}</p>
    {/if}
  </div>

  <div class="marker"><Marker pathway={card.pathways[0]} /></div>

  {#if methods.length}
    <div class="amulets">{#each methods as method (method)}<Token {method} look="amulet" />{/each}</div>
  {/if}

  <div class="drops"><WaxDrops {card} {challenge} {onchallenge} /></div>

  {#if card.foreign}<b class="foreign">Foreign</b>{/if}

  <div class="cost">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .paper { position: absolute; left: 20px; top: 290px; width: 312px; height: 196px; background-color: #e6d6ac; clip-path: polygon(0 3%, 34% 0, 68% 2%, 100% 0, 99% 55%, 100% 98%, 64% 100%, 30% 98%, 1% 100%, 2% 48%); }
  .paper svg { position: absolute; left: 0; top: 0; width: 312px; height: 196px; }
  .dial { position: absolute; left: 76px; top: 6px; width: 272px; height: 272px; }
  .rim, .spoke { position: absolute; inset: 0; transition: transform .55s cubic-bezier(.3, 1.35, .45, 1); }
  .rim > svg { position: absolute; left: -4px; top: -4px; width: 280px; height: 280px; }
  .spoke { transition: none; pointer-events: none; }
  .star { position: absolute; left: 114px; top: 0; width: 44px; height: 44px; transform: scale(.82); transition: transform .3s; }
  .star.on { transform: scale(1.12); }
  .star.absent { opacity: .25; }
  .star svg { position: absolute; inset: -7px; width: 58px; height: 58px; }
  .star span { position: absolute; inset: 0; display: grid; place-items: center; color: #fff1cf; transition: transform .55s cubic-bezier(.3, 1.35, .45, 1); }
  .eye { position: absolute; left: 39px; top: 39px; width: 194px; height: 194px; overflow: hidden; border-radius: 50%; border: 4px solid #c9a764; box-sizing: border-box; background: radial-gradient(circle at 50% 60%, #6b3440, #150c14 74%); box-shadow: 0 0 0 4px #140b0c; }
  .art { position: absolute; inset: 14px; color: #ffe3ad; transform-origin: 50% 0; transition: transform .6s cubic-bezier(.3, 1.6, .5, 1); }
  .art :global(svg), .art :global(img) { width: 100%; height: 100%; }
  .unaffordable .eye { filter: grayscale(1) brightness(.6); }
  h4 { position: absolute; left: 46px; top: 260px; width: 252px; height: 44px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 44px; color: #ffebbd; rotate: -1.8deg; }
  h4.two { line-height: 21px; height: 42px; white-space: normal; }
  .text { position: absolute; left: 34px; top: 312px; width: 284px; height: 130px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  .text.beside { width: 254px; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long p { font-size: 21px; line-height: 24px; }
  .rite { font-style: italic; }
  .marker { position: absolute; left: 24px; top: 76px; }
  .amulets { position: absolute; left: 303px; top: 312px; display: grid; gap: 7px; justify-items: center; width: 44px; }
  .amulets::before { content: ''; position: absolute; left: 21px; top: -24px; bottom: 16px; width: 3px; background: #d8c08a; z-index: -1; }
  .amulets :global(span:nth-child(2)) { translate: 8px 0; }
  .drops { position: absolute; left: 62px; top: 442px; width: 228px; height: 56px; }
  .foreign { position: absolute; left: 14px; top: 218px; width: 96px; font: 700 15px/24px var(--font-display); letter-spacing: .1em; text-transform: uppercase; text-align: center; background: #e9e1cf; color: #140b0c; border: 3px solid #140b0c; rotate: -7deg; }
  .cost { position: absolute; left: -12px; top: -20px; }
  s { position: absolute; right: -10px; bottom: -2px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
  @media (prefers-reduced-motion: reduce) { .rim, .star, .star span, .art { transition: none; } }
</style>
