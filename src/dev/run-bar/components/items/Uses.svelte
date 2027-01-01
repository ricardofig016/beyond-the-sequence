<script lang="ts">
  /** A consumable's remaining uses. */
  let { left, max }: { left: number; max: number } = $props();
</script>

<span>{#each { length: max }, index}<i class:spent={index >= left}></i>{/each}</span>

<style>
  span { position: absolute; z-index: 1; left: 50%; bottom: -4px; translate: -50%; display: flex; gap: 3px; }
  i { width: 7px; height: 7px; rotate: 45deg; background: #f0cf86; border: 1px solid #120c08; box-shadow: 0 0 4px #f0cf8688; }
  i.spent { background: #2b232b; box-shadow: none; border-color: #8d7a58; }
</style>
