// PLACEHOLDER blockouts for the user's own models (camera, computer, console).
// Primitives on purpose, shown through the ASCII pass (PerspectivasScene) so they read as sketches:
// the final art is the user's (Blender -> glTF, metres, Y-up). Swap each for its GLB with useGLTF.
// `hot` = pointer over it: the body glows signal orange, which the ASCII pass draws as orange glyphs.
import type { ThreeElements } from '@react-three/fiber';
import { token } from './token';

type G = ThreeElements['group'] & { hot?: boolean };

function bodyMat(hot?: boolean) {
  const glow = token(hot ? '--c-senal' : '--tinta-00');
  return { color: token('--tinta-06'), emissive: glow, emissiveIntensity: hot ? 0.55 : 0, roughness: 0.55 };
}

export function CameraBlockout({ hot, ...props }: G) {
  const body = bodyMat(hot);
  return (
    <group {...props}>
      <mesh><boxGeometry args={[1.6, 1, 0.7]} /><meshStandardMaterial {...body} /></mesh>
      <mesh position={[0.15, 0, 0.55]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.38, 0.42, 0.5, 48]} /><meshStandardMaterial color={token('--tinta-04')} roughness={0.35} /></mesh>
      <mesh position={[0.15, 0, 0.81]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.02, 48]} /><meshStandardMaterial color={token('--tinta-01')} roughness={0.05} metalness={0.2} /></mesh>
      <mesh position={[-0.45, 0.6, 0]}><boxGeometry args={[0.5, 0.22, 0.45]} /><meshStandardMaterial {...body} /></mesh>
      <mesh position={[0.6, 0.56, 0.1]}><cylinderGeometry args={[0.09, 0.09, 0.12, 24]} /><meshStandardMaterial color={token('--c-senal')} roughness={0.4} /></mesh>
    </group>
  );
}

export function ComputerBlockout({ hot, ...props }: G) {
  const body = bodyMat(hot);
  return (
    <group {...props}>
      <mesh position={[0, 0.35, 0]}><boxGeometry args={[1.5, 1.15, 1.1]} /><meshStandardMaterial {...body} /></mesh>
      <mesh position={[0, 0.38, 0.56]}><boxGeometry args={[1.15, 0.85, 0.02]} /><meshStandardMaterial color={token('--tinta-01')} emissive={token('--tinta-03')} roughness={0.1} /></mesh>
      <mesh position={[0, -0.38, 0.1]}><boxGeometry args={[1.7, 0.18, 1.3]} /><meshStandardMaterial {...body} /></mesh>
    </group>
  );
}

export function ConsoleBlockout({ hot, ...props }: G) {
  const body = bodyMat(hot);
  return (
    <group {...props}>
      <mesh><boxGeometry args={[1.7, 0.35, 1.2]} /><meshStandardMaterial {...body} /></mesh>
      <mesh position={[-0.45, 0.2, 0.25]}><boxGeometry args={[0.5, 0.06, 0.12]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
      <mesh position={[0.5, 0.2, 0.25]}><cylinderGeometry args={[0.08, 0.08, 0.06, 24]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
      <mesh position={[0.7, 0.2, 0.05]}><cylinderGeometry args={[0.08, 0.08, 0.06, 24]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
    </group>
  );
}
