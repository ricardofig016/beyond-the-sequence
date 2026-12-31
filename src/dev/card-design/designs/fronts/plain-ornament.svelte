<script lang="ts" module>
  export const meta = {
    title: 'Ritual filigree', group: 'Layers and ornament',
    kind: 'front' as const,
  };
</script>

<script lang="ts">
  import { challengeInfo } from '../../../../ui/challenges.ts';
  import AbsentMark from '../../../../ui/card/AbsentMark.svelte';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Flame from '../../../../ui/card/SpiritFlame.svelte';
  import { grain } from '../../../../ui/card/grain.ts';
  import Token from '../../../../ui/card/MethodToken.svelte';
  import { GENERIC } from '../../parts/palette.ts';
  import { arc, around, curl, hub, leaf, polygon, ticks } from '../../parts/plain-ornament/linework.ts';
  import PrayerBeads from '../../../../ui/card/ChallengeBeads.svelte';
  import Tracery from '../tiers/crest-tracery.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const pathway = $derived(card.pathways[0]);
  const length = $derived(effect?.text.length ?? 0);

  // Corners differ on purpose: a bite for the flame, a long chamfer, two small steps.
  const outline = 'M62 6H318L354 44V478L342 486L336 498H32L26 488L6 480V66Q52 56 62 6Z';
  const inner = 'M70 13H315L347 47V474L336 481L331 491H38L32 482L13 474V73Q60 62 70 13Z';
  const plate = 'M34 299H320L338 317V436L326 448H34L22 436V311Z';
  const methodAngles = [2, 26, 50];
</script>

