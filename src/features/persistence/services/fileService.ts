import { MapDocument } from '../../../types/editor';

export const downloadMapDocument = (document: MapDocument): void => {
  const content = JSON.stringify(document, null, 2);
  const blob = new Blob([content], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement('a');
  anchor.href = url;
  anchor.download = `${document.name.trim().replace(/[^a-zA-Z0-9À-ÿ]+/g, '-').replace(/^-|-$/g, '') || 'meu-projeto'}.json`;
  window.document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
};
