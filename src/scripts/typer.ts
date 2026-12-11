// Console typing: an element with data-typer='["a","b",…]' types each phrase, holds it, erases it and
// moves on, with a block caret. Used by the hero line and the contact title (user, 2026-12-11).
// - The first phrase is in the HTML, so without JS (or with reduced motion) the page reads complete.
// - Screen readers get a static sr-only copy next to it; the animated text is aria-hidden.
// - It only runs while on screen.
const TYPE_MS = 42;   // per character, like a fast terminal
const ERASE_MS = 22;
const HOLD_MS = 2400; // time a finished phrase stays readable
const GAP_MS = 380;   // empty prompt before the next phrase

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function initTyper() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-typer]').forEach((el) => {
    const phrases: string[] = JSON.parse(el.dataset.typer || '[]');
    if (phrases.length < 2) return;
    let visible = false;
    let wake: (() => void) | null = null;
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && wake) { wake(); wake = null; }
    }).observe(el);
    const whenVisible = () => (visible ? Promise.resolve() : new Promise<void>((r) => (wake = r)));

    (async () => {
      let i = 0;
      await sleep(HOLD_MS);
      for (;;) {
        await whenVisible();
        const cur = phrases[i];
        for (let n = cur.length; n >= 0; n--) { el.textContent = cur.slice(0, n); await sleep(ERASE_MS); }
        await sleep(GAP_MS);
        i = (i + 1) % phrases.length;
        const next = phrases[i];
        for (let n = 1; n <= next.length; n++) { el.textContent = next.slice(0, n); await sleep(TYPE_MS); }
        await sleep(HOLD_MS);
      }
    })();
  });
}
