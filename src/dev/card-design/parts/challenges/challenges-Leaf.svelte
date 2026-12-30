<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { CardModel, ChallengeType } from '../../model.ts';
  import Cost from '../Cost.svelte';
  import { bands, colorsOf } from '../palette.ts';
  import Seal from '../Seal.svelte';
  import Method from './challenges-Method.svelte';

  interface Props {
    card: CardModel;
    challenge: ChallengeType;
    /** Set to let the wax drops at the foot preview a challenge on hover. */
    onpeek?: (challenge: ChallengeType) => void;
  }
  let { card, challenge, onpeek }: Props = $props();
  const id = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const info = $derived(challengeInfo[challenge]);

  // Leaving the foot goes back to what the card showed before, unless a click pinned the peek.
  let home: ChallengeType | null = null;
  const enter = () => (home = challenge);
  const leave = () => { if (home) onpeek?.(home); home = null; };

  const outline = 'M18 4H342L356 18V486L340 500H224L212 492H148L136 500H20L4 486V18Z';
  const tear = 'M0 292L22 284 41 289 70 274 96 279 130 268 158 272 190 259 221 266 250 254 281 257 309 246 336 250 360 240V504H0Z';
</script>

<article class:dim={!effect} style:--tint={info.tint} style:--bands={bands(colorsOf(card), 170)}>
  <div class="face" style:clip-path="path('{outline}')">
    <div class="art"><Artwork {card} /></div>
    <svg class="paper" viewBox="0 0 360 504" aria-hidden="true">
      <defs>
        <filter id="{id}-grain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" /><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .08  0 0 0 .55 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
        <radialGradient id="{id}-wash" cx=".5" cy=".62" r=".62">
          <stop offset="0" stop-color={info.tint} stop-opacity=".62" /><stop offset=".6" stop-color={info.tint} stop-opacity=".45" /><stop offset="1" stop-color={info.tint} stop-opacity=".12" />
        </radialGradient>
      </defs>
      <path d={tear} fill="#000" opacity=".5" transform="translate(0 -7)" />
      <path d={tear} fill="#e9dbb8" />
      <path class="wash" d={tear} fill="url(#{id}-wash)" />
      <path d={tear} fill="#000" filter="url(#{id}-grain)" />
    </svg>
  </div>
  <svg class="trim" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <path d={outline} stroke={card.upgraded ? '#ffd76e' : '#130c0a'} stroke-width={card.upgraded ? 8 : 4} />
    {#if card.foreign}<path d={outline} stroke="#e9dbb8" stroke-width="2" stroke-dasharray="3 9" transform="translate(9 9) scale(.95 .964)" />{/if}
  </svg>
  <i class="spine"></i>

  <h4 data-fit class:long={card.name.length > 18}>{card.name}</h4>

  <div class="text" data-fit>
    {#if effect}
      {#if effect.methods.length}
        <div class="methods" class:alone={!effect.text}>
          {#each effect.methods as method (method)}<Method {method} size={effect.text ? 42 : 68} />{/each}
        </div>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <p class="none" role="img" aria-label="No use in {info.label}"><span><info.icon size={56} strokeWidth={1.5} /></span></p>
    {/if}
  </div>

  <div class="drops" role="group" aria-label="Challenges" onpointerenter={onpeek ? enter : undefined} onpointerleave={onpeek ? leave : undefined}>
    {#each challengeTypes as type (type)}
      {@const entry = challengeInfo[type]}
      {#if card.challenges[type]}
        <button type="button" style:--drop={entry.tint} aria-pressed={challenge === type} aria-label="Show {entry.label}" tabindex={onpeek ? 0 : -1}
          onpointerenter={() => onpeek?.(type)} onfocus={() => onpeek?.(type)}
          onclick={(e) => { if (!onpeek) return; e.stopPropagation(); home = null; onpeek(type); }}><span><entry.icon size={28} strokeWidth={2.4} /></span></button>
      {:else}
        <i class="hole" aria-hidden="true"></i>
      {/if}
    {/each}
  </div>

  <div class="cost"><Cost {card} variant="cogitation" size={88} /></div>
  <div class="seals">{#each card.pathways as pathway (pathway.id)}<Seal {pathway} size={46} />{/each}</div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  .face, .paper, .trim { position: absolute; inset: 0; }
  .face { background: #17101a; }
  .art { position: absolute; left: 0; right: 0; top: 0; height: 300px; background: radial-gradient(circle at 50% 45%, #48334a, #0d080e 80%); }
  .paper, .trim { pointer-events: none; overflow: visible; }
  .wash { transition: opacity .15s; }
  .dim .art { filter: grayscale(1) brightness(.5); }
  .dim .wash { opacity: .2; }
  .spine { position: absolute; left: 4px; top: 70px; width: 11px; height: 170px; background: var(--bands); border: 2px solid #130c0a; border-left: 0; }
  h4 {
    position: absolute; left: 14px; right: 26px; top: 246px; height: 46px; margin: 0; padding: 0 16px; overflow: hidden; white-space: nowrap; text-align: center; rotate: -3.5deg;
    font: 700 25px/46px var(--font-display); color: #ffedc4; background: #23161d; clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%, 14px 50%);
  }
  h4.long { font-size: 19px; line-height: 21px; white-space: normal; padding: 2px 40px; }
  .text { position: absolute; left: 22px; right: 22px; top: 298px; height: 146px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; color: #24150d; }
  p { margin: 0; font-size: 23px; line-height: 26px; font-weight: 600; }
  .methods { display: flex; gap: 14px; padding: 4px; }
  .methods.alone { gap: 24px; }
  .none span { display: grid; place-items: center; width: 100px; height: 80px; opacity: .45; background: linear-gradient(to bottom right, transparent 48%, #24150d 48% 52%, transparent 52%); }
  .drops { position: absolute; left: 24px; right: 24px; top: 448px; height: 56px; display: flex; }
  .drops button, .hole { flex: 1; min-width: 0; height: 56px; padding: 0; border: 0; background: none; display: grid; place-items: center; }
  .drops span { display: grid; place-items: center; width: 44px; height: 44px; color: #241510; background: var(--drop); border-radius: 46% 54% 50% 50% / 55% 48% 52% 45%; box-shadow: inset 0 0 0 3px #0004, 0 2px 4px #0007; transition: scale .12s, translate .12s; }
  .drops button[aria-pressed='true'] span { scale: 1.18; translate: 0 -2px; box-shadow: inset 0 0 0 3px #0004, 0 0 0 3px #23161d, 0 4px 8px #0008; }
  .drops button:focus-visible span { outline: 4px solid #23161d; outline-offset: 5px; }
  .hole::after { content: ''; width: 14px; height: 14px; border: 2px dashed #6c5940; border-radius: 50%; }
  .cost { position: absolute; left: -18px; top: -16px; }
  .seals { position: absolute; right: 10px; top: 14px; display: grid; gap: 8px; }
</style>
