<script lang="ts" module>
  export const meta = {
    title: 'Prayer drum',
    kind: 'front' as const,
    note: 'A shrine under a pointed arch. The effects are cut into the three sides of a drum that rolls between challenges. Point at a bead to roll to it, move off to roll back, click to stay.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import Method from '../../parts/challenges/challenges-Method.svelte';
  import { GENERIC } from '../../parts/palette.ts';
  import { peek } from '../../parts/turning/turning-peek.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const id = $props.id();
  const turner = peek(() => ({ card, challenge, onchallenge }));

  const pathway = $derived(card.pathways[0]);
  const methods = $derived(card.challenges[challenge]?.methods ?? []);
  const count = challengeTypes.length;

  // The drum rolls the short way round instead of unwinding.
  let previous = -1;
  let turns = 0;
  const roll = $derived.by(() => {
    const at = challengeTypes.indexOf(challenge);
    if (previous < 0) {
      turns = at;
    } else {
      const delta = (at - previous + count) % count;
      turns += delta > count / 2 ? delta - count : delta;
    }
    previous = at;
    return turns * (360 / count);
  });

  const arch = 'M180 8C268 12 348 70 354 174V468L330 499H30L6 468V174C12 70 92 12 180 8Z';
  const ribbon = 'M12 260Q180 214 348 260';
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable} tabindex="0" onkeydown={turner.keys}
  style:--path={pathway?.color ?? GENERIC} style:--tint={challengeInfo[challenge].tint} aria-label="{card.name}. Left and right arrows roll to other challenges.">
  <div class="face" style:clip-path="path('{arch}')">
    <div class="art"><Artwork {card} /></div>
  </div>

  <svg class="trim" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    {#if card.foreign}
      <!-- Iron thorns change the outline of anything from outside the run's pathway. -->
      {#each [[10, 138, -76], [34, 88, -52], [80, 45, -34], [280, 45, 34], [326, 88, 52], [350, 138, 76], [354, 210, 90], [354, 258, 90], [6, 210, -90], [6, 258, -90], [354, 450, 90], [6, 450, -90]] as [x, y, turn] (`${x} ${y}`)}
        <path d="M-12 3L0 -25L12 3Z" transform="translate({x} {y}) rotate({turn})" fill="#e9e1cf" stroke="#0d080b" stroke-width="3" stroke-linejoin="round" />
      {/each}
    {/if}
    <path d={arch} stroke="#0d080b" stroke-width="15" />
    <path d={arch} stroke={card.upgraded ? '#ffd45e' : '#d9c9a0'} stroke-width="8" />
    <path d={arch} stroke="#4a3522" stroke-width="1.5" />
    <rect x="18" y="272" width="324" height="180" fill="#0d080b" />
  </svg>

  <div class="window">
    <div class="drum" style:--roll="{roll}deg">
      {#each challengeTypes as type, i (type)}
        {@const effect = card.challenges[type]}
        {@const info = challengeInfo[type]}
        <div class="side" class:front={type === challenge} style:--tint={info.tint} style:--at="{-i * (360 / count)}deg" aria-hidden={type !== challenge}>
          <span class="head"><info.icon size={16} strokeWidth={2.4} />{info.label}</span>
          <div class="text" data-fit>
            {#if !effect}
              <p class="absent" role="img" aria-label="No use in {info.label}"><info.icon size={62} strokeWidth={1.5} /></p>
            {:else if effect.text}
              <p class:long={effect.text.length > 70}>{effect.text}</p>
            {:else}
              <p class="names">{#each effect.methods as method (method)}<span>{methodInfo[method].label}</span>{/each}</p>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  </div>
  <!-- The drum's knurled end wheels turn with it. -->
  {#each ['left', 'right'] as side (side)}<i class="wheel {side}" style:background-position-y="{-roll / 3}px"></i>{/each}

  <svg class="title" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs><path id="{id}-arc" d="M18 269Q180 223 342 269" /></defs>
    <path d={ribbon} stroke="#0d080b" stroke-width="50" />
    <path d={ribbon} stroke="#e8dbb7" stroke-width="44" />
    <path d="M14 244Q180 198 346 244M14 276Q180 230 346 276" stroke="#8a6a35" stroke-width="2" />
    <text fill="#21130f" text-anchor="middle" class:long={card.name.length > 17}>
      <textPath href="#{id}-arc" startOffset="50%" textLength={card.name.length > 20 ? 286 : undefined} lengthAdjust="spacingAndGlyphs">{card.name}</textPath>
    </text>
  </svg>
  <h4>{card.name}</h4>

  {#if methods.length}
    <div class="methods">
      {#each methods as method (method)}<Method {method} size={46} />{/each}
    </div>
  {/if}

  <div class="beads" role="group" aria-label="Challenges" {...turner.group}>
    {#each challengeTypes as type (type)}
      {@const info = challengeInfo[type]}
      {#if card.challenges[type]}
        <button type="button" style:--tint={info.tint} aria-pressed={challenge === type} aria-label="Show {info.label}"
          onpointerenter={() => turner.show(type)} onfocus={() => turner.show(type)} onclick={(e) => turner.pin(e, type)}>
          <span><info.icon size={26} strokeWidth={2.3} /></span>
        </button>
      {:else}
        <i class="socket" class:current={challenge === type} aria-hidden="true"><span></span></i>
      {/if}
    {/each}
  </div>

  <!-- The keystone: one lit ray for every step of advancement. -->
  <div class="keystone" role="img" aria-label={pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'No pathway'}
    title={pathway ? `${pathway.name} · Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'No pathway'}>
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
      {#if pathway}
        {#each Array(9) as _, i (i)}
          <path d="M-7 -30L0 -50L7 -30Z" transform="rotate({i * 40})" fill={i < 10 - pathway.sequence ? '#ffe3a0' : '#392b2b'} stroke="#0d080b" stroke-width="2.5" />
        {/each}
      {/if}
      <circle r="34" fill="#d9c9a0" stroke="#0d080b" stroke-width="3" />
      <circle r="28" fill="var(--path)" stroke="#0d080b" stroke-width="2.5" />
      <circle r="28" fill="#0d080b" opacity=".4" />
      {#if !pathway}<path d="M0 -17L5 -5L17 0L5 5L0 17L-5 5L-17 0L-5 -5Z" fill="#e9e1cf" />{/if}
    </svg>
    {#if pathway}<img src={pathway.symbol.line} alt="" draggable="false" />{/if}
  </div>

  {#if card.foreign}<b class="foreign">Foreign</b>{/if}

  <div class="cost">
    <Cost {card} variant="cogitation" size={92} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #fff3da; }
  article:focus-visible { outline: 5px solid #fff1b8; outline-offset: 8px; }
  .face, .trim, .title { position: absolute; inset: 0; }
  .face { background: #1b1218; }
  .art { position: absolute; left: 0; right: 0; top: 0; height: 262px; background: radial-gradient(circle at 50% 55%, #574052, #100a10 78%); }
  .unaffordable .art { filter: grayscale(1) brightness(.55); }
  .trim, .title { overflow: visible; pointer-events: none; }
  .upgraded .trim { filter: drop-shadow(0 0 9px #ffc94a); }
  text { font: 700 26px var(--font-display); }
  text.long { font-size: 20px; }
  h4 { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }

  .window { position: absolute; left: 25px; top: 272px; width: 310px; height: 180px; overflow: hidden; perspective: 800px; }
  .drum { position: absolute; inset: 0; transform-style: preserve-3d; transform: translateZ(-52px) rotateX(var(--roll)); transition: transform .52s cubic-bezier(.45, .1, .3, 1.15); }
  .side { position: absolute; inset: 0; backface-visibility: hidden; transform: rotateX(var(--at)) translateZ(52px);
    background: radial-gradient(ellipse 80% 85% at 50% 62%, color-mix(in srgb, var(--tint) 30%, #1d141a), #171015 85%);
    border-top: 5px solid var(--tint); border-bottom: 3px solid #8a6a35; filter: brightness(.45); transition: filter .4s; }
  .side.front { filter: none; }
  .head { position: absolute; left: 0; right: 0; top: 14px; display: flex; justify-content: center; align-items: center; gap: 6px; font: 700 13px/16px var(--font-display); letter-spacing: .15em; text-transform: uppercase; color: color-mix(in srgb, var(--tint) 45%, #fff3da); }
  .text { position: absolute; left: 14px; right: 14px; top: 34px; height: 132px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
  p { margin: 0; font: 600 27px/30px var(--font-body); text-shadow: 0 2px 3px #000; }
  p.long { font-size: 23px; line-height: 26px; }
  .names { display: grid; font-style: italic; font-weight: 400; }
  .absent { display: grid; place-items: center; width: 114px; height: 92px; opacity: .55; background: linear-gradient(to top right, transparent 48.5%, #fff3da 48.5% 51.5%, transparent 51.5%); }
  .wheel { position: absolute; top: 284px; width: 20px; height: 156px; border: 3px solid #0d080b; border-radius: 9px; box-shadow: inset 0 14px 14px #000a, inset 0 -14px 14px #000a;
    background-image: repeating-linear-gradient(#e8d29a 0 6px, #94713a 6px 11px, #3b2a16 11px 14px); transition: background-position-y .52s cubic-bezier(.45, .1, .3, 1.15); }
  .left { left: 8px; }
  .right { right: 8px; }

  .methods { position: absolute; right: -6px; top: 56px; display: grid; gap: 10px; padding: 8px 6px; background: #0d080b; border: 2px solid #d9c9a0; border-radius: 32px 32px 6px 6px; }
  .beads { position: absolute; left: 66px; top: 450px; width: 228px; display: flex; justify-content: space-between; }
  button, .socket { display: grid; place-items: center; width: 68px; height: 54px; padding: 0; border: 0; background: none; }
  button span, .socket span { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; border: 3px solid #d9c9a0; background: #241a1f; color: var(--tint); box-shadow: 0 0 0 3px #0d080b, 0 4px 6px #000a; transition: scale .14s, translate .14s; }
  button[aria-pressed='true'] span { background: var(--tint); color: #180e0b; border-color: #fff3c8; scale: 1.14; translate: 0 -3px; }
  button:focus-visible span { outline: 4px solid #fff; outline-offset: 4px; }
  .socket span { width: 20px; height: 20px; border: 2px dashed #a99c84; background: #0d080b; }
  .socket.current span { width: 34px; height: 34px; }

  .keystone { position: absolute; left: 132px; top: -4px; width: 96px; height: 96px; filter: drop-shadow(0 4px 4px #000a); }
  .keystone svg { width: 100%; height: 100%; overflow: visible; }
  .keystone img { position: absolute; left: 27px; top: 27px; width: 42px; height: 42px; object-fit: contain; filter: brightness(0) invert(1) drop-shadow(0 1px 1px #000); }
  .foreign { position: absolute; left: 116px; top: 88px; width: 128px; height: 30px; text-align: center; background: #e9e1cf; color: #120a0d; border: 3px solid #0d080b; font: 700 18px/24px var(--font-display); letter-spacing: .12em; text-transform: uppercase; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); box-shadow: inset 0 0 0 3px #e9e1cf; }
  .cost { position: absolute; left: -16px; top: -12px; }
  s { position: absolute; right: -2px; bottom: 0; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: #e8dbb7; color: #180e0b; border: 2px solid #0d080b; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .unaffordable .cost { filter: grayscale(.8) brightness(.8); }
  @media (prefers-reduced-motion: reduce) {
    .drum, .side, .wheel, button span { transition: none; }
  }
</style>
