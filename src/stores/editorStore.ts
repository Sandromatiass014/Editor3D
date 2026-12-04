import { create } from 'zustand';
import { createEditorObject, createStarterObjects, duplicateEditorObject } from '../lib/objectFactory';
import { useHistoryStore } from '../features/history/history.store';
import { EditorObject, MapDocument, ObjectType, OutputMessage, RibbonTab, ToolMode, Vector3Tuple } from '../types/editor';

interface EditorState {
  objects: EditorObject[];
  selectedId: string | null;
  activeTool: ToolMode;
  activeTab: RibbonTab;
  outputOpen: boolean;
  messages: OutputMessage[];
  projectId: string;
  projectName: string;
  createdAt: string;
  updatedAt: string;
  lastSavedAt: string | null;
  hasUnsavedChanges: boolean;
  storageError: string | null;
  isHydrated: boolean;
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
  setProjectName: (name: string) => void;
  newProject: () => void;
  loadDocument: (document: MapDocument) => void;
  restoreSnapshot: (snapshot: { objects: EditorObject[] }) => void;
  toDocument: () => MapDocument;
  markHydrated: (error: string | null) => void;
  markSaved: (savedAt: string) => void;
  markStorageError: (message: string) => void;
  addMessage: (message: string, tone?: OutputMessage['tone']) => void;
}

const initialObjects = createStarterObjects();
const initialCreatedAt = new Date().toISOString();
const initialProjectName = 'Meu Projeto';

const cloneObjects = (objects: EditorObject[]): EditorObject[] => objects.map((object) => ({
  ...object,
  position: [...object.position] as Vector3Tuple,
  rotation: [...object.rotation] as Vector3Tuple,
  scale: [...object.scale] as Vector3Tuple,
}));

const now = (): string => new Date().toISOString();
const displayTime = (): string => new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
const changedMeta = (): Pick<EditorState, 'updatedAt' | 'hasUnsavedChanges' | 'storageError'> => ({ updatedAt: now(), hasUnsavedChanges: true, storageError: null });
const snapshot = (objects: EditorObject[]) => ({ objects: cloneObjects(objects) });

