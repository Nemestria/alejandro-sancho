// Perspectivas as touchable objects (buttermax reference). Desktop + fine pointer only
// (client:media in Perspectivas.astro), so phones never download this.
// Each object sits over its card column; hover brings it closer, click enters.
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import type { Group } from 'three';
import { CameraBlockout, ComputerBlockout, ConsoleBlockout } from './blockouts';
import { token } from './token';

export interface Door { id: string; href: string | null; label: string }

const MODELS: Record<string, typeof CameraBlockout> = {
  'crt-room': ComputerBlockout,
  'y2k-os': ConsoleBlockout,
  camara: CameraBlockout,
};

function DoorObject({ door, x, still }: { door: Door; x: number; still: boolean }) {
  const ref = useRef<Group>(null);
  const [hover, setHover] = useState(false);
  const Model = MODELS[door.id] ?? CameraBlockout;
  const live = Boolean(door.href);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = Math.min(1, dt * 6);
    const s = hover && live ? 1.12 : 1;
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k);
    if (!still) g.rotation.y += ((hover ? 0.5 : Math.sin(state.clock.elapsedTime * 0.4 + x) * 0.35) - g.rotation.y) * k;
  });
  useEffect(() => { document.body.style.cursor = hover && live ? 'pointer' : ''; }, [hover, live]);
  return (
    <group
      ref={ref}
      position={[x, 0, 0]}
      rotation={[0.25, 0, 0]}
      onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
      onPointerOut={() => setHover(false)}
      onClick={() => {
        if (!door.href) return;
        if (door.href.startsWith('http')) window.open(door.href, '_blank', 'noopener');
        else location.href = door.href;
      }}
    >
      <group scale={live ? 1 : 0.85}><Model /></group>
    </group>
  );
}

function Doors({ doors, still }: { doors: Door[]; still: boolean }) {
  const { viewport } = useThree();
  // Three columns, matching the card grid below.
  const col = viewport.width / 3;
  const scale = Math.min(1, viewport.height / 3.2, col / 2.4);
  return (
    <group scale={scale}>
      {doors.map((d, i) => <DoorObject key={d.id} door={d} x={(i - 1) * (col / scale)} still={still} />)}
    </group>
  );
}

export default function PerspectivasScene({ doors }: { doors: Door[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => { io.disconnect(); document.body.style.cursor = ''; };
  }, []);
  return (
    <div ref={host} style={{ width: '100%', height: '100%' }}>
      <Canvas dpr={[1, 2]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 0.6, 6], fov: 30 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={3.2} />
        <directionalLight position={[-4, -1, -3]} intensity={0.8} color={token('--senal-300')} />
        <Doors doors={doors} still={still} />
      </Canvas>
    </div>
  );
}
