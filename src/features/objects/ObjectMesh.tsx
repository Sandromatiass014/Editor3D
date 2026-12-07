import { Edges } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { EditorObject } from '../../types/editor';

type ObjectMeshProps = {
  object: EditorObject;
  selected: boolean;
  onSelect: (event: ThreeEvent<PointerEvent>) => void;
};

const selectionColor = '#71ffac';
const rampVertices = new Float32Array([
  -1, -1, -1, 1, -1, -1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1,
  -1, -1, 1, 1, -1, 1, -1, 1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1,
]);
const rampIndices = new Uint16Array([
  0, 1, 2, 1, 4, 2, 0, 5, 1, 0, 2, 5, 2, 4, 5, 1, 5, 4,
  0, 3, 1, 3, 4, 1, 0, 2, 3, 2, 4, 3,
]);

export const CubeObject = ({ object, selected, onSelect }: ObjectMeshProps) => (
  <mesh onPointerDown={onSelect} castShadow={false}>
    <boxGeometry args={[2, 2, 2]} />
    <meshStandardMaterial color={object.color} roughness={0.72} metalness={0.08} />
    {selected && <Edges color={selectionColor} linewidth={2.5} />}
  </mesh>
);

export const RampObject = ({ object, selected, onSelect }: ObjectMeshProps) => (
  <mesh onPointerDown={onSelect} castShadow={false}>
    <bufferGeometry>
      <bufferAttribute attach="attributes-position" args={[rampVertices, 3]} />
      <bufferAttribute attach="index" args={[rampIndices, 1]} />
    </bufferGeometry>
    <meshStandardMaterial color={object.color} roughness={0.9} metalness={0.03} />
    {selected && <Edges color={selectionColor} linewidth={2.5} />}
  </mesh>
);

export const SphereObject = ({ object, selected, onSelect }: ObjectMeshProps) => (
  <mesh onPointerDown={onSelect} castShadow={false}>
    <sphereGeometry args={[1.15, 20, 14]} />
    <meshStandardMaterial color={object.color} roughness={0.3} metalness={0.12} />
    {selected && <Edges color={selectionColor} linewidth={2.5} />}
  </mesh>
);

export const CylinderObject = ({ object, selected, onSelect }: ObjectMeshProps) => (
  <mesh onPointerDown={onSelect} castShadow={false}>
    <cylinderGeometry args={[1, 1, 2.8, 20]} />
    <meshStandardMaterial color={object.color} roughness={0.5} metalness={0.1} />
    {selected && <Edges color={selectionColor} linewidth={2.5} />}
  </mesh>
);

export const SpawnObject = ({ object, selected, onSelect }: ObjectMeshProps) => (
  <group onPointerDown={onSelect}>
    <mesh position={[0, 0.12, 0]}>
      <boxGeometry args={[2, 0.18, 2]} />
      <meshStandardMaterial color="#1ebc65" emissive="#0a5d32" emissiveIntensity={0.35} roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.23, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.46, 0.7, 16]} />
      <meshBasicMaterial color="#83ffae" transparent opacity={0.8} />
    </mesh>
    <mesh position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.08, 12]} />
      <meshBasicMaterial color="#d7ffe4" />
    </mesh>
    {selected && <Edges color={selectionColor} linewidth={2.5} />}
  </group>
);
