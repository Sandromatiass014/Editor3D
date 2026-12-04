import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeDocument } from '../../../test/mapDocument';
import { downloadMapDocument } from './fileService';

describe('fileService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('cria download JSON com nome sanitizado e libera o Object URL', () => {
    const createObjectURL = vi.fn(() => 'blob:test');
    const revokeObjectURL = vi.fn();
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    const append = vi.spyOn(document.body, 'appendChild');

    downloadMapDocument(makeDocument());

    const anchor = append.mock.calls[0][0] as HTMLAnchorElement;
    expect(anchor.download).toBe('Projeto-com-acentuação.json');
    expect(anchor.type).toBe('');
    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
    vi.runAllTimers();
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test');

    click.mockRestore();
    append.mockRestore();
    vi.unstubAllGlobals();
  });
});
