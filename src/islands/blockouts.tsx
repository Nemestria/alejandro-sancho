// PLACEHOLDER blockouts for the user's own models (camera, computer, console).
// They are grey primitives on purpose: the final art is the user's (Blender -> glTF, metres, Y-up).
// Swap each one for its GLB with useGLTF when the model exists.
import type { ThreeElements } from '@react-three/fiber';
import { token } from './token';

type G = ThreeElements['group'];

export function CameraBlockout(props: G) {
  const body = token('--tinta-06');
  const dark = token('--tinta-04');
  return (
    <group {...props}>
      <mesh><boxGeometry args={[1.6, 1, 0.7]} /><meshStandardMaterial color={body} roughness={0.55} /></mesh>
      <mesh position={[0.15, 0, 0.55]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.38, 0.42, 0.5, 48]} /><meshStandardMaterial color={dark} roughness={0.35} /></mesh>
      <mesh position={[0.15, 0, 0.81]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.02, 48]} /><meshStandardMaterial color={token('--tinta-01')} roughness={0.05} metalness={0.2} /></mesh>
      <mesh position={[-0.45, 0.6, 0]}><boxGeometry args={[0.5, 0.22, 0.45]} /><meshStandardMaterial color={body} roughness={0.55} /></mesh>
      <mesh position={[0.6, 0.56, 0.1]}><cylinderGeometry args={[0.09, 0.09, 0.12, 24]} /><meshStandardMaterial color={token('--c-senal')} roughness={0.4} /></mesh>
    </group>
  );
}

export function ComputerBlockout(props: G) {
  const body = token('--tinta-06');
  return (
    <group {...props}>
      <mesh position={[0, 0.35, 0]}><boxGeometry args={[1.5, 1.15, 1.1]} /><meshStandardMaterial color={body} roughness={0.6} /></mesh>
      <mesh position={[0, 0.38, 0.56]}><boxGeometry args={[1.15, 0.85, 0.02]} /><meshStandardMaterial color={token('--tinta-01')} emissive={token('--tinta-03')} roughness={0.1} /></mesh>
      <mesh position={[0, -0.38, 0.1]}><boxGeometry args={[1.7, 0.18, 1.3]} /><meshStandardMaterial color={body} roughness={0.6} /></mesh>
    </group>
  );
}

export function ConsoleBlockout(props: G) {
  const body = token('--tinta-06');
  return (
    <group {...props}>
      <mesh><boxGeometry args={[1.7, 0.35, 1.2]} /><meshStandardMaterial color={body} roughness={0.6} /></mesh>
      <mesh position={[-0.45, 0.2, 0.25]}><boxGeometry args={[0.5, 0.06, 0.12]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
      <mesh position={[0.5, 0.2, 0.25]}><cylinderGeometry args={[0.08, 0.08, 0.06, 24]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
      <mesh position={[0.7, 0.2, 0.05]}><cylinderGeometry args={[0.08, 0.08, 0.06, 24]} /><meshStandardMaterial color={token('--tinta-04')} /></mesh>
    </group>
  );
}
