import { create } from 'zustand';
import { createEditorObject, createStarterObjects, duplicateEditorObject } from '../lib/objectFactory';
import { EditorObject, OutputMessage, RibbonTab, ToolMode, Vector3Tuple, ObjectType } from '../types/editor';

interface EditorState {
  objects: EditorObject[];
  selectedId: string | null;
  activeTool: ToolMode;
  activeTab: RibbonTab;
  outputOpen: boolean;
  messages: OutputMessage[];
  addObject: (type: ObjectType) => void;
  duplicateSelected: () => void;
  deleteSelected: () => void;
  selectObject: (id: string | null) => void;
  setTool: (tool: ToolMode) => void;
  setTab: (tab: RibbonTab) => void;
  toggleOutput: () => void;
  updateObject: (id: string, changes: Partial<EditorObject>) => void;
  updateTransform: (id: string, position: Vector3Tuple, rotation: Vector3Tuple, scale: Vector3Tuple) => void;
  toggleObjectProperty: (id: string, property: 'anchored' | 'collidable') => void;
  addMessage: (message: string, tone?: OutputMessage['tone']) => void;
}

const now = (): string => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());

export const useEditorStore = create<EditorState>((set, get) => ({
  objects: createStarterObjects(),
  selectedId: null,
  activeTool: 'select',
  activeTab: 'Início',
  outputOpen: true,
  messages: [
    { id: 'welcome', time: now(), message: 'Projeto carregado com sucesso.', tone: 'success' },
    { id: 'scene', time: now(), message: 'Cena inicial pronta para edição.', tone: 'neutral' },
  ],
  addObject: (type) => {
    const object = createEditorObject(type);
    set((state) => ({ objects: [...state.objects, object], selectedId: object.id }));
    get().addMessage(`${object.name} adicionado à cena.`, 'success');
  },
  duplicateSelected: () => {
    const selected = get().objects.find((object) => object.id === get().selectedId);
    if (!selected) return;
    const copy = duplicateEditorObject(selected);
    set((state) => ({ objects: [...state.objects, copy], selectedId: copy.id }));
    get().addMessage(`${selected.name} duplicado.`, 'success');
  },
  deleteSelected: () => {
    const selected = get().objects.find((object) => object.id === get().selectedId);
    if (!selected) return;
    set((state) => ({ objects: state.objects.filter((object) => object.id !== selected.id), selectedId: null }));
    get().addMessage(`${selected.name} excluído.`, 'warning');
  },
  selectObject: (id) => set({ selectedId: id }),
  setTool: (tool) => set({ activeTool: tool }),
  setTab: (tab) => set({ activeTab: tab }),
  toggleOutput: () => set((state) => ({ outputOpen: !state.outputOpen })),
  updateObject: (id, changes) => set((state) => ({
    objects: state.objects.map((object) => object.id === id ? { ...object, ...changes } : object),
  })),
  updateTransform: (id, position, rotation, scale) => set((state) => ({
    objects: state.objects.map((object) => object.id === id ? { ...object, position, rotation, scale } : object),
  })),
  toggleObjectProperty: (id, property) => {
    const object = get().objects.find((item) => item.id === id);
    if (!object) return;
    const value = !object[property];
    get().updateObject(id, { [property]: value });
    get().addMessage(`${property === 'anchored' ? 'Ancoragem' : 'Colisão'} ${value ? 'ativada' : 'desativada'}.`, 'neutral');
  },
  addMessage: (message, tone = 'neutral') => set((state) => ({
    messages: [...state.messages.slice(-4), { id: crypto.randomUUID(), time: now(), message, tone }],
  })),
}));
