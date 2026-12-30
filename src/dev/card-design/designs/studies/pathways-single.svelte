<script lang="ts" module>
  export const meta = {
    title: 'One pathway per card',
    kind: 'study' as const,
    note: 'Tries the rule: the run’s pathway if the card has it, otherwise the one that contrasts most. Three ways to mark an outside card without leaning on colour.',
    uses: ['run' as const],
  };
</script>

<script lang="ts">
  import CardStage from '../../../../ui/CardStage.svelte';
  import { pathways } from '../../../../ui/pathwayCatalog';
  import type { CardModel, ChallengeType, PathwayRef, StudyProps } from '../../model.ts';
  import { distance, present, shownPathway } from '../../pathway.ts';
  import { GENERIC } from '../../parts/palette.ts';
  import Card, { type Mark } from '../../parts/pathways-Card.svelte';
  import { pathwayRef } from '../../samples.ts';

  let { run }: StudyProps = $props();

  const marks: { id: Mark; title: string; note: string }[] = [
    { id: 'broken', title: 'A. Unclosed circle', note: 'The whole band breaks into arcs. Easiest to spot, least subtle.' },
    { id: 'charm', title: 'B. Tied-on charm', note: 'The symbol hangs from a cord like a borrowed talisman. Frame untouched.' },
    { id: 'stitched', title: 'C. Sewn in', note: 'Thread down the spine, like a page from another book. Shows in a fanned hand.' },
  ];
  let mark = $state<Mark>('broken');

  const base = { art: null, upgraded: false, foreign: false, affordable: true };
  const card = (id: string, name: string, cost: number, ids: string[], challenges: CardModel['challenges']): CardModel =>
    ({ ...base, id, name, cost, baseCost: cost, pathways: ids.map((p) => pathwayRef(p, 9)), challenges });
  const dream = card('insight', 'Dream Divination', 1, ['fool', 'visionary', 'darkness', 'hermit', 'moon', 'death', 'wheel-of-fortune'],
    { investigation: { text: 'Reveal one hidden node.', methods: ['divination'] } });
  const reading = card('insight', 'Mind Reading', 2, ['visionary'], { social: { text: 'Reveal every intention. Draw 1 card.', methods: [] } });
  const danger = card('caution', 'Danger Sense', 0, ['fool', 'red-priest'], { combat: { text: 'Gain 4 block.', methods: [] } });
  const punch = card('punch', 'Punch', 1, [], { combat: { text: 'Deal 6 damage.', methods: [] } });
  const own = (p: PathwayRef) => card('caution', 'Ritual Ward', 1, [p.id], { combat: { text: 'Gain 6 block.', methods: [] } });
  const raven = (id: string) => card('revolver', 'Flame Raven', 2, [id], { combat: { text: 'Deal 14 damage.', methods: [] } });
  const hand = [punch, reading, dream, danger, raven('abyss')];
  const sampled = [dream, reading, danger, punch];

  const all = pathways.map((p) => pathwayRef(p.id, 9));
  const ref = (id: string) => pathwayRef(id, 9);
  const gap = (a: string, b: string) => distance(a, b) * 100;
  const pairs = all.flatMap((a, i) => all.slice(i + 1).map((b) => ({ a, b, d: gap(a.color, b.color) }))).sort((x, y) => x.d - y.d);
  const runs = $derived([run, ...['fool', 'visionary', 'error', 'death'].filter((id) => id !== run.id).map(ref)].slice(0, 4));

  // Exhaustive: every set of 1, 2 or 3 pathways against every run that is not in it.
  function failures(size: number) {
    let total = 0, near = 0, close = 0;
    const pick = (set: PathwayRef[], start: number) => {
      if (set.length < size) return all.slice(start).forEach((p, i) => pick([...set, p], start + i + 1));
      for (const r of all) {
        if (set.includes(r)) continue;
        const d = gap(shownPathway(set, r)!.color, r.color);
        total++;
        if (d < 8) near++;
        if (d < 12) close++;
      }
    };
    pick([], 0);
    return { size, total, near: (near / total * 100).toFixed(1), close: (close / total * 100).toFixed(1) };
  }
  const rates = [1, 2, 3].map(failures);

  const picks = all.filter((p) => !dream.pathways.some((o) => o.id === p.id))
    .map((r) => shownPathway(dream.pathways, r)!.id);
  const tally = dream.pathways.map((p) => ({ name: p.name, n: picks.filter((id) => id === p.id).length }))
    .sort((a, b) => b.n - a.n);
  const greyest = [...all].sort((a, b) => gap(a.color, GENERIC) - gap(b.color, GENERIC))[0];

  // Alternative: hover another pathway to preview it, click to pin.
  let pinned = $state<string | null>(null);
  let hovered = $state<string | null>(null);
  const peeked = $derived(dream.pathways.find((p) => p.id === (hovered ?? pinned)));
  const preview = $derived(peeked ? { ...dream, pathways: [peeked], foreign: peeked.id !== run.id } : present(dream, run));
