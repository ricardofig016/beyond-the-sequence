<script lang="ts" module>
  export const meta = {
    title: 'Leaded window',
    kind: 'front' as const,
    note: 'A cathedral lancet: the glass around the art takes the pathway colours, the lower pane glows in the challenge’s colour, and upgrading gilds the lead.',
  };
</script>

<script lang="ts">
  import Globe from '@lucide/svelte/icons/globe';
  import { challengeInfo, challengeTypes, methodInfo } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { FrontProps } from '../../model.ts';
  import { colorsOf } from '../../parts/palette.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const tint = $derived(challengeInfo[challenge].tint);
  const colors = $derived(colorsOf(card));
  const lead = $derived(card.upgraded ? '#eac15b' : '#17151a');
  const size = $derived(card.name.length > 22 ? 18 : card.name.length > 15 ? 23 : 28);
  const long = $derived((effect?.text.length ?? 0) > 60);

  const outline = 'M8 176C8 86 92 26 180 1C268 26 352 86 352 176L348 300L354 470L326 501L206 497L180 503L150 497L34 501L6 470L12 300Z';
  const opening = 'M52 244V152C52 102 110 60 180 36C250 60 308 102 308 152V244H52Z';
  // The band around the art, cut into shards. Uneven on purpose, like a hand-leaded window.
  const shards = [
    'M0 244L52 244L52 200L0 222Z',
    'M0 222L52 200L52 152L0 118Z',
    'M0 118L52 152C54 128 70 108 90 94L44 20L0 40Z',
    'M44 20L90 94C112 74 140 52 180 36L156 0L60 0Z',
    'M156 0L180 36C200 43 214 49 228 58L272 0Z',
    'M272 0L228 58C262 76 288 98 300 120L360 70L360 0Z',
    'M360 70L300 120C306 132 308 142 308 152L308 180L360 168Z',
    'M360 168L308 180L308 244L360 244Z',
  ];
  const shade = [0, 22, -18, 10, -26, 16, -8, 24];
  const glass = (i: number) => {
    const color = colors[[0, 0, 1, 1, 2, 2, 0, 1][i] % colors.length];
    const amount = shade[i];
    return `color-mix(in srgb, ${color} ${100 - Math.abs(amount)}%, ${amount > 0 ? '#fff' : '#05030a'})`;
  };
  const petals = [0, 60, 120, 180, 240, 300];
</script>

