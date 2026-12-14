import { OrbitControls, PerformanceMonitor, PerspectiveCamera } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { useEffect, useState, type ReactNode } from 'react';
import { DoubleSide, SRGBColorSpace } from 'three';
import { useEditorStore } from '../../stores/editorStore';
import { SceneObject } from '../../features/objects/SceneObject';

const SceneContent = (): JSX.Element => {
  const objects = useEditorStore((state) => state.objects);
  const selectedId = useEditorStore((state) => state.selectedId);
  const activeTool = useEditorStore((state) => state.activeTool);
  const selectObject = useEditorStore((state) => state.selectObject);
  const [dpr, setDpr] = useState(1.15);

  return (
    <>
      <color attach="background" args={['#0b1423']} />
      <fog attach="fog" args={['#0b1423', 18, 42]} />
      <PerspectiveCamera makeDefault position={[10, 9, 13]} fov={42} near={0.1} far={100} />
      <ambientLight intensity={1.7} color="#b7ccff" />
      <directionalLight position={[5, 10, 4]} intensity={2.1} color="#e6efff" />
      <pointLight position={[-7, 5, -5]} intensity={10} distance={24} color="#3bff86" />
      <gridHelper args={[40, 40, '#2a4a65', '#162a40']} position={[0, 0.01, 0]} />
      <axesHelper args={[4]} position={[0, 0.02, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]} onPointerDown={() => selectObject(null)}>
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial color="#0c1727" transparent opacity={0.22} side={DoubleSide} />
      </mesh>
      {objects.map((object) => (
        <SceneObject key={object.id} object={object} activeTool={selectedId === object.id ? activeTool : 'select'} />
      ))}
      <OrbitControls makeDefault enableDamping dampingFactor={0.08} minDistance={4} maxDistance={35} target={[0, 1, 0]} />
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.35)} />
      <DprController dpr={dpr} />
    </>
  );
};

const DprController = ({ dpr }: { dpr: number }): null => {
  const setDpr = useThree((state) => state.setDpr);
  useEffect(() => {
    setDpr(dpr);
  }, [dpr, setDpr]);
  return null;
};

export const EditorCanvas = ({ isPlaying = false, playLayer }: { isPlaying?: boolean; playLayer?: ReactNode }): JSX.Element => {
  const selectObject = useEditorStore((state) => state.selectObject);

  return (
    <Canvas
      frameloop={isPlaying ? 'always' : 'demand'}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => selectObject(null)}
      onCreated={({ gl }) => {
        gl.setClearColor('#0b1423');
        gl.outputColorSpace = SRGBColorSpace;
      }}
    >
      <SceneContent />
      {playLayer}
    </Canvas>
  );
};
