import { useRef, useState, type ChangeEvent } from 'react';
import { ChevronDown, Download, FilePlus2, FolderOpen, Import, Save } from 'lucide-react';

interface FileMenuProps {
  onNew: () => void;
  onSave: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export const FileMenu = ({ onNew, onSave, onExport, onImport }: FileMenuProps): JSX.Element => {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleImport = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    if (file) onImport(file);
    event.target.value = '';
    setOpen(false);
  };

  return <div className="relative">
    <button type="button" onClick={() => setOpen((value) => !value)} className={`flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition sm:px-3 ${open ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' : 'border-white/[.08] bg-white/[.025] text-slate-300 hover:bg-white/[.06]'}`}><span>Arquivo</span><ChevronDown size={13} /></button>
    {open && <div className="absolute left-0 top-11 z-40 w-52 rounded-xl border border-white/10 bg-[#111a28] p-1.5 shadow-2xl">
      <button type="button" onClick={() => { onNew(); setOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300"><FilePlus2 size={15} /> Novo projeto</button>
      <button type="button" onClick={() => inputRef.current?.click()} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300"><FolderOpen size={15} /> Abrir projeto</button>
      <div className="my-1 border-t border-white/[.08]" />
      <button type="button" onClick={() => { onSave(); setOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300"><Save size={15} /> Salvar agora</button>
      <button type="button" onClick={() => { onExport(); setOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300"><Download size={15} /> Exportar JSON</button>
      <button type="button" onClick={() => inputRef.current?.click()} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300"><Import size={15} /> Importar JSON</button>
    </div>}
    <input ref={inputRef} type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
  </div>;
};
