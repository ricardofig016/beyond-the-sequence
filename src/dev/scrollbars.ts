// The scrollbar designs of the lab. `css` styles whatever the selector points at: a preview box or the whole tab.
export interface ScrollbarDesign {
  id: string;
  name: string;
  /** Empty for the browser's own bar. */
  css: (on: string) => string;
}

// Light from the left, for metal on an upright bar.
const brass = 'linear-gradient(90deg, #5a401c, #f8e2a6 30%, #b08a45 55%, #4d3617 84%, #9a783c)';

/** The parts every design shares. `thumb` and `track` are CSS declarations. */
function bar(width: number, track: string, thumb: string, fallback: string, hover = 'filter: brightness(1.2);') {
  return (on: string) => `
${on}::-webkit-scrollbar { width: ${width}px; }
${on}::-webkit-scrollbar-track { ${track} }
${on}::-webkit-scrollbar-thumb { min-height: 56px; ${thumb} }
${on}::-webkit-scrollbar-thumb:hover { ${hover} }
@supports not selector(::-webkit-scrollbar) { ${on} { scrollbar-width: thin; scrollbar-color: ${fallback}; } }`;
}

/** A 12px grab area, of which only the middle shows: `inset` is the clear margin on each side of the thumb. */
function quietBar(paint: string, inset: number, hover: string) {
  const thumb = `border: solid transparent; border-width: 2px ${inset}px; border-radius: 6px; ${paint} background-clip: padding-box;`;
  return bar(12, 'background: transparent;', thumb, '#c9a45c55 transparent', hover);
}

export const scrollbars: ScrollbarDesign[] = [
  {
    id: 'fading-thread',
    name: 'Fading thread',
    css: quietBar('background: linear-gradient(transparent, #c9a45c88 30% 70%, transparent);', 5, 'filter: brightness(1.5);'),
  },
  {
    id: 'hairline',
    name: 'Hairline',
    css: bar(
      12,
      'background: linear-gradient(90deg, transparent 5px, #c9a45c55 5px 6px, transparent 6px) #0c0a0f;',
      'border: 4px solid transparent; border-radius: 6px; background: #c9a45c padding-box;',
      '#c9a45c #0c0a0f',
      'border-width: 2px;',
    ),
  },
  // Quiet ones: no track, and a thumb that stays out of the way until it is pointed at.
  {
    id: 'whisper',
    name: 'Whisper',
    css: quietBar('background: #c9a45c55;', 5, 'background-color: #c9a45c;'),
  },
  {
    id: 'shadow',
    name: 'Shadow',
    css: quietBar('background: #4a3f33;', 4, 'background-color: #8d7a58;'),
  },
  {
    id: 'mist',
    name: 'Mist',
    css: quietBar('background: #e8dcc026;', 3, 'background-color: #e8dcc066;'),
  },
  {
    id: 'pin',
    name: 'Pin',
    // Only a small dot marks the place, on a barely visible thread.
    css: quietBar(
      'background: radial-gradient(circle, #c9a45cbb 0 2.5px, transparent 3px) center / 10px 10px no-repeat, linear-gradient(90deg, transparent calc(50% - .5px), #c9a45c30 0 calc(50% + .5px), transparent 0);',
      1,
      'filter: brightness(1.5);',
    ),
  },
  {
    id: 'ghost',
    name: 'Ghost',
    css: quietBar('background: #e8dcc012;', 4, 'background-color: #c9a45c99;'),
  },
  {
    id: 'brass-rod',
    name: 'Brass rod',
    // A rod in a dark groove.
    css: bar(
      14,
      'background: linear-gradient(90deg, transparent 5px, #000 5px 9px, #4a3f33 9px 10px, transparent 10px) #0c0a0f;',
      `border: 3px solid transparent; border-radius: 7px; background: ${brass} padding-box;`,
      '#b08a45 #0c0a0f',
    ),
  },
  {
    id: 'ribbon',
    name: 'Ribbon',
    // A bookmark with a notched tail, cut out by two triangles of the track's colour.
    css: bar(
      14,
      'background: #0c0a0f;',
      `border-inline: 2px solid #0c0a0f; background:
        linear-gradient(to bottom right, transparent 50%, #0c0a0f 0) left bottom / 50% 9px no-repeat,
        linear-gradient(to bottom left, transparent 50%, #0c0a0f 0) right bottom / 50% 9px no-repeat,
        linear-gradient(90deg, #7d5c2a, #f0cf86 45%, #8d6a32);`,
      '#c9a45c #0c0a0f',
    ),
  },
  {
    id: 'bead-string',
    name: 'Bead string',
    // A capsule sliding along a string of small beads.
    css: bar(
      14,
      'background: radial-gradient(circle, #8d7a58 0 2px, transparent 2.5px) center top / 14px 14px repeat-y #0c0a0f;',
      'border: 2px solid #d9c9a0; border-radius: 7px; background: #241a1f; box-shadow: inset 0 0 0 2px #0d080b, inset 0 0 0 5px #c9a45c;',
      '#d9c9a0 #0c0a0f',
    ),
  },
  {
    id: 'spirit-thread',
    name: 'Spirit thread',
    css: bar(
      12,
      'background: linear-gradient(90deg, transparent 5px, #a88be044 5px 7px, transparent 7px) #0c0a0f;',
      'border-inline: 3px solid #0c0a0f; border-radius: 6px; background: linear-gradient(transparent, #a88be0 25% 75%, transparent);',
      '#a88be0 #0c0a0f',
    ),
  },
  {
    id: 'book-spine',
    name: 'Book spine',
    // Burgundy leather with a pair of gold bands at each end.
    css: bar(
      16,
      'background: #0c0a0f; box-shadow: inset 1px 0 #4a3f33;',
      `border-inline: 2px solid #0c0a0f; border-radius: 4px; background:
        linear-gradient(transparent 7px, #d9b56c 7px 9px, transparent 9px 12px, #d9b56c 12px 13px, transparent 13px calc(100% - 13px), #d9b56c calc(100% - 13px) calc(100% - 12px), transparent calc(100% - 12px) calc(100% - 9px), #d9b56c calc(100% - 9px) calc(100% - 7px), transparent calc(100% - 7px)),
        linear-gradient(90deg, #2f1016, #7a2a35 40%, #4a1721);`,
      '#7a2a35 #0c0a0f',
    ),
  },
  { id: 'browser', name: "Browser's own", css: () => '' },
];
