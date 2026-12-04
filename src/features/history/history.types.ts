import { EditorObject } from '../../types/editor';

export interface HistorySnapshot {
  objects: EditorObject[];
}

export interface HistoryState {
  past: HistorySnapshot[];
  present: HistorySnapshot | null;
  future: HistorySnapshot[];
  initialize: (snapshot: HistorySnapshot) => void;
  record: (snapshot: HistorySnapshot) => void;
  undo: () => HistorySnapshot | null;
  redo: () => HistorySnapshot | null;
  reset: (snapshot: HistorySnapshot) => void;
}
