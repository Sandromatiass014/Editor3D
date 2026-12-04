import { EditorObject, MapDocument, ObjectType, Vector3Tuple } from '../types/editor';

export const makeObject = (id: string, type: ObjectType = 'cube'): EditorObject => ({
  id,
  type,
  name: `${type} com acentuação`,
  position: [1, 2, 3],
  rotation: [0.1, 0.2, 0.3],
  scale: [1.25, 0.75, 2],
  color: '#12abEF',
  anchored: true,
  collidable: false,
});

export const makeDocument = (objects: EditorObject[] = [makeObject('object-1')]): MapDocument => ({
  schemaVersion: 1,
  id: 'project-1',
  name: 'Projeto com acentuação',
  createdAt: '2026-12-04T10:00:00.000Z',
  updatedAt: '2026-12-04T10:01:00.000Z',
  objects,
});

export const replaceVector = (object: EditorObject, key: 'position' | 'rotation' | 'scale', value: Vector3Tuple): EditorObject => ({ ...object, [key]: value });
