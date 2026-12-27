<script lang="ts" module>
  export const meta = {
    title: 'Grade 0 file',
    kind: 'back' as const,
    note: 'A Sealed Artifact dossier: meaningless words around it as a sealing method, cord, wax, and a tab in the player\u2019s pathway colour.',
  };
</script>

<script lang="ts">
  import type { BackProps } from '../../model.ts';
  import { grain, seeded } from '../../parts/backs/backs-shared.ts';

  let { pathway }: BackProps = $props();
  const uid = $props.id();
  const random = seeded(808);

  const syllables = ['ve', 'or', 'ith', 'um', 'sel', 'qua', 'nor', 'ash', 'il', 'men', 'tho', 'ar', 'eb', 'ux'];
  const word = () => Array.from({ length: 1 + Math.floor(random() * 3) }, () => syllables[Math.floor(random() * syllables.length)]).join('');
  const scrawl = Array.from({ length: 23 }, () => Array.from({ length: 14 }, word).join(' '));

  // The wax is poured, so its edge is uneven.
  const wax = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const radius = 58 + random() * 13;
    return `${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
  });
  const blob = `M${wax[0]}` + wax.map((point, i) => {
    const next = wax[(i + 1) % wax.length];
    const [x, y] = point.split(' ').map(Number);
    return `C${(x - y * 0.14).toFixed(1)} ${(y + x * 0.14).toFixed(1)} ${next} ${next}`;
  }).join('') + 'Z';
</script>

<div class="wrap">
  <div class="tab" style:background-color={pathway?.color ?? '#77716a'}></div>
  <div class="back" style:--grain={grain(0.8, 0.28)} style:--stain={grain(0.014, 0.22)}>
    <svg viewBox="0 0 360 504" aria-label="Card back">
      <defs>
        <radialGradient id="{uid}-wax" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d9493f" /><stop offset=".55" stop-color="#8f1220" /><stop offset="1" stop-color="#4c0610" /></radialGradient>
      </defs>
      <g fill="#46301c" font-family="'EB Garamond', serif" font-style="italic" font-size="17" opacity=".42">
        {#each scrawl as line, i (i)}<text x={-20 - (i * 37) % 60} y={20 + i * 22}>{line}</text>{/each}
      </g>
      <!-- Envelope folds. -->
      <path d="M0 0L180 190L360 0Z" fill="#c29c68" />
      <path d="M0 0L180 190L360 0" fill="none" stroke="#3d2814" stroke-width="3" opacity=".65" />
      <path d="M14 0L180 172L346 0" fill="none" stroke="#f4ddb0" stroke-width="1.5" />
      <path d="M0 504L150 320M360 504L210 320" stroke="#4a3018" stroke-width="2" opacity=".5" fill="none" />
      <!-- Cord, with its shadow. -->
      <g fill="none" stroke-linecap="round">
        <path d="M-10 214C80 196 250 250 370 232M248-10C232 120 214 300 236 514" stroke="#29180c" stroke-width="7" opacity=".45" transform="translate(3 6)" />
        <path d="M-10 214C80 196 250 250 370 232M248-10C232 120 214 300 236 514" stroke="#7d1822" stroke-width="6" />
        <path d="M-10 214C80 196 250 250 370 232M248-10C232 120 214 300 236 514" stroke="#e08a72" stroke-width="2" stroke-dasharray="3 8" />
      </g>
      <g transform="translate(220 234)">
        <path d={blob} fill="#25140a" opacity=".45" transform="translate(5 8)" />
        <path d={blob} fill="url(#{uid}-wax)" />
        <circle r="45" fill="none" stroke="#4c0610" stroke-width="5" /><circle r="45" fill="none" stroke="#e2685a" stroke-width="1.5" transform="translate(-1.5 -1.5)" />
        <!-- The Evernight Church's emblem: a half moon among points of light. -->
        <path d="M3-30A30 30 0 1 0 3 30Z" fill="#5d0814" stroke="#e8776a" stroke-width="1.5" />
        <g fill="#e8776a">{#each [[16, -22, 4], [27, -5, 2.5], [18, 9, 3.5], [14, 27, 2.5], [31, 16, 2]] as [x, y, r] (y)}<circle cx={x} cy={y} {r} />{/each}</g>
      </g>
      <g transform="translate(108 112) rotate(-11)" fill="none" stroke="#8c111d" opacity=".88">
        <rect x="-84" y="-31" width="168" height="62" rx="4" stroke-width="5" /><rect x="-77" y="-24" width="154" height="48" stroke-width="1.5" />
        <text y="11" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="32" letter-spacing="2" fill="#8c111d" stroke="none">SEALED</text>
      </g>
      <!-- Pasted label. -->
      <g transform="translate(166 398) rotate(3)">
        <rect x="-136" y="-52" width="272" height="112" fill="#29180c" opacity=".35" transform="translate(4 6)" />
        <path d="M-136-52H136V55L120 60L96 56L60 61L20 57L-30 61L-80 56L-136 60Z" fill="#eee0bb" />
        <rect x="-128" y="-44" width="256" height="92" fill="none" stroke="#503a22" stroke-width="1.5" />
        <g fill="#2e1d10" text-anchor="middle">
          <text y="-12" font-family="Cinzel, serif" font-weight="700" font-size="32">GRADE 0</text>
          <path d="M-104 0H104" stroke="#503a22" />
          <text y="21" font-family="'EB Garamond', serif" font-size="19">Not to be inquired, described</text>
          <text y="40" font-family="'EB Garamond', serif" font-size="19">or spied on.</text>
        </g>
        <rect x="-156" y="-64" width="58" height="22" transform="rotate(-24 -127 -53)" fill="#e9dcae" opacity=".55" />
      </g>
    </svg>
  </div>
</div>

<style>
  .wrap { position: relative; width: 360px; height: 504px; }
  .tab { position: absolute; top: 302px; right: -13px; width: 40px; height: 100px; border-radius: 0 12px 12px 0; box-shadow: inset 0 0 0 3px #0005, inset -9px 0 0 #fff2; }
  .back { position: absolute; inset: 0; overflow: hidden; border-radius: 6px 20px 20px 6px; background: var(--grain), var(--stain), radial-gradient(ellipse at 45% 40%, #c8a470, #a67c49 65%, #6c4a29); box-shadow: inset 0 0 0 3px #533719, inset 0 0 44px #3b220baa, 3px 0 6px #0006; }
  svg { display: block; width: 360px; height: 504px; }
</style>
