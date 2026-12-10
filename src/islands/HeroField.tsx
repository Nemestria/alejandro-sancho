// Hero background: a sea of pixelated waves drawn as ASCII (default) or 1-bit Bayer dither.
// The pointer throws ripples and, around it, the field splits chromatically and burns orange.
// (The headline letters get a lighter version of the same aberration: scripts/heroText.ts.)
//
// Pipeline (one WebGL context):
//   1. field -> FBO (linear, half float)
//   2. FBO -> screen through the aberration pass, encoded to sRGB at the very end
// Variant for review: ?fondo=ascii (default) | ?fondo=dither
import { Canvas, createPortal, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { token } from './token';

const TRAIL = 24;
const RAMP = ' .:-=+*#%@';

/** sRGB hex token -> linear RGB vector (the FBO works in linear light). */
function lin(name: string) {
  const c = new THREE.Color(token(name)); // three converts sRGB hex to linear
  return new THREE.Vector3(c.r, c.g, c.b);
}

function glyphAtlas() {
  const n = RAMP.length, s = 64;
  const cv = document.createElement('canvas');
  cv.width = n * s; cv.height = s;
  const ctx = cv.getContext('2d')!;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `${s * 0.9}px "Office Code Pro", monospace`;
  [...RAMP].forEach((ch, i) => ctx.fillText(ch, i * s + s / 2, s * 0.54));
  const t = new THREE.CanvasTexture(cv);
  t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
  return t;
}

const fullscreenVert = /* glsl */ `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const fieldFrag = /* glsl */ `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uCell; uniform float uDpr;
uniform vec3 uTrail[${TRAIL}];   // xy = pixel position, z = birth time (<0 = empty)
uniform sampler2D uGlyphs; uniform float uGlyphCount; uniform float uMode;
uniform vec3 uInkLo; uniform vec3 uInkHi; uniform vec3 uSignal;
uniform vec2 uCalm; uniform float uCalmR; uniform float uCalmBand; // quiet area under the headline

float bayer2(vec2 a){ a = floor(a); return fract(a.x*0.5 + a.y*a.y*0.75); }
float bayer4(vec2 a){ return bayer2(0.5*a)*0.25 + bayer2(a); }

// The sea: travelling waves on a plane seen in perspective (horizon near the top = the fall).
float sea(vec2 w, float t){
  float h = 0.0;
  h += 0.50 * sin(dot(w, vec2(0.90, 0.35)) * 1.6 - t * 1.10);
  h += 0.30 * sin(dot(w, vec2(-0.55, 0.80)) * 2.7 - t * 1.55);
  h += 0.18 * sin(dot(w, vec2(0.20, -1.00)) * 4.3 - t * 2.10);
  h += 0.10 * sin(dot(w, vec2(0.75, 0.65)) * 7.9 - t * 2.90);
  return h;
}
vec2 toPlane(vec2 uv){
  float horizon = 0.92;
  float y = max(horizon - uv.y, 0.02);
  float depth = 0.55 / y;
  return vec2((uv.x - 0.5) * uRes.x / uRes.y * depth * 1.4, depth * 2.2);
}

void main(){
  vec2 p = gl_FragCoord.xy;
  vec2 cell = floor(p / uCell);
  vec2 local = fract(p / uCell);
  vec2 c = (cell + 0.5) * uCell;
  vec2 uv = c / uRes;

  vec2 w = toPlane(uv);
  float e = 0.02;
  float h  = sea(w, uTime);
  float hx = sea(w + vec2(e, 0.0), uTime);
  float hz = sea(w + vec2(0.0, e), uTime);
  float slope = (hx - h + hz - h) / e;

  // Pointer ripples: every trail point spawns rings that expand and fade.
  float rip = 0.0, hot = 0.0, echo = 0.0;
  for (int i = 0; i < ${TRAIL}; i++){
    vec3 tr = uTrail[i];
    if (tr.z < 0.0) continue;
    float age = uTime - tr.z;
    if (age > 2.6) continue;
    float d = distance(c, tr.xy) / uDpr;
    float front = age * 260.0;
    float env = exp(-abs(d - front) * 0.035) * (1.0 - age / 2.6) * exp(-d * 0.004);
    rip += sin((d - front) * 0.09) * env;
    hot = max(hot, env * smoothstep(0.6, 0.0, age));
    // Orange echo: the pointer's path keeps glowing for a moment and fades out.
    float life = 1.0 - age / 2.6;
    echo = max(echo, exp(-pow(d / 85.0, 2.0)) * life);
  }

  float crest = 0.5 + 0.42 * h + 0.06 * slope;
  float v = smoothstep(0.42, 0.98, crest) + 0.7 * abs(rip);
  v *= mix(0.25, 1.0, smoothstep(0.92, 0.55, uv.y));                 // haze toward the horizon
  float calmD = mix(distance(uv, uCalm), uv.y, uCalmBand);
  v *= mix(0.14, 1.0, smoothstep(0.05, uCalmR, calmD));               // calm under the headline
  v = clamp(v + 0.6 * echo, 0.0, 1.0);                                // the echo ignores the calm

  float on;
  float th = bayer4(cell);
  if (uMode < 0.5) {
    float n = uGlyphCount - 1.0;
    float idx = clamp(floor(v * n + th), 0.0, n);
    on = texture2D(uGlyphs, vec2((idx + local.x) / uGlyphCount, 1.0 - local.y)).r;
  } else {
    float gap = 1.0 - 1.0 / max(2.0, uCell / uDpr);
    on = step(th, v) * step(local.x, gap) * step(local.y, gap);
  }
  vec3 ink = mix(uInkLo, uInkHi, smoothstep(0.3, 1.0, v));
  float burn = max(clamp(hot * 1.4, 0.0, 1.0) * smoothstep(0.45, 0.8, v), echo * 0.85);
  vec3 col = mix(ink, uSignal, burn) * on;
  gl_FragColor = vec4(col, 1.0);
}`;

// Around the pointer: radial chromatic aberration + the glyphs turn signal orange.
const aberrFrag = /* glsl */ `
precision highp float;
uniform sampler2D uScene; uniform vec2 uRes; uniform float uDpr;
uniform vec2 uPtr; uniform float uAmt; uniform float uRadius; uniform vec3 uSignal;
vec3 toSRGB(vec3 c){ return pow(max(c, 0.0), vec3(1.0 / 2.2)); }
void main(){
  vec2 p = gl_FragCoord.xy;
  vec2 d = p - uPtr;
  float r = length(d) / uDpr;
  float k = uAmt * smoothstep(uRadius, 0.0, r);
  vec2 dir = r > 0.5 ? normalize(d) : vec2(0.0);
  float off = k * 7.0 * uDpr;
  vec3 col;
  col.r = texture2D(uScene, (p + dir * off) / uRes).r;
  col.g = texture2D(uScene, p / uRes).g;
  col.b = texture2D(uScene, (p - dir * off) / uRes).b;
  float lum = max(col.r, max(col.g, col.b));
  col = mix(col, uSignal * lum * 1.6, k * 0.8);
  gl_FragColor = vec4(toSRGB(col), 1.0);
}`;

interface Pointer { x: number; y: number; active: boolean; last: number }

function Pipeline({ mode, still }: { mode: number; still: boolean }) {
  const { gl, size } = useThree();
  const dpr = gl.getPixelRatio();
  const phone = size.width < 768;
  const world = useMemo(() => new THREE.Scene(), []);
  const post = useMemo(() => new THREE.Scene(), []);
  const fbo = useMemo(() => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false }), []);
  const glyphs = useMemo(() => glyphAtlas(), []);
  const pointer = useRef<Pointer>({ x: -1, y: -1, active: false, last: 0 });
  const ptr = useRef({ x: size.width / 2, y: size.height / 2, amt: 0 });
  const trail = useRef(Array.from({ length: TRAIL }, () => new THREE.Vector3(-9999, -9999, -1)));
  const trailHead = useRef(0);
  const lastTrail = useRef(new THREE.Vector2(-9999, -9999));

  // Cells 30% smaller than the first pass (user, 2026-12-10): ASCII 8.4 px, dither 4.9 px.
  const cell = (mode === 0 ? (phone ? 7 : 8.4) : (phone ? 4.2 : 4.9)) * dpr;
  const fieldMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: fullscreenVert, fragmentShader: fieldFrag, depthTest: false, depthWrite: false,
    uniforms: {
      uRes: { value: new THREE.Vector2() }, uTime: { value: 0 }, uCell: { value: cell }, uDpr: { value: dpr },
      uTrail: { value: trail.current }, uGlyphs: { value: glyphs }, uGlyphCount: { value: RAMP.length }, uMode: { value: mode },
      uInkLo: { value: lin('--tinta-04') }, uInkHi: { value: lin('--tinta-08') }, uSignal: { value: lin('--c-senal') },
      uCalm: { value: new THREE.Vector2(phone ? 0.35 : 0.22, phone ? 0.22 : 0.3) }, uCalmR: { value: phone ? 0.66 : 0.55 }, uCalmBand: { value: phone ? 1 : 0 },
    },
  }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const aberrMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: fullscreenVert, fragmentShader: aberrFrag, depthTest: false, depthWrite: false,
    uniforms: {
      uScene: { value: fbo.texture }, uRes: { value: new THREE.Vector2() }, uDpr: { value: dpr },
      uPtr: { value: new THREE.Vector2() }, uAmt: { value: 0 }, uRadius: { value: phone ? 150 : 240 }, uSignal: { value: lin('--c-senal') },
    },
  }), []); // eslint-disable-line react-hooks/exhaustive-deps

  // Pointer in canvas pixels (y up). Touch counts only while the finger is down.
  useEffect(() => {
    const el = gl.domElement;
    const set = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.buttons === 0 && e.type === 'pointermove') return;
      const r = el.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: r.bottom - e.clientY, active: e.clientY >= r.top && e.clientY <= r.bottom, last: performance.now() };
    };
    const up = (e: PointerEvent) => { if (e.pointerType !== 'mouse') pointer.current.active = false; };
    const leave = () => { pointer.current.active = false; };
    addEventListener('pointermove', set, { passive: true });
    addEventListener('pointerdown', set, { passive: true });
    addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { removeEventListener('pointermove', set); removeEventListener('pointerdown', set); removeEventListener('pointerup', up); document.removeEventListener('pointerleave', leave); };
  }, [gl]);

  useEffect(() => () => { fbo.dispose(); glyphs.dispose(); fieldMat.dispose(); aberrMat.dispose(); }, [fbo, glyphs, fieldMat, aberrMat]);

  const announced = useRef(false);
  useFrame((state, dt) => {
    const W = Math.round(size.width * dpr), H = Math.round(size.height * dpr);
    if (fbo.width !== W || fbo.height !== H) fbo.setSize(W, H);
    const time = still ? 12 : state.clock.elapsedTime;
    dt = Math.min(dt, 0.05);

    // The aberration follows the pointer with a little lag and fades out ~1 s after it stops.
    const p = pointer.current;
    const moving = p.active && performance.now() - p.last < 900;
    const q = ptr.current;
    const k = 1 - Math.exp(-dt * 12);
    if (p.active) { q.x += (p.x - q.x) * k; q.y += (p.y - q.y) * k; }
    q.amt += ((moving && !still ? 1 : 0) - q.amt) * (1 - Math.exp(-dt * (moving ? 10 : 2.5)));

    const tr = trail.current;
    if (moving && !still) {
      const px = p.x * dpr, py = p.y * dpr;
      if (Math.hypot(px - lastTrail.current.x, py - lastTrail.current.y) > 28 * dpr) {
        tr[trailHead.current].set(px, py, time);
        trailHead.current = (trailHead.current + 1) % TRAIL;
        lastTrail.current.set(px, py);
      }
    }

    const fu = fieldMat.uniforms, au = aberrMat.uniforms;
    fu.uRes.value.set(W, H); fu.uTime.value = time;
    au.uRes.value.set(W, H);
    au.uPtr.value.set(q.x * dpr, q.y * dpr);
    au.uAmt.value = q.amt;

    gl.setRenderTarget(fbo);
    gl.render(world, state.camera);
    gl.setRenderTarget(null);
    gl.render(post, state.camera);
    // First frame on screen: the loader can count the hero as ready.
    if (!announced.current) { announced.current = true; dispatchEvent(new Event('vertigo:hero-ready')); }
  }, 1);

  return (
    <>
      {createPortal(<mesh frustumCulled={false} material={fieldMat}><planeGeometry args={[2, 2]} /></mesh>, world)}
      {createPortal(<mesh frustumCulled={false} material={aberrMat}><planeGeometry args={[2, 2]} /></mesh>, post)}
    </>
  );
}

export default function HeroField() {
  const host = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = innerWidth < 768;
  const mode = new URLSearchParams(location.search).get('fondo') === 'dither' ? 1 : 0;

  useEffect(() => {
    // The ASCII atlas is drawn with the brand font: wait for it.
    document.fonts.load('64px "Office Code Pro"').finally(() => setReady(true));
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      {ready && (
        <Canvas
          dpr={[1, phone ? 1.5 : 2]}
          frameloop={!visible ? 'never' : still ? 'demand' : 'always'}
          flat
          linear
          gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        >
          <Pipeline mode={mode} still={still} />
        </Canvas>
      )}
    </div>
  );
}
