// Pixel reveal (reference: Hyperiux "image pixel reveal", written from scratch).
// The image builds out of pixels in the ORDER of the brand's Bayer 4x4 matrix plus a top-down
// sweep, so the reveal is the same dither as the brand texture. Then the pixels get finer
// (coarse -> fine) and the real <img> takes over. Reduced motion: the image is just there.
const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const DURATION = 1100; // ms

export function initPixelReveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const figs = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const img = e.target.querySelector('img');
        if (img) reveal(e.target as HTMLElement, img);
      }
    },
    { rootMargin: '0px 0px -15% 0px' },
  );
  figs.forEach((f) => {
    const img = f.querySelector('img');
    if (!img) return;
    img.style.opacity = '0';
    io.observe(f);
  });
}

async function reveal(fig: HTMLElement, img: HTMLImageElement) {
  try { await img.decode(); } catch { img.style.opacity = ''; return; }
  const w = fig.clientWidth, h = fig.clientHeight;
  const dpr = Math.min(devicePixelRatio, 2);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
  fig.append(canvas);
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  // object-fit: cover crop, done once.
  const s = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const sw = canvas.width / s, sh = canvas.height / s;
  const sx = (img.naturalWidth - sw) / 2, sy = (img.naturalHeight - sh) / 2;
  const small = document.createElement('canvas');
  const sctx = small.getContext('2d')!;

  const cell0 = (innerWidth < 768 ? 28 : 22) * dpr; // coarse cell, bigger on phones
  const t0 = performance.now();
  const frame = (now: number) => {
    const p = Math.min(1, (now - t0) / DURATION);
    // Phase 1 (0-0.6): cells appear. Phase 2 (0.6-1): cells shrink 22 -> 11 -> 5 px.
    const grow = Math.min(1, p / 0.6);
    const shrink = Math.max(0, (p - 0.6) / 0.4);
    const cell = Math.max(2, Math.round(cell0 / 2 ** Math.floor(shrink * 3)));
    const cols = Math.ceil(canvas.width / cell), rows = Math.ceil(canvas.height / cell);
    small.width = cols; small.height = rows;
    sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(small, 0, 0, cols, rows, 0, 0, cols * cell, rows * cell);
    if (grow < 1) {
      // Hide cells whose threshold is not reached yet: 60 % Bayer order, 40 % top-down sweep.
      ctx.fillStyle = getComputedStyle(fig).backgroundColor || '#0d0d0d';
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const th = (BAYER4[(y % 4) * 4 + (x % 4)] / 16) * 0.6 + (y / rows) * 0.4;
          if (th >= grow) ctx.fillRect(x * cell, y * cell, cell, cell);
        }
      }
    }
    if (p < 1) requestAnimationFrame(frame);
    else { img.style.opacity = ''; canvas.remove(); }
  };
  requestAnimationFrame(frame);
}
