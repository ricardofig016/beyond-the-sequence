<script lang="ts">
  import { pathways } from '../../ui/pathwayCatalog';

  interface Props {
    label: string;
    value: string;
    /** Text of the empty choice; omit it to require a pathway. */
    none?: string;
    disabled?: boolean;
    onpick: (id: string) => void;
  }
  let { label, value, none, disabled, onpick }: Props = $props();

  const sorted = [...pathways].sort((a, b) => a.name.localeCompare(b.name));
  const color = $derived(pathways.find((pathway) => pathway.id === value)?.color);
</script>

<span class="pick">
  <i style:background={color ?? 'transparent'}></i>
  <select aria-label={label} {disabled} {value} onchange={(event) => onpick(event.currentTarget.value)}>
    {#if none !== undefined}<option value="">{none}</option>{/if}
    {#each sorted as pathway (pathway.id)}<option value={pathway.id} style:color={pathway.color}>● {pathway.name}</option>{/each}
  </select>
</span>

<style>
  .pick { position: relative; display: block; min-width: 0; }
  i { position: absolute; left: 0; top: 4px; bottom: 4px; width: 3px; border-radius: 2px; }
  select { width: 100%; min-width: 0; height: 2.25rem; padding-left: .5rem; font: inherit; font-size: .9rem; color: var(--ink); background: var(--panel); border: 1px solid var(--line); border-radius: 3px; }
  option { background: var(--panel); }
</style>
