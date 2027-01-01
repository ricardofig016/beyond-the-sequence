<script lang="ts" module>
  export const meta = { title: 'Meshed gears III' };
</script>

<script lang="ts">
  import GearButton from '../../../../ui/hud/GearButton.svelte';
  import type { SettingsProps } from '../../../../ui/hud/model.ts';

  let props: SettingsProps = $props();
</script>

<GearButton {...props} />
