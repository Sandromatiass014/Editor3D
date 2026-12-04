import { beforeEach, describe, expect, it } from 'vitest';
import { makeObject } from '../../test/mapDocument';
import { HistorySnapshot } from './history.types';
import { MAX_HISTORY_ENTRIES, useHistoryStore } from './history.store';

const snapshot = (count: number): HistorySnapshot => ({ objects: Array.from({ length: count }, (_, index) => makeObject(`object-${index}`)) });

describe('history.store', () => {
  beforeEach(() => useHistoryStore.getState().reset(snapshot(1)));

  it('desfaz e refaz uma operação', () => {
    useHistoryStore.getState().record(snapshot(2));
    expect(useHistoryStore.getState().past).toHaveLength(1);
    expect(useHistoryStore.getState().undo()?.objects).toHaveLength(1);
    expect(useHistoryStore.getState().redo()?.objects).toHaveLength(2);
  });

  it('mantém transformação completa como uma operação', () => {
    useHistoryStore.getState().record(snapshot(1));
    useHistoryStore.getState().record(snapshot(1));
    expect(useHistoryStore.getState().past).toHaveLength(0);
    useHistoryStore.getState().record(snapshot(2));
    expect(useHistoryStore.getState().past).toHaveLength(1);
  });

  it('limita o histórico a 50 operações', () => {
    for (let count = 2; count <= MAX_HISTORY_ENTRIES + 2; count += 1) useHistoryStore.getState().record(snapshot(count));
    expect(useHistoryStore.getState().past).toHaveLength(MAX_HISTORY_ENTRIES);
  });

  it('limpa o redo ao criar uma nova operação depois de desfazer', () => {
    useHistoryStore.getState().record(snapshot(2));
    useHistoryStore.getState().undo();
    expect(useHistoryStore.getState().future).toHaveLength(1);
    useHistoryStore.getState().record(snapshot(3));
    expect(useHistoryStore.getState().future).toHaveLength(0);
  });
});
