// Work cards as holograms, after the crt-room HoloCard (pure CSS 3D, no WebGL):
//  - tilt toward the mouse with a moving glare; when nobody steers, a slow idle drift
//  - a finger steers too while it is down; a tap / click / Enter / Space flips the card
//  - the hidden face is `inert`, so keyboard and screen readers only reach the visible one
//  - only on-screen cards animate; reduced motion = no drift, no tilt (the flip still works)
// Tilt is gentler than the CRT (18° / 12°): this is the showcase, the text has to stay readable.
const MAX_Y = 8; // deg, left/right
const MAX_X = 6; // deg, up/down
const DRIFT_Y = 2.5;
const DRIFT_X = 1.8;
const FOLLOW = 9; // damping: higher = snappier
const TAP_PX = 6;

export function initCards() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
    const scene = card.parentElement!;
    const front = card.querySelector<HTMLElement>('.front')!;
    const back = card.querySelector<HTMLElement>('.back')!;
    const index = Number(card.dataset.index ?? 0);
    const st = {
      tx: 0, ty: 0, gx: 50, gy: 40, px: 0.5, py: 0.5,
      flip: 0, flipTarget: 0, active: false, down: false, downX: 0, downY: 0, moved: 0,
      visible: false, last: performance.now(),
    };

    new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; }, { threshold: 0.05 }).observe(scene);

    const tick = (now: number) => {
      requestAnimationFrame(tick);
      const dt = Math.min((now - st.last) / 1000, 0.05);
      st.last = now;
      if (!st.visible) return;
      const k = Math.min(1, dt * FOLLOW);
      let wy = 0, wx = 0, wgx = 50, wgy = 40;
      if (st.active && !reduce) {
        wy = (st.px - 0.5) * 2 * MAX_Y;
        wx = -(st.py - 0.5) * 2 * MAX_X;
        wgx = st.px * 100; wgy = st.py * 100;
      } else if (!reduce) {
        const t = now / 1000 + index * 1.7;
        wy = Math.sin(t * 0.8) * DRIFT_Y;
        wx = Math.cos(t * 0.6) * DRIFT_X;
        wgx = 50 + Math.sin(t * 0.8) * 30;
        wgy = 40 + Math.cos(t * 0.6) * 25;
      }
      // On the back the card is mirrored: flip the horizontal sign so it still leans toward the pointer.
      if (st.flipTarget) { wy = -wy; wgx = 100 - wgx; }
      st.ty += (wy - st.ty) * k;
      st.tx += (wx - st.tx) * k;
      st.gx += (wgx - st.gx) * k;
      st.gy += (wgy - st.gy) * k;
      st.flip += (st.flipTarget - st.flip) * Math.min(1, dt * (reduce ? 60 : 7));
      card.style.transform = `rotateX(${st.tx.toFixed(2)}deg) rotateY(${(st.ty + st.flip).toFixed(2)}deg)`;
      card.style.setProperty('--gx', `${st.gx.toFixed(1)}%`);
      card.style.setProperty('--gy', `${st.gy.toFixed(1)}%`);
    };
    requestAnimationFrame(tick);

    const flip = () => {
      const toBack = st.flipTarget === 0;
      st.flipTarget = toBack ? 180 : 0;
      card.classList.toggle('is-flipped', toBack);
      front.inert = toBack;
      back.inert = !toBack;
      (toBack ? back.querySelector<HTMLElement>('a') : front.querySelector<HTMLElement>('[data-flip]'))?.focus({ preventScroll: true });
    };

    const track = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      st.px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      st.py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    };
    scene.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { st.active = true; track(e); } });
    scene.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') st.active = false; });
    scene.addEventListener('pointerdown', (e) => {
      if ((e.target as HTMLElement).closest('a, .back button')) return; // the back's own controls act on their own
      Object.assign(st, { down: true, active: true, downX: e.clientX, downY: e.clientY, moved: 0 });
      track(e);
    });
    scene.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' || st.down) track(e);
      if (st.down) st.moved = Math.max(st.moved, Math.hypot(e.clientX - st.downX, e.clientY - st.downY));
    });
    const up = (e: PointerEvent) => {
      if (!st.down) return;
      st.down = false;
      if (e.pointerType !== 'mouse') st.active = false; // finger lifted: ease back
      if (st.moved < TAP_PX && e.type === 'pointerup') flip();
    };
    scene.addEventListener('pointerup', up);
    scene.addEventListener('pointercancel', up);

    // Keyboard on the front button (detail 0 = keyboard activation; pointer taps are handled above),
    // and the back's "Back" button for everyone.
    card.querySelectorAll<HTMLButtonElement>('[data-flip]').forEach((b) => b.addEventListener('click', (e) => {
      if (e.detail === 0 || b.closest('.back')) flip();
    }));
  });
}
