<script lang="ts" module>
  export type Mark = 'broken' | 'charm' | 'stitched';
</script>

<script lang="ts">
  import { challengeInfo, methodInfo } from '../../../ui/challenges.ts';
  import Artwork from '../Artwork.svelte';
  import type { CardModel, ChallengeType } from '../model.ts';
  import { GENERIC } from './palette.ts';

  /** A plain 360x504 mock. `card` has been through present(), so it has at most one pathway. */
  let { card, mark, challenge }: { card: CardModel; mark: Mark; challenge: ChallengeType } = $props();

  const pathway = $derived(card.pathways[0]);
  const color = $derived(pathway?.color ?? GENERIC);
  const room = $derived(card.challenges[challenge] ? challenge : (Object.keys(card.challenges)[0] as ChallengeType));
  const effect = $derived(card.challenges[room]);
  const out = $derived(card.foreign ? mark : null);
</script>

<article title={pathway ? `${pathway.name}${card.foreign ? ', outside your pathway' : ''}` : 'Generic'}>
  <svg viewBox="0 0 360 504" aria-hidden="true">
    <rect x="2" y="2" width="356" height="500" rx="22" fill="#17121a" stroke="#050305" stroke-width="4" />
    <!-- The pathway band. A broken one is cut into arcs: the circle does not close. -->
    {#if out === 'broken'}
      <!-- Pale edges keep the arcs readable when the colour is nearly as dark as the card. -->
      <rect x="12" y="12" width="336" height="480" rx="15" fill="none" stroke="#d9ceb4" stroke-width="18" stroke-dasharray="46 30" />
    {/if}
    <rect x="12" y="12" width="336" height="480" rx="15" fill="none" stroke={color} stroke-width="14"
      stroke-dasharray={out === 'broken' ? '46 30' : undefined} />
    <rect x="22" y="22" width="316" height="460" rx="9" fill="none" stroke="#d9ceb4" stroke-width="2" opacity=".8" />
    {#if out === 'stitched'}
      <!-- Sewn along the spine, the side a fanned hand leaves in view. -->
      <path d="M38 30V474" stroke="#050305" stroke-width="5" />
      {#each { length: 9 } as _, i (i)}
        <path d="M14 {106 + i * 42}L62 {130 + i * 42}M62 {106 + i * 42}L14 {130 + i * 42}" stroke="#050305" stroke-width="11" stroke-linecap="round" />
        <path d="M14 {106 + i * 42}L62 {130 + i * 42}M62 {106 + i * 42}L14 {130 + i * 42}" stroke="#efe5cc" stroke-width="5" stroke-linecap="round" />
      {/each}
    {/if}
  </svg>

  <div class="art"><Artwork {card} /></div>
  <h4 data-fit style:font-size="{card.name.length > 20 ? 23 : 29}px">{card.name}</h4>
  <div class="text" data-fit>
    {#if effect}
      <small>{challengeInfo[room].label}</small>
      {#if effect.text}<p>{effect.text}</p>{/if}
      {#if effect.methods.length}
        <ul>
          {#each effect.methods as method (method)}
            {@const info = methodInfo[method]}
            <li title={info.label}><info.icon size={30} aria-label={info.label} /></li>
          {/each}
        </ul>
      {/if}
    {/if}
  </div>
  <strong>{card.cost}</strong>

  {#if pathway}
    {#if out === 'charm'}
      <!-- Not set into the card: tied on. -->
      <svg class="cord" viewBox="0 0 360 504" aria-hidden="true">
        <path d="M66 62C110 92 70 124 46 150M46 62C4 90 8 122 34 150" fill="none" stroke="#050305" stroke-width="8" />
        <path d="M66 62C110 92 70 124 46 150M46 62C4 90 8 122 34 150" fill="none" stroke="#efe5cc" stroke-width="3.5" />
      </svg>
      <span class="charm"><img src={pathway.symbol.color} alt={pathway.name} draggable="false" /></span>
    {:else}
      <span class="socket" class:open={out === 'broken'} style:--c={color}>
        <img src={pathway.symbol.color} alt={pathway.name} draggable="false" />
      </span>
    {/if}
  {/if}
</article>

<style>
  article { position: relative; width: 360px; height: 504px; color: #27170c; text-shadow: none; }
  svg { position: absolute; inset: 0; overflow: visible; }
  .cord { pointer-events: none; }
  .art { position: absolute; left: 30px; top: 30px; width: 300px; height: 224px; overflow: hidden; border-radius: 6px; background: radial-gradient(circle at 55% 45%, #4a3c55, #0d0a10 80%); }
  .art :global(svg) { position: static; color: #e7dcc0; }
  h4 { position: absolute; left: 30px; top: 258px; width: 300px; height: 44px; margin: 0; overflow: hidden; white-space: nowrap; text-align: center; font-family: var(--font-display); line-height: 44px; color: #f4ead0; }
  .text { position: absolute; left: 66px; top: 306px; width: 260px; height: 168px; padding: 0 6px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; background: #e8dcbc; border-radius: 4px; }
  small { font: 700 17px/20px var(--font-display); letter-spacing: 2px; text-transform: uppercase; opacity: .7; }
  p { margin: 0; font: 600 24px/28px Georgia, serif; }
  ul { display: flex; gap: 10px; margin: 0; padding: 0; list-style: none; }
  li { display: grid; place-items: center; width: 44px; height: 44px; border: 3px double currentColor; border-radius: 50%; }
  strong { position: absolute; left: 14px; top: 14px; display: grid; place-items: center; width: 80px; height: 80px; border-radius: 50%; background: #17121a; border: 3px solid #d9ceb4; font: 700 44px/1 var(--font-display); color: #fff3d6; }
  .socket { position: absolute; left: 6px; top: 118px; display: grid; place-items: center; width: 76px; height: 76px; border-radius: 50%; background: #0b080d; border: 6px solid var(--c); box-shadow: 0 0 0 2px #d9ceb4; }
  .socket.open { border: 5px dashed #efe5cc; box-shadow: 0 0 0 4px #0b080d; }
  img { width: 56px; height: 56px; object-fit: contain; filter: drop-shadow(0 0 2px #000); }
  .charm { position: absolute; left: -16px; top: 140px; display: grid; place-items: center; width: 108px; height: 108px; }
  .charm::before { content: ''; position: absolute; inset: 16px; rotate: 45deg; background: #0b080d; border: 4px solid #efe5cc; box-shadow: 0 0 0 3px #050305, 6px 6px 14px #000c; }
  .charm img { position: relative; width: 60px; height: 60px; }
</style>
