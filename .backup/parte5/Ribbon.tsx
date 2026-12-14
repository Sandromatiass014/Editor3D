import { useState, type ReactNode } from 'react';
import { AlignCenterHorizontal, Anchor, Box, Boxes, Circle, CircleDashed, Copy, Cylinder, Eraser, Grid2X2, LockKeyhole, Move, MousePointer2, Palette, Play, Rotate3D, Scaling, ShieldCheck, Square, Triangle, Ungroup, WandSparkles, type LucideIcon } from 'lucide-react';
import { useEditorStore } from '../../stores/editorStore';
import { OBJECT_LABELS, ObjectType, RibbonTab, ToolMode } from '../../types/editor';

const tabs: { label: RibbonTab; icon: LucideIcon }[] = [
  { label: 'Início', icon: WandSparkles },
  { label: 'Modelo', icon: Boxes },
  { label: 'Avatar', icon: CircleDashed },
  { label: 'Interface', icon: Grid2X2 },
  { label: 'Script', icon: Square },
  { label: 'Teste', icon: Play },
  { label: 'Plugins', icon: ShieldCheck },
  { label: 'Ver', icon: MousePointer2 },
];

const toolItems: { label: string; mode: ToolMode; icon: LucideIcon }[] = [
  { label: 'Selecionar', mode: 'select', icon: MousePointer2 },
  { label: 'Mover', mode: 'translate', icon: Move },
  { label: 'Escalar', mode: 'scale', icon: Scaling },
  { label: 'Girar', mode: 'rotate', icon: Rotate3D },
];

const objectTypes: { type: ObjectType; icon: LucideIcon }[] = [
  { type: 'cube', icon: Box },
  { type: 'ramp', icon: Triangle },
  { type: 'sphere', icon: Circle },
  { type: 'cylinder', icon: Cylinder },
  { type: 'spawn', icon: WandSparkles },
];

const RibbonButton = ({ label, icon: Icon, onClick, active = false, disabled = false }: { label: string; icon: LucideIcon; onClick?: () => void; active?: boolean; disabled?: boolean }): JSX.Element => (
  <button disabled={disabled} onClick={onClick} type="button" className={`group flex min-w-[62px] flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-medium transition sm:min-w-[72px] sm:px-3 ${active ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/50' : 'text-slate-300 hover:bg-white/[.06] hover:text-white'} ${disabled ? 'cursor-not-allowed opacity-40' : ''}`}>
    <Icon size={20} strokeWidth={1.7} className={active ? 'text-emerald-300' : 'text-slate-200'} />
    <span className="whitespace-nowrap">{label}</span>
  </button>
);

const Group = ({ label, children }: { label: string; children: ReactNode }): JSX.Element => (
  <div className="flex shrink-0 flex-col gap-1 border-r border-white/[.08] px-1.5 last:border-0 sm:px-2">
    <div className="flex items-center gap-0.5">{children}</div>
    <span className="text-center text-[9px] uppercase tracking-[.16em] text-slate-500">{label}</span>
  </div>
);

