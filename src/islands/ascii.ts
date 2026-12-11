// Shared ASCII language for the showcase's WebGL: the glyph ramp, its atlas (drawn with the
// brand text face) and the token -> linear colour helper. Used by the hero sea (HeroField)
// and the Perspectivas objects, so both read as the same instrument.
import * as THREE from 'three';
import { token } from './token';

export const RAMP = ' .:-=+*#%@';

/** sRGB hex token -> linear RGB vector (the render targets work in linear light). */
export function lin(name: string) {
  const c = new THREE.Color(token(name)); // three converts sRGB hex to linear
  return new THREE.Vector3(c.r, c.g, c.b);
}

/** One row of glyphs, white on black, in Office Code Pro (wait for the font before calling). */
export function glyphAtlas() {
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
