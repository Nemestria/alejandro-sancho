// Perspectiva names (user, 2026-12-11): on first view, hover or focus the word breaks into glyphs with a chromatic
// split, holds a beat as noise, then rebuilds left to right into the word. Glyphs come from the
// same ASCII ramp as the hero and the 3D objects, so the three read as one instrument.
// Markup: <span data-glitch>Word</span> inside a [data-glitch-host]; screen readers get a sr-only copy.
const GLYPHS = '.:-=+*#%@/\\<>[]{}';
const NOISE_MS = 700;    // pure noise before it starts to resolve
const RESOLVE_MS = 1300; // left-to-right rebuild

export function initGlitch() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-glitch-host]').forEach((host) => {
    const el = host.querySelector<HTMLElement>('[data-glitch]');
    if (!el) return;
    const word = el.textContent ?? '';
    let raf = 0, t0 = 0;
    const frame = (now: number) => {
      const t = now - t0;
      const solved = t < NOISE_MS ? 0 : Math.floor(((t - NOISE_MS) / RESOLVE_MS) * word.length);
      let out = '';
      for (let i = 0; i < word.length; i++) {
        const c = word[i];
        out += i < solved || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (solved < word.length) raf = requestAnimationFrame(frame);
      else { el.textContent = word; el.classList.remove('is-glitching'); raf = 0; }
    };
    const start = () => {
      if (raf) return;
      t0 = performance.now();
      el.classList.add('is-glitching');
      raf = requestAnimationFrame(frame);
    };
    host.addEventListener('pointerenter', start);
    host.addEventListener('focusin', start);
    // Once when it first scrolls into view, so touch screens see the rebuild too.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { start(); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(host);
  });
}
