<script lang="ts">
  // A design in an overview: click it, or its name, to open it on its own.
  import type { Snippet } from 'svelte';

  let { label, onpick, children }: { label: string; onpick: () => void; children: Snippet } = $props();

  // Controls inside the card, such as its challenge selector, keep their own clicks.
  function click(event: MouseEvent) {
    if (!(event.target as Element).closest('button')) onpick();
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (the name is the keyboard way in) -->
<div class="pickable" onclick={click}>
  {@render children()}
  <button type="button" onclick={onpick}>{label}</button>
</div>

<style>
  .pickable { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 12px; border: 1px solid transparent; border-radius: 6px; }
  .pickable:hover, .pickable:focus-within { border-color: var(--line); background: #ffffff0a; }
  button { padding: .2rem .6rem; font: inherit; font-size: .85rem; color: var(--muted); background: none; border: 0; }
  .pickable:hover > button { color: var(--gold-bright); }
</style>
