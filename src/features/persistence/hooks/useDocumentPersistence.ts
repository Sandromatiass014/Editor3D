import { useCallback, useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../../../stores/editorStore';
import { useHistoryStore } from '../../history/history.store';
import { HistorySnapshot } from '../../history/history.types';
import { MapDocument } from '../../../types/editor';
import { downloadMapDocument } from '../services/fileService';
import { parseMapDocument } from '../services/documentService';
import { readStoredDocument, writeStoredDocument } from '../services/storageService';

export interface PersistenceController {
  ready: boolean;
  saveNow: () => void;
  exportProject: () => void;
  importProject: (file: File) => Promise<void>;
}

const createSnapshot = (objects: MapDocument['objects']): HistorySnapshot => ({ objects });

export const useDocumentPersistence = (): PersistenceController => {
  const [ready, setReady] = useState(false);
  const saveTimer = useRef<number | null>(null);

  const saveNow = useCallback(() => {
    const state = useEditorStore.getState();
    if (!state.isHydrated) return;
    const document = state.toDocument();
    try {
      writeStoredDocument(document);
      state.markSaved(document.updatedAt);
    } catch {
      state.markStorageError('Não foi possível salvar o projeto neste navegador.');
    }
  }, []);

  useEffect(() => {
    const stored = readStoredDocument();
    const editor = useEditorStore.getState();
    if (stored.document) {
      editor.loadDocument(stored.document);
      useHistoryStore.getState().reset(createSnapshot(stored.document.objects));
    } else {
      editor.markHydrated(stored.error);
      useHistoryStore.getState().initialize(createSnapshot(editor.objects));
    }
    setReady(true);

    const scheduleSave = (): void => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
      saveTimer.current = window.setTimeout(saveNow, 700);
    };

    const unsubscribe = useEditorStore.subscribe((state, previousState) => {
      const sceneChanged = state.objects !== previousState.objects || state.projectName !== previousState.projectName;
      if (state.isHydrated && sceneChanged) scheduleSave();
    });

    if (!stored.document && !stored.error) scheduleSave();

    return () => {
      unsubscribe();
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
    };
  }, [saveNow]);

  const exportProject = useCallback(() => {
    const state = useEditorStore.getState();
    if (!state.isHydrated) return;
    downloadMapDocument(state.toDocument());
    state.addMessage('Projeto exportado como JSON.', 'success');
  }, []);

  const importProject = useCallback(async (file: File) => {
    const state = useEditorStore.getState();
    if (file.size > 5 * 1024 * 1024) {
      state.addMessage('O arquivo excede o limite de 5 MB.', 'warning');
      return;
    }
    try {
      const content = await file.text();
      const result = parseMapDocument(content);
      if (!result.document) {
        state.addMessage(result.error ?? 'O arquivo não é um projeto válido.', 'warning');
        return;
      }
      if (!window.confirm('Importar este projeto substituirá a cena atual. Deseja continuar?')) return;
      state.loadDocument(result.document);
      useHistoryStore.getState().reset(createSnapshot(result.document.objects));
      saveNow();
      useEditorStore.getState().addMessage('Projeto importado com sucesso.', 'success');
    } catch {
      state.addMessage('Não foi possível ler o arquivo selecionado.', 'warning');
    }
  }, [saveNow]);

  return { ready, saveNow, exportProject, importProject };
};
