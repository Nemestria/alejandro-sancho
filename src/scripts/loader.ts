// Loading screen: the Vértigo isotype assembling itself, in a loop, inside a circular progress ring.
//
// One loop (LOOP s):
//   fall     the two diagonals drop from the top as a dither gradient (dense at the falling head,
//            sparse behind it), accelerating like something falling
//   impact   where they meet, the signal flashes: a small dithered burst of orange
//   form     the burst throws the dot out to its place, the V settles into the brand isotype
//   hold     V + dot, the dot's halo breathes
//   dissolve Bayer dissolve, and again
// The pixels ARE the brand isotype (public/brand/vertigo_isotipo-oscuro_v01.svg), parsed at run time,
// so the loader never drifts from the logo.
//
// Progress is real: DOM, fonts, window load and the hero's first WebGL frame (when the page has a hero),
// shown no faster than a minimum time so the animation reads (one full loop on the first visit of the
// session, shorter after). Reduced motion: the finished isotype, still; the ring still fills.
import iso from '../../public/brand/vertigo_isotipo-oscuro_v01.svg?raw';

const LOOP = 2.6; // s
const U = 19; // css px per isotype unit (the isotype is 10.4 x 7 units)
const VERTEX = { x: 2.7, y: 7.0 };

interface Px { x: number; y: number; s: number; b: number } // unit coords, cell size, bayer threshold

const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const bayer = (i: number, j: number) => (B4[(j & 3) * 4 + (i & 3)] + 0.5) / 16;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeIn = (t: number) => t * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeOutBack = (t: number) => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2;

/** Splits every <path> rect of the isotype into unit cells: v = the V, dot = the orange dot. */
function parseIso() {
  const groups = [...iso.matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)];
  const v: Px[] = [], dot: Px[] = [];
  for (const [, d, fill] of groups) {
    const out = /ff4f1f/i.test(fill) ? dot : v;
    for (const m of d.matchAll(/M([\d.]+) ([\d.]+)h([\d.]+)v([\d.]+)/g)) {
      const x0 = +m[1], y0 = +m[2], w = +m[3], s = +m[4];
      for (let x = x0; x < x0 + w - 1e-6; x += s) {
        out.push({ x, y: y0, s, b: bayer(Math.round(x / s), Math.round(y0 / s)) });
      }
    }
  }
  return { v, dot };
}

