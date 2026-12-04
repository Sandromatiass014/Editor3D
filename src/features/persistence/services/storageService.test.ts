import { beforeEach, describe, expect, it, vi } from 'vitest';
import { makeDocument } from '../../../test/mapDocument';
import { DOCUMENT_STORAGE_KEY } from '../types/persistence.types';
import { readStoredDocument, writeStoredDocument } from './storageService';

describe('storageService', () => {
  beforeEach(() => localStorage.clear());

  it('salva, atualiza e recupera o mapa local', () => {
    const first = makeDocument();
    writeStoredDocument(first);
    expect(readStoredDocument().document).toEqual(first);
    const updated = { ...first, name: 'Projeto atualizado' };
    writeStoredDocument(updated);
    expect(readStoredDocument().document?.name).toBe('Projeto atualizado');
  });

  it('retorna estado vazio quando não há mapa salvo', () => {
    expect(readStoredDocument()).toEqual({ document: null, error: null });
  });

  it('retorna erro amigável para JSON local corrompido', () => {
    localStorage.setItem(DOCUMENT_STORAGE_KEY, '{corrompido');
    const result = readStoredDocument();
    expect(result.document).toBeNull();
    expect(result.error).toBe('Não foi possível recuperar o projeto salvo neste navegador.');
  });

  it('propaga erro de armazenamento ao gravar para o chamador tratar', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
    expect(() => writeStoredDocument(makeDocument())).toThrow('quota');
    spy.mockRestore();
  });
});
