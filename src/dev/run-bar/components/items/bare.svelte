<script lang="ts" module>
  export const meta = { title: 'No frame' };
</script>

<script lang="ts">
  import Item from '../../../../ui/hud/Item.svelte';
  import type { ItemProps } from '../../../../ui/hud/model.ts';

  let props: ItemProps = $props();
</script>

<Item {...props} />
