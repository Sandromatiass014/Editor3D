import { describe, expect, it } from 'vitest';
import { makeDocument, makeObject } from '../../../test/mapDocument';
import { parseMapDocument, validateMapDocument } from './documentService';

const allTypes = ['cube', 'ramp', 'sphere', 'cylinder', 'spawn'] as const;

describe('documentService', () => {
  it('valida e preserva os cinco tipos e suas propriedades', () => {
    const objects = allTypes.map((type, index) => ({ ...makeObject(`object-${index}`, type), position: [index, index + 1, index + 2] as [number, number, number] }));
    const result = validateMapDocument(makeDocument(objects));
    expect(result.error).toBeNull();
    expect(result.document?.objects).toEqual(objects);
    expect(result.document?.name).toBe('Projeto com acentuação');
  });

  it('remove propriedades inesperadas antes de entregar o documento', () => {
    const source = { ...makeDocument(), unexpected: '<script>alert(1)</script>', objects: [{ ...makeObject('object-1'), extra: { unsafe: true } }] };
    const result = validateMapDocument(source);
    expect(result.error).toBeNull();
    expect(result.document).not.toHaveProperty('unexpected');
    expect(result.document?.objects[0]).not.toHaveProperty('extra');
  });

  it('rejeita JSON inválido, versão inválida e dados ausentes', () => {
    expect(parseMapDocument('{not-json').error).toBe('O arquivo não contém JSON válido.');
    expect(validateMapDocument({}).error).toBe('A versão deste projeto não é compatível.');
    expect(validateMapDocument({ ...makeDocument(), objects: undefined }).error).toBe('A lista de objetos do projeto é inválida.');
  });

  it('rejeita IDs duplicados e tipos desconhecidos', () => {
    expect(validateMapDocument(makeDocument([makeObject('same'), makeObject('same')])).error).toContain('ID inválido ou duplicado');
    expect(validateMapDocument(makeDocument([{ ...makeObject('object-1'), type: 'mesh' as never }])).error).toContain('tipo');
  });

  it('rejeita NaN, Infinity e datas inválidas', () => {
    expect(validateMapDocument(makeDocument([{ ...makeObject('object-1'), position: [Number.NaN, 0, 0] }])).error).toContain('transformações');
    expect(validateMapDocument(makeDocument([{ ...makeObject('object-1'), scale: [Number.POSITIVE_INFINITY, 1, 1] }])).error).toContain('transformações');
    expect(validateMapDocument({ ...makeDocument(), updatedAt: 'not-a-date' }).error).toContain('datas');
  });

  it('rejeita conteúdo acima de 5 MB', () => {
    const result = parseMapDocument('x'.repeat(5 * 1024 * 1024 + 1));
    expect(result.document).toBeNull();
    expect(result.error).toBe('O arquivo excede o limite de 5 MB.');
  });
});