const AddObjectButton = (): JSX.Element => {
  const [open, setOpen] = useState(false);
  const addObject = useEditorStore((state) => state.addObject);
  return (
    <div className="relative">
      <RibbonButton label="Adicionar" icon={Box} onClick={() => setOpen((value) => !value)} />
      {open && (
        <div className="absolute left-0 top-[68px] z-30 w-48 rounded-xl border border-white/10 bg-[#111a28] p-1.5 shadow-2xl">
          <p className="px-2 pb-1.5 pt-1 text-[10px] uppercase tracking-[.16em] text-slate-500">Novo objeto</p>
          {objectTypes.map(({ type, icon: Icon }) => (
            <button key={type} type="button" onClick={() => { addObject(type); setOpen(false); }} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-xs text-slate-300 transition hover:bg-emerald-400/10 hover:text-emerald-300">
              <Icon size={15} /> {OBJECT_LABELS[type]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ColorButton = (): JSX.Element => {
  const selectedId = useEditorStore((state) => state.selectedId);
  const selected = useEditorStore((state) => state.objects.find((object) => object.id === selectedId));
  const updateObject = useEditorStore((state) => state.updateObject);
  const addMessage = useEditorStore((state) => state.addMessage);
  return (
    <label className={`relative flex min-w-[62px] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-medium transition sm:min-w-[72px] sm:px-3 ${selected ? 'text-slate-300 hover:bg-white/[.06] hover:text-white' : 'cursor-not-allowed text-slate-600'}`}>
      <Palette size={20} strokeWidth={1.7} />
      <span className="whitespace-nowrap">Alterar cor</span>
      <input disabled={!selected} type="color" value={selected?.color ?? '#3388e8'} onChange={(event) => { if (selected) { updateObject(selected.id, { color: event.target.value }); addMessage('Cor do objeto atualizada.', 'success'); } }} className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed" aria-label="Alterar cor do objeto" />
    </label>
  );
};

const FutureTools = ({ tab }: { tab: RibbonTab }): JSX.Element => (
  <div className="flex min-h-[84px] min-w-full items-center gap-4 px-4 sm:min-w-0">
    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300"><WandSparkles size={19} /></div>
    <div>
      <p className="text-sm font-medium text-slate-200">{tab} está em preparação</p>
      <p className="mt-1 max-w-[520px] text-xs leading-5 text-slate-500">Esta área já faz parte da organização do editor, mas os recursos serão liberados em uma próxima etapa.</p>
    </div>
  </div>
);

export const Ribbon = (): JSX.Element => {
  const activeTab = useEditorStore((state) => state.activeTab);
  const setTab = useEditorStore((state) => state.setTab);
  const activeTool = useEditorStore((state) => state.activeTool);
  const setTool = useEditorStore((state) => state.setTool);
  const selectedId = useEditorStore((state) => state.selectedId);
  const duplicateSelected = useEditorStore((state) => state.duplicateSelected);
  const deleteSelected = useEditorStore((state) => state.deleteSelected);
  const toggleObjectProperty = useEditorStore((state) => state.toggleObjectProperty);
  const selected = useEditorStore((state) => state.objects.find((object) => object.id === selectedId));

  return (
    <section className="shrink-0 border-b border-white/[.08] bg-[#0d141f]">
      <nav className="flex h-11 items-center gap-0.5 overflow-x-auto border-b border-white/[.06] px-2 sm:h-12 sm:justify-center sm:gap-1 sm:px-4">
        {tabs.map(({ label, icon: Icon }) => (
          <button key={label} type="button" onClick={() => setTab(label)} className={`flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[11px] font-medium transition sm:h-9 sm:px-4 ${activeTab === label ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/40' : 'text-slate-400 hover:bg-white/[.05] hover:text-slate-100'}`}>
            <Icon size={14} /> {label}
          </button>
        ))}
      </nav>
      {activeTab === 'Início' ? (
        <div className="flex min-h-[92px] items-stretch gap-0 overflow-x-auto px-2 py-1.5 sm:justify-center sm:px-4">
          <Group label="Ferramentas">{toolItems.map(({ label, mode, icon: Icon }) => <RibbonButton key={mode} label={label} icon={Icon} active={activeTool === mode} onClick={() => setTool(mode)} />)}</Group>
          <Group label="Cena"><AddObjectButton /><ColorButton /><RibbonButton label="Duplicar" icon={Copy} onClick={duplicateSelected} disabled={!selected} /><RibbonButton label="Excluir" icon={Eraser} onClick={deleteSelected} disabled={!selected} /></Group>
          <Group label="Física"><RibbonButton label="Ancorar" icon={Anchor} onClick={() => selected && toggleObjectProperty(selected.id, 'anchored')} disabled={!selected} active={selected?.anchored} /><RibbonButton label="Colisão" icon={ShieldCheck} onClick={() => selected && toggleObjectProperty(selected.id, 'collidable')} disabled={!selected} active={selected?.collidable} /></Group>
          <Group label="Modelo"><RibbonButton label="Agrupar" icon={Boxes} disabled /><RibbonButton label="Desagrupar" icon={Ungroup} disabled /><RibbonButton label="Alinhar" icon={AlignCenterHorizontal} disabled /><RibbonButton label="Pivot" icon={CircleDashed} disabled /><RibbonButton label="Bloquear" icon={LockKeyhole} disabled /></Group>
        </div>
      ) : <FutureTools tab={activeTab} />}
    </section>
  );
};
