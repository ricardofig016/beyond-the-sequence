<script lang="ts" module>
  export const meta = { title: 'Burnt offering', kind: 'front' as const };
</script>

<script lang="ts">
  import AbsentMark from '../../parts/AbsentMark.svelte';
  import Artwork from '../../Artwork.svelte';
  import Flame from '../../parts/artfirst/Flame.svelte';
  import { grain } from '../../parts/grain.ts';
  import type { FrontProps } from '../../model.ts';
  import { GENERIC, roman } from '../../parts/palette.ts';
  import Charms from '../../parts/rite/Charms.svelte';
  import { ragged } from '../../parts/rite/edge.ts';
  import WaxDrops from '../../parts/selectors/WaxDrops.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(effect?.methods ?? []);
  const long = $derived((effect?.text.length ?? 0) > 56);

  // The flame has eaten the top left corner of the slip, and the painting with it.
  const burn = 'Q34 153 31 135Q52 135 49 113Q68 115 64 97Q60 79 85 82Q91 65 109 68Q103 47 123 39Q111 23 124 12';
  const slip = `M14 158${burn}${ragged(124, 12, 342, 14, 18, 1.2, 2)}${ragged(342, 14, 338, 490, 34, 1.4, 5)}${ragged(338, 490, 16, 492, 24, 1.6, 8)}${ragged(16, 492, 14, 158, 26, 1.4, 6)}Z`;
  const scorch = `M14 158${burn}`;
  const art = 'M36 168Q55 163 52 145Q73 146 70 123Q90 125 86 107Q83 98 103 100Q109 84 128 87Q124 66 143 58Q132 45 140 34H296L312 50V232L296 248H52L36 232Z';
</script>

