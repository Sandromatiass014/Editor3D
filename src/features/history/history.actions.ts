import { useEditorStore } from '../../stores/editorStore';
import { useHistoryStore } from './history.store';

export const undoEditor = (): boolean => {
  const snapshot = useHistoryStore.getState().undo();
  if (!snapshot) return false;
  useEditorStore.getState().restoreSnapshot(snapshot);
  useEditorStore.getState().addMessage('Alteração desfeita.', 'neutral');
  return true;
};

export const redoEditor = (): boolean => {
  const snapshot = useHistoryStore.getState().redo();
  if (!snapshot) return false;
  useEditorStore.getState().restoreSnapshot(snapshot);
  useEditorStore.getState().addMessage('Alteração refeita.', 'neutral');
  return true;
};
