<script lang="ts" module>
  export const meta = { title: 'Diamond' };
</script>

<script lang="ts">
  import { Cog } from '@lucide/svelte';
  import type { SettingsProps } from '../../../../ui/hud/model.ts';

  let { onclick, size = 40 }: SettingsProps = $props();
</script>

<button type="button" style:--size="{size}px" {onclick} data-tip="Settings" aria-label="Settings">
  <Cog size={size * .52} strokeWidth={1.6} />
</button>

<style>
  button { position: relative; isolation: isolate; flex: none; display: grid; place-items: center; width: var(--size); height: var(--size); padding: 0; border: 0; color: #e8dab8; background: none; pointer-events: auto; }
  button::before { content: ''; position: absolute; inset: 14%; z-index: -1; rotate: 45deg; border: 1.5px solid #c9a45c; background: #1d161c; box-shadow: inset 0 0 0 2px #1d161c, inset 0 0 0 3px #c9a45c66, 0 3px 8px #000b; }
  button :global(svg) { transition: rotate .3s; }
  button:is(:hover, :focus-visible) { color: #f0cf86; }
  button:is(:hover, :focus-visible) :global(svg) { rotate: 90deg; }
</style>
