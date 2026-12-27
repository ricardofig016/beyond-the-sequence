<script lang="ts" module>
  export const meta = {
    title: 'Pathway and Sequence identity',
    kind: 'study' as const,
    note: 'All 22 pathways, which colours collide, the Sequence 9 to 1 progression, several pathways at once, and what the border may mean.',
  };
</script>

<script lang="ts">
  import { pathways } from '../../../../ui/pathwayCatalog';
  import type { StudyProps } from '../../model.ts';
  import Crest from '../../parts/identity/identity-Crest.svelte';
  import { bands, GENERIC } from '../../parts/palette.ts';
  import { pathwayRef } from '../../samples.ts';

  let {}: StudyProps = $props();

  // Perceptual distance in OKLab, to find pathways that colour alone cannot tell apart.
  function oklab(hex: string) {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0514 * b);
    const m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b);
    const s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
    return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s];
  }
  const distance = (a: string, b: string) => Math.hypot(...oklab(a).map((v, i) => v - oklab(b)[i]));
  const all = pathways.map((pathway) => pathwayRef(pathway.id, 9));
  const close = all.flatMap((a, i) => all.slice(i + 1).map((b) => ({ a, b, d: distance(a.color, b.color) * 100 })))
    .filter((pair) => pair.d < 8).sort((x, y) => x.d - y.d);

  const ladder = [9, 8, 7, 6, 5, 4, 3, 2, 1];
  const mixes = [
    [pathwayRef('fool', 9)],
    [pathwayRef('tyrant', 7), pathwayRef('black-emperor', 4)],
    [pathwayRef('death', 5), pathwayRef('error', 2), pathwayRef('visionary', 1)],
  ];
</script>

