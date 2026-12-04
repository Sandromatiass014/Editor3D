import { EditorObject, MapDocument, ObjectType, Vector3Tuple } from '../../../types/editor';
import { DocumentValidationResult, MAX_IMPORT_FILE_BYTES } from '../types/persistence.types';

const objectTypes: ObjectType[] = ['cube', 'ramp', 'sphere', 'cylinder', 'spawn'];

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isObjectType = (value: unknown): value is ObjectType => typeof value === 'string' && objectTypes.includes(value as ObjectType);
const isVector3 = (value: unknown): value is Vector3Tuple => Array.isArray(value) && value.length === 3 && value.every((item) => typeof item === 'number' && Number.isFinite(item));
const isHexColor = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);

const validateObject = (value: unknown, ids: Set<string>, index: number): EditorObject => {
  if (!isRecord(value)) throw new Error(`O objeto ${index + 1} não é válido.`);
  if (typeof value.id !== 'string' || value.id.length === 0 || ids.has(value.id)) throw new Error(`O objeto ${index + 1} possui um ID inválido ou duplicado.`);
  if (!isObjectType(value.type)) throw new Error(`O tipo do objeto ${index + 1} não é suportado.`);
  if (typeof value.name !== 'string' || value.name.length === 0 || value.name.length > 120) throw new Error(`O nome do objeto ${index + 1} é inválido.`);
  if (!isVector3(value.position) || !isVector3(value.rotation) || !isVector3(value.scale)) throw new Error(`As transformações do objeto ${index + 1} são inválidas.`);
  if (!isHexColor(value.color) || typeof value.anchored !== 'boolean' || typeof value.collidable !== 'boolean') throw new Error(`As propriedades do objeto ${index + 1} são inválidas.`);
  ids.add(value.id);
  return {
    id: value.id,
    type: value.type,
    name: value.name,
    position: [...value.position] as Vector3Tuple,
    rotation: [...value.rotation] as Vector3Tuple,
    scale: [...value.scale] as Vector3Tuple,
    color: value.color,
    anchored: value.anchored,
    collidable: value.collidable,
  };
};

export const validateMapDocument = (value: unknown): DocumentValidationResult => {
  try {
    if (!isRecord(value)) throw new Error('O arquivo não contém um projeto válido.');
    if (value.schemaVersion !== 1) throw new Error('A versão deste projeto não é compatível.');
    if (typeof value.id !== 'string' || value.id.length === 0) throw new Error('O projeto não possui um ID válido.');
    if (typeof value.name !== 'string' || value.name.length === 0 || value.name.length > 120) throw new Error('O nome do projeto é inválido.');
    if (typeof value.createdAt !== 'string' || Number.isNaN(Date.parse(value.createdAt)) || typeof value.updatedAt !== 'string' || Number.isNaN(Date.parse(value.updatedAt))) throw new Error('As datas do projeto são inválidas.');
    if (!Array.isArray(value.objects)) throw new Error('A lista de objetos do projeto é inválida.');
    const ids = new Set<string>();
    const objects = value.objects.map((object, index) => validateObject(object, ids, index));
    return { document: { schemaVersion: 1, id: value.id, name: value.name, createdAt: value.createdAt, updatedAt: value.updatedAt, objects }, error: null };
  } catch (error) {
    return { document: null, error: error instanceof Error ? error.message : 'Não foi possível validar o projeto.' };
  }
};

export const parseMapDocument = (content: string): DocumentValidationResult => {
  if (new Blob([content]).size > MAX_IMPORT_FILE_BYTES) return { document: null, error: 'O arquivo excede o limite de 5 MB.' };
  try {
    return validateMapDocument(JSON.parse(content) as unknown);
  } catch {
    return { document: null, error: 'O arquivo não contém JSON válido.' };
  }
};

export const cloneDocument = (document: MapDocument): MapDocument => ({
  ...document,
  objects: document.objects.map((object) => ({
    ...object,
    position: [...object.position] as EditorObject['position'],
    rotation: [...object.rotation] as EditorObject['rotation'],
    scale: [...object.scale] as EditorObject['scale'],
  })),
});
