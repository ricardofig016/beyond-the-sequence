<script lang="ts" module>
  const illustrated = new Set(['punch', 'revolver', 'caution', 'insight']);

  /** Cards without art of their own are drawn with Insight's eye. A new drawing must be listed above to show. */
  export const hasCardArt = (id: string) => illustrated.has(id);
</script>

<script lang="ts">
  let { id }: { id: string } = $props();
  const art = $derived(hasCardArt(id) ? id : 'insight');
</script>

<svg viewBox="0 0 180 80" aria-hidden="true" stroke-linejoin="round" stroke="currentColor" fill="#1c1219" stroke-width="1.5">
  <g opacity=".45" fill="none">
    {#each Array(36) as _, i}
      <path d="M90 13V-60" transform="rotate({10*i} 90 40)" />
    {/each}
    <circle cx="90" cy="40" r="34"/><circle cx="90" cy="40" r="31"/>
  </g>
  {#if art === 'punch'}
    <g transform="rotate(-20 90 40)">
      <path d="M67 87L71 55 60 39 61 24 74 19 77 13 89 13 92 9 104 11 109 16 118 16 122 22 119 41 110 57 114 87Z"/>
      <path d="M74 19L73 33 83 36 87 32 89 13M87 32L96 36 102 33 105 13M102 33L112 38 119 33M61 27L78 25 86 41Q80 47 74 38L69 39Q83 45 83 53M70 56L111 60 112 66 69 62Z"/>
      <path d="M70 65L113 69 114 83 68 83Z" fill="#593434"/><circle cx="105" cy="76" r="3"/>
    </g>
  {:else if art === 'revolver'}
    <g transform="rotate(-15 90 40)">
      <path d="M28 42L34 25 50 23 54 28 68 28 69 20 86 20 87 25 150 25 154 20 158 20 158 35 104 36 94 46 62 47 54 52 44 74 20 72 33 47Z"/>
      <path d="M65 47Q78 69 94 46M75 47Q75 53 81 53M102 30H158M103 35V41H133V36M60 26L52 17 46 17M39 44L54 46 40 68 27 67Z"/>
      <rect x="68" y="23" width="31" height="20" rx="4" fill="#604136"/><path d="M74 28H94M74 33H94M74 38H94"/>
    </g>
  {:else if art === 'caution'}
    <path d="M90 5Q105 18 121 16Q123 56 90 75Q57 56 59 16Q75 18 90 5Z"/>
    <path d="M90 11Q100 19 115 21Q115 50 90 68Q65 50 65 21Q80 19 90 11Z" fill="#344149"/>
    <path d="M90 20L105 36 90 58 75 36Z"/><path d="M90 25L94 36 90 51 86 36Z" fill="currentColor"/>
  {:else}
    <path d="M36 40Q90 -12 144 40Q90 92 36 40Z"/>
    <path d="M43 40Q90 7 137 40Q90 73 43 40Z" fill="currentColor"/>
    <circle cx="90" cy="40" r="19"/><circle cx="90" cy="40" r="14"/>
    <path d="M90 25L94 36 106 40 94 44 90 55 86 44 74 40 86 36Z" fill="currentColor"/>
  {/if}
</svg>

<style>
  svg { width: 100%; height: 100%; color: #ffda96; }
</style>
