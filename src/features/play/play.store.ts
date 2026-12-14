import { create } from 'zustand';
import { useEditorStore } from '../../stores/editorStore';
import { Vector3Tuple } from '../../types/editor';
import { PlayInput, PlayPhase } from './play.types';

interface PlayState {
  phase: PlayPhase;
  hudPosition: Vector3Tuple;
  hudOnGround: boolean;
  input: PlayInput;
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  setInput: (changes: Partial<PlayInput>) => void;
  syncHud: (position: Vector3Tuple, onGround: boolean) => void;
}

const initialInput: PlayInput = { forward: 0, right: 0, jump: false };

export const usePlayStore = create<PlayState>((set) => ({
  phase: 'edit',
  hudPosition: [0, 0, 0],
  hudOnGround: false,
  input: initialInput,
  start: () => {
    useEditorStore.getState().selectObject(null);
    set({ phase: 'playing', input: { ...initialInput }, hudPosition: [0, 0, 0], hudOnGround: false });
    useEditorStore.getState().addMessage('Modo Play iniciado.', 'success');
  },
  pause: () => {
    set({ phase: 'paused', input: { ...initialInput } });
  },
  resume: () => {
    set({ phase: 'playing', input: { ...initialInput } });
  },
  stop: () => {
    set({ phase: 'edit', input: { ...initialInput } });
    useEditorStore.getState().addMessage('Modo Play encerrado.', 'neutral');
  },
  setInput: (changes) => set((state) => ({ input: { ...state.input, ...changes } })),
  syncHud: (position, onGround) => set({ hudPosition: [...position], hudOnGround: onGround }),
}));
