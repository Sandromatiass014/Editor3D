import { Box, Check, ChevronDown, CloudOff, Github, Play, Redo2, Save, Settings2, Undo2 } from 'lucide-react';
import { FileMenu } from '../../features/persistence/components/FileMenu';
import { undoEditor, redoEditor } from '../../features/history/history.actions';
import { useHistoryStore } from '../../features/history/history.store';
import { useEditorStore } from '../../stores/editorStore';

interface TopBarProps {
  onNew: () => void;
  onSave: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export const TopBar = ({ onNew, onSave, onExport, onImport }: TopBarProps): JSX.Element => {
  const projectName = useEditorStore((state) => state.projectName);
  const setProjectName = useEditorStore((state) => state.setProjectName);
  const hasUnsavedChanges = useEditorStore((state) => state.hasUnsavedChanges);
  const storageError = useEditorStore((state) => state.storageError);
  const isHydrated = useEditorStore((state) => state.isHydrated);
  const canUndo = useHistoryStore((state) => state.past.length > 0);
  const canRedo = useHistoryStore((state) => state.future.length > 0);
  const saveLabel = !isHydrated ? 'Preparando' : storageError ? 'Erro ao salvar' : hasUnsavedChanges ? 'Não salvo' : 'Salvo';

  return <header className="flex h-[62px] shrink-0 items-center gap-2 border-b border-white/[.08] bg-[#080d15] px-3 sm:gap-3 sm:px-5">
    <div className="flex min-w-[112px] items-center gap-3 sm:min-w-[170px]">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(49,231,123,.14)]"><Box size={23} strokeWidth={1.8} /></div>
      <div className="hidden sm:block"><p className="text-[17px] font-semibold tracking-tight text-white">Editor3D</p><p className="text-[10px] uppercase tracking-[.22em] text-emerald-300/75">Studio</p></div>
    </div>

    <FileMenu onNew={onNew} onSave={onSave} onExport={onExport} onImport={onImport} />
    <div className="flex h-9 min-w-0 max-w-[230px] flex-1 items-center rounded-lg border border-white/[.08] bg-white/[.025] px-2.5 sm:flex-none sm:px-3"><input value={projectName} onChange={(event) => setProjectName(event.target.value)} aria-label="Nome do projeto" className="min-w-0 flex-1 bg-transparent text-xs font-medium text-slate-200 outline-none placeholder:text-slate-600" placeholder="Nome do projeto" /><ChevronDown size={14} className="ml-2 shrink-0 text-slate-500" /></div>
    <div className={`hidden items-center gap-1.5 text-[10px] sm:flex ${storageError ? 'text-amber-300' : hasUnsavedChanges ? 'text-slate-400' : 'text-emerald-300'}`}>{storageError ? <CloudOff size={13} /> : <Check size={13} />}{saveLabel}</div>

    <div className="ml-auto flex items-center gap-1.5">
      <button disabled={!canUndo} title="Desfazer (Ctrl + Z)" aria-label="Desfazer" onClick={undoEditor} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[.08] text-slate-400 transition hover:bg-white/[.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-30" type="button"><Undo2 size={16} /></button>
      <button disabled={!canRedo} title="Refazer (Ctrl + Y)" aria-label="Refazer" onClick={redoEditor} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[.08] text-slate-400 transition hover:bg-white/[.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-30" type="button"><Redo2 size={16} /></button>
      <button onClick={onSave} title="Salvar projeto" className="hidden h-9 items-center gap-2 rounded-lg border border-white/[.08] bg-white/[.025] px-3 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[.06] sm:flex" type="button"><Save size={15} /><span>Salvar</span></button>
      <button disabled aria-label="GitHub será disponibilizado em uma próxima etapa" title="GitHub será disponibilizado em uma próxima etapa" className="hidden h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[.08] text-slate-600 opacity-60 sm:flex" type="button"><Github size={16} /></button>
      <button disabled aria-label="Configurações serão disponibilizadas em uma próxima etapa" title="Configurações serão disponibilizadas em uma próxima etapa" className="hidden h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[.08] text-slate-600 opacity-60 sm:flex" type="button"><Settings2 size={16} /></button>
      <button disabled title="Modo Play será disponibilizado em uma próxima etapa" className="flex h-9 w-10 items-center justify-center rounded-lg bg-emerald-400 text-[#06130c] shadow-[0_0_18px_rgba(49,231,123,.22)] opacity-70 transition hover:opacity-90 disabled:cursor-not-allowed sm:w-auto sm:gap-2 sm:px-3" type="button"><Play size={16} fill="currentColor" /><span className="hidden text-xs font-semibold sm:inline">Play em breve</span></button>
    </div>
  </header>;
};
