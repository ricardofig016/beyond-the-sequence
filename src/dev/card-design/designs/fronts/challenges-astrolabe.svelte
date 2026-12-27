<script lang="ts" module>
  export const meta = {
    title: 'Astrolabe',
    kind: 'front' as const,
    note: 'The lower half is a dial. The challenge on show sits under the needle; click another on the rim, or use the arrow keys, to turn it. Empty rivets mark challenges the card lacks.',
  };
</script>

<script lang="ts">
  import { challengeInfo, challengeTypes } from '../../../../ui/challenges.ts';
  import Artwork from '../../Artwork.svelte';
  import type { ChallengeType, FrontProps } from '../../model.ts';
  import Cost from '../../parts/Cost.svelte';
  import { bands, colorsOf } from '../../parts/palette.ts';
  import Seal from '../../parts/Seal.svelte';
  import Method from '../../parts/challenges/challenges-Method.svelte';
  import { step } from '../../parts/challenges/challenges-keys.ts';

  let { card, challenge, onchallenge }: FrontProps = $props();
  const id = $props.id();
  const effect = $derived(card.challenges[challenge]);
  const info = $derived(challengeInfo[challenge]);

  // Three types sit 22° apart; more types close up so they all stay on the card.
  const spacing = challengeTypes.length > 3 ? 12 : 22;
  const count = challengeTypes.length;
  const slot = (type: ChallengeType) => {
    const away = (challengeTypes.indexOf(type) - challengeTypes.indexOf(challenge) + count) % count;
    return away > count / 2 ? away - count : away;
  };

  // The dial's ticks keep turning the short way round instead of unwinding.
  let previous = -1;
  let turns = 0;
  const turn = $derived.by(() => {
    const at = challengeTypes.indexOf(challenge);
    if (previous >= 0) {
      const delta = (at - previous + count) % count;
      turns -= delta > count / 2 ? delta - count : delta;
    }
    previous = at;
    return turns * spacing;
  });

  function keys(event: KeyboardEvent) {
    const by = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!by) return;
    event.preventDefault();
    onchallenge(step(card, challenge, by));
  }

  const outline = 'M22 4H338L356 22V404Q352 462 290 484Q240 502 180 502Q120 502 70 484Q8 462 4 404V22Z';
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
<article class:dim={!effect} style:--tint={info.tint} tabindex="0" onkeydown={keys} aria-label="{card.name}. Left and right arrows show other challenges.">
  <div class="face" style:clip-path="path('{outline}')">
    <div class="art"><Artwork {card} /></div>
    <svg class="dial" viewBox="0 0 360 504" aria-hidden="true" fill="none">
      <circle cx="180" cy="640" r="378" fill="#171117" stroke="#c9a45c" stroke-width="7" />
      <circle cx="180" cy="640" r="368" stroke="#2a1b0e" stroke-width="3" />
      <g style:transform="rotate({turn}deg)">
        {#each Array(90) as _, i (i)}<path d="M180 275v{i % 5 ? 7 : 14}" stroke="#c9a45c" stroke-width="2" opacity=".7" transform="rotate({i * 4} 180 640)" />{/each}
      </g>
      <circle cx="180" cy="640" r="316" stroke="#c9a45c" stroke-width="1.5" opacity=".5" />
    </svg>
    <div class="tint"></div>
  </div>
  <svg class="trim" viewBox="0 0 360 504" aria-hidden="true" fill="none">
    <defs>
      <linearGradient id="{id}-rim" x1="0" y1="0" x2="1" y2="1">
        {#each colorsOf(card) as color, i (i)}
          <stop offset={i / colorsOf(card).length} stop-color={color} /><stop offset={(i + 1) / colorsOf(card).length} stop-color={color} />
        {/each}
      </linearGradient>
    </defs>
    <path d={outline} stroke="url(#{id}-rim)" stroke-width="10" />
    <path d={outline} stroke={card.upgraded ? '#ffdc78' : '#150e0b'} stroke-width={card.upgraded ? 5 : 2} />
    {#if card.foreign}<path d={outline} stroke="#f2e3bb" stroke-width="2" stroke-dasharray="3 9" transform="translate(10 10) scale(.945 .96)" />{/if}
  </svg>
  <i class="band" style:background={bands(colorsOf(card), 90)}></i>

  <h4 data-fit class:long={card.name.length > 18}>{card.name}</h4>

  <div class="rim" role="group" aria-label="Challenges">
    {#each challengeTypes as type (type)}
      {@const entry = challengeInfo[type]}
      <div class="spoke" style:transform="rotate({slot(type) * spacing}deg)">
        {#if card.challenges[type]}
          <button type="button" style:--mode={entry.tint} style:rotate="{-slot(type) * spacing}deg" aria-pressed={challenge === type} aria-label="Show {entry.label}"
            onclick={(e) => { e.stopPropagation(); onchallenge(type); }}><entry.icon size={challenge === type ? 32 : 24} strokeWidth={2.3} /></button>
        {:else}
          <i class="rivet" class:current={challenge === type} style:rotate="{-slot(type) * spacing}deg">
            {#if challenge === type}<entry.icon size={28} />{/if}
          </i>
        {/if}
      </div>
    {/each}
  </div>
  <svg class="needle" viewBox="0 0 30 24" aria-hidden="true"><path d="M2 2H28L15 22Z" fill="#f4d98c" stroke="#1d130a" stroke-width="2.5" /></svg>

  <div class="text" data-fit>
    {#if effect}
      {#if effect.methods.length}
        <div class="methods" class:alone={!effect.text}>
          {#each effect.methods as method (method)}<Method {method} size={effect.text ? 40 : 68} />{/each}
        </div>
      {/if}
      {#if effect.text}<p>{effect.text}</p>{/if}
    {:else}
      <p class="none">No use here</p>
    {/if}
  </div>

  <div class="cost"><Cost {card} variant="cogitation" size={88} /></div>
  <div class="seals">{#each card.pathways as pathway (pathway.id)}<Seal {pathway} size={46} />{/each}</div>
</article>

<style>
  article { position: relative; width: 360px; height: 504px; }
  article:focus-visible { outline: 5px solid #fff1b8; outline-offset: 8px; }
  .face, .dial, .trim, .rim { position: absolute; inset: 0; }
  .face { background: #120c13; }
  .art { position: absolute; left: 0; right: 0; top: 0; height: 300px; background: radial-gradient(circle at 50% 50%, #48334a, #0d080e 80%); }
  .dim .art { filter: grayscale(1) brightness(.5); }
  .dial g { transform-origin: 180px 640px; transition: transform .28s cubic-bezier(.3, 1.3, .5, 1); }
  .tint { position: absolute; left: 0; right: 0; bottom: 0; height: 240px; pointer-events: none;
    background: radial-gradient(ellipse 72% 62% at 50% 62%, color-mix(in srgb, var(--tint) 46%, transparent), transparent 100%); }
  .dim .tint { opacity: .25; }
  .trim, .rim { pointer-events: none; overflow: visible; }
  .band { position: absolute; left: 130px; top: 491px; width: 100px; height: 9px; border: 2px solid #150e0b; border-radius: 5px; }
  h4 { position: absolute; left: 58px; right: 8px; top: 16px; height: 44px; margin: 0; padding: 0 14px 0 20px; overflow: hidden; white-space: nowrap; text-align: center;
    font: 700 24px/42px var(--font-display); color: #25180c; background: linear-gradient(#f0dfb4, #cdb47e); clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%); }
  h4.long { font-size: 19px; line-height: 21px; white-space: normal; padding-top: 1px; }
  .spoke { position: absolute; left: 180px; top: 640px; width: 0; height: 0; transition: transform .28s cubic-bezier(.3, 1.3, .5, 1); }
  .spoke > * { position: absolute; left: -26px; top: -371px; width: 52px; height: 52px; display: grid; place-items: center; }
  button { padding: 0; pointer-events: auto; border: 3px solid #c9a45c; border-radius: 50% 50% 50% 8px; background: #20161a; color: var(--mode); box-shadow: 0 3px 7px #000a; }
  button[aria-pressed='true'] { background: var(--mode); color: #1a100b; border-color: #fff0b8; border-radius: 50%; scale: 1.14; }
  button:focus-visible { outline: 4px solid #fff; outline-offset: 2px; }
  .rivet::before { content: ''; position: absolute; width: 16px; height: 16px; border-radius: 50%; background: #08050a; box-shadow: inset 0 2px 3px #000, 0 1px 0 #c9a45c99; }
  .rivet.current { color: #8d8380; }
  .rivet.current::before { width: 50px; height: 50px; border: 2px dashed #8d8380; }
  .rivet :global(svg) { position: relative; }
  .needle { position: absolute; left: 165px; top: 242px; width: 30px; height: 24px; }
  .text { position: absolute; left: 30px; right: 30px; top: 328px; height: 150px; overflow: hidden; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; text-align: center; }
  p { margin: 0; font-size: 23px; line-height: 26px; color: #fff4df; text-shadow: 0 2px 4px #000; }
  .none { font-style: italic; color: #a89d98; }
  .methods { display: flex; gap: 14px; padding: 4px; }
  .methods.alone { gap: 24px; }
  .cost { position: absolute; left: -18px; top: -16px; }
  .seals { position: absolute; right: 12px; top: 70px; display: grid; gap: 8px; }
  @media (prefers-reduced-motion: reduce) { .spoke, .dial g { transition: none; } }
</style>
