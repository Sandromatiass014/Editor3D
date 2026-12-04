import { Box, ChevronDown, Github, Play, Save, Settings2 } from 'lucide-react';

export const TopBar = (): JSX.Element => (
  <header className="flex h-[62px] shrink-0 items-center gap-3 border-b border-white/[.08] bg-[#080d15] px-3 sm:px-5">
    <div className="flex min-w-[170px] items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/50 bg-emerald-400/10 text-emerald-300 shadow-[0_0_18px_rgba(49,231,123,.14)]">
        <Box size={23} strokeWidth={1.8} />
      </div>
      <div className="hidden sm:block">
        <p className="text-[17px] font-semibold tracking-tight text-white">Editor3D</p>
        <p className="text-[10px] uppercase tracking-[.22em] text-emerald-300/75">Studio</p>
      </div>
    </div>

    <div className="mx-auto flex h-9 min-w-0 max-w-[250px] flex-1 items-center justify-center rounded-lg border border-white/[.08] bg-white/[.025] px-3 sm:mx-0">
      <span className="truncate text-xs font-medium text-slate-200">Meu Projeto</span>
      <ChevronDown size={14} className="ml-2 shrink-0 text-slate-500" />
    </div>

    <div className="ml-auto flex items-center gap-1.5">
      <button disabled title="Salvar será disponibilizado em uma próxima etapa" className="hidden h-9 cursor-not-allowed items-center gap-2 rounded-lg border border-white/[.08] bg-white/[.025] px-3 text-xs font-medium text-slate-500 opacity-60 sm:flex" type="button">
        <Save size={15} />
        <span>Salvar</span>
      </button>
      <button disabled aria-label="GitHub será disponibilizado em uma próxima etapa" title="GitHub será disponibilizado em uma próxima etapa" className="hidden h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[.08] text-slate-600 opacity-60 sm:flex" type="button">
        <Github size={16} />
      </button>
      <button disabled aria-label="Configurações serão disponibilizadas em uma próxima etapa" title="Configurações serão disponibilizadas em uma próxima etapa" className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[.08] text-slate-600 opacity-60" type="button">
        <Settings2 size={16} />
      </button>
      <button disabled title="Modo Play será disponibilizado em uma próxima etapa" className="flex h-9 w-10 items-center justify-center rounded-lg bg-emerald-400 text-[#06130c] shadow-[0_0_18px_rgba(49,231,123,.22)] opacity-70 transition hover:opacity-90 disabled:cursor-not-allowed sm:w-auto sm:gap-2 sm:px-3" type="button">
        <Play size={16} fill="currentColor" />
        <span className="hidden text-xs font-semibold sm:inline">Play em breve</span>
      </button>
    </div>
  </header>
);
