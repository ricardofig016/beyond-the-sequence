<script lang="ts">
  import type { Component } from 'svelte';
  import CardStage from '../../ui/CardStage.svelte';
  import { challengeInfo, challengeTypes, methodInfo, methodNames } from '../../ui/challenges.ts';
  import { pathways } from '../../ui/pathwayCatalog';
  import type { BackProps, CardModel, ChallengeType, DesignMeta, FrontProps, InvestigationMethod, StudyProps } from './model.ts';
  import { pathwayRef, realCards, stressCards } from './samples.ts';
  import Specimen from './Specimen.svelte';

  interface Design { id: string; meta: DesignMeta; component: Component<any> }

  // Any component under ./designs that exports `meta` shows up here.
  const designs: Design[] = Object.entries(
    import.meta.glob<{ default: Component<any>; meta?: DesignMeta }>('./designs/**/*.svelte', { eager: true }),
  ).flatMap(([path, module]) => module.meta
    ? [{ id: path.slice('./designs/'.length, -'.svelte'.length), meta: module.meta, component: module.default }]
    : []);
  const tabs = [
    { kind: 'front', label: 'Fronts' },
    { kind: 'back', label: 'Backs' },
    { kind: 'study', label: 'Studies' },
  ] as const;
  const views = [
    { id: 'focus', label: 'Focus' },
    { id: 'stress', label: 'Stress test' },
    { id: 'hand', label: 'Hand' },
    { id: 'all', label: 'All designs' },
  ];
  const sources = [
    ...realCards.map((card) => ({ label: card.name, card })),
    ...stressCards.map((entry) => ({ label: `Sample: ${entry.label}`, card: entry.card })),
  ];

  const STORE = 'card-design-lab';
  const saved = JSON.parse(sessionStorage.getItem(STORE) ?? '{}');
  let tab = $state<DesignMeta['kind']>(saved.tab ?? 'front');
  let view = $state<string>(saved.view ?? 'focus');
  let chosen = $state<Record<string, string>>(saved.chosen ?? {});
  let source = $state<number>(saved.source < sources.length ? saved.source : 0);
  let draft = $state<CardModel>(saved.draft ?? structuredClone(sources[0].card));
  let room = $state<ChallengeType>(saved.room ?? 'combat');
  let size = $state<number>(saved.size ?? 50);
  let parchment = $state<boolean>(saved.parchment ?? false);

  $effect(() => {
    sessionStorage.setItem(STORE, JSON.stringify({ tab, view, chosen, source, draft: { ...draft, art: null }, room, size, parchment }));
  });

  const listed = $derived(designs.filter((design) => design.meta.kind === tab));
  const design = $derived(listed.find((entry) => entry.id === chosen[tab]) ?? listed[0]);
  const scale = $derived(size / 100);

  function load(index: number) {
    source = index;
    draft = { ...structuredClone(sources[index].card), art: draft.art };
  }

  function setPathway(slot: number, id: string) {
    if (!id) draft.pathways.splice(slot, 1);
    else draft.pathways[slot] = pathwayRef(id, draft.pathways[slot]?.sequence ?? 9);
  }

  function toggleChallenge(type: ChallengeType, on: boolean) {
    if (on) draft.challenges[type] = { text: 'Do something.', methods: [] };
    else delete draft.challenges[type];
  }

  function toggleMethod(method: InvestigationMethod) {
    const effect = draft.challenges.investigation;
    if (!effect) return;
    effect.methods = methodNames.filter((name) => (name === method) !== effect.methods.includes(name));
  }

  function setArt(files: FileList | null) {
    if (draft.art) URL.revokeObjectURL(draft.art);
    draft.art = files?.[0] ? URL.createObjectURL(files[0]) : null;
  }
</script>

