import { useEffect, type ReactNode } from 'react';

export const Drawer = ({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }): JSX.Element | null => {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
    <button type="button" aria-label={`Fechar ${title}`} onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-black/50" />
    <aside className="panel-surface absolute bottom-0 left-0 top-0 flex w-[288px] max-w-[85vw] flex-col rounded-none rounded-r-xl">{children}</aside>
  </div>;
};
