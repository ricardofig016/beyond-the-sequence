<script lang="ts" module>
  export const meta = {
    title: 'Keyhole',
    kind: 'front' as const,
    note: 'You look at the painting through a keyhole. Pathways are seals on its rim, the name crosses the neck, and three fixed wards below it pick the challenge. Gold rim: upgraded.',
  };
</script>

<script lang="ts">
  import Ban from '@lucide/svelte/icons/ban';
  import Shuffle from '@lucide/svelte/icons/shuffle';
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import type { FrontProps } from '../../model.ts';
  import Flame from '../../parts/artfirst/Flame.svelte';
  import Painting from '../../parts/artfirst/Painting.svelte';
  import { colorsOf } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const id = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const colors = $derived(colorsOf(card));
  const length = $derived(effect?.text.length ?? 0);

  const outline = 'M92.9 322A170 170 0 1 1 267.1 322L356 486Q359 500 344 500H16Q1 500 4 486Z';
  // Seals sit on the rim: pathways clockwise from the top right, methods down the left.
  const onRim = (degrees: number) => ({
    x: 180 + 166 * Math.sin((degrees * Math.PI) / 180),
    y: 176 - 166 * Math.cos((degrees * Math.PI) / 180),
  });
</script>

<article class:dim={!effect} style:--tint={challengeInfo[challenge].tint}>
  <div class="shadow">
    <div class="face" style:clip-path="path('{outline}')">
      <div class="art" class:poor={!card.affordable}><Painting {card} clear={290} /></div>
      <div class="skirt"></div>
    </div>
  </div>

  <svg class="frame" viewBox="0 0 360 504" width="360" height="504" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="{id}-rim" gradientUnits="userSpaceOnUse" x1="0" x2="360" y1="0" y2="0">
        {#each colors as color, i (i)}
          <stop offset={i / colors.length} stop-color={color} />
          <stop offset={(i + 1) / colors.length} stop-color={color} />
        {/each}
      </linearGradient>
    </defs>
    <path d={outline} stroke={card.upgraded ? '#ffd766' : '#120c10'} stroke-width={card.upgraded ? 17 : 15} stroke-linejoin="round" />
    <path d={outline} stroke="url(#{id}-rim)" stroke-width="9" stroke-linejoin="round" />
    <path d={outline} stroke={card.upgraded ? '#fff3c0' : '#d9c08a'} stroke-width="2" />
    <circle cx="180" cy="176" r="158" stroke="#e8d29a" stroke-width="1.5" stroke-dasharray="2 10" opacity=".75" />
  </svg>

  {#each card.pathways as pathway, i (pathway.id)}
    {@const at = onRim(44 + i * 24)}
    <div class="seal" style:left="{at.x}px" style:top="{at.y}px" style:--path={pathway.color}
      title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
      <img src={pathway.symbol.color} alt={pathway.name} draggable="false" />
      <b>{pathway.sequence}</b>
    </div>
  {/each}

  {#if effect && effect.text}
    {#each effect.methods as method, i (method)}
      {@const info = methodInfo[method]}
      {@const at = onRim(281 - i * 20)}
      <div class="method" style:left="{at.x}px" style:top="{at.y}px" title={info.label}>
        <info.icon size={30} aria-label={info.label} />
      </div>
    {/each}
  {/if}

  <h4 data-fit class:long={card.name.length > 15} class:longest={card.name.length > 20}>{card.name}</h4>

  <div class="wards" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:absent={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}>
        <Icon size={challenge === type ? 32 : 26} />
      </button>
    {/each}
  </div>

  <div class="text" class:long={length > 62} data-fit>
    {#if !effect}
      <Ban size={46} color="#8d8490" aria-label="No use here" />
    {:else if effect.text}
      <p>{effect.text}</p>
    {:else}
      <ul>
        {#each effect.methods as method (method)}
          {@const info = methodInfo[method]}
          <li title={info.label}><info.icon size={44} aria-label={info.label} /></li>
        {/each}
      </ul>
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
  .face { position: absolute; inset: 0; background: #130d14; }
  .art { position: absolute; left: 8px; top: 6px; width: 344px; }
  .poor { filter: saturate(.35) brightness(.7); }
  .dim .art { filter: grayscale(1) brightness(.45); }
  .skirt { position: absolute; left: 0; right: 0; top: 312px; bottom: 0; background: linear-gradient(#150e16, color-mix(in srgb, var(--tint) 36%, #150e16)); }
  .frame { position: absolute; inset: 0; overflow: visible; pointer-events: none; }

  .seal { position: absolute; translate: -50% -50%; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 50%; border: 3px solid #e2c98f; background: radial-gradient(circle at 40% 30%, color-mix(in srgb, var(--path) 85%, #fff), color-mix(in srgb, var(--path) 45%, #100a10) 75%); box-shadow: 0 3px 7px #000b; }
  .seal img { width: 48px; height: 48px; object-fit: contain; }
  .seal b { position: absolute; right: -9px; bottom: -9px; display: grid; place-items: center; width: 27px; height: 27px; border-radius: 50%; background: #f3e3b8; border: 2px solid #1b1218; font: 700 21px/1 var(--font-display); font-variant-numeric: lining-nums; color: #1b1218; }
  .method { position: absolute; translate: -50% -50%; display: grid; place-items: center; width: 48px; height: 48px; rotate: 45deg; border-radius: 12px; border: 2px solid #bfe4ff; background: #17344a; color: #eaf7ff; box-shadow: 0 3px 7px #000b; }
  .method :global(svg) { rotate: -45deg; }

  h4 { position: absolute; left: 18px; right: 18px; top: 288px; height: 44px; margin: 0; padding: 0 20px; overflow: hidden; white-space: nowrap; text-align: center; font: 700 28px/42px var(--font-display); color: #2a1810; background: linear-gradient(#f5e6bd, #c9ac73); clip-path: polygon(0 0, 100% 0, calc(100% - 16px) 50%, 100% 100%, 0 100%, 16px 50%); }
  h4.long { font-size: 24px; }
  h4.longest { left: 6px; right: 6px; padding: 0 16px; font-size: 20px; }

  .wards { position: absolute; left: 93px; width: 174px; top: 334px; height: 52px; display: flex; justify-content: space-between; align-items: center; }
  button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 3px solid var(--mode); border-radius: 50%; background: #171016; color: var(--mode); }
  button[aria-pressed='true'] { width: 52px; height: 52px; margin-inline: -4px; background: var(--mode); border-color: #fbebc2; color: #170f0d; box-shadow: 0 0 12px var(--mode); }
  button.absent { border-style: dotted; border-color: #7a707c; color: #7a707c; opacity: .65; }
  button.absent[aria-pressed='true'] { background: #4a434d; color: #ddd4df; box-shadow: none; opacity: 1; }

  .text { position: absolute; left: 52px; width: 256px; top: 388px; height: 104px; overflow: hidden; display: flex; justify-content: center; align-items: center; text-align: center; }
  p { margin: 0; font-size: 25px; line-height: 28px; color: #fbf3df; text-wrap: balance; }
  .long p { font-size: 21px; line-height: 25px; }
  ul { display: flex; gap: 14px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; border: 2px solid #bfe4ff; background: #17344a; color: #eaf7ff; }

  .foreign { position: absolute; left: 156px; top: -10px; display: grid; place-items: center; width: 44px; height: 40px; background: #5b2c74; color: #fff; clip-path: polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%); }
  .cost { position: absolute; left: -8px; top: -14px; }
</style>
