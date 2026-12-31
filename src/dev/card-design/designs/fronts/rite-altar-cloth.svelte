<script lang="ts" module>
  export const meta = { title: 'Altar cloth', kind: 'front' as const };
</script>

<script lang="ts">
  import AbsentMark from '../../parts/AbsentMark.svelte';
  import Artwork from '../../Artwork.svelte';
  import Cost from '../../parts/Cost.svelte';
  import { grain } from '../../parts/grain.ts';
  import type { FrontProps } from '../../model.ts';
  import { GENERIC, roman } from '../../parts/palette.ts';
  import Charms from '../../parts/rite/Charms.svelte';
  import PrayerBeads from '../../parts/selectors/PrayerBeads.svelte';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const uid = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const pathway = $derived(card.pathways[0]);
  const methods = $derived(effect?.methods ?? []);
  const long = $derived((effect?.text.length ?? 0) > 56);

  const cloth = 'M24 30H336Q330 130 338 224Q344 330 334 440L180 488L26 440Q16 330 22 224Q30 130 24 30Z';
  const linen = 'M42 48H318Q314 140 320 224Q325 325 317 420Q250 408 180 434Q110 408 43 420Q35 325 40 224Q46 140 42 48Z';
</script>

<article class:upgraded={card.upgraded}>
  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <defs>
      <pattern id="{uid}-grain" width="192" height="192" patternUnits="userSpaceOnUse"><image href={grain} width="192" height="192" /></pattern>
      <linearGradient id="{uid}-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4dc9c" /><stop offset=".55" stop-color="#8d6a30" /><stop offset="1" stop-color="#d8b770" /></linearGradient>
    </defs>
    <!-- Tassel under the point of the cloth. -->
    <g stroke="#160d09" stroke-width="2.5">
      <path d="M170 488H190L198 502Q180 498 162 502Z" fill="#b99a62" />
      <circle cx="180" cy="486" r="8" fill="url(#{uid}-brass)" />
    </g>
    <path d={cloth} fill="#000" opacity=".4" transform="translate(3 5)" />
    <path d={cloth} fill="#54222a" stroke="#160d09" stroke-width="5" />
    <path d={cloth} fill="url(#{uid}-grain)" />
    <path class="hem" d="M32 38H328Q323 130 330 224Q336 330 326 434L180 479L34 434Q24 330 30 224Q37 130 32 38Z" fill="none" />
    <path d={linen} fill="#e5d1a7" stroke="#24100d" stroke-width="3" />
    <path d={linen} fill="url(#{uid}-grain)" />
    <g fill="none" stroke="#6b3b22" stroke-width="2" opacity=".17">
      <circle cx="170" cy="340" r="70" /><circle cx="170" cy="340" r="61" />
      <path d="M170 279L223 371H117ZM170 401L117 309H223Z" />
    </g>
    <!-- The points of the star reach out from behind the painted roundel. -->
    <path d="M166 42L244 177H88ZM166 222L88 87H244Z" fill="none" stroke="#6b2a26" stroke-width="2.5" opacity=".7" />
    <circle cx="166" cy="132" r="86" fill="#1d0f12" />
    <!-- Rod and the loops the cloth hangs from. -->
    <g stroke="#160d09" stroke-width="2.5">
      <rect x="10" y="20" width="340" height="14" rx="5" fill="url(#{uid}-brass)" />
      {#each [48, 118, 188, 254] as x (x)}<rect {x} y="15" width="17" height="30" rx="4" fill="#54222a" />{/each}
      <circle cx="11" cy="27" r="10" fill="url(#{uid}-brass)" /><circle cx="349" cy="27" r="10" fill="url(#{uid}-brass)" />
    </g>
    <!-- The cord the beads are strung on. -->
    <path d="M26 399Q45 447 72 443Q180 450 288 443Q315 447 334 399" fill="none" stroke="#160d09" stroke-width="6" />
    <path d="M26 399Q45 447 72 443Q180 450 288 443Q315 447 334 399" fill="none" stroke="#d8c08a" stroke-width="2.5" />
    <g fill="url(#{uid}-brass)" stroke="#160d09" stroke-width="2">
      {#each [[29, 405], [38, 422], [50, 436], [310, 436], [322, 422], [331, 405]] as [x, y] (x)}<circle cx={x} cy={y} r="6" />{/each}
    </g>
  </svg>

  <div class="art"><Artwork {card} /></div>

  <svg class="layer" viewBox="0 0 360 504" aria-hidden="true">
    <circle cx="166" cy="132" r="81" fill="none" stroke="#160d09" stroke-width="9" />
    <circle class="ring" cx="166" cy="132" r="81" fill="none" />
    <circle cx="166" cy="132" r="74" fill="none" stroke="#e8cc8d" stroke-width="1.5" stroke-dasharray="3 6" />
  </svg>

  {#if card.foreign}
    <svg class="layer" viewBox="0 0 360 504" role="img" aria-label="Foreign pathway">
      <title>Foreign pathway</title>
      <!-- A foreign cloth is chained down. -->
      {#each Array(8) as _, i (i)}
        <g transform="translate({34 + i * 15} {166 + i * 9}) rotate(31)" fill="none">
          {#if i % 2}<path d="M-10 0H10" stroke="#130b0e" stroke-width="8" /><path d="M-9 0H9" stroke="#b9bac2" stroke-width="4" />
          {:else}<ellipse rx="12" ry="8" stroke="#130b0e" stroke-width="8" /><ellipse rx="12" ry="8" stroke="#c9c9cf" stroke-width="4" />{/if}
        </g>
      {/each}
    </svg>
  {/if}

  <div class="stole" class:generic={!pathway} style:--path={pathway?.color ?? GENERIC}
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

  <div class="beads"><PrayerBeads {card} {challenge} {onchallenge} /></div>

  <div class="cost">
    <Cost {card} variant="cogitation" size={94} />
    {#if card.cost !== card.baseCost}<s>{card.baseCost}</s>{/if}
  </div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  .layer { position: absolute; inset: 0; width: 360px; height: 504px; overflow: visible; pointer-events: none; }
  .hem { stroke: #c4a466; stroke-width: 2.5; stroke-dasharray: 9 4; }
  .upgraded .hem { stroke: #ffd76e; stroke-width: 5; stroke-dasharray: none; }
  .ring { stroke: #b99a62; stroke-width: 5; }
  .upgraded .ring { stroke: #ffd76e; }
  .art { position: absolute; left: 85px; top: 51px; width: 162px; height: 162px; border-radius: 50%; overflow: hidden; background: #170f18; }
  .art :global(svg), .art :global(img) { position: absolute; inset: 6px; width: 150px; height: 150px; color: #ffe3ad; }
  .art :global(img) { inset: 0; width: 100%; height: 100%; }
  .stole { position: absolute; left: 273px; top: 15px; width: 52px; height: 128px; }
  .stole i { position: absolute; inset: 0; background: #160d09; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 87%, 0 100%); }
  .stole i::after { content: ''; position: absolute; inset: 3px; background: linear-gradient(#0006, transparent 12%, #fff2 20%, transparent), var(--path); border-inline: 4px double #f3e7c6; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 88%, 0 100%); }
  .stole.generic { height: 104px; }
  .stole span { position: absolute; left: 5px; top: 28px; display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; background: #140d14; border: 2px solid #f3e7c6; }
  .stole img { width: 31px; height: 31px; object-fit: contain; }
  .stole b { position: absolute; left: 6px; right: 6px; top: 77px; font: 700 17px/22px var(--font-display); text-align: center; color: #fff6de; background: #140d14; border-radius: 3px; }
  .charms { text-decoration-thickness: 2px !important; position: absolute; left: 298px; top: 154px; }
  h4 { position: absolute; left: 34px; top: 222px; width: 262px; height: 46px; box-sizing: border-box; padding: 0 9px; margin: 0; overflow: hidden; display: grid; place-items: center; text-align: center; font: 700 30px/40px var(--font-display); color: #ffebbd; background: #2d141b; border-block: 3px double #c4a466; white-space: nowrap; }
  h4.mid { font-size: 22px; }
  h4.two { font-size: 18px; line-height: 20px; white-space: normal; }
  .text { position: absolute; left: 49px; top: 274px; width: 244px; height: 134px; overflow: hidden; display: grid; place-items: center; text-align: center; }
  p { margin: 0; font: 600 25px/30px Georgia, serif; }
  .long p { font-size: 21px; line-height: 25px; }
  .beads { text-decoration-thickness: 2px !important; position: absolute; left: 66px; top: 416px; width: 228px; height: 54px; }
  .cost { position: absolute; left: -12px; top: -12px; }
  s { text-decoration-thickness: 2px !important; position: absolute; right: -2px; bottom: 0; display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; background: #ecdfbd; border: 2px solid #1d120c; font: 700 19px/1 var(--font-display); text-decoration-thickness: 3px; }
</style>
