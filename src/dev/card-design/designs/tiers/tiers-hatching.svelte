<script lang="ts" module>
  export const meta = {
    title: 'The Hatching',
    kind: 'tier' as const,
    note: 'The Mythical Creature Form breaking out of a person. A sealed shell, then horns and claws, then the lopsided half-form of a Saint, then an Angel complete and symmetrical. Open eyes count the step.',
  };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';

  let { pathway, size = 72 }: TierProps = $props();
  const uid = $props.id();

  const seq = $derived(pathway.sequence);
  const tier = $derived(seq >= 8 ? 0 : seq >= 5 ? 1 : seq >= 3 ? 2 : 3);
  const step = $derived([9, 7, 4, 2][tier] - seq + 1);

  const feathers = 'M32 36C22 14 6 2 -12 2C-6 8 -5 12 -4 16C-10 14 -14 15 -17 17C-8 22 -5 27 -3 32C-9 32 -13 34 -15 37C-4 40 6 46 26 52Z';
  const lower = 'M26 52C8 50 -6 56 -14 68C-7 66 -3 67 0 68C-5 72 -7 77 -8 81C0 76 5 75 10 76C7 81 7 86 8 90C16 76 22 70 34 66Z';
</script>

<svg width={size} height={size} viewBox="-5 -10 110 116" role="img" aria-label="{pathway.name}, Sequence {seq}">
  <defs>
    <radialGradient id="{uid}-g">
      <stop offset=".55" stop-color="#110c14" /><stop offset="1" stop-color={pathway.color} stop-opacity=".45" />
    </radialGradient>
    <linearGradient id="{uid}-s" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#efe6d2" /><stop offset="1" stop-color="#8d7d68" />
    </linearGradient>
  </defs>

  {#if tier === 3}
    <circle cx="50" cy="44" r="50" fill="none" stroke="#140c10" stroke-width="7" />
    <circle cx="50" cy="44" r="50" fill="none" stroke="#f4d98a" stroke-width="3" />
    <g fill="url(#{uid}-s)" stroke="#140c10" stroke-width="2.5" stroke-linejoin="round">
      {#each ['', 'matrix(-1 0 0 1 100 0)'] as mirror (mirror)}
        <g transform={mirror}><path d={feathers} /><path d={lower} /></g>
      {/each}
    </g>
  {:else if tier === 2}
    <!-- Incomplete: one wing has grown, the other side is still coils. -->
    <path d={feathers} fill="url(#{uid}-s)" stroke="#140c10" stroke-width="2.5" stroke-linejoin="round" />
    <g fill={pathway.color} stroke="#140c10" stroke-width="2.5" stroke-linejoin="round">
      <path d="M66 34C80 30 80 8 96 8C108 8 108 24 97 23C103 19 99 13 94 16C86 21 90 40 74 48Z" />
      <path d="M74 52C92 46 92 68 110 62C106 78 88 78 72 66Z" />
      <path d="M66 70C78 82 72 96 88 100C76 108 60 98 56 80Z" />
      <path d="M32 68C24 82 8 78 6 92C18 86 30 96 44 80Z" />
    </g>
  {/if}
  {#if tier === 1 || tier === 2}
    <g fill="url(#{uid}-s)" stroke="#140c10" stroke-width="2.5" stroke-linejoin="round">
      <path d="M32 24C16 20 12 6 18 -6C21 8 30 10 42 13Z" />
      {#if tier === 1}
        <path d="M68 24C84 20 88 6 82 -6C79 8 70 10 58 13Z" />
        <path d="M24 46L2 40L13 51L0 58L23 63Z" />
        <path d="M76 46L98 40L87 51L100 58L77 63Z" />
      {:else}
        <path d="M66 22C74 18 76 10 73 4C70 12 65 12 58 13Z" />
      {/if}
    </g>
  {/if}
  {#if seq === 1}
    <path d="M30 5L27 -17L40 -6L50 -22L60 -6L73 -17L70 5Z" fill="#ffe6a0" stroke="#140c10" stroke-width="2.5" stroke-linejoin="round" />
  {/if}

  <!-- The shell. -->
  <path d="M50 6C70 6 83 30 83 52C83 75 69 89 50 89C31 89 17 75 17 52C17 30 30 6 50 6Z" fill="url(#{uid}-s)" stroke="#140c10" stroke-width="3" />
  <ellipse cx="50" cy="48" rx="29" ry="34" fill="#110c14" />
  <ellipse cx="50" cy="48" rx="29" ry="34" fill="url(#{uid}-g)" stroke="#140c10" stroke-width="2" />
  <image href={pathway.symbol.color} x="15" y="12" width="70" height="70" />
  {#if tier > 0}
    <path d="M27 20L34 24L32 30M73 74L66 72L67 66" fill="none" stroke="#140c10" stroke-width="2.2" />
  {/if}

  <!-- Eyes: as many as the step. -->
  {#each { length: step } as _, i (i)}
    <g transform="translate({50 + (i - (step - 1) / 2) * 30} {step === 3 && i !== 1 ? 86 : 91})">
      <path d="M-15 0Q0 -23 15 0Q0 23 -15 0Z" fill="#fff4c8" stroke="#140c10" stroke-width="4.5" />
      <ellipse rx="4.5" ry="9" fill="#140c10" />
    </g>
  {/each}
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