<div class="board">
  <h2>22 pathways and generic</h2>
  <p>Ribbon colour narrows it down; the symbol decides. Small crest is the size on a half-size card.</p>
  <ul class="all">
    {#each all as pathway (pathway.id)}
      <li>
        <span class="ribbon" style:background={pathway.color}></span>
        <Crest {pathway} size={66} />
        <Crest {pathway} size={33} />
        <small>{pathway.name}</small>
      </li>
    {/each}
    <li><span class="ribbon none" style:background={GENERIC}></span><span class="blank"></span><small>Generic: no ribbon, no crest</small></li>
  </ul>

  <h2>Colours that collide ({close.length} pairs closer than 8 in OKLab)</h2>
  <ul class="pairs">
    {#each close as pair (pair.a.id + pair.b.id)}
      <li>
        <i style:background={pair.a.color}></i><i style:background={pair.b.color}></i>
        <Crest pathway={pair.a} size={33} /><Crest pathway={pair.b} size={33} />
        <small>{pair.a.name} / {pair.b.name} · {pair.d.toFixed(1)}</small>
      </li>
    {/each}
  </ul>

  <h2>Sequence 9 to 1</h2>
  <p>Outline changes by tier (circle, octagon, sunburst, wings, then a crown). Gems count the step within the tier.</p>
  {#each [['fool', 100], ['error', 50], ['death', 33]] as [id, size] (id)}
    <ol class="ladder">
      {#each ladder as sequence (sequence)}
        <li><Crest pathway={pathwayRef(String(id), sequence)} size={Number(size)} />{#if size === 100}<small>{sequence}</small>{/if}</li>
      {/each}
    </ol>
  {/each}

  <h2>Several pathways</h2>
  <div class="compare">
    <figure>
      {#each mixes as mix, index (index)}
        <span class="strip" style:background={bands(mix.map((p) => p.color), 90)}>
          {#each mix as pathway (pathway.id)}<Crest {pathway} size={58} />{/each}
        </span>
      {/each}
      <figcaption>Chosen: one ribbon, woven in stripes, one full crest per pathway with its own Sequence.</figcaption>
    </figure>
    <figure>
      {#each mixes as mix, index (index)}
        <span class="disc" style:background="conic-gradient({mix.map((p, i) => `${p.color} ${(i / mix.length) * 360}deg ${((i + 1) / mix.length) * 360}deg`).join(', ')})">
          {#each mix as pathway (pathway.id)}<img src={pathway.symbol.color} alt={pathway.name} style:width="{mix.length > 1 ? 46 : 80}px" />{/each}
        </span>
      {/each}
      <figcaption>Rejected: a split disc. Symbols shrink, and there is nowhere to put separate Sequences.</figcaption>
    </figure>
    <figure>
      {#each mixes as mix, index (index)}
        <span class="frame" style:border-image="{bands(mix.map((p) => p.color), 135)} 1"></span>
      {/each}
      <figcaption>Rejected: coloured border alone. Tyrant with Black Emperor looks like one pathway.</figcaption>
    </figure>
  </div>

  <h2>Shape and border</h2>
  <div class="compare">
    <figure><span class="edge"></span><figcaption>Every card shares one deckled outline. Shape stays put so layout never changes.</figcaption></figure>
    <figure><span class="edge gilt"></span><figcaption>Gilt edge: upgraded, and nothing else.</figcaption></figure>
    <figure><span class="strip askew" style:background={mixes[0][0].color}><i></i></span><figcaption>Foreign: ribbon pinned on askew. It was not bound into this book.</figcaption></figure>
    <figure><span class="shapes"><i></i><i></i><i></i></span><figcaption>Rejected: card outline by Sequence or type. Hard to read in a fanned hand, where only the left strip shows.</figcaption></figure>
  </div>
</div>

<style>
  .board { display: grid; gap: 1rem; justify-items: start; }
  h2 { font-size: 1.15rem; margin: 1.25rem 0 0; }
  p { margin: 0; color: var(--muted); }
  ul, ol { display: flex; flex-wrap: wrap; gap: .75rem; margin: 0; padding: 0; list-style: none; }
  .all li { display: grid; grid-template-columns: 14px 66px 40px; align-items: center; justify-items: center; gap: 8px; padding: 12px 10px 8px; width: 150px; background: #231d1f; border-radius: 4px; }
  .all small { grid-column: 1 / -1; }
  .ribbon { width: 14px; height: 70px; clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%); }
  .blank { grid-column: span 2; height: 70px; }
  .none { opacity: .35; }
  small { color: var(--muted); text-align: center; }
  .pairs li { display: flex; align-items: center; gap: 6px; padding: 8px 10px; background: #231d1f; border-radius: 4px; }
  .pairs i { width: 26px; height: 40px; }
  .ladder { gap: 1.2rem; align-items: end; padding: 14px 16px; background: #231d1f; border-radius: 4px; }
  .ladder li { display: grid; justify-items: center; gap: 6px; }
  .compare { display: flex; flex-wrap: wrap; gap: 1.5rem; align-items: flex-start; }
  figure { display: flex; flex-direction: column; align-items: center; gap: 1rem; margin: 0; padding: 1rem; width: 230px; background: #231d1f; border-radius: 4px; }
  figcaption { color: var(--muted); font-size: .9rem; text-align: center; }
  .strip { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 62px; height: 220px; }
  .disc { display: flex; flex-wrap: wrap; justify-content: center; align-content: center; width: 112px; height: 112px; border-radius: 50%; margin-block: 54px; }
  .disc img { filter: drop-shadow(0 0 4px #000) drop-shadow(0 0 3px #000); }
  .frame { width: 140px; height: 196px; border: 9px solid; margin-block: 3px; }
  .edge { width: 140px; height: 196px; border: 3px solid #6d6257; }
  .gilt { border: 6px solid #ffd56a; box-shadow: 0 0 0 3px #120c08; }
  .askew { rotate: -5deg; height: 190px; }
  .askew i { width: 76px; height: 5px; background: #e8c878; rotate: -14deg; }
  .shapes { display: flex; gap: 10px; }
  .shapes i { width: 56px; height: 90px; background: #6d6257; }
  .shapes i:nth-child(2) { clip-path: polygon(15% 0, 85% 0, 100% 10%, 100% 100%, 0 100%, 0 10%); }
  .shapes i:nth-child(3) { border-radius: 28px 28px 0 0; }
</style>
