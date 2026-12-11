// Perspectivas as touchable objects (buttermax reference). Desktop + fine pointer only
// (PerspectivasGate), so phones never download this.
// Each object sits over its card column; hover brings it closer and burns it orange, click enters.
//
// Drawn in ASCII, the same language as the hero (user, 2026-12-11): until the user's own models
// exist, the blockouts read as deliberate sketches instead of unfinished grey meshes.
// Pipeline: lit scene -> FBO (linear) -> ASCII pass (glyph per cell from luminance; orange where
// the source is orange) -> screen, transparent where there is no object so the dot grid shows.
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Group } from 'three';
import { RAMP, glyphAtlas, lin } from './ascii';
import { CameraBlockout, ComputerBlockout, ConsoleBlockout } from './blockouts';
import { token } from './token';

export interface Door { id: string; href: string | null; label: string }

const MODELS: Record<string, typeof CameraBlockout> = {
  'crt-room': ComputerBlockout,
  'y2k-os': ConsoleBlockout,
  camara: CameraBlockout,
};

const vert = /* glsl */ `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const asciiFrag = /* glsl */ `
precision highp float;
uniform sampler2D uScene; uniform sampler2D uGlyphs;
uniform vec2 uRes; uniform float uCell; uniform float uGlyphCount;
uniform vec3 uInkLo; uniform vec3 uInkHi; uniform vec3 uSignal;
float bayer2(vec2 a){ a = floor(a); return fract(a.x*0.5 + a.y*a.y*0.75); }
float bayer4(vec2 a){ return bayer2(0.5*a)*0.25 + bayer2(a); }
vec3 toSRGB(vec3 c){ return pow(max(c, 0.0), vec3(1.0 / 2.2)); }
float lum(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// 1 at the silhouette (neighbour cell empty) or at a crease (clear jump in light between faces).
float crease(vec2 uv, float pl){
  vec4 q = texture2D(uScene, uv);
  return q.a < 0.5 ? 1.0 : step(0.18, abs(pow(lum(q.rgb), 0.45) - pl));
}
void main(){
  vec2 p = gl_FragCoord.xy;
  vec2 cell = floor(p / uCell);
  vec2 local = fract(p / uCell);
  vec2 st = uCell / uRes;
  vec2 uv = (cell + 0.5) * st;
  vec4 s = texture2D(uScene, uv);
  if (s.a < 0.5) { gl_FragColor = vec4(0.0); return; }
  vec3 c = s.rgb / max(s.a, 1e-3);
  float l = lum(c);
  float v = clamp(pow(l, 0.45) * 1.5, 0.0, 1.0);           // linear light -> perceived, lifted
  // Sketch lines: the silhouette and the creases between faces get the densest glyph,
  // so the volume reads like a drawing and not like a grey blob.
  // (Unrolled: texture reads inside a loop have undefined derivatives on D3D.)
  float pl = pow(l, 0.45);
  float edge = max(max(crease(uv + vec2(st.x, 0.0), pl), crease(uv - vec2(st.x, 0.0), pl)),
                   max(crease(uv + vec2(0.0, st.y), pl), crease(uv - vec2(0.0, st.y), pl)));
  v = max(v, edge * 0.95);
  float n = uGlyphCount - 1.0;
  float idx = clamp(floor(v * n + bayer4(cell)), 1.0, n);   // never blank inside a silhouette
  float on = texture2D(uGlyphs, vec2((idx + local.x) / uGlyphCount, 1.0 - local.y)).r;
  float burn = smoothstep(0.35, 0.7, (c.r - c.b) / max(c.r, 1e-3)) * step(0.03, c.r);
  vec3 col = mix(mix(uInkLo, uInkHi, v), uSignal, burn);
  gl_FragColor = vec4(toSRGB(col) * on, on);                // premultiplied: the page shows through
}`;

function AsciiPass() {
  const { gl, size, scene, camera } = useThree();
  const dpr = gl.getPixelRatio();
  const post = useMemo(() => new THREE.Scene(), []);
  const fbo = useMemo(() => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }), []);
  const glyphs = useMemo(() => glyphAtlas(), []);
  const mat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: vert, fragmentShader: asciiFrag, depthTest: false, depthWrite: false, transparent: true,
    uniforms: {
      uScene: { value: fbo.texture }, uGlyphs: { value: glyphs }, uRes: { value: new THREE.Vector2() },
      // Same 8.4 px cell as the hero sea on desktop.
      uCell: { value: 8.4 * dpr }, uGlyphCount: { value: RAMP.length },
      uInkLo: { value: lin('--tinta-04') }, uInkHi: { value: lin('--tinta-09') }, uSignal: { value: lin('--c-senal') },
    },
  }), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { fbo.dispose(); glyphs.dispose(); mat.dispose(); }, [fbo, glyphs, mat]);

  useFrame(() => {
    const W = Math.round(size.width * dpr), H = Math.round(size.height * dpr);
    if (fbo.width !== W || fbo.height !== H) fbo.setSize(W, H);
    mat.uniforms.uRes.value.set(W, H);
    gl.setRenderTarget(fbo);
    gl.setClearColor(0x000000, 0);
    gl.clear();
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.clear();
    gl.render(post, camera);
  }, 1);

  return createPortal(<mesh frustumCulled={false} material={mat}><planeGeometry args={[2, 2]} /></mesh>, post);
}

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
      <group scale={live ? 1 : 0.85}><Model hot={hover && live} /></group>
    </group>
  );
}

function Doors({ doors, still }: { doors: Door[]; still: boolean }) {
  const { viewport } = useThree();
  // Three columns, matching the card grid below.
  const col = viewport.width / 3;
  const scale = Math.min(1.15, viewport.height / 2.8, col / 2.9);
  return (
    <group scale={scale}>
      {doors.map((d, i) => <DoorObject key={d.id} door={d} x={(i - 1) * (col / scale)} still={still} />)}
    </group>
  );
}

export default function PerspectivasScene({ doors }: { doors: Door[] }) {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    // The glyph atlas is drawn with the brand font: wait for it (as the hero does).
    document.fonts.load('64px "Office Code Pro"').finally(() => setReady(true));
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => { io.disconnect(); document.body.style.cursor = ''; };
  }, []);
  return (
    <div ref={host} style={{ width: '100%', height: '100%' }}>
      {ready && (
        <Canvas
          dpr={[1, 2]}
          flat
          linear
          frameloop={visible ? 'always' : 'never'}
          camera={{ position: [0, 0.6, 6], fov: 30 }}
          gl={{ alpha: true, antialias: false, premultipliedAlpha: true }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[3, 4, 5]} intensity={3.4} />
          {/* Neutral fill: any orange in the scene is read as signal by the ASCII pass, so only hover and the shutter are orange. */}
          <directionalLight position={[-4, -1, -3]} intensity={0.8} color={token('--tinta-07')} />
          <Doors doors={doors} still={still} />
          <AsciiPass />
        </Canvas>
      )}
    </div>
  );
}
