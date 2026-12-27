<script lang="ts" module>
  export const meta = {
    title: 'Above the Gray Fog',
    kind: 'back' as const,
    note: 'The same back for every run: a crimson star seen through drifting fog, ringed like a ritual circle.',
  };
</script>

<svg viewBox="0 0 360 504" aria-label="Card back">
  <defs>
    <radialGradient id="fog-star"><stop offset="0" stop-color="#ffd9c9" /><stop offset=".25" stop-color="#c8344a" /><stop offset="1" stop-color="#4a0f22" stop-opacity="0" /></radialGradient>
    <filter id="fog-noise" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".008 .022" numOctaves="4" seed="7" />
      <feColorMatrix values="0 0 0 0 .62  0 0 0 0 .62  0 0 0 0 .68  0 0 0 1.5 -.55" />
    </filter>
  </defs>
  <rect x="2" y="2" width="356" height="500" rx="18" fill="#14111a" stroke="#a98c52" stroke-width="4" />
  <rect x="14" y="14" width="332" height="476" rx="10" filter="url(#fog-noise)" />
  <g fill="none" stroke="#e3c887">
    <rect x="14" y="14" width="332" height="476" rx="10" stroke-width="1.5" />
    <path d="M14 70Q70 70 70 14M290 14Q290 70 346 70M14 434Q70 434 70 490M290 490Q290 434 346 434" />
    <circle cx="180" cy="252" r="120" /><circle cx="180" cy="252" r="108" stroke-dasharray="2 9" stroke-width="6" />
    <circle cx="180" cy="252" r="82" />
    <path d="M180 132L284 312H76ZM180 372L76 192H284Z" opacity=".55" />
  </g>
  <circle cx="180" cy="252" r="96" fill="url(#fog-star)" />
  <path d="M180 196L190 242L236 252L190 262L180 308L170 262L124 252L170 242Z" fill="#ffe3d0" />
</svg>

<style>svg { display: block; width: 360px; height: 504px; }</style>
