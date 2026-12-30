<script lang="ts" module>
  export const meta = {
    title: 'Spirit board',
    kind: 'front' as const,
    note: 'A bone-pale séance board with the picture set in a black planchette that swings to point at the challenge shown. A crystal holds the spirituality, a wax seal the pathway, divining stones the methods; a foreign card has a black ward pasted over it.',
  };
</script>

<script lang="ts">
  import { challengeInfo, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import Drops from '../../parts/occult/occult-Drops.svelte';
  import Token from '../../parts/occult/occult-Token.svelte';
  import { GENERIC, roman } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const info = $derived(challengeInfo[challenge]);
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(effect?.methods ?? []);

  const board = 'M72 10L292 6Q306 6 314 18L352 78Q357 88 355 100L346 420Q346 432 338 442L304 492Q298 499 286 499L70 501Q58 501 50 492L12 440Q5 431 6 420L4 96Q4 84 12 76L52 20Q60 10 72 10Z';
  const planchette = 'M180 280C158 254 52 222 46 128C40 56 100 24 180 24S320 56 314 128C308 222 202 254 180 280Z';
  const window = 'M180 44C239 44 284 80 284 130S239 218 180 218S76 180 76 130S121 44 180 44Z';
  // The tip points at the chosen stud.
  const swing = $derived({ combat: 9, social: 0, investigation: -9 }[challenge]);
  const size = $derived(card.name.length > 18 ? 21 : card.name.length > 13 ? 28 : 33);
  const long = $derived((effect?.text.length ?? 0) > 60);
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable}>
  <svg class="layer board" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <filter id="{uid}-wood" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".008 .16" numOctaves="4" seed="9" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 .38  0 0 0 0 .25  0 0 0 0 .12  1 0 0 0 -.44" result="s" />
        <feMerge result="m"><feMergeNode in="SourceGraphic" /><feMergeNode in="s" /></feMerge>
        <feComposite in="m" in2="SourceAlpha" operator="in" />
      </filter>
      <path id="{uid}-arc" d="M22 216C18 76 90 24 180 24S342 76 338 216" />
    </defs>
    <path d={board} fill="#e6dabb" stroke="#1b1411" stroke-width="7" filter="url(#{uid}-wood)" />
    <path d={board} fill="none" stroke={card.upgraded ? '#c8952c' : '#3a2b1e'} stroke-width={card.upgraded ? 5 : 1.5} transform="translate(9 9.500) scale(.95 .962)" />
    <g fill="#2b1d14" style="font: 700 17px var(--font-display)" letter-spacing="7.500">
      <text><textPath href="#{uid}-arc" startOffset="50%" text-anchor="middle">ABCDEFGHIKLMNOPRSTVWXYZ</textPath></text>
    </g>
    <!-- Rule under the name. -->
    <g stroke="#2b1d14" stroke-width="2" fill="none">
      <path d="M70 327H152M208 327H290M180 321L186 327L180 333L174 327Z" />
    </g>
  </svg>

  <div class="planchette" style:rotate="{swing}deg">
    <svg class="layer lift" viewBox="0 0 360 504" aria-hidden="true">
      <path d={planchette} fill="#211a20" stroke="#0b080c" stroke-width="4" />
      <path d={planchette} fill="none" stroke={card.upgraded ? '#f3c95d' : '#d8cba8'} stroke-width="2" transform="translate(7.200 6.400) scale(.96)" />
    </svg>
    <div class="art" style:clip-path="path('{window}')"><Artwork {card} /></div>
    <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
      <path d={window} fill="none" stroke="#0b080c" stroke-width="8" />
      <path d={window} fill="none" stroke="#c9a764" stroke-width="3.500" />
      <circle cx="180" cy="244" r="13" fill="#e9dcae44" stroke="#c9a764" stroke-width="4" />
      <circle cx="180" cy="244" r="3" fill="#f4ecd9" />
      <g fill="#d9cda9" stroke="#0b080c" stroke-width="2.500"><circle cx="72" cy="66" r="7" /><circle cx="288" cy="66" r="7" /></g>
    </svg>
  </div>

  <div class="seal" role="img" aria-label={pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'}
    title={pathway ? `${pathway.name} · Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'} style:--path={pathway?.color ?? GENERIC}>
    <i class="tail one"></i><i class="tail two"></i>
    <span>{#if pathway}<img src={pathway.symbol.color} alt="" draggable="false" />{/if}</span>
    {#if pathway}<b>{roman[pathway.sequence]}</b>{/if}
  </div>

  {#if methods.length}
    <div class="stones">
      {#each methods as method (method)}<Token {method} look="stone" />{/each}
    </div>
  {/if}

  <h4 data-fit class:two={card.name.length > 18} style:font-size="{size}px">{card.name}</h4>

  <div class="text" class:long data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{:else}<p class="rite">{methods.map((method) => methodInfo[method].label).join(' and ')}</p>{/if}
    {:else}
      <p class="none" role="img" aria-label="No use in {info.label}"><info.icon size={58} strokeWidth={1.5} /></p>
    {/if}
  </div>

  <div class="drops"><Drops {card} {challenge} {onchallenge} look="bone" /></div>

  {#if card.foreign}
    <div class="ward" role="img" aria-label="Foreign pathway" title="Foreign pathway: warded">
      <svg viewBox="0 0 64 150" aria-hidden="true">
        <path d="M4 3L60 6L58 138L47 132L40 147L28 135L17 146L12 133L3 140Z" fill="#171216" stroke="#f4ecd9" stroke-width="4" />
        <g fill="none" stroke="#f4ecd9" stroke-width="4" stroke-linecap="round">
          <path d="M11 62Q32 38 53 62Q32 86 11 62ZM15 34L49 90M49 34L15 90M32 14V26M20 108H44M32 100V124M22 122L42 110" />
          <circle cx="32" cy="62" r="6" />
        </g>
      </svg>
    </div>
  {/if}

  <div class="crystal">
    <Cost {card} variant="cogitation" size={90} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #211610; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .board { filter: drop-shadow(0 4px 4px #0007); }
  .upgraded .board { filter: drop-shadow(0 0 9px #f2bd45); }
  .planchette { position: absolute; inset: 0; transform-origin: 180px 140px; transition: rotate .45s cubic-bezier(.3, 1.6, .5, 1); pointer-events: none; }
  .lift { filter: drop-shadow(3px 8px 5px #0008); }
  .art { position: absolute; inset: 0; background: radial-gradient(circle at 180px 140px, #564253, #100a12 120px); }
  .art :global(svg), .art :global(img) { position: absolute; left: 66px; top: 56px; width: 228px; height: 188px; color: #ffe3ad; }
  .seal { position: absolute; left: 282px; top: 186px; width: 70px; height: 114px; filter: drop-shadow(0 3px 3px #0008); }
  .seal span { position: absolute; left: 3px; top: 0; display: grid; place-items: center; width: 64px; height: 64px; border: 3px solid #160f10; border-radius: 47% 53% 45% 55% / 52% 46% 54% 48%; background: var(--path); box-shadow: inset 0 0 0 3px #fff5, inset 0 0 0 6px #0004; }
  .seal span::before { content: ''; position: absolute; width: 44px; height: 44px; border-radius: 50%; background: #150f17; border: 2px solid #f1e6c8; }
  .seal img { position: relative; width: 33px; height: 33px; object-fit: contain; }
  .tail { position: absolute; top: 40px; width: 24px; height: 66px; background: #160f10; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%); }
  .tail::after { content: ''; position: absolute; inset: 2px 3px 6px; background: var(--path); }
  .tail.one { left: 12px; rotate: 16deg; }
  .tail.two { left: 36px; rotate: -12deg; }
  .seal b { position: absolute; left: 14px; top: 57px; width: 42px; font: 700 17px/22px var(--font-display); text-align: center; color: #fff6de; background: #150f17; border: 1px solid #f1e6c8; border-radius: 3px; }
  .stones { position: absolute; left: 12px; top: 126px; display: grid; gap: 4px; }
  .stones :global(span:nth-child(2)) { translate: 13px 0; }
  .stones :global(span:nth-child(3)) { translate: 30px 0; }
  h4 { position: absolute; left: 30px; top: 276px; width: 300px; height: 42px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 42px; text-shadow: 0 0 4px #f0e6cb, 0 0 8px #f0e6cb; }
  h4.two { top: 268px; height: 46px; line-height: 22px; white-space: normal; padding: 0 30px; width: 240px; }
  .text { position: absolute; left: 41px; top: 322px; width: 278px; height: 122px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  p { margin: 0; font: 600 25px/28px Georgia, serif; }
  .long p { font-size: 21px; line-height: 23px; }
  .rite { font: italic 600 23px/30px Georgia, serif; }
  .none { opacity: .4; padding: 4px 16px; background: linear-gradient(to top right, transparent 48.5%, #24150d 48.5% 51.5%, transparent 51.5%); }
  .drops { position: absolute; left: 63px; top: 446px; width: 234px; height: 54px; }
  .ward { position: absolute; left: 298px; top: -12px; width: 62px; height: 146px; rotate: -24deg; filter: drop-shadow(2px 5px 4px #0009); }
  .ward svg { width: 100%; height: 100%; }
  .crystal { position: absolute; left: -14px; top: -12px; width: 90px; height: 90px; }
  .unaffordable .crystal { filter: grayscale(1) brightness(.7); }
  s { position: absolute; right: -8px; bottom: -2px; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #f1e8d2; border: 2px solid #1b1411; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
