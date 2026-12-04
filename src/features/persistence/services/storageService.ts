import { MapDocument } from '../../../types/editor';
import { DOCUMENT_STORAGE_KEY, StorageReadResult } from '../types/persistence.types';
import { cloneDocument, validateMapDocument } from './documentService';

export const readStoredDocument = (): StorageReadResult => {
  try {
    const content = window.localStorage.getItem(DOCUMENT_STORAGE_KEY);
    if (!content) return { document: null, error: null };
    const result = validateMapDocument(JSON.parse(content) as unknown);
    return result.document ? { document: cloneDocument(result.document), error: null } : { document: null, error: result.error };
  } catch {
    return { document: null, error: 'Não foi possível recuperar o projeto salvo neste navegador.' };
  }
};

export const writeStoredDocument = (document: MapDocument): void => {
  window.localStorage.setItem(DOCUMENT_STORAGE_KEY, JSON.stringify(document));
};
