import { EditorObject, ObjectType, OBJECT_COLORS, OBJECT_LABELS, Vector3Tuple } from '../types/editor';

const defaultPositions: Record<ObjectType, Vector3Tuple> = {
  cube: [0, 1, 0],
  ramp: [-3, 1, 0],
  sphere: [3, 1, 0],
  cylinder: [5, 1.5, 0],
  spawn: [-5, 0.15, 0],
};

const createId = (): string => crypto.randomUUID();

export const createEditorObject = (type: ObjectType, position?: Vector3Tuple): EditorObject => ({
  id: createId(),
  type,
  name: OBJECT_LABELS[type],
  position: position ?? defaultPositions[type],
  rotation: [0, 0, 0],
  scale: type === 'spawn' ? [1.5, 0.15, 1.5] : [1, 1, 1],
  color: OBJECT_COLORS[type],
  anchored: true,
  collidable: true,
});

export const createStarterObjects = (): EditorObject[] => [
  createEditorObject('spawn'),
  createEditorObject('cube'),
  createEditorObject('ramp'),
  createEditorObject('sphere'),
  createEditorObject('cylinder'),
];

export const duplicateEditorObject = (object: EditorObject): EditorObject => ({
  ...object,
  id: createId(),
  name: `${object.name} cópia`,
  position: [object.position[0] + 1.5, object.position[1], object.position[2] + 1.5],
});
