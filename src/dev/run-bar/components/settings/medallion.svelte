<script lang="ts" module>
  export const meta = { title: 'Medallion' };
</script>

<script lang="ts">
  import { Settings } from '@lucide/svelte';
  import type { SettingsProps } from '../../../../ui/hud/model.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <Settings size={size * .55} strokeWidth={1.6} />
</button>

<style>
  button { flex: none; display: grid; place-items: center; width: var(--size); height: var(--size); padding: 0; color: #e8dab8; border: 1.5px solid #c9a45c; border-radius: 50%; background: radial-gradient(circle at 40% 30%, #3a2e38, #140f14); box-shadow: 0 3px 8px #000a, inset 0 0 0 2px #0009, inset 0 0 0 3px #c9a45c55; pointer-events: auto; }
  button :global(svg) { transition: rotate .3s; }
  button:is(:hover, :focus-visible) { color: #f0cf86; border-color: #f0cf86; }
  button:is(:hover, :focus-visible) :global(svg) { rotate: 60deg; }
</style>
