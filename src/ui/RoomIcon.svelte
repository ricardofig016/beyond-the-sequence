<script lang="ts">
  import type { MapNode } from '../engine/route.ts';

  let { node }: { node: MapNode } = $props();
  const kind = $derived(
    node.room?.kind === 'safe-haven' ? 'haven'
      : !node.room ? 'start'
      : node.children.length === 0 ? 'final'
      : 'unknown',
  );
</script>

<svg viewBox="0 0 40 40" aria-hidden="true" class={kind}>
  {#if kind === 'haven'}
    <path d="M20 6c3 6 9 9 9 17a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 3 4 4 5 1-4 0-7 1-11z" />
    <path d="M9 34h22M12 31l16 5M28 31l-16 5" class="line" />
  {:else if kind === 'start'}
    <circle cx="20" cy="20" r="6" />
  {:else if kind === 'final'}
    <path d="M3 20C9 11 14 8 20 8s11 3 17 12c-6 9-11 12-17 12S9 29 3 20z" class="line" />
    <circle cx="20" cy="20" r="7" />
    <circle cx="20" cy="20" r="2.5" class="pupil" />
  {:else}
    <text x="20" y="28" text-anchor="middle">?</text>
  {/if}
</svg>

<style>
  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }

  .line {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
  }

  .pupil {
    fill: #120e10;
  }

  text {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 24px;
  }
</style>
