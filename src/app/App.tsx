import { Activity, ChevronDown, Crosshair, Eye, FolderTree, Layers3, MousePointer2, Plus, SlidersHorizontal, Smartphone } from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Drawer } from '../components/ui/Drawer';
import { Explorer, ExplorerPanel, Properties } from '../components/ui/ExplorerPanel';
import { MobileToolbar } from '../components/ui/MobileToolbar';
import { ObjectPalette } from '../components/ui/ObjectPalette';
import { OutputPanel } from '../components/ui/OutputPanel';
import { Ribbon } from '../components/layout/Ribbon';
import { TopBar } from '../components/layout/TopBar';
import { useHistoryShortcuts } from '../features/history/hooks/useHistoryShortcuts';
import { useDocumentPersistence } from '../features/persistence/hooks/useDocumentPersistence';
import { useEditorStore } from '../stores/editorStore';
import { usePlayStore } from '../features/play/play.store';
import { PlayHud } from '../features/play/PlayHud';
import { JumpButton, Joystick } from '../features/play/PlayControls';
import { usePlayKeyboard } from '../features/play/usePlayKeyboard';
import { PlaySimulation } from '../features/play/PlaySimulation';

const EditorCanvas = lazy(async () => {
  const module = await import('../engine/three/EditorCanvas');
  return { default: module.EditorCanvas };
});

export default function App(): JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [panel, setPanel] = useState<'explorer' | 'properties' | null>(null);
  const closePanel = (): void => setPanel(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);
  const objects = useEditorStore((state) => state.objects);
  const addObject = useEditorStore((state) => state.addObject);
  const newProject = useEditorStore((state) => state.newProject);
  const { saveNow, exportProject, importProject } = useDocumentPersistence();
  useHistoryShortcuts();
  usePlayKeyboard();
  const playPhase = usePlayStore((state) => state.phase);
  const startPlay = usePlayStore((state) => state.start);
  const stopPlay = usePlayStore((state) => state.stop);
  const isPlaying = playPhase !== 'edit';

  const handleNewProject = (): void => {
    const state = useEditorStore.getState();
    if (state.hasUnsavedChanges && !window.confirm('Criar um novo projeto substituirá a cena atual. Deseja continuar?')) return;
    newProject();
    saveNow();
  };

  return <main className="flex h-full min-h-0 flex-col bg-[#080d15] text-slate-100">
    <TopBar onNew={handleNewProject} onSave={saveNow} onExport={exportProject} onImport={(file) => { void importProject(file); }} onPlay={startPlay} />
    {!isPlaying && <Ribbon />}
    <div className="relative flex min-h-0 flex-1 gap-2 p-2 sm:gap-3 sm:p-3">
      {!isPlaying && <div className="hidden lg:flex"><ObjectPalette /></div>}
      <section className="relative min-w-0 flex-1 overflow-hidden rounded-xl border border-white/[.1] bg-[#0b1423] shadow-[inset_0_1px_0_rgba(255,255,255,.03)]">
        <div className="pointer-events-none absolute inset-x-3 top-3 z-[2] flex items-center justify-between sm:inset-x-4 sm:top-4"><div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-white/[.1] bg-[#101b2a]/90 px-2.5 py-1.5 text-[10px] text-slate-300 shadow-lg backdrop-blur"><Eye size={13} className="text-slate-400" /> Perspectiva <ChevronDown size={12} className="text-slate-500" /></div><div className="hidden items-center gap-2 rounded-lg border border-white/[.1] bg-[#101b2a]/90 px-2.5 py-1.5 text-[10px] text-emerald-300 shadow-lg backdrop-blur sm:flex"><Activity size={13} /> 60 FPS <span className="text-slate-600">•</span> DPR 1.1</div><div className="flex items-center gap-1 xl:hidden"><button type="button" aria-label="Abrir Explorer" aria-expanded={panel === 'explorer'} onClick={() => setPanel((value) => (value === 'explorer' ? null : 'explorer'))} className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[10px] shadow-lg backdrop-blur transition ${panel === 'explorer' ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' : 'border-white/[.1] bg-[#101b2a]/90 text-slate-300 hover:text-white'}`}><FolderTree size={13} /> Explorer</button><button type="button" aria-label="Abrir propriedades" aria-expanded={panel === 'properties'} onClick={() => setPanel((value) => (value === 'properties' ? null : 'properties'))} className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-[10px] shadow-lg backdrop-blur transition ${panel === 'properties' ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300' : 'border-white/[.1] bg-[#101b2a]/90 text-slate-300 hover:text-white'}`}><SlidersHorizontal size={13} /> Propriedades</button></div></div>
        <Suspense fallback={<div className="flex h-full items-center justify-center bg-[#0b1423] text-xs text-slate-500">Carregando viewport 3D...</div>}><EditorCanvas isPlaying={isPlaying} playLayer={<><PlaySimulation /><PlayHud />{playPhase === 'playing' && <><Joystick /><JumpButton /></>}</>} /></Suspense>
        <OutputPanel />
        {!isPlaying && <div className="pointer-events-none absolute bottom-[132px] left-1/2 z-[2] hidden -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/20 bg-[#0c171d]/80 px-3 py-1.5 text-[10px] text-emerald-200 backdrop-blur md:flex"><Crosshair size={12} /> Toque em um objeto para selecionar</div>}
      </section>
      {!isPlaying && <div className="hidden xl:flex"><ExplorerPanel /></div>}
      <Drawer open={panel === 'explorer'} title="Explorer" onClose={closePanel}><Explorer onClose={closePanel} /></Drawer>
      <Drawer open={panel === 'properties'} title="Propriedades" onClose={closePanel}><Properties onClose={closePanel} /></Drawer>
      {!isPlaying && <MobileToolbar onMore={() => setMobileMenuOpen((value) => !value)} />}
      {mobileMenuOpen && <button type="button" aria-label="Fechar menu" onClick={() => setMobileMenuOpen(false)} className="fixed inset-0 z-40 cursor-default lg:hidden" />}
      {mobileMenuOpen && <div className="absolute bottom-[calc(74px+env(safe-area-inset-bottom))] right-2 z-50 w-56 rounded-xl border border-white/10 bg-[#111a28] p-2 shadow-2xl lg:hidden"><div className="mb-1 flex items-center justify-between px-2 py-1"><span className="text-[10px] uppercase tracking-[.15em] text-slate-500">Adicionar objeto</span><button type="button" onClick={() => setMobileMenuOpen(false)} className="text-slate-500"><Plus size={14} className="rotate-45" /></button></div>{(['cube', 'ramp', 'sphere', 'cylinder', 'spawn'] as const).map((type) => <button key={type} type="button" onClick={() => { addObject(type); setMobileMenuOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs text-slate-300 hover:bg-emerald-400/10 hover:text-emerald-300"><Layers3 size={14} /> {type === 'spawn' ? 'SpawnLocation' : type === 'cube' ? 'Cubo' : type === 'ramp' ? 'Rampa' : type === 'sphere' ? 'Esfera' : 'Cilindro'}</button>)}</div>}
    </div>
    <div className="hidden h-7 shrink-0 items-center justify-between border-t border-white/[.06] bg-[#090e16] px-4 text-[10px] text-slate-600 sm:flex"><span className="flex items-center gap-1.5"><MousePointer2 size={11} /> Editor pronto para criar</span><span className="flex items-center gap-1.5"><Smartphone size={11} /> Otimizado para toque</span><span>{objects.length} objetos na cena</span></div>
  </main>;
}
