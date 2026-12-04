import { beforeEach, describe, expect, it } from 'vitest';
import { redoEditor, undoEditor } from './history/history.actions';
import { useHistoryStore } from './history/history.store';
import { makeDocument } from '../test/mapDocument';
import { readStoredDocument, writeStoredDocument } from './persistence/services/storageService';
import { validateMapDocument } from './persistence/services/documentService';
import { useEditorStore } from '../stores/editorStore';

const resetEditor = (): void => {
  useEditorStore.getState().newProject();
  useEditorStore.getState().markHydrated(null);
  useHistoryStore.getState().reset({ objects: useEditorStore.getState().objects.map((object) => ({ ...object, position: [...object.position] as [number, number, number], rotation: [...object.rotation] as [number, number, number], scale: [...object.scale] as [number, number, number] })) });
};

describe('fluxo integrado do editor', () => {
  beforeEach(() => {
    localStorage.clear();
    resetEditor();
  });

  it('mantém os cinco tipos e suas propriedades ao salvar e recuperar', () => {
    const editor = useEditorStore.getState();
    const ids = editor.objects.map((object) => object.id);
    editor.objects.forEach((object, index) => editor.updateObject(object.id, { color: '#abcdef', name: `Objeto ${index} com acento` }));
    editor.updateTransform(ids[0], [4, 5, 6], [0.2, 0.3, 0.4], [2, 2, 2]);
    const document = useEditorStore.getState().toDocument();
    writeStoredDocument(document);
    const recovered = readStoredDocument().document;
    expect(recovered).toEqual(document);
    expect(validateMapDocument(recovered).error).toBeNull();
    expect(recovered?.objects.map((object) => object.type)).toEqual(['spawn', 'cube', 'ramp', 'sphere', 'cylinder']);
  });

  it('desfaz e refaz uma alteração de cor sem perder os demais objetos', () => {
    const object = useEditorStore.getState().objects[0];
    useEditorStore.getState().updateObject(object.id, { color: '#ffffff' });
    expect(useEditorStore.getState().objects[0].color).toBe('#ffffff');
    expect(undoEditor()).toBe(true);
    expect(useEditorStore.getState().objects[0].color).toBe(object.color);
    expect(redoEditor()).toBe(true);
    expect(useEditorStore.getState().objects[0].color).toBe('#ffffff');
    expect(useEditorStore.getState().objects).toHaveLength(5);
  });

  it('desfaz e refaz criação, exclusão e transformação', () => {
    const editor = useEditorStore.getState();
    const initialCount = editor.objects.length;
    editor.addObject('cube');
    expect(useEditorStore.getState().objects).toHaveLength(initialCount + 1);
    expect(undoEditor()).toBe(true);
    expect(useEditorStore.getState().objects).toHaveLength(initialCount);
    expect(redoEditor()).toBe(true);
    expect(useEditorStore.getState().objects).toHaveLength(initialCount + 1);

    const createdObjects = useEditorStore.getState().objects;
    const created = createdObjects[createdObjects.length - 1];
    if (!created) throw new Error('Objeto de teste não foi criado.');
    editor.selectObject(created.id);
    editor.deleteSelected();
    expect(useEditorStore.getState().objects).toHaveLength(initialCount);
    expect(undoEditor()).toBe(true);
    expect(useEditorStore.getState().objects).toHaveLength(initialCount + 1);
    expect(redoEditor()).toBe(true);
    expect(useEditorStore.getState().objects).toHaveLength(initialCount);

    const target = useEditorStore.getState().objects[0];
    editor.updateTransform(target.id, [7, 8, 9], [0.4, 0.5, 0.6], [3, 3, 3]);
    expect(useEditorStore.getState().objects[0].position).toEqual([7, 8, 9]);
    expect(undoEditor()).toBe(true);
    expect(useEditorStore.getState().objects[0].position).toEqual(target.position);
  });

  it('não altera o mapa atual quando um documento inválido é validado', () => {
    const before = useEditorStore.getState().toDocument();
    const invalid = validateMapDocument({ ...makeDocument(), objects: [{ ...makeDocument().objects[0], id: 'same' }, { ...makeDocument().objects[0], id: 'same' }] });
    expect(invalid.document).toBeNull();
    expect(useEditorStore.getState().toDocument()).toEqual(before);
  });
});