<article>
  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <pattern id="{uid}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
      <clipPath id="{uid}-slip"><path d={slip} /></clipPath>
    </defs>
    <path d={slip} fill="#000" opacity=".45" transform="translate(3 5)" />
    {#if card.upgraded}<path d={slip} fill="none" stroke="#ffd76e" stroke-width="13" stroke-linejoin="round" />{/if}
    <!-- A dark rim for light backdrops; the pale paper carries it on dark ones. -->
    <path d={slip} fill="#e7d4a9" stroke="#24130b" stroke-width="5" stroke-linejoin="round" />
    <path d={slip} fill="url(#{uid}-grain)" />
    <g clip-path="url(#{uid}-slip)" fill="none">
      <path d={scorch} stroke="#8a4a1c" stroke-width="40" opacity=".22" />
      <path d={scorch} stroke="#6b2f12" stroke-width="18" opacity=".55" />
      <path d={scorch} stroke="#170a06" stroke-width="9" />
    </g>
    <path d={scorch} fill="none" stroke="#e0712b" stroke-width="1.5" />
    <path d="M134 22H333L330 482H24L22 170" fill="none" stroke="#8a6128" stroke-width="2" />
    <g fill="#2a1208"><circle cx="45" cy="160" r="2.5" /><circle cx="68" cy="133" r="1.5" /><circle cx="111" cy="84" r="2" /><circle cx="139" cy="27" r="3" /></g>
    <g fill="none" stroke="#6b3b22" stroke-width="2" opacity=".17">
      <circle cx="166" cy="372" r="74" /><circle cx="166" cy="372" r="64" />
      <path d="M166 308L221 404H111ZM166 436L111 340H221Z" />
    </g>
    <path d="M42 304H146M194 304H298" stroke="#6b3b22" stroke-width="1.5" />
    <path d="M170 297L177 304L170 311L163 304Z" fill="#6b2f22" />
  </svg>

  <div class="art" style:clip-path="path('{art}')"><Artwork {card} /></div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <path d={art} fill="none" stroke="#1d0f09" stroke-width="7" />
    <path d={art} fill="none" stroke={card.upgraded ? '#ffd76e' : '#b99a62'} stroke-width="2.5" />
  </svg>

  {#if card.foreign}
    <!-- A red thread ties a foreign slip shut, sealed with two linked rings. -->
    <svg class="layer" viewBox="0 0 360 504" role="img" aria-label="Foreign pathway">
      <title>Foreign pathway</title>
      <path d="M15 232Q80 218 130 172T214 14M15 246Q96 224 138 180T232 14" fill="none" stroke="#1d080a" stroke-width="5" />
      <path d="M15 232Q80 218 130 172T214 14M15 246Q96 224 138 180T232 14" fill="none" stroke="#c0414a" stroke-width="2.5" />
      <path d="M66 195Q87 190 93 204Q108 216 93 228Q87 245 70 236Q50 237 52 218Q48 200 66 195Z" fill="#7a1c28" stroke="#1d080a" stroke-width="3" />
      <g fill="none" stroke="#f3dcb0" stroke-width="3"><circle cx="66" cy="216" r="9" /><circle cx="79" cy="216" r="9" /></g>
    </svg>
  {/if}

  <div class="marker" class:generic={!pathway} style:--path={pathway?.color ?? GENERIC}
    role="img" aria-label={pathway ? `${pathway.name}, Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'}
    title={pathway ? `${pathway.name} · Sequence ${pathway.sequence} ${pathway.sequenceName}` : 'Generic'}>
    <i></i>
    {#if pathway}<span><img src={pathway.symbol.color} alt="" draggable="false" /></span><b>{roman[pathway.sequence]}</b>{/if}
  </div>

  {#if methods.length}<div class="charms"><Charms {methods} /></div>{/if}

  <h4 data-fit class:two={card.name.length > 18} class:mid={card.name.length > 13}>{card.name}</h4>

  <div class="text" class:long data-fit>
    {#if effect}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <AbsentMark {challenge} />
    {/if}
  </div>

  <div class="drops"><WaxDrops {card} {challenge} {onchallenge} /></div>

  <div class="cost">
    <Flame {card} tone="violet" size={101} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .art { position: absolute; inset: 0; background: #170f18; }
  .art :global(svg), .art :global(img) { position: absolute; left: 68px; top: 40px; width: 240px; height: 204px; color: #ffe3ad; }
  .marker { position: absolute; left: 272px; top: -2px; width: 52px; height: 136px; }
  .marker i { position: absolute; inset: 0; background: #160d09; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 84%, 0 100%); }
  .marker i::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(90deg, #0004, #fff3 40%, #0003), var(--path); border-inline: 3px double #f3e7c6; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%); }
  .marker.generic { height: 104px; }
  .marker span { position: absolute; left: 5px; top: 37px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: #140d14; border: 2px solid #f3e7c6; }
  .marker img { width: 31px; height: 31px; object-fit: contain; }
  .marker b { position: absolute; left: 6px; right: 6px; top: 85px; font: 700 17px/22px var(--font-display); text-align: center; color: #fff6de; background: #140d14; border-radius: 3px; }
  .charms { text-decoration-thickness: 2px !important; position: absolute; left: 298px; top: 144px; }
  h4 { position: absolute; left: 36px; top: 252px; width: 262px; height: 46px; margin: 0; overflow: hidden; display: grid; place-items: center; text-align: center; font: 700 31px/44px var(--font-display); color: #35170f; white-space: nowrap; }
  h4.mid { font-size: 23px; }
  h4.two { font-size: 19px; line-height: 22px; white-space: normal; }
  .text { position: absolute; left: 40px; top: 314px; width: 254px; height: 124px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  p { margin: 0; font: 600 25px/30px Georgia, serif; }
  .long p { font-size: 20px; line-height: 24px; }
  .drops { text-decoration-thickness: 2px !important; position: absolute; left: 59px; top: 443px; width: 228px; height: 56px; rotate: -1deg; }
  .cost { position: absolute; left: -6px; top: -12px; }
  s { text-decoration-thickness: 2px !important; position: absolute; right: -6px; bottom: 0; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
