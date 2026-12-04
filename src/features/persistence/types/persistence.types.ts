import { MapDocument } from '../../../types/editor';

export const DOCUMENT_STORAGE_KEY = 'editor3d.map-document.v1';
export const MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024;

export interface StorageReadResult {
  document: MapDocument | null;
  error: string | null;
}

export interface DocumentValidationResult {
  document: MapDocument | null;
  error: string | null;
}
