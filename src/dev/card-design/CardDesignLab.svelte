<script lang="ts">
  import { Folder, FolderOpen } from '@lucide/svelte';
  import type { Component } from 'svelte';
  import CardStage from '../../ui/CardStage.svelte';
  import { challengeInfo, challengeTypes, methodInfo, methodNames } from '../../ui/challenges.ts';
  import type { BackProps, CardModel, ChallengeType, Control, CostProps, DesignMeta, FrontProps, InvestigationMethod, LensProps, MethodProps, SelectorProps, StudyProps, TierProps } from './model.ts';
  import SimpleCard from './SimpleCard.svelte';
  import { isMetal, metals, type Metal } from './parts/metals.ts';
  import { present } from './pathway.ts';
  import PathwaySelect from './PathwaySelect.svelte';
  import { pathways } from '../../ui/pathwayCatalog';
  import Pickable from './Pickable.svelte';
  import { byPreference, isNew } from './preferences.ts';
  import { pathwayRef, realCards, stressCards } from './samples.ts';
  import Specimen from './Specimen.svelte';

  type Kind = DesignMeta['kind'];
  interface Design { id: string; meta: DesignMeta; component: Component<any> }

  // Any component under ./designs that exports `meta` shows up here, best liked first.
  const designs: Design[] = Object.entries(
    import.meta.glob<{ default: Component<any>; meta?: DesignMeta }>('./designs/**/*.svelte', { eager: true }),
  ).flatMap(([path, module]) => module.meta
    ? [{ id: path.slice('./designs/'.length, -'.svelte'.length), meta: module.meta, component: module.default }]
    : [])
    .sort((a, b) => byPreference(a.id, b.id) || a.meta.title.localeCompare(b.meta.title));
  const tabs: { kind: Kind; label: string }[] = [
    { kind: 'front', label: 'Fronts' },
    { kind: 'back', label: 'Backs' },
    { kind: 'selector', label: 'Selectors' },
    { kind: 'lens', label: 'Lenses' },
    { kind: 'method', label: 'Methods' },
    { kind: 'cost', label: 'Costs' },
    { kind: 'tier', label: 'Tiers' },
    { kind: 'study', label: 'Studies' },
  ];
  const views: Record<Kind, { id: string; label: string }[]> = {
    front: [{ id: 'focus', label: 'Focus' }, { id: 'stress', label: 'Stress test' }, { id: 'hand', label: 'Hand' }, { id: 'all', label: 'All designs' }],
    back: [{ id: 'focus', label: 'Focus' }, { id: 'all', label: 'All designs' }],
    selector: [],
    lens: [],
    method: [],
    cost: [],
    tier: [],
    study: [],
  };
  const sources = [
    ...realCards.map((card) => ({ label: card.name, card })),
    ...stressCards.map((entry) => ({ label: `Sample: ${entry.label}`, card: entry.card })),
  ];
  const sequences = [9, 8, 7, 6, 5, 4, 3, 2, 1];

  const STORE = 'card-design-lab';
  const saved = JSON.parse(sessionStorage.getItem(STORE) ?? '{}');
  let tab = $state<Kind>(saved.tab ?? 'front');
  let viewing = $state<Partial<Record<Kind, string>>>(saved.viewing ?? {});
  let chosen = $state<Partial<Record<Kind, string>>>(saved.chosen ?? {});
  // The front shown beside the chosen one.
  let against = $state<string>(saved.against ?? '');
  let source = $state<number>(saved.source < sources.length ? saved.source : 0);
  let draft = $state<CardModel>(saved.draft ?? structuredClone(sources[0].card));
  let runId = $state<string>(saved.runId ?? 'visionary');
  let room = $state<ChallengeType>(saved.room ?? 'combat');
  let size = $state<number>(saved.size ?? 50);
  let sequence = $state<number>(saved.sequence ?? 9);
  let metal = $state<Metal>(isMetal(saved.emblem) ? saved.emblem : 'muted');
  const pathwayIds = [...pathways].sort((a, b) => a.name.localeCompare(b.name)).map((pathway) => pathway.id);
  let light = $state<boolean>(saved.light ?? false);

  $effect(() => {
    sessionStorage.setItem(STORE, JSON.stringify({ tab, viewing, chosen, against, source, draft: { ...draft, art: null }, runId, room, size, light, sequence, emblem: metal }));
  });

  const listed = $derived(designs.filter((design) => design.meta.kind === tab));
  const design = $derived(listed.find((entry) => entry.id === chosen[tab]) ?? listed[0]);
  const view = $derived(viewing[tab] ?? views[tab][0]?.id);
  // Folders follow the order of their best design, so the one with the newest work comes first.
  const folders = $derived.by(() => {
    const groups = new Map<string, Design[]>();
    for (const entry of listed) if (entry.meta.group) groups.set(entry.meta.group, [...(groups.get(entry.meta.group) ?? []), entry]);
    return [...groups].map(([name, entries]) => ({ name, entries }));
  });
  const open = $derived(folders.find((folder) => folder.name === design?.meta.group));
  const comparing = $derived(tab === 'front' && view !== 'all');
  const other = $derived(comparing ? listed.find((entry) => entry.id === against && entry.id !== design?.id) : undefined);
  const scale = $derived(size / 100);
  const run = $derived(pathwayRef(runId, 9));
  const card = $derived(present(draft, run));
  // The stress cards keep their invented foreign flag only until the run decides it.
  const stress = $derived(stressCards.map((entry) => ({ label: entry.label, card: present(entry.card, run) })));

  // The sidebar holds only the groups that change what is on screen.
  const uses = $derived.by((): Set<Control | 'size' | 'light' | 'sequence' | 'cost' | 'metal'> => {
    if (tab === 'front') return new Set(['room', 'run', 'card', 'size', 'light']);
    if (tab === 'back') return new Set(['run', 'size', 'light']);
    if (tab === 'selector') return new Set(['light']);
    if (tab === 'lens') return new Set(['run']);
    if (tab === 'method') return new Set(['light']);
    if (tab === 'cost') return new Set(['cost', 'run', 'light']);
    if (tab === 'tier') return new Set(['run', 'sequence', 'metal', 'light']);
    return new Set(design?.meta.uses ?? []);
  });
  // The plain card that shows a single element in use.
  const plain = $derived(stress.find((entry) => entry.label === 'Longest content')!.card);
  const sample = $derived({ ...card, name: 'Caution', pathways: [run], foreign: false, challenges: stress[0].card.challenges });
  // Each example keeps its own shown challenge.
  let peeks = $state<Record<string, ChallengeType>>({});
  // One reading for every lens, so the cards above follow whichever one is clicked.
  let lens = $state<ChallengeType>('combat');
  const read = (challenge: ChallengeType) => (lens = challenge);

  function pick(entry: Design) {
    chosen[tab] = entry.id;
    viewing[tab] = 'focus';
    window.scrollTo({ top: 0 });
  }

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

