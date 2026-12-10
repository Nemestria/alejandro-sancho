// Tiny client-only gate: the R3F scene (and three.js) is only downloaded on desktop with a
// fine pointer. Phones and tablets keep the HTML cards and never fetch the 3D bundle.
import { lazy, Suspense, useEffect, useState } from 'react';
import type { Door } from './PerspectivasScene';

const Scene = lazy(() => import('./PerspectivasScene'));
const QUERY = '(min-width: 1024px) and (pointer: fine)';

export default function PerspectivasGate({ doors }: { doors: Door[] }) {
  const [on, setOn] = useState(() => matchMedia(QUERY).matches);
  useEffect(() => {
    const mq = matchMedia(QUERY);
    const f = () => setOn(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return on ? <Suspense fallback={null}><Scene doors={doors} /></Suspense> : null;
}