export const useEditorStore = create<EditorState>((set, get) => ({
  objects: initialObjects,
  selectedId: null,
  activeTool: 'select',
  activeTab: 'Início',
  outputOpen: true,
  messages: [
    { id: 'welcome', time: displayTime(), message: 'Projeto carregado com sucesso.', tone: 'success' },
    { id: 'scene', time: displayTime(), message: 'Cena inicial pronta para edição.', tone: 'neutral' },
  ],
  projectId: crypto.randomUUID(),
  projectName: initialProjectName,
  createdAt: initialCreatedAt,
  updatedAt: initialCreatedAt,
  lastSavedAt: null,
  hasUnsavedChanges: true,
  storageError: null,
  isHydrated: false,
  addObject: (type) => {
    const object = createEditorObject(type);
    const nextObjects = [...get().objects, object];
    set((state) => ({ objects: nextObjects, selectedId: object.id, ...changedMeta() }));
    useHistoryStore.getState().record(snapshot(nextObjects));
    get().addMessage(`${object.name} adicionado à cena.`, 'success');
  },
  duplicateSelected: () => {
    const selected = get().objects.find((object) => object.id === get().selectedId);
    if (!selected) return;
    const copy = duplicateEditorObject(selected);
    const nextObjects = [...get().objects, copy];
    set((state) => ({ objects: nextObjects, selectedId: copy.id, ...changedMeta() }));
    useHistoryStore.getState().record(snapshot(nextObjects));
    get().addMessage(`${selected.name} duplicado.`, 'success');
  },
  deleteSelected: () => {
    const selected = get().objects.find((object) => object.id === get().selectedId);
    if (!selected) return;
    const nextObjects = get().objects.filter((object) => object.id !== selected.id);
    set((state) => ({ objects: nextObjects, selectedId: null, ...changedMeta() }));
    useHistoryStore.getState().record(snapshot(nextObjects));
    get().addMessage(`${selected.name} excluído.`, 'warning');
  },
  selectObject: (id) => set({ selectedId: id }),
  setTool: (tool) => set({ activeTool: tool }),
  setTab: (tab) => set({ activeTab: tab }),
  toggleOutput: () => set((state) => ({ outputOpen: !state.outputOpen })),
  updateObject: (id, changes) => {
    const current = get().objects.find((object) => object.id === id);
    if (!current) return;
    const nextObjects = get().objects.map((object) => object.id === id ? { ...object, ...changes } : object);
    if (JSON.stringify(current) === JSON.stringify(nextObjects.find((object) => object.id === id))) return;
    set((state) => ({ objects: nextObjects, ...changedMeta() }));
    useHistoryStore.getState().record(snapshot(nextObjects));
  },
  updateTransform: (id, position, rotation, scale) => {
    const current = get().objects.find((object) => object.id === id);
    if (!current) return;
    if (JSON.stringify(current.position) === JSON.stringify(position) && JSON.stringify(current.rotation) === JSON.stringify(rotation) && JSON.stringify(current.scale) === JSON.stringify(scale)) return;
    const nextObjects = get().objects.map((object) => object.id === id ? { ...object, position, rotation, scale } : object);
    set((state) => ({ objects: nextObjects, ...changedMeta() }));
    useHistoryStore.getState().record(snapshot(nextObjects));
  },
  toggleObjectProperty: (id, property) => {
    const object = get().objects.find((item) => item.id === id);
    if (!object) return;
    const value = !object[property];
    get().updateObject(id, { [property]: value });
    get().addMessage(`${property === 'anchored' ? 'Ancoragem' : 'Colisão'} ${value ? 'ativada' : 'desativada'}.`, 'neutral');
  },
  setProjectName: (name) => {
    const nextName = name.slice(0, 120);
    if (nextName === get().projectName) return;
    set({ projectName: nextName, ...changedMeta() });
  },
  newProject: () => {
    const objects = createStarterObjects();
    const createdAt = now();
    const projectId = crypto.randomUUID();
    set({ objects, selectedId: null, projectId, projectName: 'Meu Projeto', createdAt, ...changedMeta() });
    useHistoryStore.getState().reset(snapshot(objects));
    get().addMessage('Novo projeto criado.', 'success');
  },
  loadDocument: (document) => {
    const objects = cloneObjects(document.objects);
    set({ objects, selectedId: null, projectId: document.id, projectName: document.name, createdAt: document.createdAt, updatedAt: document.updatedAt, lastSavedAt: document.updatedAt, hasUnsavedChanges: false, storageError: null, isHydrated: true });
  },
  restoreSnapshot: (next) => {
    const objects = cloneObjects(next.objects);
    set((state) => ({ objects, selectedId: null, ...changedMeta(), isHydrated: state.isHydrated }));
  },
  toDocument: () => {
    const state = get();
    return { schemaVersion: 1, id: state.projectId, name: state.projectName.trim() || 'Meu Projeto', createdAt: state.createdAt, updatedAt: state.updatedAt, objects: cloneObjects(state.objects) };
  },
  markHydrated: (error) => {
    set({ isHydrated: true, storageError: error });
    if (error) get().addMessage(error, 'warning');
  },
  markSaved: (savedAt) => set({ lastSavedAt: savedAt, hasUnsavedChanges: false, storageError: null }),
  markStorageError: (message) => {
    set({ storageError: message, hasUnsavedChanges: true });
    get().addMessage(message, 'warning');
  },
  addMessage: (message, tone = 'neutral') => set((state) => ({
    messages: [...state.messages.slice(-4), { id: crypto.randomUUID(), time: displayTime(), message, tone }],
  })),
}));

useHistoryStore.getState().initialize(snapshot(initialObjects));
