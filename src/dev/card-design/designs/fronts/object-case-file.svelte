<script lang="ts" module>
  export const meta = {
    title: 'Case file',
    kind: 'front' as const,
    note: 'A detective’s dossier: taped photograph, torn report sheet tinted by the challenge, index dividers to switch it, pathway folder tabs and a wax seal for spirituality.',
  };
</script>

<script lang="ts">
  import Globe from '@lucide/svelte/icons/globe';
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import { GENERIC } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const tint = $derived(challengeInfo[challenge].tint);

  /** A ragged edge from (x0,y0) to (x1,y1); deterministic, so every copy tears alike. */
  function tear(x0: number, y0: number, x1: number, y1: number, steps: number, depth: number) {
    return Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const jag = i === 0 || i === steps ? 0 : (((i * 7919) % 13) / 13 - 0.5) * depth * 2;
      return `L${(x0 + (x1 - x0) * t).toFixed(1)} ${(y0 + (y1 - y0) * t + jag).toFixed(1)}`;
    }).join('');
  }
  const folder = 'M8 40Q8 32 17 32L236 30L250 36L334 34Q343 35 342 44L345 300L340 494Q340 501 330 500L210 503L16 498Q7 498 8 488L5 250Z';
  const sheet = `M16 312${tear(16, 310, 328, 303, 34, 4)}L330 488L322 497L18 492Z`;
  const label = `M14 268${tear(14, 267, 332, 262, 8, 1.5)}L325 276L334 285L326 293L333 305${tear(333, 305, 15, 309, 8, 1.5)}L22 298L12 290L21 282Z`;
  const size = $derived(card.name.length > 22 ? 18 : card.name.length > 15 ? 23 : 28);
  const long = $derived((effect?.text.length ?? 0) > 60);
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable}>
  <svg class="paper" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <filter id="{uid}-grain" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".016" numOctaves="4" seed="8" result="blot" />
        <feColorMatrix in="blot" values="0 0 0 0 .22  0 0 0 0 .12  0 0 0 0 .04  .8 0 0 0 -.32" result="stain" />
        <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3" result="fine" />
        <feColorMatrix in="fine" values="0 0 0 0 .2  0 0 0 0 .14  0 0 0 0 .08  0 .8 0 0 -.34" result="speck" />
        <feMerge result="m"><feMergeNode in="SourceGraphic" /><feMergeNode in="stain" /><feMergeNode in="speck" /></feMerge>
        <feComposite in="m" in2="SourceAlpha" operator="in" />
      </filter>
    </defs>

    <!-- Folder tabs: one per pathway. -->
    {#each card.pathways.length ? card.pathways : [null] as pathway, i (pathway?.id ?? 'generic')}
      <path d="M{80 + i * 74} 46L{86 + i * 74} 4Q{88 + i * 74} -3 {94 + i * 74} -3H{142 + i * 74}Q{148 + i * 74} -3 {150 + i * 74} 4L{156 + i * 74} 46Z"
        fill={pathway?.color ?? GENERIC} stroke="#2a1a0d" stroke-width="2" filter="url(#{uid}-grain)" />
    {/each}

    <path d={folder} fill="#a98553" stroke={card.upgraded ? '#f4cf6a' : '#3a2611'} stroke-width={card.upgraded ? 7 : 2.5} filter="url(#{uid}-grain)" />
    <path d="M18 44L330 46M14 486L90 489" stroke="#5c3f1d" stroke-width="2" opacity=".45" fill="none" />
    <circle cx="300" cy="278" r="38" fill="none" stroke="#5a2f12" stroke-width="5" opacity=".2" />
  </svg>

  <div class="tabs">
    {#each card.pathways as pathway, i (pathway.id)}
      <span style:left="{83 + i * 74}px" title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
        <img src={pathway.symbol.color} alt={pathway.name} draggable="false" /><b>{pathway.sequence}</b>
      </span>
    {/each}
  </div>

  <div class="photo"><div class="art"><Artwork {card} /></div></div>
  <i class="tape one"></i><i class="tape two"></i>

  <svg class="paper" viewBox="0 0 360 504" aria-hidden="true">
    <path d={sheet} fill="#ecdfbd" stroke="#6d522c" stroke-width="1" filter="url(#{uid}-grain)" />
    <path d={sheet} fill={tint} opacity={effect ? 0.27 : 0.04} />
    <path d="M28 352H316M28 380H316M28 408H316M28 436H316M28 464H316" stroke="#4c5f78" stroke-width="1" opacity=".22" />
    <path d={label} fill="#f5ebce" stroke="#4a361b" stroke-width="1.5" filter="url(#{uid}-grain)" />
    <!-- Paperclip -->
    <path d="M311 98V62Q311 52 321 52Q331 52 331 62V118Q331 125 324.500 125Q318 125 318 118V70Q318 66 321 66Q324 66 324 70V110" fill="none" stroke="#3c3f44" stroke-width="5" stroke-linecap="round" />
    <path d="M311 98V62Q311 52 321 52Q331 52 331 62V118Q331 125 324.500 125Q318 125 318 118V70Q318 66 321 66Q324 66 324 70V110" fill="none" stroke="#d5d8dc" stroke-width="2" stroke-linecap="round" />
  </svg>

  {#if card.foreign}
    <div class="postage" role="img" aria-label="Foreign pathway" title="Foreign pathway"><Globe size={34} strokeWidth={1.8} /></div>
  {/if}

  <h4 data-fit style:font-size="{size}px">{card.name}</h4>

  <div class="text" class:long data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{/if}
      {#if effect.methods.length}
        <ul class:alone={!effect.text}>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={effect.text ? 24 : 42} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
    {:else}
      <p class="none">No use in {challengeInfo[challenge].label.toLowerCase()}.</p>
    {/if}
  </div>

  <div class="dividers" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:off={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><Icon size={24} /></button>
    {/each}
  </div>

  <div class="seal" title="Spirituality cost {card.cost}">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 3C62 1 66 11 77 13C89 16 86 29 93 37C101 47 93 55 95 65C96 77 84 77 78 85C70 95 60 90 50 97C39 101 33 90 23 88C11 85 14 73 7 65C-1 55 7 47 6 37C5 25 16 24 22 15C30 5 40 7 50 3Z" fill="#8c1f1a" stroke="#3b0907" stroke-width="3" />
      <circle cx="50" cy="50" r="33" fill="#a52b21" stroke="#4e0d09" stroke-width="3" />
      <!-- Spirit threads coiling off the seal. -->
      <path d="M22 55C12 30 38 12 58 20C45 20 30 28 32 42M79 43C90 68 64 89 43 81C57 80 70 72 68 58" fill="none" stroke="#f0b7a0" stroke-width="2.500" stroke-linecap="round" opacity=".65" />
    </svg>
    <strong class:cheaper={card.cost < card.baseCost} class:dearer={card.cost > card.baseCost}>{card.cost}</strong>
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .paper { position: absolute; inset: 0; overflow: visible; pointer-events: none; filter: drop-shadow(0 4px 4px rgb(0 0 0 / .45)); }
  .upgraded > .paper:first-child { filter: drop-shadow(0 0 9px #f2bd45); }
  .tabs span { position: absolute; top: -1px; width: 70px; height: 34px; display: flex; align-items: center; justify-content: center; gap: 4px; }
  .tabs img { width: 31px; height: 31px; object-fit: contain; filter: drop-shadow(0 0 2px #000) drop-shadow(0 0 1px #000); }
  .tabs b { font: 700 25px/28px var(--font-display); color: #fff8e6; text-shadow: 0 0 3px #000, 0 1px 2px #000; }
  .photo { position: absolute; left: 24px; top: 48px; width: 298px; height: 216px; padding: 8px; background: #e9dfc8; rotate: -1.8deg; box-shadow: 1px 4px 8px rgb(0 0 0 / .5); }
  .art { width: 100%; height: 100%; overflow: hidden; background: radial-gradient(circle at 50% 45%, #6b5540, #1b130e 80%); filter: sepia(.35); }
  .art :global(svg) { color: #ffe3ad; }
  .tape { position: absolute; width: 66px; height: 22px; background: #e8d59baa; box-shadow: 0 1px 2px rgb(0 0 0 / .25); clip-path: polygon(3% 0, 97% 8%, 100% 35%, 95% 60%, 99% 100%, 2% 92%, 5% 62%, 0 30%); }
  .tape.one { left: 2px; top: 92px; rotate: -55deg; }
  .tape.two { left: 290px; top: 236px; rotate: -46deg; }
  .postage { position: absolute; left: 34px; top: 196px; display: grid; place-items: center; width: 52px; height: 58px; rotate: -9deg; color: #e9e2ff; background: #4d3f78; border: 4px dotted #efe5cc; outline: 2px solid #efe5cc; outline-offset: -5px; box-shadow: 0 2px 4px #0008; }
  h4 { position: absolute; left: 32px; top: 266px; width: 284px; height: 39px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 39px; rotate: -.9deg; }
  .text { position: absolute; left: 28px; top: 318px; width: 284px; height: 168px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 10px; text-align: center; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long { gap: 6px; }
  .long p { font-size: 22px; line-height: 26px; }
  .none { font-style: italic; opacity: .55; }
  ul { display: flex; gap: 12px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 40px; height: 40px; border: 3px double #1d3f78; border-radius: 50%; color: #1d3f78; background: #dbe6ee55; rotate: -8deg; }
  li:nth-child(2) { rotate: 6deg; }
  li:nth-child(3) { rotate: -3deg; }
  .alone li { width: 74px; height: 74px; border-width: 5px; }
  .dividers { position: absolute; left: 321px; top: 322px; display: grid; gap: 5px; }
  button { display: grid; place-items: center; width: 40px; height: 50px; padding: 0; border: 2px solid #3a2611; border-left: 0; border-radius: 0 14px 10px 0; background: color-mix(in srgb, var(--mode) 55%, #6b5232); color: #241509; box-shadow: 2px 3px 4px rgb(0 0 0 / .4); }
  button[aria-pressed='true'] { width: 52px; background: color-mix(in srgb, var(--mode) 65%, #f4e6c2); }
  button.off { color: #24150966; background: #8b7657; }
  .seal { position: absolute; left: -17px; top: -15px; width: 94px; height: 94px; filter: drop-shadow(0 4px 3px rgb(0 0 0 / .55)); }
  .seal svg { width: 100%; height: 100%; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 700 45px/1 var(--font-display); color: #ffefd2; text-shadow: 0 2px 2px #2b0302, 0 0 8px #2b0302; }
  .cheaper { color: #a9f39b; }
  .dearer { color: #ffd34d; }
  s { position: absolute; right: -2px; bottom: 2px; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #ecdfbd; border: 2px solid #3b0907; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .unaffordable .seal { filter: grayscale(1) brightness(.75) drop-shadow(0 4px 3px rgb(0 0 0 / .55)); }
  .unaffordable .seal strong { color: #ff6b5e; }
</style>
