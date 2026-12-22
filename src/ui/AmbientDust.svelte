<script lang="ts">
  const positions = [
    [4, 14], [13, 19], [23, 10], [35, 18], [45, 13], [54, 22], [68, 11], [79, 17], [89, 12], [96, 23],
    [7, 33], [18, 30], [29, 39], [39, 28], [48, 36], [61, 31], [72, 39], [81, 26], [91, 34], [98, 42],
    [3, 54], [12, 45], [24, 57], [32, 49], [44, 53], [58, 46], [66, 58], [76, 49], [86, 54], [94, 47],
    [6, 69], [16, 64], [27, 73], [37, 65], [47, 76], [56, 68], [70, 72], [83, 64], [92, 75], [97, 62],
    [4, 91], [11, 83], [20, 96], [30, 85], [42, 94], [51, 87], [63, 97], [74, 84], [85, 93], [95, 88],
  ] as const;
</script>

<div class="dust" aria-hidden="true">
  {#each positions as [x, y], i}
    {@const duration = 9 + (i * 7) % 8}
    <span
      class="mote"
      style:left="{x}%"
      style:top="{y}%"
      style:--size="{[3, 2.5, 3.5, 2.5, 4][i % 5]}px"
      style:--drift="{(i % 2 ? 1 : -1) * (18 + (i % 7) * 6)}px"
      style:--rise="{48 + (i % 5) * 8}px"
      style:--duration="{duration}s"
      style:--delay="{-duration * ((i * 19) % positions.length) / positions.length}s"
    ></span>
  {/each}
</div>

<style>
  .dust {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .mote {
    position: absolute;
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    background: var(--gold-bright);
    opacity: 0.28;
  }

  .mote:nth-child(5n) {
    box-shadow: 0 0 4px var(--gold);
  }

  @media (prefers-reduced-motion: no-preference) {
    .mote { animation: drift var(--duration) linear var(--delay) infinite; }
  }

  @keyframes drift {
    0% { opacity: 0; transform: translate(0, 0); }
    14%, 83% { opacity: 0.58; }
    100% { opacity: 0; transform: translate(var(--drift), calc(-1 * var(--rise))); }
  }
</style>