<article class:upgraded={card.upgraded} class:idle={!effect}
  style:--path={pathway?.color ?? GENERIC} style:--tint={challengeInfo[challenge].tint}>
  <div class="field" style:clip-path="path('{outline}')" style:--grain="url({grain})"></div>

  <!-- The ritual figure behind the art. It runs off the card on the right. -->
  <svg class="layer lines" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs><clipPath id="{uid}-in"><path d={inner} /></clipPath></defs>
    <g clip-path="url(#{uid}-in)">
      <path class="faint" d="{polygon([-90, 30, 150], hub.r + 62)}{polygon([78, 198, 318], hub.r + 38)}" />
      <circle class="faint" cx={hub.x} cy={hub.y} r={hub.r + 54} />
      <circle class="faint dotted" cx={hub.x} cy={hub.y} r={hub.r + 44} />
      <circle class="faint" cx={around(-32, hub.r + 24)[0]} cy={around(-32, hub.r + 24)[1]} r="44" />
      <circle class="faint" cx={around(-32, hub.r + 24)[0]} cy={around(-32, hub.r + 24)[1]} r="37" />
      <path class="faint" d="M24 96V330M30 120V290" />
      <circle cx="27" cy="132" r="7" /><circle cx="27" cy="132" r="2" class="solid" />
      <path d="M27 160l6 10-6 10-6-10Z" />
      <path d="M33 200A10 10 0 1 1 25 190A8 8 0 0 0 33 200Z" class="solid" />
    </g>
  </svg>

  <div class="art"><Artwork {card} focus="50% 0%" /></div>

  <svg class="layer lines" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <circle class="rim" cx={hub.x} cy={hub.y} r={hub.r + 2} />
    <circle cx={hub.x} cy={hub.y} r={hub.r + 7} />
    <path d={ticks(112, 338, 4, hub.r + 7, hub.r + 16)} />
    <path d={arc(108, 342, hub.r + 17)} />
    <path class="bold" d={arc(196, 262, hub.r + 23)} />
    <path d={arc(318, 70, hub.r + 13)} />
    {#each [200, 259, 292] as degrees, i (degrees)}
      {@const [x, y] = around(degrees, hub.r + 23 - (i === 2 ? 11 : 0))}
      <circle class="node" cx={x} cy={y} r={i === 1 ? 7 : 4.500} />
    {/each}

    <!-- Filigree: heavy at the top right and lower left, bare elsewhere. -->
    <g class="filigree">
      <path d="M248 19C292 19 318 24 328 44C338 60 342 82 341 112" />
      <path d={curl(302, 40, 17, -100, -1)} />
      <path d={curl(324, 72, 15, 10, 1)} />
      <path d={curl(262, 29, 9, -90, 1)} />
      <path d={curl(336, 118, 7, 0, 1)} />
      <path class="solid" d="{leaf(316, 33, 340, 24, 7)}{leaf(333, 52, 348, 66, 5)}{leaf(286, 21, 270, 14, 4)}{leaf(340, 94, 331, 108, 4)}" />
      <g transform="translate(0 -40)">
        <path d="M20 342C18 318 30 300 46 292M20 342C18 390 14 420 20 462" />
      <path d={curl(36, 318, 15, 180, 1)} />
      <path class="solid" d="{leaf(21, 334, 9, 312, 5)}{leaf(27, 304, 24, 284, 5)}{leaf(19, 396, 9, 414, 4)}" />
      </g>
      <path d="M13 452C16 472 30 488 58 490" />
      <path d={curl(30, 470, 11, 140, -1)} />
      <path d={curl(336, 468, 9, 40, 1)} />
    </g>

    <path class="edge" d={outline} />
    <path class="inlay" d={inner} />
    <!-- Title rule: a long tail to the right, a short one to the left. -->
    <path d="M36 292H152l8 4 8-4H322M188 295H344" />
    <path class="solid" d="M160 288l6 5-6 5-6-5ZM344 291l5 4-5 4-5-4Z" />
  </svg>

  <div class="sheet" style:clip-path="path('{plate}')" style:--grain="url({grain})"></div>
  <svg class="layer plate" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <path class="plate-edge" d={plate} />
    <path d="M37 304H318L333 319V434L324 443H37L27 434V314Z" />
    <path d="M27 327l5 6-5 6M333 418l-5 6 5 6" />
    <g opacity=".22">
      <circle cx="286" cy="374" r="43" /><circle cx="286" cy="374" r="37" />
      <path d="M286 337L318 393H254ZM286 411L254 355H318Z" />
    </g>
  </svg>

  <div class="crest">
    {#if pathway}
      <span title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}"><Tracery {pathway} size={66} /></span>
    {:else}
      <svg viewBox="0 0 66 66" role="img" aria-label="Generic">
        <circle cx="33" cy="33" r="27" /><circle cx="33" cy="33" r="21" />
        <path d="M33 6L41 25L60 33L41 41L33 60L25 41L6 33L25 25Z" />
      </svg>
    {/if}
  </div>

  {#if effect?.methods.length && effect.text}
    {#each effect.methods as method, i (method)}
      {@const [x, y] = around(methodAngles[i], hub.r + 19)}
      <div class="method" style:left="{x - 22}px" style:top="{y - 22}px"><Token {method} look="amulet" /></div>
    {/each}
  {/if}

  <h4 data-fit style:font-size="{Math.min(29, 490 / card.name.length)}px">{card.name}</h4>

  <div class="text" class:long={length > 60} data-fit>
    {#if effect}
      {#if effect.text}
        <p>{effect.text}</p>
      {:else}
        <!-- With no words to show, the methods take the plate. -->
        <div class="row">{#each effect.methods as method (method)}<Token {method} look="amulet" />{/each}</div>
      {/if}
    {:else}
      <AbsentMark {challenge} size={52} />
    {/if}
  </div>

  <div class="beads"><PrayerBeads {card} {challenge} {onchallenge} /></div>

  <div class="flame">
    <Flame {card} tone="pathway" />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article {
    --metal: color-mix(in oklab, var(--path) 34%, #ecd6a2);
    position: relative; width: 360px; height: 504px; text-shadow: none;
  }
  .upgraded { --metal: #ffdc7a; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .field { position: absolute; inset: 0; background:
    var(--grain),
    radial-gradient(circle at 54% 32%, color-mix(in oklab, var(--path) 66%, #171016) 24%, transparent 55%),
    radial-gradient(circle at 0 100%, color-mix(in oklab, var(--path) 30%, transparent), transparent 46%),
    linear-gradient(158deg, color-mix(in oklab, var(--path) 34%, #171016), color-mix(in oklab, var(--path) 13%, #0e0a0e) 72%); }
  .lines { stroke: var(--metal); stroke-width: 1.2; stroke-linecap: round; stroke-linejoin: round; }
  .faint { opacity: .34; stroke-width: 1; }
  .dotted { stroke-dasharray: 1 7; stroke-width: 2.500; opacity: .55; }
  .solid { fill: var(--metal); stroke: none; }
  .bold { stroke-width: 4; }
  .rim { stroke: #100b0e; stroke-width: 6; }
  .node { fill: color-mix(in oklab, var(--path) 60%, #fff3d4); stroke: #100b0e; stroke-width: 2; }
  .filigree { stroke-width: 1.5; }
  .edge { stroke: #0d090b; stroke-width: 6; }
  .inlay { stroke-width: 2; }
  .upgraded .edge { stroke: #e6ae32; stroke-width: 8; }
  .upgraded .inlay { stroke-width: 3; }
  .art { position: absolute; left: 92px; top: 38px; width: 204px; height: 204px; overflow: hidden; border-radius: 50%;
    background: radial-gradient(circle at 50% 40%, color-mix(in oklab, var(--path) 30%, #35252f), #0d090d 76%); }
  .art :global(svg), .art :global(img) { width: 100%; height: 100%; color: #ffe5b4; }
  .art::after { content: ''; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 0 26px 5px #0b070bcc; }
  .idle .art { filter: grayscale(.9) brightness(.65); }
  .sheet { position: absolute; inset: 0; background: var(--grain), var(--grain),
    linear-gradient(105deg, color-mix(in srgb, var(--tint) 36%, #eee0bd), #f0e4c4 48%, #dcc797); }
  .plate { stroke: #5a3b22; stroke-width: 1; }
  .plate-edge { stroke: var(--metal); stroke-width: 3; }
  .crest { position: absolute; left: 50px; top: 189px; width: 66px; height: 66px; filter: drop-shadow(0 4px 4px #000a); }
  .crest span, .crest svg { display: block; width: 66px; height: 66px; }
  .crest svg { fill: #1a1418; stroke: var(--metal); stroke-width: 1.5; }
  .method { position: absolute; width: 44px; height: 44px; }
  h4 { position: absolute; left: 22px; top: 251px; width: 316px; height: 38px; margin: 0; overflow: hidden; white-space: nowrap;
    text-align: center; font: 700 29px/38px var(--font-display); color: #fff0c9;
    text-shadow: 0 1px 2px #000, 0 0 5px #000, 0 0 10px #000; }
  .text { position: absolute; left: 38px; top: 305px; width: 284px; height: 138px; overflow: hidden; display: grid; place-items: center; text-align: center; color: #24160d; }
  p { margin: 0; font: 600 27px/33px Georgia, serif; text-wrap: balance; }
  .long p { font-size: 23px; line-height: 27px; }
  .row { display: flex; gap: 20px; scale: 1.2; }
  .beads { position: absolute; left: 63px; top: 446px; width: 234px; height: 54px; }
  .flame { position: absolute; left: -12px; top: -16px; }
  s { position: absolute; left: 68px; top: 64px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #eee0bd; border: 2px solid #1d120c; color: #24160d; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
