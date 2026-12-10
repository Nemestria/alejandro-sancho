// A light version of the background's chromatic aberration on the headline letters:
// letters near the moving pointer split (orange one way, grey the other) and warm up a little.
// Mouse only; nothing with reduced motion. Each letter carries --ca (0-1) and --dx/--dy (direction).
const RADIUS = 220; // px, a bit smaller than the field's

export function initHeroText() {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chars = [...document.querySelectorAll<HTMLElement>('[data-ca] .ch')];
  if (!chars.length) return;
  const val = new Float32Array(chars.length);
  let px = -9999, py = -9999, last = 0, raf = 0;

  const tick = () => {
    const moving = performance.now() - last < 900;
    let alive = false;
    for (let i = 0; i < chars.length; i++) {
      const r = chars[i].getBoundingClientRect();
      const dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py;
      const d = Math.hypot(dx, dy);
      const target = moving ? Math.max(0, 1 - d / RADIUS) ** 2 : 0;
      val[i] += (target - val[i]) * (target > val[i] ? 0.25 : 0.06);
      if (val[i] < 0.005) val[i] = 0; else alive = true;
      const s = chars[i].style;
      s.setProperty('--ca', val[i].toFixed(3));
      if (val[i] > 0) { s.setProperty('--dx', (dx / (d || 1)).toFixed(2)); s.setProperty('--dy', (dy / (d || 1)).toFixed(2)); }
    }
    raf = alive || moving ? requestAnimationFrame(tick) : 0;
  };

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    px = e.clientX; py = e.clientY; last = performance.now();
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
}
