<script lang="ts" module>
  export const meta = {
    title: 'Grimoire',
    kind: 'front' as const,
    note: 'A bound book of rites. Each challenge is a leaf that swings on the binding. Point at a thumb tab to turn to it, move off to turn back, click to stay. Investigation methods hang from the spine.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import Method from '../../parts/challenges/challenges-Method.svelte';
  import { GENERIC, roman } from '../../parts/palette.ts';
  import { peek } from '../../parts/turning/turning-peek.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const turner = peek(() => ({ card, challenge, onchallenge }));

  const at = $derived(challengeTypes.indexOf(challenge));
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(card.challenges[challenge]?.methods ?? []);

  const cover = 'M16 6H330Q346 6 346 22V482Q346 498 330 498H16Q4 498 4 486V18Q4 6 16 6Z';
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable} tabindex="0" onkeydown={turner.keys}
  style:--path={pathway?.color ?? GENERIC} aria-label="{card.name}. Left and right arrows turn to other challenges.">
  <svg class="cover" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <path d={cover} fill="#2b1a20" />
    <path d={cover} stroke="#120a0c" stroke-width="10" />
    <path d={cover} stroke={card.upgraded ? '#ffd45e' : '#d8c08a'} stroke-width="5" />
    <path d="M36 9V495" stroke="#120a0c" stroke-width="4" />
    {#each [130, 262, 448] as y (y)}<path d="M5 {y}H36" stroke="#d8c08a" stroke-width="7" /><path d="M5 {y + 6}H36" stroke="#120a0c" stroke-width="3" />{/each}
    <!-- The closed pages under the turning leaf. -->
    <path d="M40 286H318V490H40Z" fill="#b9a67c" />
    <path d="M314 290V486M318 294V490M46 491H312" stroke="#5b4931" stroke-width="1.5" />
  </svg>

  <div class="plate"><div class="art"><Artwork {card} /></div></div>

  <div class="leaves">
    {#each challengeTypes as type, i (type)}
      {@const effect = card.challenges[type]}
      {@const info = challengeInfo[type]}
      <div class="leaf" class:turned={i < at} style:--tint={info.tint} style:z-index={challengeTypes.length - i} aria-hidden={i !== at}>
        <div class="recto">
          <span class="head"><info.icon size={16} strokeWidth={2.4} />{info.label}</span>
          <div class="text" data-fit>
            {#if !effect}
              <p class="absent" role="img" aria-label="No use in {info.label}"><info.icon size={64} strokeWidth={1.5} /></p>
            {:else if effect.text}
              <p class:long={effect.text.length > 70}>{effect.text}</p>
            {:else}
              <p class="names">{#each effect.methods as method (method)}<span>{methodInfo[method].label}</span>{/each}</p>
            {/if}
          </div>
        </div>
        <div class="verso"></div>
      </div>
    {/each}
  </div>

  <h4 data-fit class:long={card.name.length > 16}>
    <span class="initial">{card.name.slice(0, 1)}</span><span class="rest">{card.name.slice(1)}</span>
  </h4>

  <div class="index" role="group" aria-label="Challenges" {...turner.group}>
    {#each challengeTypes as type (type)}
      {@const info = challengeInfo[type]}
      {#if card.challenges[type]}
        <button type="button" style:--tint={info.tint} aria-pressed={challenge === type} aria-label="Show {info.label}"
          onpointerenter={() => turner.show(type)} onfocus={() => turner.show(type)} onclick={(e) => turner.pin(e, type)}>
          <span><info.icon size={26} strokeWidth={2.3} /></span>
        </button>
      {:else}
        <i class="stub" class:current={challenge === type} aria-hidden="true"><span></span></i>
      {/if}
    {/each}
  </div>

  {#if methods.length}
    <div class="methods">
      {#each methods as method (method)}<Method {method} size={44} />{/each}
    </div>
  {/if}

  {#if pathway}
    <div class="amulet" role="img" aria-label="{pathway.name}, Sequence {pathway.sequence} {pathway.sequenceName}" title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
      <svg viewBox="0 0 84 118" aria-hidden="true">
        <path d="M42 -12V16" stroke="#120a0c" stroke-width="7" /><path d="M42 -12V16" stroke="#d8c08a" stroke-width="3" stroke-dasharray="6 3" />
        <path d="M42 10L52 26L70 20L65 39L82 49L66 60L75 78L55 77L50 95L42 82L34 95L29 77L9 78L18 60L2 49L19 39L14 20L32 26Z" fill="#d8c08a" stroke="#120a0c" stroke-width="3" stroke-linejoin="round" />
        <circle cx="42" cy="52" r="28" fill="var(--path)" stroke="#120a0c" stroke-width="3" />
        <circle cx="42" cy="52" r="28" fill="#0c0709" opacity=".42" />
        <path d="M30 99H54L42 117Z" fill="#d8c08a" stroke="#120a0c" stroke-width="2" />
      </svg>
      <img src={pathway.symbol.line} alt="" draggable="false" />
      <b>{roman[pathway.sequence]}</b>
    </div>
  {/if}

  {#if card.foreign}
    <!-- A paper ward pasted on anything from outside the run's pathway. -->
    <div class="ward"><span>Foreign</span></div>
  {/if}

  <div class="cost">
    <Cost {card} variant="flame" size={94} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #24150f; text-shadow: none; }
  article:focus-visible { outline: 5px solid #fff1b8; outline-offset: 8px; }
  .cover { position: absolute; inset: 0; overflow: visible; filter: drop-shadow(0 5px 6px #0008); }
  .upgraded .cover { filter: drop-shadow(0 0 10px #ffc94a); }
  .plate { position: absolute; left: 46px; top: 20px; width: 286px; height: 222px; padding: 7px; background: #cdb98a; rotate: 1deg; box-shadow: 0 3px 8px #000a; }
  .art { width: 100%; height: 100%; overflow: hidden; border: 2px solid #24150f; background: radial-gradient(circle at 50% 45%, #5a4150, #120a10 80%); }
  .unaffordable .art { filter: grayscale(1) brightness(.6); }

  .leaves { position: absolute; left: 40px; top: 284px; width: 274px; height: 206px; perspective: 900px; perspective-origin: 60% 50%; }
  .leaf { position: absolute; inset: 0; transform-origin: left center; transform-style: preserve-3d; transition: transform .46s cubic-bezier(.45, .05, .25, 1), visibility 0s; pointer-events: none; }
  .leaf:nth-child(2) { transition-duration: .38s, 0s; }
  .leaf.turned { transform: rotateY(-138deg); visibility: hidden; transition-delay: 0s, .46s; }
  .leaf.turned:nth-child(2) { transition-delay: 0s, .38s; }
  .recto, .verso { position: absolute; inset: 0; backface-visibility: hidden; transition: opacity .12s; border: 1.5px solid #5b4931; border-radius: 0 10px 14px 0; }
  .recto { background: linear-gradient(90deg, #a58f68, #eadbb6 7%, #f3e8c9 60%, #e3d0a4); }
  .verso { transform: rotateY(180deg); background: linear-gradient(270deg, #8f7a55, #d8c597 12%, #e8d9b3); }
  .turned .recto, .turned .verso { opacity: 0; transition: opacity .16s .28s; }
  .recto::after { content: ''; position: absolute; left: 0; right: 8px; bottom: 0; height: 8px; border-radius: 0 0 10px 0; background: var(--tint); }
  .head { position: absolute; left: 0; right: 0; top: 14px; display: flex; justify-content: center; align-items: center; gap: 6px; font: 700 14px/18px var(--font-display); letter-spacing: .14em; text-transform: uppercase; color: color-mix(in srgb, var(--tint) 38%, #170d08); }
  .text { position: absolute; left: 14px; right: 12px; top: 36px; height: 156px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
  p { margin: 0; font: 600 27px/30px var(--font-body); }
  p.long { font-size: 24px; line-height: 27px; }
  .names { display: grid; gap: 4px; font-style: italic; font-weight: 400; }
  .absent { display: grid; place-items: center; width: 116px; height: 96px; opacity: .5; background: linear-gradient(to top right, transparent 48.5%, #24150f 48.5% 51.5%, transparent 51.5%); }

  h4 { position: absolute; left: 30px; top: 238px; width: 304px; height: 56px; margin: 0; display: flex; align-items: center; gap: 1px; overflow: hidden; background: linear-gradient(#f6ecd0, #dcc693); box-shadow: inset 0 0 0 2px #24150f, inset 0 0 0 5px #b59455, 0 4px 7px #0008; rotate: -1.5deg; font-weight: 700; font-family: var(--font-display); }
  .initial { flex: none; padding-left: 16px; color: #7a1c20; font-size: 40px; line-height: 56px; }
  .rest { flex: 1; min-width: 0; padding-right: 8px; font-size: 26px; line-height: 28px; }
  h4.long .rest { font-size: 21px; line-height: 23px; }

  .index { position: absolute; left: 312px; top: 302px; width: 52px; display: grid; gap: 4px; }
  button, .stub { display: block; width: 52px; height: 56px; padding: 0; border: 0; background: none; }
  button span, .stub span { display: grid; place-items: center; width: 40px; height: 54px; border: 2px solid #120a0c; border-left: 0; border-radius: 0 16px 16px 0; background: color-mix(in srgb, var(--tint) 70%, #6d5638); color: #1c0f0a; box-shadow: 2px 3px 5px #0008; transition: width .16s, background .16s; }
  button[aria-pressed='true'] span { width: 52px; background: color-mix(in srgb, var(--tint) 55%, #fff3d0); }
  button:focus-visible span { outline: 4px solid #fff; }
  .stub span { width: 20px; background: #3b2a2e; border-style: dashed; border-color: #b9a67c; }
  .stub.current span { width: 32px; }

  .methods { position: absolute; left: -10px; top: 300px; display: grid; gap: 9px; padding: 8px 6px; background: #120a0c; border: 2px solid #d8c08a; border-radius: 30px; z-index: 4; }
  .amulet { position: absolute; right: -8px; top: 12px; width: 84px; height: 118px; filter: drop-shadow(0 4px 4px #000a); }
  .amulet svg { width: 100%; height: 100%; overflow: visible; }
  .amulet img { position: absolute; left: 21px; top: 31px; width: 42px; height: 42px; object-fit: contain; filter: brightness(0) invert(1) drop-shadow(0 1px 1px #000); }
  .amulet b { position: absolute; left: 20px; top: 84px; width: 44px; height: 20px; text-align: center; background: #120a0c; border: 1.5px solid #d8c08a; border-radius: 10px; color: #fff3d0; font: 700 14px/17px var(--font-display); }
  .ward { position: absolute; left: 48px; top: 90px; width: 46px; height: 146px; display: grid; place-items: center; background: repeating-linear-gradient(-45deg, #f3e8c9 0 9px, #d9c595 9px 18px); border: 3px solid #120a0c; box-shadow: 0 4px 7px #000a; rotate: -4deg; }
  .ward span { writing-mode: vertical-rl; rotate: 180deg; padding: 8px 2px; background: #120a0c; color: #fff3d0; font: 700 21px/28px var(--font-display); letter-spacing: .08em; text-transform: uppercase; }
  .cost { position: absolute; left: -16px; top: -18px; }
  s { position: absolute; right: -4px; bottom: 6px; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: #f3e8c9; border: 2px solid #120a0c; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .unaffordable .cost { filter: grayscale(.8) brightness(.8); }
  @media (prefers-reduced-motion: reduce) {
    .leaf, .leaf.turned, .recto, .verso, .turned .recto, .turned .verso, button span { transition: none; }
  }
</style>
