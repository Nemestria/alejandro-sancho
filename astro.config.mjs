// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Static site: the portfolio pages are plain HTML; 3D and heavy apps are
// React islands (or, for universes, whole-page React apps) loaded per page.
export default defineConfig({
  site: 'https://alejandro-sancho.vercel.app',
  integrations: [react()],
  // 4321 is taken by the Vértigo review panel (always on).
  server: { port: 4330 },
  vite: {
    // The crt-room universe still reads VITE_* env vars (VITE_PORTFOLIO_URL, VITE_LAB_URL).
    envPrefix: ['PUBLIC_', 'VITE_'],
    // Pre-bundle the 3D stack up front: islands import it lazily, and without this the dev
    // server can serve a stale optimized copy of three (504 'Outdated Optimize Dep').
    // React and the island runtime too: when Vite discovered them late it re-optimized
    // mid-session and every island failed to hydrate ('Failed to fetch dynamically imported module').
    optimizeDeps: {
      include: [
        'react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime',
        'three', '@react-three/fiber', '@react-three/drei', 'gsap', 'gsap/ScrollTrigger', 'lenis',
      ],
    },
  },
  // The dev toolbar covers the bottom of the page; dev should look like production.
  devToolbar: { enabled: false },
});
