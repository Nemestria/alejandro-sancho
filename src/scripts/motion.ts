// Scroll motion for the showcase: Lenis smooth scroll driving GSAP ScrollTrigger.
// Nothing here is needed to read the page: with reduced motion (or without JS) every
// section is a plain, fully visible stack.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

export function initMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion');

  // Lenis on wheel only (syncTouch stays off): phones keep their native scroll.
  const lenis = new Lenis({ lerp: 0.1, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  // The loader holds the page still until it leaves (scripts/loader.ts).
  if (document.documentElement.classList.contains('is-loading')) {
    lenis.stop();
    addEventListener('vertigo:loaded', () => { lenis.start(); ScrollTrigger.refresh(); }, { once: true });
  }
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page anchors go through Lenis so they glide instead of jumping.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.pathname !== location.pathname) return;
    const el = a.hash && document.querySelector(a.hash);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el as HTMLElement, { offset: -64 });
  });

  const mm = gsap.matchMedia();

  // Workflow: pin the section and slide the track horizontally (desktop only).
  mm.add('(min-width: 1024px)', () => {
    const section = document.querySelector<HTMLElement>('[data-pin]');
    const track = section?.querySelector<HTMLElement>('[data-track]');
    if (!section || !track) return;
    const distance = () => Math.max(0, track.scrollWidth - innerWidth + 80);
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
    });
  });

  // Timeline: the rail fills with the scroll; the item crossing the middle takes the signal.
  const fill = document.querySelector<HTMLElement>('[data-timeline-fill]');
  const tl = document.querySelector<HTMLElement>('[data-timeline]');
  if (fill && tl) {
    gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 55%', end: 'bottom 55%', scrub: true } });
    document.querySelectorAll<HTMLElement>('[data-timeline-item]').forEach((item) => {
      ScrollTrigger.create({ trigger: item, start: 'top 55%', end: 'bottom 55%', toggleClass: 'is-active' });
    });
  }

  // Section titles rise in once.
  gsap.utils.toArray<HTMLElement>('.section .h2').forEach((h) => {
    gsap.from(h, { yPercent: 40, opacity: 0, duration: 0.64, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });
}
