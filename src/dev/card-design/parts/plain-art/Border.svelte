<script lang="ts">
  // The engraved border shared by Aureole's two sides: two notched gold lines. The back adds a braided strip and an inner rule.
  import { outline, window_ } from './shape.ts';

  interface Props {
    /** A gradient or colour for the metal. */
    gold: string;
    /** The inner line's path and both lines' width. */
    inner?: string;
    width?: number;
    /** The braid's distance from the card's edge, its swing, the length of half a wave and the inner rule's distance. */
    braided?: { centre: number; swing: number; step: number; rule: number };
  }
  let { gold, inner = window_, width = 4, braided }: Props = $props();

  function braid(length: number, swing: number, step: number, phase: number) {
    let path = '';
    for (let x = 0; x <= length; x += 2) path += `${x ? 'L' : 'M'}${x} ${(swing * Math.sin((x / step) * Math.PI + phase)).toFixed(1)}`;
    return path;
  }
  const strands = (length: number, swing: number, step: number) => [0, 2.09, 4.19].map((phase) => braid(length, swing, step, phase)).join('');
</script>

<g fill="none">
  <path d={outline} stroke="#130d10" stroke-width={width} />
  <path d={outline} stroke={gold} stroke-width={width} />
  <path d={inner} stroke="#130d10" stroke-width={width === 4 ? 7 : width + 2} />
  <path d={inner} stroke={gold} stroke-width={width} />
  {#if braided}
    {@const { centre, swing, step, rule } = braided}
    {@const across = strands(360 - 2 * rule, swing, step)}
    {@const down = strands(504 - 2 * rule, swing, step)}
    <rect x={rule} y={rule} width={360 - 2 * rule} height={504 - 2 * rule} rx="4" stroke={gold} stroke-width="2.5" />
    <g stroke={gold} stroke-width="1">
      <path d={across} transform="translate({rule} {centre})" /><path d={across} transform="translate({rule} {504 - centre})" />
      <path d={down} transform="translate({centre} {504 - rule}) rotate(-90)" /><path d={down} transform="translate({360 - centre} {rule}) rotate(90)" />
    </g>
  {/if}
</g>
