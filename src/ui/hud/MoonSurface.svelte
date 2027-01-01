<script lang="ts">
  /** The painted face of the crimson moon, radius 48 around 0,0. It goes inside a <defs> and is shown with <use>. */
  let { uid }: { uid: string } = $props();

  // Where the seas lie on the real near side, loosely: x, y, rx, ry, tilt.
  const seas = [
    [-27, -4, 14, 25, 14], [-15, -23, 17, 13, -10], [11, -23, 11, 10, 0], [19, -6, 13, 11, 30],
    [37, -15, 5, 7, 20], [29, 10, 8, 12, -30], [-12, 17, 13, 9, 15], [-2, -6, 8, 6, 0],
  ];
  // x, y, radius.
  const craters = [[-19, 2, 4.6], [-33, -17, 2.4], [-5, 31, 5], [13, 25, 2.8], [21, 35, 2], [-27, 27, 2.2], [7, -39, 2.4], [33, 28, 1.8]];
  const rays = [-165, -128, -97, -63, -30, 4, 140, 178];
</script>

<clipPath id="{uid}-disc"><circle r="48" /></clipPath>
<radialGradient id="{uid}-body" gradientUnits="userSpaceOnUse" cx="-10" cy="-12" r="66">
  <stop offset="0" stop-color="#df7258" /><stop offset=".5" stop-color="#c2483c" /><stop offset=".82" stop-color="#9e2c2e" /><stop offset="1" stop-color="#74161f" />
</radialGradient>
<radialGradient id="{uid}-limb" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="48">
  <stop offset=".66" stop-color="#2c0409" stop-opacity="0" /><stop offset=".9" stop-color="#2c0409" stop-opacity=".16" /><stop offset="1" stop-color="#2c0409" stop-opacity=".34" />
</radialGradient>
<!-- Ragged, soft coastlines. -->
<filter id="{uid}-coast" filterUnits="userSpaceOnUse" x="-60" y="-60" width="120" height="120" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="4" seed="11" />
  <feDisplacementMap in="SourceGraphic" scale="13" xChannelSelector="R" yChannelSelector="G" />
  <feGaussianBlur stdDeviation="1.1" />
</filter>
<filter id="{uid}-shade" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="4" seed="4" />
  <feColorMatrix values="0 0 0 0 .22  0 0 0 0 .01  0 0 0 0 .04  3.2 0 0 0 -1.45" />
</filter>
<filter id="{uid}-light" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="4" seed="23" />
  <feColorMatrix values="0 0 0 0 1  0 0 0 0 .74  0 0 0 0 .56  0 2.8 0 0 -1.4" />
</filter>
<filter id="{uid}-pit" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100">
  <feTurbulence type="fractalNoise" baseFrequency=".2" numOctaves="2" seed="3" />
  <feDisplacementMap in="SourceGraphic" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
  <feGaussianBlur stdDeviation=".35" />
</filter>
<!-- Pocked relief, lit from a fixed direction. -->
<filter id="{uid}-relief" filterUnits="userSpaceOnUse" x="-50" y="-50" width="100" height="100" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="3" seed="7" />
  <feDiffuseLighting surfaceScale="2" diffuseConstant="1" lighting-color="#fff">
    <feDistantLight azimuth="0" elevation="45" />
  </feDiffuseLighting>
</filter>

<g id="{uid}-face" clip-path="url(#{uid}-disc)">
  <circle r="48" fill="url(#{uid}-body)" />
  <g filter="url(#{uid}-coast)" fill="#5e0b19">
    {#each seas as [x, y, rx, ry, tilt] (`${x},${y}`)}<ellipse cx={x} cy={y} {rx} {ry} transform="rotate({tilt} {x} {y})" opacity=".72" />{/each}
  </g>
  <rect x="-50" y="-50" width="100" height="100" filter="url(#{uid}-shade)" opacity=".45" />
  <rect x="-50" y="-50" width="100" height="100" filter="url(#{uid}-light)" opacity=".35" />
  <rect x="-50" y="-50" width="100" height="100" filter="url(#{uid}-relief)" style="mix-blend-mode: soft-light" opacity=".6" />
  <!-- The rayed crater near the south pole. -->
  <g stroke="#ffc9a8" stroke-linecap="round" filter="url(#{uid}-coast)" opacity=".3">
    {#each rays as turn, i (turn)}<path d="M4 0H{i % 2 ? 24 : 40}" stroke-width={i % 3 ? 1.1 : 1.9} transform="translate(-5 31) rotate({turn})" />{/each}
  </g>
  <!-- Craters: a shadowed bowl, a thin lit lip on the side facing away from the sun and a halo of thrown dust. -->
  <g filter="url(#{uid}-pit)">
    {#each craters as [x, y, r], i (`${x},${y}`)}
      <g transform="translate({x} {y}) rotate({i * 23 % 30 - 15})">
        <circle r={r * 1.7} fill="#f0a488" opacity=".14" />
        <circle {r} fill="#641019" opacity=".55" />
        <path d="M0 {-r}A{r} {r} 0 0 1 0 {r}A{r * .4} {r} 0 0 0 0 {-r}Z" fill="#3f050e" opacity=".6" />
        <path d="M0 {-r}A{r} {r} 0 0 0 0 {r}A{r * .7} {r} 0 0 1 0 {-r}Z" fill="#ffb99b" opacity=".7" />
      </g>
    {/each}
  </g>
  <circle r="48" fill="url(#{uid}-limb)" />
</g>
