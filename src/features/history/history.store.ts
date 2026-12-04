import { create } from 'zustand';
import { EditorObject } from '../../types/editor';
import { HistorySnapshot, HistoryState } from './history.types';

export const MAX_HISTORY_ENTRIES = 50;

const cloneObjects = (objects: EditorObject[]): EditorObject[] => objects.map((object) => ({
  ...object,
  position: [...object.position] as EditorObject['position'],
  rotation: [...object.rotation] as EditorObject['rotation'],
  scale: [...object.scale] as EditorObject['scale'],
}));

const cloneSnapshot = (snapshot: HistorySnapshot): HistorySnapshot => ({
  objects: cloneObjects(snapshot.objects),
});

const snapshotsEqual = (first: HistorySnapshot, second: HistorySnapshot): boolean => JSON.stringify(first) === JSON.stringify(second);

export const useHistoryStore = create<HistoryState>((set, get) => ({
  past: [],
  present: null,
  future: [],
  initialize: (snapshot) => set({ past: [], present: cloneSnapshot(snapshot), future: [] }),
  record: (snapshot) => {
    const present = get().present;
    if (present && snapshotsEqual(present, snapshot)) return;
    set((state) => ({
      past: state.present ? [...state.past, cloneSnapshot(state.present)].slice(-MAX_HISTORY_ENTRIES) : state.past,
      present: cloneSnapshot(snapshot),
      future: [],
    }));
  },
  undo: () => {
    const { past, present, future } = get();
    if (!present || past.length === 0) return null;
    const previous = past[past.length - 1];
    set({
      past: past.slice(0, -1),
      present: cloneSnapshot(previous),
      future: [cloneSnapshot(present), ...future].slice(0, MAX_HISTORY_ENTRIES),
    });
    return cloneSnapshot(previous);
  },
  redo: () => {
    const { past, present, future } = get();
    if (!present || future.length === 0) return null;
    const next = future[0];
    set({
      past: [...past, cloneSnapshot(present)].slice(-MAX_HISTORY_ENTRIES),
      present: cloneSnapshot(next),
      future: future.slice(1),
    });
    return cloneSnapshot(next);
  },
  reset: (snapshot) => set({ past: [], present: cloneSnapshot(snapshot), future: [] }),
}));