export function initLoader() {
  const root = document.querySelector<HTMLElement>('[data-loader]');
  const html = document.documentElement;
  if (!root || !html.classList.contains('is-loading')) return;
  const canvas = root.querySelector('canvas')!;
  const ring = root.querySelector<SVGCircleElement>('[data-ring]')!;
  const pct = root.querySelector<HTMLElement>('[data-pct]')!;
  // Review mode: ?cargador=demo keeps the loader looping and never lets it leave.
  const demo = new URLSearchParams(location.search).get('cargador') === 'demo';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(html);
  const ink = css.getPropertyValue('--c-texto').trim();
  const signal = css.getPropertyValue('--c-senal').trim();

  const { v, dot } = parseIso();
  const dotC = dot.reduce((a, p) => ({ x: a.x + p.x / dot.length, y: a.y + p.y / dot.length }), { x: 0, y: 0 });
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const W = 10.6 * U, H = 7.4 * U; // a little air for the burst
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  canvas.style.width = `${W}px`; canvas.style.height = `${H}px`;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);
  const ox = 0.1 * U, oy = 0.2 * U;
  const cell = (x: number, y: number, s: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(ox + x * U, oy + y * U, s * U + 0.25, s * U + 0.25); // +0.25 hides hairline seams
  };

  // Burst cells: a 0.2-unit grid around the vertex.
  const burst: Px[] = [];
  for (let j = -16; j <= 2; j++) for (let i = -16; i <= 16; i++) {
    burst.push({ x: VERTEX.x + i * 0.2, y: VERTEX.y + j * 0.2, s: 0.2, b: bayer(i + 64, j + 64) });
  }

  const draw = (t: number) => {
    ctx.clearRect(0, 0, W, H);
    const fall = clamp(t / 0.9);
    const head = easeIn(fall) * 7.6;                      // the falling front, in units
    const settle = clamp((t - 0.9) / 0.35);
    const out = clamp((t - 2.2) / 0.4);                    // dissolve
    const keep = (b: number) => b < 1 - out;

    // The V: dither gradient behind the falling head, filling in after the impact.
    for (const p of v) {
      if (p.y > head && settle === 0) continue;
      const trail = clamp(1 - (head - p.y) / 3.2, 0.12, 1); // dense at the head, sparse behind
      const density = Math.max(trail, easeOut(settle));
      if (p.b < density && keep(p.b)) cell(p.x, p.y, p.s, ink);
    }

    // Impact: a short dithered orange burst where the diagonals meet.
    const k = clamp((t - 0.88) / 0.5);
    if (k > 0 && k < 1) {
      const r = easeOut(k) * 2.8, core = (1 - k) * 0.9;
      for (const p of burst) {
        const d = Math.hypot(p.x - VERTEX.x, p.y - VERTEX.y);
        const ringD = Math.abs(d - r);
        const ringOn = ringD < 0.35 && p.b < (1 - k) * 0.9;
        const coreOn = d < core && p.b < 1 - k * 0.6;
        if (ringOn || coreOn) cell(p.x, p.y, p.s, signal);
      }
    }

    // The dot: thrown out of the impact to its place, then its halo breathes.
    const f = clamp((t - 0.95) / 0.5);
    if (f > 0) {
      const e = easeOutBack(f);
      const grow = clamp(f * 1.6);
      for (const p of dot) {
        const x = VERTEX.x + (p.x - dotC.x) * grow + (dotC.x - VERTEX.x) * e;
        const y = VERTEX.y + (p.y - dotC.y) * grow + (dotC.y - VERTEX.y) * e;
        if (keep(p.b)) cell(x, y, p.s, signal);
      }
      const hold = clamp((t - 1.45) / 0.75);
      if (hold > 0 && out === 0) {
        const halo = 1.5 + 0.35 * Math.sin(hold * Math.PI * 2);
        for (const p of burst) {
          const x = p.x + (dotC.x - VERTEX.x), y = p.y + (dotC.y - VERTEX.y);
          const d = Math.hypot(x - dotC.x, y - dotC.y);
          if (d > 1.45 && d < halo && p.b < 0.22) cell(x, y, 0.2, signal);
        }
      }
    }
  };

  // ---- progress ----
  const steps = { dom: 0.2, fonts: 0.2, load: 0.35, hero: 0.25 };
  const done = new Set<keyof typeof steps>();
  const mark = (k: keyof typeof steps) => done.add(k);
  if (document.readyState !== 'loading') mark('dom'); else addEventListener('DOMContentLoaded', () => mark('dom'), { once: true });
  document.fonts.ready.then(() => mark('fonts'));
  if (document.readyState === 'complete') mark('load'); else addEventListener('load', () => mark('load'), { once: true });
  // Pages without the hero don't wait for it; a hero whose WebGL never starts stops counting after 4 s.
  if (!document.querySelector('.hero')) mark('hero'); else setTimeout(() => mark('hero'), 4000);
  addEventListener('vertigo:hero-ready', () => mark('hero'), { once: true });

  const seen = sessionStorage.getItem('vertigo:seen') === '1';
  const minTime = seen ? 1.1 : LOOP;
  const C = 2 * Math.PI * Number(ring.getAttribute('r'));
  ring.style.strokeDasharray = `${C}`;
  const t0 = performance.now();
  let shown = 0, finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    sessionStorage.setItem('vertigo:seen', '1');
    draw(1.6); // land on the finished isotype for the exit
    root.classList.add('is-leaving');
    setTimeout(() => {
      html.classList.remove('is-loading');
      root.remove();
      dispatchEvent(new Event('vertigo:loaded'));
    }, 520);
  };
  const safety = demo ? 0 : setTimeout(finish, 10000); // never trap the page

  const frame = (now: number) => {
    if (finished) return;
    const el = (now - t0) / 1000;
    const target = [...done].reduce((a, k) => a + steps[k], 0);
    const pace = clamp(el / minTime);
    shown += (Math.min(target, pace) - shown) * 0.12;
    if (Math.min(target, pace) >= 0.999 && shown > 0.985) shown = 1;
    ring.style.strokeDashoffset = `${C * (1 - shown)}`;
    pct.textContent = String(Math.round(shown * 100)).padStart(3, '0');
    draw(still ? 1.6 : el % LOOP);
    if (shown === 1 && !demo) { clearTimeout(safety); finish(); return; }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
