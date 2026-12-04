export type ObjectType = 'cube' | 'ramp' | 'sphere' | 'cylinder' | 'spawn';
export type ToolMode = 'select' | 'translate' | 'scale' | 'rotate';
export type RibbonTab = 'Início' | 'Modelo' | 'Avatar' | 'Interface' | 'Script' | 'Teste' | 'Plugins' | 'Ver';
export type Vector3Tuple = [number, number, number];

export interface EditorObject {
  id: string;
  type: ObjectType;
  name: string;
  position: Vector3Tuple;
  rotation: Vector3Tuple;
  scale: Vector3Tuple;
  color: string;
  anchored: boolean;
  collidable: boolean;
}

export interface MapDocument {
  schemaVersion: 1;
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  objects: EditorObject[];
}

export interface OutputMessage {
  id: string;
  time: string;
  message: string;
  tone: 'neutral' | 'success' | 'warning';
}

export const OBJECT_LABELS: Record<ObjectType, string> = {
  cube: 'Cubo',
  ramp: 'Rampa',
  sphere: 'Esfera',
  cylinder: 'Cilindro',
  spawn: 'SpawnLocation',
};

export const OBJECT_COLORS: Record<ObjectType, string> = {
  cube: '#3388e8',
  ramp: '#8d9bb8',
  sphere: '#397cf0',
  cylinder: '#a8b2c9',
  spawn: '#35e07d',
};
