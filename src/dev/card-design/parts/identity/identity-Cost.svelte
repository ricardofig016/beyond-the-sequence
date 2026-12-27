<script lang="ts">
  import type { CardModel } from '../../model.ts';

  interface Props {
    card: CardModel;
    variant?: 'pendulum' | 'wall' | 'aura';
    /** Width in px. The emblem is 100 by 140. */
    size?: number;
  }
  let { card, variant = 'pendulum', size = 90 }: Props = $props();
  const uid = $props.id();

  const state = $derived(!card.affordable ? 'short' : card.cost < card.baseCost ? 'less' : card.cost > card.baseCost ? 'more' : 'same');
  // Pale, mid and deep tone of the spirit light in each state.
  const tone = $derived({
    same: ['#fff3c4', '#e2a93b', '#6e3f0c'],
    less: ['#dcffd9', '#4fb873', '#124b2c'],
    more: ['#ffd5c9', '#d9573f', '#5c140c'],
    short: ['#b9b3b0', '#5d5754', '#262220'],
  }[state]);
  const ink = $derived(state === 'short' ? '#ff7a66' : '#fffdf4');
</script>

<svg width={size} height={size * 1.4} viewBox="0 0 100 140" role="img" aria-label="Spirituality cost {card.cost}">
  <defs>
    <radialGradient id="{uid}-g" cx=".4" cy=".35" r=".75">
      <stop stop-color={tone[0]} /><stop offset=".45" stop-color={tone[1]} /><stop offset="1" stop-color={tone[2]} />
    </radialGradient>
  </defs>

  {#if variant === 'pendulum'}
    <!-- A topaz spirit pendulum. It turns clockwise for good news, the other way for bad, and hangs slack when spent. -->
    <g transform={state === 'short' ? 'rotate(-9 50 0)' : undefined}>
      <g fill="none" stroke="#120c08" stroke-width="7">
        {#each [6, 20, 34] as y (y)}<ellipse cx="50" cy={y} rx="4.5" ry="8.5" />{/each}
      </g>
      <g fill="none" stroke="#d8dde3" stroke-width="3">
        {#each [6, 20, 34] as y (y)}<ellipse cx="50" cy={y} rx="4.5" ry="8.5" />{/each}
      </g>
      <path d="M50 46L90 66L84 102L50 138L16 102L10 66Z" fill="url(#{uid}-g)" stroke="#120c08" stroke-width="5" stroke-linejoin="round" />
      <path d="M10 66L28 74H72L90 66M28 74L16 102M72 74L84 102M50 46L28 74M50 46L72 74" fill="none" stroke={tone[0]} stroke-opacity=".55" stroke-width="2" />
      <path d="M36 40H64L68 54H32Z" fill="#c6ccd3" stroke="#120c08" stroke-width="3.5" stroke-linejoin="round" />
    </g>
    {#if state === 'less' || state === 'more'}
      <g transform={state === 'more' ? 'matrix(-1 0 0 1 100 0)' : undefined} fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M80 44C99 60 104 88 92 108M103 101L91 110L88 95" stroke="#120c08" stroke-width="10" />
        <path d="M80 44C99 60 104 88 92 108M103 101L91 110L88 95" stroke={tone[0]} stroke-width="4.5" />
      </g>
    {/if}
  {:else if variant === 'wall'}
    <!-- The wall of spirituality, raised around a ritual with a silver dagger. -->
    <ellipse cx="50" cy="108" rx="47" ry="17" fill="#140e12" stroke={tone[1]} stroke-width="4" />
    <path d="M5 106C5 20 95 20 95 106C78 126 22 126 5 106Z" fill="url(#{uid}-g)" fill-opacity=".85" stroke={tone[0]} stroke-width="3" />
    <g fill="none" stroke={tone[0]} stroke-width="2" stroke-opacity={state === 'short' ? 0.15 : 0.6}>
      <path d="M22 114C14 76 26 52 46 42M78 114C86 76 74 52 54 42M38 119C34 98 36 84 40 74M62 119C66 98 64 84 60 74" />
    </g>
    <path d="M50 4L57 14V34H68V42H32V34H43V14Z" fill="#dfe4ea" stroke="#120c08" stroke-width="3" />
  {:else}
    <!-- The Ether Body aura: bright and thick when healthy, thin and dark when exhausted. -->
    <g fill="none" stroke={tone[1]} stroke-linejoin="round">
      {#each [[1, 0.25], [0.86, 0.55], [0.72, 1]] as [k, alpha] (k)}
        <path transform="translate(50 76) scale({k}) translate(-50 -76)" d="M50 6C70 24 62 38 80 52C104 74 92 130 50 134C8 130 -4 74 20 52C38 38 30 24 50 6Z"
          stroke-width={state === 'short' ? 2 : 7} stroke-opacity={alpha} stroke-dasharray={state === 'short' ? '7 7' : undefined} />
      {/each}
    </g>
    <path d="M50 42C68 58 82 66 82 90A32 32 0 0 1 18 90C18 66 32 58 50 42Z" fill="url(#{uid}-g)" stroke="#120c08" stroke-width="4" />
  {/if}

  <text x="50" y={variant === 'wall' ? 92 : 90} text-anchor="middle" dominant-baseline="central" font-size={card.cost > 9 ? 42 : 56}
    fill={ink} stroke="#120c08" stroke-width="8" stroke-linejoin="round" paint-order="stroke">{card.cost}</text>
</svg>

<style>
  svg { display: block; overflow: visible; }
  text { font-family: var(--font-display); font-weight: 700; font-variant-numeric: lining-nums; }
</style>