{#snippet title(entry: Design)}
  {entry.meta.title}{#if isNew(entry.id)}<em>new</em>{/if}
{/snippet}

{#snippet selector(entry: Design)}
  {@const Selector = entry.component as Component<SelectorProps>}
  {@const shown = peeks[entry.id] ?? 'combat'}
  <CardStage scale={0.55}>
    <SimpleCard card={plain} challenge={shown}>
      {#snippet selector()}<Selector card={plain} challenge={shown} onchallenge={(next) => (peeks[entry.id] = next)} />{/snippet}
    </SimpleCard>
  </CardStage>
{/snippet}

{#snippet method(entry: Design)}
  {@const Method = entry.component as Component<MethodProps>}
  <CardStage scale={0.55}>
    <SimpleCard card={plain} challenge="investigation">
      {#snippet methods()}{#each methodNames.slice(0, 3) as name (name)}<Method method={name} />{/each}{/snippet}
    </SimpleCard>
  </CardStage>
  <div class="row">{#each methodNames as name (name)}<Method method={name} />{/each}</div>
{/snippet}

{#snippet costs(entry: Design)}
  {@const Emblem = entry.component as Component<CostProps>}
  <CardStage scale={0.5}>
    <SimpleCard card={sample}>
      {#snippet cost()}<Emblem card={sample} size={96} />{/snippet}
    </SimpleCard>
  </CardStage>
  <div class="under">
  <div class="row">
    <Emblem card={{ ...sample, cost: 0, baseCost: 1 }} size={44} />
    <Emblem card={{ ...sample, cost: 3, baseCost: 1 }} size={44} />
    <Emblem card={{ ...sample, affordable: false }} size={44} />
    <Emblem card={sample} size={28} />
  </div>
  {#if entry.meta.everyPathway}
    <!-- Every pathway at once, since pale and dark colours behave differently. -->
    <div class="all">
      {#each pathwayIds as id (id)}
        {@const pathway = pathwayRef(id, 9)}
        <span title={pathway.name}><Emblem card={{ ...sample, run: pathway, pathways: [pathway] }} size={34} /></span>
      {/each}
      <span title="Generic"><Emblem card={{ ...sample, pathways: [] }} size={34} /></span>
    </div>
  {/if}
  </div>
{/snippet}

{#snippet tiers(entry: Design)}
  {@const Tier = entry.component as Component<TierProps>}
  <CardStage scale={0.5}>
    <SimpleCard card={sample}>
      {#snippet crest()}<Tier pathway={{ ...run, sequence }} size={96} {metal} />{/snippet}
    </SimpleCard>
  </CardStage>
  <div class="ladders">
    {#each [64, 33] as width (width)}
      <ol class="ladder">
        {#each sequences as step (step)}
          <li>
            <button aria-label="Sequence {step}" aria-pressed={sequence === step} onpointerenter={() => (sequence = step)} onfocus={() => (sequence = step)} onclick={() => (sequence = step)}>
              <Tier pathway={{ ...run, sequence: step }} size={width} {metal} />{#if width === 64}<small>{step}</small>{/if}
            </button>
          </li>
        {/each}
      </ol>
    {/each}
  </div>
{/snippet}

<header>
  <h1>Card designs</h1>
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
    {#if uses.has('room') || uses.has('size') || uses.has('light')}
      <fieldset>
        <legend>View</legend>
        {#if uses.has('room')}
          <div class="segments" role="group" aria-label="Room">
            {#each challengeTypes as type (type)}
              {@const Icon = challengeInfo[type].icon}
              <button aria-pressed={room === type} title="{challengeInfo[type].label} room" aria-label={challengeInfo[type].label} onclick={() => (room = type)}><Icon size={18} /></button>
            {/each}
          </div>
        {/if}
        {#if uses.has('size')}
          <label>Size <span>{Math.round(360 * scale)} × {Math.round(504 * scale)}</span>
            <input type="range" min="30" max="110" bind:value={size} />
          </label>
        {/if}
        {#if uses.has('light')}
          <label class="check"><input type="checkbox" bind:checked={light} /> Light backdrop</label>
        {/if}
      </fieldset>
    {/if}

    {#if uses.has('run')}
      <fieldset>
        <legend>Run pathway</legend>
        <PathwaySelect label="Run pathway" value={runId} onpick={(id) => (runId = id)} />
        {#if uses.has('sequence')}
          <label>Sequence on the card
            <select bind:value={sequence}>{#each sequences as step (step)}<option value={step}>{step}</option>{/each}</select>
          </label>
        {/if}
      </fieldset>
    {/if}

    {#if uses.has('metal')}
      <fieldset>
        <legend>Colours</legend>
        {#each Object.entries(metals) as [id, entry] (id)}
          <label class="check"><input type="radio" name="metal" value={id} bind:group={metal} /> {entry.label}</label>
        {/each}
      </fieldset>
    {/if}

    {#if uses.has('cost')}
      <fieldset>
        <legend>Cost</legend>
        <div class="pair">
          <label>Cost <input type="number" min="0" max="20" bind:value={draft.cost} /></label>
          <label>Printed cost <input type="number" min="0" max="20" bind:value={draft.baseCost} /></label>
        </div>
        <label class="check"><input type="checkbox" checked={!draft.affordable} onchange={(e) => (draft.affordable = !e.currentTarget.checked)} /> Unaffordable</label>
      </fieldset>
    {/if}

    {#if uses.has('card')}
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
            <label class="check"><input type="checkbox" checked={!draft.affordable} onchange={(e) => (draft.affordable = !e.currentTarget.checked)} /> Unaffordable</label>
          </div>
        <label>Try an image <input type="file" accept="image/*" onchange={(e) => setArt(e.currentTarget.files)} /></label>
      </fieldset>

        <fieldset>
          <legend>Card’s pathways</legend>
          {#each [0, 1, 2, 3, 4, 5, 6].slice(0, Math.min(7, draft.pathways.length + 1)) as slot (slot)}
            {@const current = draft.pathways[slot]}
            <div class="origin">
              <PathwaySelect label="Pathway {slot + 1}" value={current?.id ?? ''} none={slot === 0 ? 'Generic' : 'Add…'} onpick={(id) => setPathway(slot, id)} />
              <select aria-label="Sequence {slot + 1}" disabled={!current} value={current?.sequence ?? 9} onchange={(e) => (draft.pathways[slot] = pathwayRef(current.id, Number(e.currentTarget.value)))}>
                {#each sequences as sequence (sequence)}<option value={sequence}>{sequence}</option>{/each}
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
    {/if}
  </aside>

  <section class:light={light && uses.has('light')}>
    <div class="bar">
      {#if ['front', 'back', 'study'].includes(tab) && view !== 'all'}
        {#if folders.length}
          <div class="folders" role="group" aria-label="Folder">
            {#each folders as folder (folder.name)}
              {@const Icon = open?.name === folder.name ? FolderOpen : Folder}
              <button aria-pressed={open?.name === folder.name} onclick={() => (chosen[tab] = folder.entries[0].id)}>
                <Icon size={16} /> {folder.name} <small>{folder.entries.length}</small>
                {#if folder.entries.some((entry) => isNew(entry.id))}<em>new</em>{/if}
              </button>
            {/each}
          </div>
        {/if}
        <div class="designs" role="group" aria-label="Design">
          {#each open?.entries ?? listed as entry (entry.id)}
            <button aria-pressed={design?.id === entry.id} onclick={() => (chosen[tab] = entry.id)}>{@render title(entry)}</button>
          {/each}
        </div>
      {/if}
      {#if views[tab].length}
        <div class="controls">
          <div class="segments" role="group" aria-label="View">
            {#each views[tab] as entry (entry.id)}
              <button aria-pressed={view === entry.id} onclick={() => (viewing[tab] = entry.id)}>{entry.label}</button>
            {/each}
          </div>
          {#if comparing}
            <label class="compare">Compare with
              <select bind:value={against}>
                <option value="">Nothing</option>
                {#each folders as folder (folder.name)}
                  <optgroup label={folder.name}>
                    {#each folder.entries as entry (entry.id)}<option value={entry.id} disabled={entry.id === design?.id}>{entry.meta.title}</option>{/each}
                  </optgroup>
                {/each}
              </select>
            </label>
          {/if}
        </div>
      {/if}
    </div>

    {#if design}
      {#if tab === 'front'}
        {@const sides = other ? [design, other] : [design]}
        {#if view === 'focus'}
          <div class="focus">
            {#each sides as side (side.id)}
              {@const front = side.component as Component<FrontProps>}
              <div class="side" class:solo={!other}>
                {#if other}<h2>{side.meta.title}</h2>{/if}
                <Specimen {front} {card} {room} scale={Math.min(1.1, scale * 2)} />
                <Specimen {front} {card} {room} {scale} />
              </div>
            {/each}
          </div>
        {:else if view === 'stress'}
          {#if other}<p class="legend">Left: {design.meta.title}. Right: {other.meta.title}.</p>{/if}
          <div class="grid">
            {#each stress as entry (entry.label)}
              <div class:duo={other}>
                {#each sides as side (side.id)}
                  <Specimen front={side.component as Component<FrontProps>} card={entry.card} {room} {scale} />
                {/each}
              </div>
            {/each}
          </div>
        {:else if view === 'hand'}
          <div class="hands">
            {#each sides as side (side.id)}
              <div>
                {#if other}<h2>{side.meta.title}</h2>{/if}
                <div class="hand">
                  {#each [card, ...stress.slice(0, 4).map((entry) => entry.card)] as held, index (index)}
                    <div class="fan" style:--turn="{(index - 2) * 5}deg" style:--drop="{Math.abs(index - 2) ** 2 * 6}px">
                      <Specimen front={side.component as Component<FrontProps>} card={held} {room} {scale} />
                    </div>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        {:else}
          {#each folders as folder (folder.name)}
            <h2 class="heading">{folder.name}</h2>
            <div class="grid">
              {#each folder.entries as entry (entry.id)}
                <Pickable label={entry.meta.title} onpick={() => pick(entry)}>
                  <Specimen front={entry.component as Component<FrontProps>} {card} {room} {scale} />
                </Pickable>
              {/each}
            </div>
          {/each}
        {/if}
      {:else if tab === 'back'}
        {#if view === 'all'}
          <div class="grid">
            {#each listed as entry (entry.id)}
              {@const Back = entry.component as Component<BackProps>}
              <Pickable label={entry.meta.title} onpick={() => pick(entry)}>
                <CardStage {scale}><Back pathway={run} /></CardStage>
              </Pickable>
            {/each}
          </div>
        {:else}
          {@const Back = design.component as Component<BackProps>}
          <figure>
            <div class="focus">
              <CardStage scale={Math.min(1.1, scale * 2)}><Back pathway={run} /></CardStage>
              <CardStage {scale}><Back pathway={run} /></CardStage>
            </div>
            <figcaption>{design.meta.title}</figcaption>
          </figure>
        {/if}
      {:else if tab === 'lens'}
        <div class="read">
          {#each stress.slice(0, 3) as entry (entry.label)}
            <CardStage scale={0.45}><SimpleCard card={entry.card} challenge={lens} /></CardStage>
          {/each}
        </div>
        <ul class="boards lenses">
          {#each listed as entry (entry.id)}
            {@const Lens = entry.component as Component<LensProps>}
            <li>
              <h2>{@render title(entry)}</h2>
              <Lens value={lens} onread={read} />
            </li>
          {/each}
        </ul>
      {:else if tab !== 'study'}
        <ul class="boards" class:wide={tab === 'tier'} style:--rows={tab === 'selector' ? 2 : 3}>
          {#each listed as entry (entry.id)}
            <li>
              <h2>{@render title(entry)}</h2>
              {#if tab === 'selector'}{@render selector(entry)}
              {:else if tab === 'method'}{@render method(entry)}
              {:else if tab === 'cost'}{@render costs(entry)}
              {:else}{@render tiers(entry)}{/if}
            </li>
          {/each}
        </ul>
      {:else}
        {@const Study = design.component as Component<StudyProps>}
        {#key design.id}<div class="study"><Study {card} challenge={room} {run} /></div>{/key}
      {/if}
    {/if}
  </section>
</div>

<style>
  header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1.25rem; }
  h1 { margin: 0; font-size: 2rem; line-height: 2.25rem; }
  h2 { margin: 0; font-size: 1.1rem; }
  button, select, input:not([type]), input[type='number'], textarea { font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  button, select, input:not([type]), input[type='number'] { height: 2.25rem; }
  button:active { scale: 1 !important; }
  header [aria-pressed='true'], aside [aria-pressed='true'], .bar [aria-pressed='true'] { background: var(--gold); border-color: var(--gold); color: var(--bg); }
  em { margin-left: .4em; font-size: .7rem; font-style: normal; letter-spacing: .08em; text-transform: uppercase; opacity: .75; }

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
  .pair { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
  .origin { display: grid; grid-template-columns: minmax(0, 1fr) 4rem; gap: .5rem; }

  .segments { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; }
  .segments button { display: grid; place-items: center; padding: 0 .75rem; border-radius: 0; white-space: nowrap; }
  .segments button + button { border-left: 0; }
  .segments button:first-child { border-radius: 3px 0 0 3px; }
  .segments button:last-child { border-radius: 0 3px 3px 0; }
  .segments small { opacity: .7; }
  header .segments button { display: block; }

  section { min-width: 0; min-height: 44rem; padding: 0 1.25rem 3rem; border: 1px solid var(--line); border-radius: 6px; background: #0a080c; }
  /* On the light backdrop every label switches to dark ink, and card faces get the dark theme back. */
  .light :global(.card-face) { --ink: #e8dcc0; --muted: #c6b89e; --panel: #19141d; --line: #4a3f33; --gold: #c9a45c; --gold-bright: #f0cf86; }
  .light { --ink: #241a10; --muted: #4d402c; --panel: #e6dabb; --line: #8a7854; --gold: #7a5a17; --gold-bright: #5e440c; background: #cdbd97; color: var(--ink); }
  .light .bar { --ink: #e8dcc0; --muted: #c6b89e; --panel: #19141d; --line: #4a3f33; --gold: #c9a45c; color: var(--ink); }
  .bar { display: grid; gap: .6rem; margin: 0 -1.25rem 2rem; padding: .75rem 1.25rem; border-bottom: 1px solid var(--line); border-radius: 6px 6px 0 0; background: var(--bg); }
  .designs { display: flex; flex-wrap: wrap; gap: .4rem; }
  .designs:empty { display: none; }
  .bar:not(:has(button)) { display: none; }
  .bar:not(:has(button)) + * { margin-top: 1.25rem; }
  .designs button { padding: 0 .8rem; }
  .folders { display: flex; flex-wrap: wrap; gap: .4rem; padding-bottom: .6rem; border-bottom: 1px solid var(--line); }
  .folders button { display: flex; align-items: center; gap: .4rem; padding: 0 .8rem; }
  .folders small { color: inherit; opacity: .6; }
  .folders em { margin-left: 0; }
  .controls { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1.5rem; }
  .compare { display: flex; align-items: center; gap: .5rem; white-space: nowrap; }
  .compare select { width: 16rem; }
  .side { display: flex; flex-direction: column; align-items: center; gap: 2rem; }
  .side.solo { flex-direction: row; flex-wrap: wrap; justify-content: center; gap: 4rem; }
  .legend { margin: 0 0 1.5rem; text-align: center; color: var(--muted); }
  .duo { display: flex; gap: .75rem; padding: 1.5rem .75rem .75rem; border: 1px solid var(--line); border-radius: 6px; }
  .hands { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 3rem; }
  .hands h2 { text-align: center; }
  .hands:has(> div + div) .hand { padding: 3.5rem 0 1.5rem; }
  .heading { margin: 2rem 0 1rem; padding-bottom: .4rem; border-bottom: 1px solid var(--line); }
  .heading:first-of-type { margin-top: 0; }

  .focus { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 4rem; }
  .grid { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 2.5rem 2rem; }
  .hand { display: flex; justify-content: center; padding: 8rem 0 4rem; }
  .fan { position: relative; margin-inline: -12px; translate: 0 var(--drop); rotate: var(--turn); transition: translate .16s, scale .16s, rotate .16s; }
  .fan:hover { z-index: 1; translate: 0 -30px; rotate: 0deg; scale: 1.15; }
  figure { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  figcaption { font-size: .85rem; color: var(--muted); }

  .boards { display: grid; grid-template-columns: repeat(auto-fit, 18rem); justify-content: center; gap: .75rem; margin: 0; padding: 0; list-style: none; }
  .boards.wide { grid-template-columns: minmax(0, 1fr); }
  .boards > li { display: grid; grid-template-rows: subgrid; grid-row: span var(--rows); justify-items: center; align-items: start; row-gap: 1rem; margin-bottom: 0; min-width: 0; padding: 1rem .75rem; border: 1px solid var(--line); border-radius: 6px; background: var(--panel); text-align: center; }
  .boards.wide > li { grid-template-rows: none; grid-row: auto; grid-template-columns: auto minmax(0, 1fr); align-items: center; column-gap: 2rem; padding-inline: 1.5rem; }
  .boards.wide h2 { grid-column: 1 / -1; }
  .read { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.5rem; margin-bottom: 2rem; }
  .boards.lenses { grid-template-columns: repeat(auto-fit, minmax(18rem, 22rem)); --rows: 2; }
  .lenses > li { background: rgb(6 4 8 / .96); min-height: 11rem; }
  .row { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: .6rem; min-height: 56px; }
  .ladders { display: grid; gap: .75rem; }
  .ladder { display: flex; flex-wrap: wrap; justify-content: center; align-items: end; gap: .6rem; margin: 0; padding: 0; list-style: none; }
  .ladder button { display: grid; justify-items: center; gap: 8px; height: auto; padding: 24px 1px 3px; background: none; border-color: transparent; }
  .ladder button[aria-pressed='true'] { border-color: var(--line); background: #0006; }
  .under { display: grid; justify-items: center; gap: 1rem; }
  .all { display: grid; grid-template-columns: repeat(6, auto); justify-content: center; gap: .35rem .5rem; }
  small { color: var(--muted); }
  header small { color: inherit; }

  @media (max-width: 52rem) {
    .layout { grid-template-columns: minmax(0, 1fr); }
  }
</style>