</script>

{#snippet face(c: CardModel, style: Mark, scale = 0.5, challenge: ChallengeType = 'combat')}
  <CardStage {scale}><Card card={c} mark={style} {challenge} /></CardStage>
{/snippet}

{#snippet shown(c: CardModel, r: PathwayRef, label: string, scale = 0.5)}
  <figure>
    {@render face(present(c, r), mark, scale)}
    <figcaption>{label}</figcaption>
  </figure>
{/snippet}

<div class="board">
  <h2>Which mark? A {run.name} run</h2>
  <p>Own card and outside card, then a tight hand: generic, own, own, outside, outside.</p>
  <div class="row marks">
    {#each marks as entry (entry.id)}
      <div class="column">
        <h3>{entry.title}</h3>
        <p>{entry.note}</p>
        <div class="row">
          {@render face(present(own(run), run), entry.id, 0.45)}
          {@render face(present(raven(run.id === 'abyss' ? 'hanged-man' : 'abyss'), run), entry.id, 0.45)}
        </div>
        <div class="hand">
          {#each hand as c (c.name)}<div>{@render face(present(c, run), entry.id, 0.32)}</div>{/each}
        </div>
        <button aria-pressed={mark === entry.id} onclick={() => (mark = entry.id)}>Use {entry.title.slice(0, 1)} below</button>
      </div>
    {/each}
  </div>

  <h2>Same cards, different runs</h2>
  <p>Dream Divination has 7 pathways. It is an invented test card.</p>
  {#each runs as r (r.id)}
    <h3>{r.name} run</h3>
    <div class="row">
      {#each sampled as c (c.name)}
        {@const s = present(c, r)}
        {@render shown(c, r, s.pathways.length ? `${s.pathways[0].name}${s.foreign ? ', outside' : ''}` : 'Generic')}
      {/each}
    </div>
  {/each}

  <h2>Closest colours: own card beside outside card</h2>
  <p>Numbers are OKLab distance x100. Under about 8 they read as the same colour.</p>
  <div class="row">
    {#each pairs.slice(0, 6) as p (p.a.id + p.b.id)}
      <div class="column tight">
        <h3>{p.a.name} run · {p.d.toFixed(1)}</h3>
        <div class="row">
          {@render shown(own(p.a), p.a, p.a.name)}
          {@render shown(raven(p.b.id), p.a, `${p.b.name}, outside`)}
        </div>
      </div>
    {/each}
  </div>

  <h2>Very pale and very dark, on both backdrops</h2>
  {#each ['dark', 'light'] as tone (tone)}
    <div class="backdrop {tone}">
      {#each ['death', 'visionary', 'error', 'chained'] as id (id)}
        {@render face(present(own(ref(id)), ref(id)), mark)}
        {@render face(present(raven(id), ref(id === 'death' ? 'error' : 'death')), mark)}
      {/each}
    </div>
  {/each}

  <h2>Generic beside outside</h2>
  <p>{greyest.name} is the pathway colour nearest the generic grey ({gap(greyest.color, GENERIC).toFixed(1)}).</p>
  <div class="row">
    {@render shown(punch, run, 'Generic')}
    {@render shown(raven(greyest.id), greyest.id === run.id ? ref('fool') : run, `${greyest.name}, outside`)}
  </div>

  <h2>Dream Divination in all 22 runs</h2>
  <p>In the {picks.length} runs outside its list, the rule shows: {tally.map((t) => `${t.name} ${t.n}`).join(', ')}.</p>
  <div class="row small">
    {#each all as r (r.id)}
      {@render shown(dream, r, `${r.name} run`, 0.3)}
    {/each}
  </div>

  <h2>Where the rule falls short</h2>
  <p>Every possible card and outside run. The rule only helps when there is something to choose from, so single-pathway cards carry nearly all the risk. The mark has to do the work there.</p>
  <table>
    <thead><tr><th>Pathways on the card</th><th>Cases</th><th>Still near-identical (under 8)</th><th>Still close (under 12)</th></tr></thead>
    <tbody>
      {#each rates as r (r.size)}
        <tr><td>{r.size}</td><td>{r.total}</td><td>{r.near}%</td><td>{r.close}%</td></tr>
      {/each}
    </tbody>
  </table>
  <p>Second catch: a card with several pathways changes symbol from run to run, so its symbol is no help in recognising it. Name and art have to.</p>

  <h2>Alternative: ask the card for its other pathways</h2>
  <p>Point at a symbol to preview, leave to restore, click to pin or unpin. Same gesture as the wax drops.</p>
  <div class="column peek">
    {@render face(preview, mark, 0.7)}
    <div class="row symbols" role="group" aria-label="Pathways of Dream Divination">
      {#each dream.pathways as p (p.id)}
        <button aria-label={p.name} title={p.name} aria-pressed={pinned === p.id}
          onpointerenter={() => (hovered = p.id)} onpointerleave={() => (hovered = null)}
          onfocus={() => (hovered = p.id)} onblur={() => (hovered = null)}
          onclick={() => { pinned = pinned === p.id ? null : p.id; hovered = null; }}>
          <img src={p.symbol.color} alt="" />
        </button>
      {/each}
    </div>
    <p>{preview.pathways[0].name}{preview.foreign ? ', outside your pathway' : ', your pathway'}</p>
  </div>
</div>

<style>
  .board { display: grid; gap: 1rem; justify-items: start; }
  h2 { font-size: 1.15rem; margin: 2rem 0 0; }
  h3 { font-size: .95rem; margin: 0; }
  p { margin: 0; color: var(--muted); max-width: 70ch; }
  .row { display: flex; flex-wrap: wrap; gap: 1.25rem; align-items: flex-start; }
  .column { display: flex; flex-direction: column; align-items: center; gap: .75rem; padding: 1rem; background: #231d1f; border-radius: 4px; }
  .marks { align-items: stretch; gap: .75rem; }
  .marks .column { width: 348px; max-width: 100%; box-sizing: border-box; text-align: center; }
  .marks .column > p { min-height: 3.2em; }
  .marks .row { justify-content: center; gap: .5rem; }
  .tight .row { gap: .75rem; }
  .hand { display: flex; padding: .5rem 0; }
  .hand > div:not(:last-child) { margin-right: -66px; }
  figure { display: grid; justify-items: center; gap: 6px; margin: 0; }
  figcaption { font-size: .85rem; color: var(--muted); }
  .small { gap: .75rem; }
  .backdrop { display: grid; grid-template-columns: repeat(4, max-content); gap: 1rem; padding: 1rem; border-radius: 4px; }
  .dark { background: #0a080c; }
  .light { background: #cdbd97; }
  table { border-collapse: collapse; font-variant-numeric: tabular-nums; }
  th, td { padding: .4rem .8rem; border: 1px solid var(--line); text-align: left; }
  button { font: inherit; font-size: .9rem; padding: .4rem .8rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  button[aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }
  .peek .symbols { gap: .4rem; }
  .symbols button { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; background: #0b080d; }
  .symbols button[aria-pressed='true'] { border: 3px solid var(--gold); }
  .symbols img { width: 32px; height: 32px; object-fit: contain; }
</style>
