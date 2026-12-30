<script lang="ts" module>
  export const meta = {
    title: 'The Draught',
    kind: 'tier' as const,
    note: 'What you drink to advance. A corked phial, then a sealed ritual urn, then the crystal of a Characteristic once it holds godhood, then that crystal blazing free. Falling drops count the step.',
  };
</script>

<script lang="ts">
  import type { TierProps } from '../../model.ts';

  let { pathway, size = 72 }: TierProps = $props();
  const uid = $props.id();

  const seq = $derived(pathway.sequence);
  const tier = $derived(seq >= 8 ? 0 : seq >= 5 ? 1 : seq >= 3 ? 2 : 3);
  const step = $derived([9, 7, 4, 2][tier] - seq + 1);
</script>

<svg width={size} height={size} viewBox="-4 -11 108 117" role="img" aria-label="{pathway.name}, Sequence {seq}">
  <defs>
    <linearGradient id="{uid}-l" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color={pathway.color} stop-opacity=".55" /><stop offset="1" stop-color={pathway.color} />
    </linearGradient>
    <linearGradient id="{uid}-b" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#ffe9ae" /><stop offset=".55" stop-color="#b98a3c" /><stop offset="1" stop-color="#64451c" />
    </linearGradient>
  </defs>

  <g stroke="#130d0a" stroke-width="2.5" stroke-linejoin="round">
    {#if tier === 0}
      <!-- Corked phial. -->
      <path d="M38 8H62L59 22H41Z" fill="#a9784a" />
      <path d="M40 20H60V30C74 34 82 45 82 58C82 75 68 86 50 86C32 86 18 75 18 58C18 45 26 34 40 30Z" fill="#cfe0df" />
      <path d="M21 48Q35 42 50 48T79 48Q82 53 82 58C82 75 68 86 50 86C32 86 18 75 18 58Q18 53 21 48Z" fill="url(#{uid}-l)" stroke="none" />
      <rect x="37" y="19" width="26" height="7" rx="3" fill="#cfe0df" />
    {:else if tier === 1}
      <!-- Ritual urn with handles and a flame stopper. -->
      <path d="M34 22C10 8 -6 34 20 52L24 44C10 34 16 22 30 32ZM66 22C90 8 106 34 80 52L76 44C90 34 84 22 70 32Z" fill="url(#{uid}-b)" />
      <path d="M50 -9C55 -1 62 3 60 10C58 19 42 19 40 10C38 3 47 0 50 -9Z" fill={pathway.color} />
      <path d="M36 14H64L60 24C76 28 86 40 85 54C84 72 66 78 60 82L70 92H30L40 82C34 78 16 72 15 54C14 40 24 28 40 24Z" fill="url(#{uid}-b)" />
      <path d="M22 42C30 30 70 30 78 42C82 58 68 76 50 78C32 76 18 58 22 42Z" fill="url(#{uid}-l)" />
    {:else}
      {#if tier === 3}
        <path d="M50 -16L59 18L84 -6L76 29L110 27L83 46L108 69L76 65L84 100L60 76L50 108L40 76L16 100L24 65L-8 69L17 46L-10 27L24 29L16 -6L41 18Z" fill="url(#{uid}-b)" />
        <circle cx="50" cy="45" r="43" fill="none" stroke="#130d0a" stroke-width="7" />
        <circle cx="50" cy="45" r="43" fill="none" stroke="#fff0bc" stroke-width="3" />
      {/if}
      <!-- The crystallised Characteristic. -->
      <g fill={pathway.color}>
        <path d="M25 37L3 13L1 43L18 59ZM75 37L97 13L99 43L82 59ZM25 64L7 78L28 86ZM75 64L93 78L72 86Z" />
        <path d="M50 -6L80 19L89 56L70 82L50 94L30 82L11 56L20 19Z" />
      </g>
      <path d="M50 -2L77 21L85 55L68 79L50 90L32 79L15 55L23 21Z" fill="none" stroke="#f0dca4" stroke-width="2.5" />
      <path d="M50 -6L50 13L20 19ZM89 56L73 58L70 82ZM11 56L27 58L30 82Z" fill="#fff" opacity=".4" stroke="none" />
      <path d="M50 -6L50 13L80 19ZM50 94L50 78L70 82Z" fill="#000" opacity=".25" stroke="none" />
    {/if}
  </g>

  <circle cx="50" cy={tier < 2 ? 54 : 45} r={tier < 2 ? 25 : 28} fill="#171014" stroke="#130d0a" stroke-width="2.5" />
  <circle cx="50" cy={tier < 2 ? 54 : 45} r={tier < 2 ? 25 : 28} fill={pathway.color} opacity=".2" />
  <circle cx="50" cy={tier < 2 ? 54 : 45} r={tier < 2 ? 22.5 : 25.5} fill="none" stroke="#e9cf8d" stroke-width="1.6" />
  <image href={pathway.symbol.color} x={tier < 2 ? 25 : 22} y={tier < 2 ? 29 : 17} width={tier < 2 ? 50 : 56} height={tier < 2 ? 50 : 56} />
  {#if tier === 0}
    <path d="M27 46Q29 39 36 35" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" />
  {/if}

  {#if seq === 1}
    <path d="M50 -16L56 -6L68 -3L56 0L50 12L44 0L32 -3L44 -6Z" fill="#fff" stroke="#130d0a" stroke-width="2.5" stroke-linejoin="round" />
  {/if}

  <!-- Drops: as many as the step. -->
  {#each { length: step } as _, i (i)}
    <g transform="translate({50 + (i - (step - 1) / 2) * 24} 93)">
      <path d="M0 -15C4 -7 10 -3 10 3C10 16 -10 16 -10 3C-10 -3 -4 -7 0 -15Z" fill={pathway.color} stroke="#130d0a" stroke-width="5" />
      <path d="M0 -15C4 -7 10 -3 10 3C10 16 -10 16 -10 3C-10 -3 -4 -7 0 -15Z" fill={pathway.color} stroke="#fff2cc" stroke-width="2" />
      <circle cx="-3" cy="2" r="2.6" fill="#fff" />
    </g>
  {/each}
</svg>

<style>
  svg { display: block; overflow: visible; }
</style>
