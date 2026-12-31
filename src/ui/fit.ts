import type { Attachment } from 'svelte/attachments';

/** Reports whether any `[data-fit]` box inside the element holds more than it can show. */
export function fitCheck(report: (overflows: boolean) => void): Attachment<HTMLElement> {
  return (element) => {
    const check = () => report([...element.querySelectorAll<HTMLElement>('[data-fit]')]
      // A font's glyph box can exceed its line height by a few pixels; a lost line is far taller than that.
      .some((box) => box.scrollHeight > box.clientHeight + 8 || box.scrollWidth > box.clientWidth + 1));
    // Measure in the next frame, after every card has written its changes, so layout is computed once for all.
    let frame = 0;
    const schedule = () => { frame ||= requestAnimationFrame(() => { frame = 0; check(); }); };
    const observer = new MutationObserver(schedule);
    observer.observe(element, { subtree: true, childList: true, characterData: true, attributes: true });
    void document.fonts.ready.then(schedule);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  };
}
