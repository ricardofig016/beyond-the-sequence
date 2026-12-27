<script lang="ts" module>
  export const meta = {
    title: 'Crimson moon over Backlund',
    kind: 'back' as const,
    note: 'A penny-dreadful plate: the red moon, the smog and chimneys of the Capital of Dust, and someone on the roof who should not be.',
  };
</script>

<script lang="ts">
  import { grain, seeded } from '../../parts/backs/backs-shared.ts';

  const uid = $props.id();
  const random = seeded(621);

  const stars = Array.from({ length: 70 }, () => ({ x: 30 + random() * 300, y: 30 + random() * 270, r: 0.6 + random() * 1.3 }));
  const windows = Array.from({ length: 34 }, () => ({ x: 34 + Math.floor(random() * 29) * 10, y: 390 + Math.floor(random() * 6) * 12 }));
  const arch = 'M22 482V190C22 98 100 38 180 18C260 38 338 98 338 190V482Z';
</script>

<div class="back" style:--grain={grain(0.75, 0.45)}>
  <svg viewBox="0 0 360 504" aria-label="Card back">
    <defs>
      <clipPath id="{uid}-arch"><path d={arch} /></clipPath>
      <linearGradient id="{uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090a1c" /><stop offset=".55" stop-color="#3a1231" /><stop offset=".85" stop-color="#8a2b32" /></linearGradient>
      <radialGradient id="{uid}-moon" cx=".38" cy=".34" r=".75"><stop offset="0" stop-color="#ff9c80" /><stop offset=".45" stop-color="#e2343f" /><stop offset="1" stop-color="#7c0b26" /></radialGradient>
      <radialGradient id="{uid}-halo"><stop offset=".45" stop-color="#ff3b47" stop-opacity=".7" /><stop offset="1" stop-color="#ff3b47" stop-opacity="0" /></radialGradient>
      <radialGradient id="{uid}-lamp"><stop offset="0" stop-color="#fff2b0" /><stop offset=".2" stop-color="#f6b548" stop-opacity=".8" /><stop offset="1" stop-color="#f6b548" stop-opacity="0" /></radialGradient>
    </defs>
    <g clip-path="url(#{uid}-arch)">
      <rect width="360" height="504" fill="url(#{uid}-sky)" />
      {#each stars as star, i (i)}<circle cx={star.x} cy={star.y} r={star.r} fill="#f5e4d0" opacity={i % 3 ? 0.55 : 0.95} />{/each}
      <circle cx="194" cy="194" r="185" fill="url(#{uid}-halo)" />
      <circle cx="194" cy="194" r="104" fill="url(#{uid}-moon)" />
      <g fill="#6d0a22" opacity=".4">
        <ellipse cx="226" cy="158" rx="28" ry="21" /><ellipse cx="244" cy="212" rx="17" ry="25" /><ellipse cx="156" cy="232" rx="33" ry="17" /><circle cx="176" cy="128" r="12" /><circle cx="208" cy="256" r="11" /><circle cx="138" cy="172" r="8" />
      </g>
      <!-- Engraver's hatching on the shadow side. -->
      <g stroke="#4c0418" stroke-width="2" fill="none" opacity=".65">
        {#each Array(9) as _, i (i)}<path d="M{294 - i * 3} {150 + i * 4}A{104 - i * 7} {104 - i * 3} 0 0 1 {160 + i * 9} {296 - i * 5}" />{/each}
      </g>
      <!-- Smog. -->
      <g fill="#2a1029">
        <path d="M0 250C50 232 90 262 140 254C180 248 170 270 120 272C70 274 40 268 0 280Z" opacity=".85" />
        <path d="M360 214C320 206 296 232 250 228C222 228 232 246 270 248C310 250 330 240 360 250Z" opacity=".8" />
        <path d="M0 340C60 310 110 350 180 330C250 310 300 350 360 320V420H0Z" fill="#6c2540" opacity=".75" />
      </g>
      <!-- Far roofs and the clock tower. -->
      <path d="M0 390V352H30V336H36V352H58L76 330L94 352H104V318H112V352H134V366H150V344H166V366H240V340H248V316H244V312H252V270L266 232L280 270V312H288V316H284V352H300V332H306V320H314V332H320V352H360V504H0Z" fill="#32112a" />
      <circle cx="266" cy="292" r="10" fill="#f7cd78" /><path d="M266 292V284M266 292L272 295" stroke="#32112a" stroke-width="2" />
      <path d="M0 504V386H24V372H28V386H44L62 368L80 386V398H96V376H102V362H110V376H116V398H138L150 384H212L226 400H240V374L262 356L284 374V392H298V366H305V392H318V366H325V392H360V504Z" fill="#12091a" />
      <g fill="#f0ad4c">{#each windows as w, i (i)}<rect x={w.x} y={w.y + 14} width="4" height="7" />{/each}</g>
      <!-- A gentleman with top hat and cane on the nearest roof. -->
      <g fill="#05030a">
        <path d="M70 504L96 438L150 404H214L262 438L292 504Z" />
        <path d="M166 318H190L188 340H197V344H161V340H168Z" />
        <circle cx="179" cy="351" r="9" />
        <path d="M171 357L164 362C156 374 150 396 142 414C156 412 164 405 168 394L167 408H190L191 392C194 402 204 410 214 408C204 394 198 372 193 362L187 357Z" />
        <path d="M168 406L164 424H173L178 409L182 424H191L188 406Z" />
        <path d="M193 368L209 386L206 390L190 378Z" /><path d="M206 386L214 424" stroke="#05030a" stroke-width="3" />
      </g>
      <path d="M190 362C196 374 202 394 214 408M196 344H190L188 318M194 340L197 343" stroke="#f0685c" stroke-width="1.5" fill="none" opacity=".85" />
      <path d="M96 438L150 404H214L262 438M118 424L128 504M240 424L232 504M106 456H254" stroke="#5a2b3c" stroke-width="2" fill="none" />
      {#each [[52, 424], [308, 436]] as [x, y] (x)}
        <path d="M{x} {y}V504" stroke="#05030a" stroke-width="5" />
        <circle cx={x} cy={y - 8} r="34" fill="url(#{uid}-lamp)" />
        <path d="M{x - 9} {y - 17}H{x + 9}L{x + 6} {y}H{x - 6}Z" fill="#ffd97c" stroke="#05030a" stroke-width="3" /><path d="M{x - 12} {y - 18}L{x} {y - 27}L{x + 12} {y - 18}Z" fill="#05030a" />
      {/each}
    </g>
    <g fill="none" stroke="#caa15e">
      <path d={arch} stroke-width="5" />
      <path d="M32 472V192C32 108 104 50 180 29C256 50 328 108 328 192V472Z" stroke-width="1.5" />
      <!-- Spandrel tracery and the foot plaque. -->
      <path d="M22 118C22 62 62 22 122 22M338 118C338 62 298 22 238 22" stroke-width="2" />
      <circle cx="47" cy="47" r="19" stroke-width="2.5" /><circle cx="313" cy="47" r="19" stroke-width="2.5" />
    </g>
    <g fill="#e0394a">
      <path d="M52 34A14 14 0 1 0 52 60A18 18 0 0 1 52 34Z" /><path d="M308 34A14 14 0 1 1 308 60A18 18 0 0 0 308 34Z" />
    </g>
  </svg>
</div>

<style>
  .back { position: relative; width: 360px; height: 504px; overflow: hidden; border-radius: 20px; background: #100b12; box-shadow: inset 0 0 0 3px #6f5430; }
  .back::after { content: ''; position: absolute; inset: 0; background: var(--grain); pointer-events: none; }
  svg { display: block; width: 360px; height: 504px; }
</style>