<header>
  <h1>Card design lab</h1>
  <div class="segments" role="group" aria-label="Kind">
    {#each tabs as entry (entry.kind)}
      <button aria-pressed={tab === entry.kind} onclick={() => (tab = entry.kind)}>
        {entry.label} <small>{designs.filter((d) => d.meta.kind === entry.kind).length}</small>
      </button>
    {/each}
  </div>
</header>

<div class="layout">
  <aside>
    <fieldset>
      <legend>Room</legend>
      <div class="segments" role="group" aria-label="Room">
        {#each challengeTypes as type (type)}
          {@const Icon = challengeInfo[type].icon}
          <button aria-pressed={room === type} title={challengeInfo[type].label} aria-label={challengeInfo[type].label} onclick={() => (room = type)}><Icon size={18} /></button>
        {/each}
      </div>
      <label>Size <span>{Math.round(360 * scale)} × {Math.round(504 * scale)}</span>
        <input type="range" min="30" max="110" bind:value={size} />
      </label>
      <label class="check"><input type="checkbox" bind:checked={parchment} /> Light backdrop</label>
    </fieldset>

    <fieldset>
      <legend>Card</legend>
      <label>Start from
        <select value={source} onchange={(event) => load(Number(event.currentTarget.value))}>
          {#each sources as entry, index (index)}<option value={index}>{entry.label}</option>{/each}
        </select>
      </label>
      <label>Name <input bind:value={draft.name} /></label>
      <div class="pair">
        <label>Cost <input type="number" min="0" max="20" bind:value={draft.cost} /></label>
        <label>Printed cost <input type="number" min="0" max="20" bind:value={draft.baseCost} /></label>
      </div>
      <div class="flags">
        <label class="check"><input type="checkbox" bind:checked={draft.upgraded} /> Upgraded</label>
        <label class="check"><input type="checkbox" bind:checked={draft.foreign} /> Foreign</label>
        <label class="check"><input type="checkbox" checked={!draft.affordable} onchange={(e) => (draft.affordable = !e.currentTarget.checked)} /> Unaffordable</label>
      </div>
      <label>Try an image <input type="file" accept="image/*" onchange={(e) => setArt(e.currentTarget.files)} /></label>
    </fieldset>

    <fieldset>
      <legend>Pathways</legend>
      {#each [0, 1, 2] as slot (slot)}
        {@const current = draft.pathways[slot]}
        <div class="origin">
          <select aria-label="Pathway {slot + 1}" disabled={slot > draft.pathways.length} value={current?.id ?? ''} onchange={(e) => setPathway(slot, e.currentTarget.value)}>
            <option value="">{slot === 0 ? 'Generic' : 'None'}</option>
            {#each pathways as pathway (pathway.id)}<option value={pathway.id}>{pathway.name}</option>{/each}
          </select>
          <select aria-label="Sequence {slot + 1}" disabled={!current} value={current?.sequence ?? 9} onchange={(e) => (draft.pathways[slot] = pathwayRef(current.id, Number(e.currentTarget.value)))}>
            {#each [9, 8, 7, 6, 5, 4, 3, 2, 1] as sequence (sequence)}<option value={sequence}>{sequence}</option>{/each}
          </select>
        </div>
      {/each}
    </fieldset>

    <fieldset>
      <legend>Effects</legend>
      {#each challengeTypes as type (type)}
        {@const effect = draft.challenges[type]}
        <label class="check"><input type="checkbox" checked={!!effect} onchange={(e) => toggleChallenge(type, e.currentTarget.checked)} /> {challengeInfo[type].label}</label>
        {#if effect}
          <textarea rows="2" aria-label="{challengeInfo[type].label} text" bind:value={effect.text}></textarea>
          {#if type === 'investigation'}
            <div class="segments methods" role="group" aria-label="Methods">
              {#each methodNames as method (method)}
                {@const Icon = methodInfo[method].icon}
                <button aria-pressed={effect.methods.includes(method)} title={methodInfo[method].label} aria-label={methodInfo[method].label} onclick={() => toggleMethod(method)}><Icon size={18} /></button>
              {/each}
            </div>
          {/if}
        {/if}
      {/each}
    </fieldset>
  </aside>

  <section class:parchment>
    <div class="bar">
      <div class="designs" role="group" aria-label="Design">
        {#each listed as entry (entry.id)}
          <button aria-pressed={design?.id === entry.id} onclick={() => (chosen[tab] = entry.id)}>{entry.meta.title}</button>
        {/each}
      </div>
      {#if tab === 'front'}
        <div class="segments views" role="group" aria-label="View">
          {#each views as entry (entry.id)}
            <button aria-pressed={view === entry.id} onclick={() => (view = entry.id)}>{entry.label}</button>
          {/each}
        </div>
      {/if}
      <p>{design ? `${design.meta.note} (designs/${design.id}.svelte)` : 'No designs here yet.'}</p>
    </div>

    {#if design}
      {#if tab === 'front'}
        {@const front = design.component as Component<FrontProps>}
        {#if view === 'focus'}
          <div class="focus">
            <Specimen {front} card={draft} {room} scale={Math.min(1.1, scale * 2)} label="Zoomed" />
            <Specimen {front} card={draft} {room} {scale} label="Chosen size" />
          </div>
        {:else if view === 'stress'}
          <div class="grid">
            {#each stressCards as entry (entry.label)}
              <Specimen {front} card={entry.card} {room} {scale} label={entry.label} />
            {/each}
          </div>
        {:else if view === 'hand'}
          <div class="hand">
            {#each [draft, ...stressCards.slice(0, 4).map((entry) => entry.card)] as card, index (index)}
              <div class="fan" style:--turn="{(index - 2) * 5}deg" style:--drop="{Math.abs(index - 2) ** 2 * 6}px">
                <Specimen {front} {card} {room} {scale} />
              </div>
            {/each}
          </div>
        {:else}
          <div class="grid">
            {#each listed as entry (entry.id)}
              <Specimen front={entry.component as Component<FrontProps>} card={draft} {room} {scale} label={entry.meta.title} />
            {/each}
          </div>
        {/if}
      {:else if tab === 'back'}
        {@const player = draft.pathways[0] ?? null}
        <div class="grid">
          {#each listed as entry (entry.id)}
            {@const Back = entry.component as Component<BackProps>}
            <figure>
              <CardStage {scale}><Back pathway={player} /></CardStage>
              <figcaption>{entry.meta.title}</figcaption>
            </figure>
          {/each}
        </div>
      {:else}
        {@const Study = design.component as Component<StudyProps>}
        <div class="study"><Study card={draft} challenge={room} /></div>
      {/if}
    {/if}
  </section>
</div>

<style>
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1.25rem; }
  h1 { margin: 0; font-size: 2rem; line-height: 2.25rem; }
  button, select, input:not([type]), input[type='number'], textarea { font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  button, select, input:not([type]), input[type='number'] { height: 2.25rem; }
  button:active { scale: 1 !important; }
  [aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }

  .layout { display: grid; grid-template-columns: 17rem minmax(0, 1fr); gap: 1.25rem; align-items: start; }
  aside { display: grid; gap: .75rem; }
  fieldset { display: grid; gap: .5rem; min-width: 0; margin: 0; padding: .5rem .75rem .75rem; border: 1px solid var(--line); border-radius: 4px; }
  legend { padding: 0 .3rem; font-family: var(--font-display); font-size: .75rem; letter-spacing: .14em; text-transform: uppercase; color: var(--gold); }
  label { display: grid; gap: .25rem; min-width: 0; font-size: .85rem; color: var(--muted); }
  label > span { float: right; }
  input, select, textarea { width: 100%; min-width: 0; }
  textarea { resize: vertical; padding: .35rem .5rem; }
  .check { display: flex; align-items: center; gap: .4rem; }
  .check input { width: auto; }
  .flags { display: flex; flex-wrap: wrap; gap: .3rem .75rem; }
  .pair, .origin { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
  .origin { grid-template-columns: minmax(0, 1fr) 4rem; }

  .segments { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; }
  .segments button { display: grid; place-items: center; padding: 0 .75rem; border-radius: 0; white-space: nowrap; }
  .segments button + button { border-left: 0; }
  .segments button:first-child { border-radius: 3px 0 0 3px; }
  .segments button:last-child { border-radius: 0 3px 3px 0; }
  .segments small { opacity: .7; }
  header .segments button { display: block; }

  section { min-width: 0; min-height: 44rem; padding: 0 1.25rem 3rem; border: 1px solid var(--line); border-radius: 6px; background: #0a080c; }
  .parchment { background: #cdbd97; }
  .bar { display: grid; gap: .6rem; margin: 0 -1.25rem 2rem; padding: .75rem 1.25rem; border-bottom: 1px solid var(--line); border-radius: 6px 6px 0 0; background: var(--bg); }
  .designs { display: flex; flex-wrap: wrap; gap: .4rem; min-height: 2.25rem; }
  .designs button { padding: 0 .8rem; }
  .views { justify-self: start; }
  .bar p { margin: 0; min-height: 2.9em; font-size: .9rem; color: var(--muted); }

  .focus { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4rem; }
  .grid { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 2.5rem 2rem; }
  .hand { display: flex; justify-content: center; padding: 8rem 0 4rem; }
  .fan { position: relative; margin-inline: -12px; translate: 0 var(--drop); rotate: var(--turn); transition: translate .16s, scale .16s, rotate .16s; }
  .fan:hover { z-index: 1; translate: 0 -30px; rotate: 0deg; scale: 1.15; }
  figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  figcaption { font-size: .85rem; color: var(--muted); }

  @media (max-width: 52rem) {
    .layout { grid-template-columns: minmax(0, 1fr); }
  }
</style>
