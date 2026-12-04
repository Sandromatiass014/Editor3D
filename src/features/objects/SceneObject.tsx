import { TransformControls } from '@react-three/drei';
import { ThreeEvent } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useEditorStore } from '../../stores/editorStore';
import { EditorObject, ToolMode } from '../../types/editor';
import { CubeObject, CylinderObject, RampObject, SphereObject, SpawnObject } from './ObjectMesh';

type SceneObjectProps = { object: EditorObject; activeTool: ToolMode };

export const SceneObject = ({ object, activeTool }: SceneObjectProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const selectedId = useEditorStore((state) => state.selectedId);
  const selectObject = useEditorStore((state) => state.selectObject);
  const updateTransform = useEditorStore((state) => state.updateTransform);
  const selected = selectedId === object.id;

  const handleSelect = (event: ThreeEvent<PointerEvent>): void => {
    event.stopPropagation();
    selectObject(object.id);
  };

  const commitTransform = (): void => {
    const group = groupRef.current;
    if (!group) return;
    updateTransform(
      object.id,
      [group.position.x, group.position.y, group.position.z],
      [group.rotation.x, group.rotation.y, group.rotation.z],
      [group.scale.x, group.scale.y, group.scale.z],
    );
  };

  const renderMesh = (): JSX.Element => {
    const props = { object, selected, onSelect: handleSelect };
    switch (object.type) {
      case 'ramp': return <RampObject {...props} />;
      case 'sphere': return <SphereObject {...props} />;
      case 'cylinder': return <CylinderObject {...props} />;
      case 'spawn': return <SpawnObject {...props} />;
      default: return <CubeObject {...props} />;
    }
  };

  return (
    <>
      <group ref={groupRef} position={object.position} rotation={object.rotation} scale={object.scale}>
        {renderMesh()}
      </group>
      {selected && (
        <TransformControls
          object={groupRef.current ?? undefined}
          mode={activeTool === 'select' ? 'translate' : activeTool}
          onMouseUp={commitTransform}
        />
      )}
    </>
  );
};