<article class:upgraded={card.upgraded} class:unaffordable={!card.affordable} style:--lead={lead}>
  <svg class="window" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <clipPath id="{uid}-clip"><path d={outline} /></clipPath>
      <filter id="{uid}-glass" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".028 .05" numOctaves="3" seed="11" result="n" />
        <feDiffuseLighting in="n" surfaceScale="5" diffuseConstant="1.25" lighting-color="#fff" result="light">
          <feDistantLight azimuth="235" elevation="52" />
        </feDiffuseLighting>
        <feBlend in="SourceGraphic" in2="light" mode="multiply" result="lit" />
        <feComposite in="lit" in2="SourceAlpha" operator="in" />
      </filter>
      <radialGradient id="{uid}-glow" cx="50%" cy="30%" r="75%">
        <stop offset="0" stop-color="#fff" stop-opacity=".22" /><stop offset="1" stop-color="#000" stop-opacity=".4" />
      </radialGradient>
    </defs>

    <g clip-path="url(#{uid}-clip)">
      <g filter="url(#{uid}-glass)">
        {#each shards as d, i (i)}<path {d} fill={glass(i)} />{/each}
        <!-- Name pane -->
        <path d="M0 244H360V294H0Z" fill="#f1d9a0" />
        <path d="M0 294H360V504H0Z" fill={effect ? `color-mix(in srgb, ${tint} 48%, #120c12)` : '#343238'} />
        <path d="M0 294H28V504H0ZM332 294H360V504H332Z" fill={effect ? `color-mix(in srgb, ${tint} 76%, #120c12)` : '#4a474d'} />
      </g>
      <rect width="360" height="504" fill="url(#{uid}-glow)" opacity=".7" />
      <g fill="none" stroke="var(--lead)" stroke-width="5" stroke-linejoin="round">
        {#each shards as d, i (i)}<path {d} />{/each}
        <path d="M0 244H360M0 294H360M28 294V504M332 294V504M0 378L28 368M332 420L360 432M34 244L28 294M326 244L334 294" />
      </g>
    </g>
    <path d={outline} fill="none" stroke="var(--lead)" stroke-width="12" stroke-linejoin="round" />
    <path d={outline} fill="none" stroke={card.upgraded ? '#fff0ac' : '#8d8993'} stroke-width="1.500" opacity=".75" />
    <path d={opening} fill="#130d17" stroke="var(--lead)" stroke-width="9" stroke-linejoin="round" />
    <!-- Solder joints -->
    {#each [[52, 244], [308, 244], [52, 200], [52, 152], [180, 36], [308, 180], [28, 294], [332, 294]] as [cx, cy] (`${cx}-${cy}`)}
      <circle {cx} {cy} r="6" fill={card.upgraded ? '#f6d575' : '#77727d'} stroke="#17151a" stroke-width="1.500" />
    {/each}
  </svg>

  <div class="art" style:--halo={colors[0]}><Artwork {card} /></div>
  <svg class="window" viewBox="0 0 360 504" aria-hidden="true" fill="none" stroke="var(--lead)">
    <path d={opening} stroke-width="7" />
    <path d="M52 152L96 130L106 74M308 190L272 214L308 236" stroke-width="3.500" />
  </svg>

  <h4 data-fit style:font-size="{size}px">{card.name}</h4>

  <div class="text" class:long data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{/if}
      {#if effect.methods.length}
        <ul class:alone={!effect.text}>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={effect.text ? 22 : 38} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
    {:else}
      <p class="none">No use in {challengeInfo[challenge].label.toLowerCase()}.</p>
    {/if}
  </div>

  <div class="modes" role="group" aria-label="Challenge">
    {#each challengeTypes as type (type)}
      {@const Icon = challengeInfo[type].icon}
      <button style:--mode={challengeInfo[type].tint} class:off={!card.challenges[type]} aria-pressed={challenge === type}
        title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => onchallenge(type)}><span><Icon size={22} /></span></button>
    {/each}
  </div>

  <div class="sequences">
    {#each card.pathways as pathway (pathway.id)}
      <span style:--path={pathway.color} title="{pathway.name} · Sequence {pathway.sequence} {pathway.sequenceName}">
        <img src={pathway.symbol.color} alt={pathway.name} draggable="false" /><b>{pathway.sequence}</b>
      </span>
    {/each}
  </div>

  {#if card.foreign}
    <div class="foreign" role="img" aria-label="Foreign pathway" title="Foreign pathway"><Globe size={30} /></div>
  {/if}

  <div class="rose" title="Spirituality cost {card.cost}">
    <svg viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="47" fill="#17151a" />
      {#each petals as turn (turn)}
        <path transform="rotate({turn})" d="M-4 -20C-25 -26 -23 -45 3 -44C-9 -39 17 -36 17 -17C8 -25 3 -20 -4 -20Z" fill="#7bd6e8" stroke="#e5fbff" stroke-width="1" />
      {/each}
      <circle r="28" fill="#123349" stroke="var(--lead)" stroke-width="5" />
      <circle r="47" fill="none" stroke="var(--lead)" stroke-width="5" />
    </svg>
    <strong class:cheaper={card.cost < card.baseCost} class:dearer={card.cost > card.baseCost}>{card.cost}</strong>
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #fff6e2; }
  .window { position: absolute; inset: 0; overflow: visible; pointer-events: none; }
  article > .window:first-child { filter: drop-shadow(0 6px 7px rgb(0 0 0 / .6)); }
  article.upgraded > .window:first-child { filter: drop-shadow(0 0 10px #f0bc48); }
  .art { position: absolute; left: 52px; top: 36px; width: 256px; height: 208px; overflow: hidden; clip-path: path('M0 208V116C0 66 58 24 128 0C198 24 256 66 256 116V208Z');
    background: radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--halo) 45%, #322238), #100b14 78%); }
  .art :global(svg) { color: #ffe2a6; }
  h4 { position: absolute; left: 30px; top: 250px; width: 300px; height: 38px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); font-weight: 700; line-height: 38px; color: #241306; text-shadow: 0 1px 0 #fff6; }
  .text { position: absolute; left: 35px; top: 341px; width: 290px; height: 127px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 8px; text-align: center; text-shadow: 0 2px 3px #000, 0 0 6px #000; }
  p { margin: 0; font: 600 25px/29px Georgia, serif; }
  .long { gap: 3px; }
  .long p { font-size: 21px; line-height: 23px; }
  .none { font-style: italic; color: #c8c3cc; }
  ul { display: flex; gap: 12px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--lead); outline: 1px solid #a9a3ae; background: radial-gradient(circle at 35% 30%, #b9e8ff, #2a6f9e 60%, #103450); color: #fff; }
  .long li { width: 32px; height: 32px; }
  .alone li { width: 72px; height: 72px; border-width: 5px; }
  .modes { position: absolute; left: 0; right: 0; top: 298px; display: flex; justify-content: center; gap: 24px; }
  button { width: 36px; height: 36px; padding: 0; rotate: 45deg; border: 4px solid var(--lead); border-radius: 3px; background: color-mix(in srgb, var(--mode) 42%, #17121a); color: #fff; box-shadow: 0 2px 5px #0009; }
  button span { display: grid; place-items: center; rotate: -45deg; }
  button[aria-pressed='true'] { background: radial-gradient(#fff4, transparent 70%), var(--mode); outline: 2px solid #fff3c4; box-shadow: 0 0 14px var(--mode); color: #170d0a; }
  button.off { background: #3b383e; color: #8c8790; }
  .sequences { position: absolute; left: 0; right: 0; top: 468px; display: flex; justify-content: center; gap: 8px; }
  .sequences span { display: flex; align-items: center; justify-content: center; gap: 4px; width: 68px; height: 46px; padding-bottom: 5px; background: linear-gradient(color-mix(in srgb, var(--path) 70%, #111), color-mix(in srgb, var(--path) 30%, #111)); clip-path: polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%); box-shadow: inset 0 0 0 3px var(--lead); }
  .sequences img { width: 27px; height: 27px; object-fit: contain; filter: drop-shadow(0 0 2px #000) drop-shadow(0 0 1px #000); }
  .sequences b { font: 700 24px/28px var(--font-display); text-shadow: 0 0 4px #000, 0 1px 2px #000; }
  .foreign { position: absolute; right: 0; top: 60px; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #9d83d8, #34215e); border: 4px solid var(--lead); outline: 1px solid #bbb; }
  .rose { position: absolute; left: -16px; top: -12px; width: 96px; height: 96px; filter: drop-shadow(0 4px 4px #000a); }
  .rose svg { width: 100%; height: 100%; }
  strong { position: absolute; inset: 0; display: grid; place-items: center; font: 700 39px/1 var(--font-display); color: #fff; text-shadow: 0 2px 4px #000; }
  .cheaper { color: #a9f39b; }
  .dearer { color: #ffd34d; }
  s { position: absolute; right: 0; bottom: 0; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #e8dfc8; color: #221418; border: 2px solid #17151a; font: 700 18px/1 var(--font-display); text-decoration-thickness: 3px; }
  .unaffordable .rose { filter: grayscale(1) brightness(.65) drop-shadow(0 4px 4px #000a); }
  .unaffordable .rose strong { color: #ff7468; }
</style>
