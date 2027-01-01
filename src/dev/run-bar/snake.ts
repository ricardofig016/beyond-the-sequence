/**
 * Lays the items and consumables out in snaking rows on either side of the stats bar.
 * The first row sits beside the bar and grows away from it. Every later row runs under the bar, as far as the
 * middle of the screen, and turns the other way from the row above.
 */
const SIZE = 46, GAP = 8, ROW = 58;
const BESIDE = 16; // between the stats bar and the first item
const EDGE = 226; // kept clear on both sides: the pennant on the left, and the same on the right
const PITCH = SIZE + GAP;

export function snake(root: HTMLElement) {
  const field = root.querySelector<HTMLElement>('.field')!;
  const stats = root.querySelector<HTMLElement>('.stats')!;

  function place() {
    const frame = field.getBoundingClientRect();
    const bar = stats.getBoundingClientRect();
    const middle = frame.width / 2;
    const top = bar.top - frame.top + bar.height / 2 - SIZE / 2;
    const under = Math.max(top + ROW, bar.bottom - frame.top + 10);

    // Worked out for the left side, as distances from the middle; the right side mirrors it.
    const start = bar.width / 2 + BESIDE;
    const outermost = Math.max(0, Math.floor((middle - EDGE - start - SIZE) / PITCH));
    // Columns under the bar count down from zero, towards the middle.
    const innermost = -Math.max(0, Math.floor((start - GAP / 2) / PITCH));

    for (const [selector, side] of [['.items', -1], ['.belt', 1]] as const) {
      let row = 0, column = 0, step = 1;
      for (const button of root.querySelectorAll<HTMLElement>(selector + ' > button')) {
        const near = start + column * PITCH;
        button.style.position = 'absolute';
        button.style.left = (side < 0 ? middle - near - SIZE : middle + near) + 'px';
        button.style.top = (row ? under + (row - 1) * ROW : top) + 'px';
        if (column + step > outermost || column + step < (row ? innermost : 0)) {
          row += 1;
          step = -step;
        } else column += step;
      }
    }
  }

  const resized = new ResizeObserver(place);
  resized.observe(field);
  resized.observe(stats);
  const changed = new MutationObserver(place);
  changed.observe(root, { childList: true, subtree: true });
  place();
  return () => {
    resized.disconnect();
    changed.disconnect();
  };
}
