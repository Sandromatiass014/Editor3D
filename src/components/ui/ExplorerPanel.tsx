import { ChevronDown, ChevronRight, Circle, CircleDashed, Box, Cylinder, Search, Sun, Triangle, X, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useEditorStore } from '../../stores/editorStore';
import { EditorObject, OBJECT_LABELS, ObjectType } from '../../types/editor';

const objectIcons: Record<ObjectType, LucideIcon> = { cube: Box, ramp: Triangle, sphere: Circle, cylinder: Cylinder, spawn: CircleDashed };

export const Explorer = ({ onClose }: { onClose?: () => void }): JSX.Element => {
  const [query, setQuery] = useState('');
  const objects = useEditorStore((state) => state.objects);
  const selectedId = useEditorStore((state) => state.selectedId);
  const selectObject = useEditorStore((state) => state.selectObject);
  const filtered = objects.filter((object) => object.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-10 items-center border-b hairline px-3"><span className="text-xs font-semibold text-slate-200">Explorer</span><span className="ml-auto text-[10px] text-slate-600">Workspace</span>{onClose && <button type="button" onClick={onClose} aria-label="Fechar Explorer" className="ml-2 flex h-6 w-6 items-center justify-center rounded text-slate-500 transition hover:bg-white/[.07] hover:text-white"><X size={14} /></button>}</div>
      <label className="relative m-2 block"><Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar objetos" className="h-9 w-full rounded-lg border border-white/[.08] bg-black/20 pl-8 pr-2 text-[11px] text-slate-200 outline-none placeholder:text-slate-600 focus:border-emerald-400/45" /></label>
      <div className="overflow-y-auto px-1.5 pb-2">
        <div className="flex items-center gap-1.5 px-2 py-1.5 text-[11px] font-medium text-slate-300"><ChevronDown size={13} className="text-slate-500" /><span className="text-sky-300">◉</span> Workspace</div>
        <div className="ml-4 border-l border-white/[.08] pl-1">
          {filtered.map((object) => <ExplorerRow key={object.id} object={object} selected={selectedId === object.id} onClick={() => selectObject(object.id)} />)}
          <div className="flex items-center gap-2 px-2 py-1.5 text-[11px] text-slate-500"><Sun size={14} className="text-amber-300/80" /> Lighting</div>
          <div className="flex items-center gap-2 px-2 py-1.5 text-[11px] text-slate-500"><CircleDashed size={14} className="text-sky-300/80" /> ReplicatedStorage</div>
        </div>
      </div>
    </div>
  );
};

const ExplorerRow = ({ object, selected, onClick }: { object: EditorObject; selected: boolean; onClick: () => void }): JSX.Element => {
  const Icon = objectIcons[object.type];
  return <button type="button" onClick={onClick} className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11px] transition ${selected ? 'bg-emerald-400/15 text-emerald-200 ring-1 ring-inset ring-emerald-400/60' : 'text-slate-400 hover:bg-white/[.05] hover:text-slate-200'}`}><ChevronRight size={11} className="text-slate-600" /><Icon size={14} className={object.type === 'spawn' ? 'text-emerald-300' : 'text-slate-300'} /> <span className="truncate">{object.name}</span></button>;
};

const VectorRow = ({ label, values }: { label: string; values: [number, number, number] }): JSX.Element => <div className="flex items-center justify-between gap-2 border-b border-white/[.05] px-3 py-2"><span className="text-[10px] text-slate-500">{label}</span><span className="font-mono text-[10px] text-slate-300">{values.map((value) => value.toFixed(1)).join('  ')}</span></div>;

export const Properties = ({ onClose }: { onClose?: () => void }): JSX.Element => {
  const selectedId = useEditorStore((state) => state.selectedId);
  const object = useEditorStore((state) => state.objects.find((item) => item.id === selectedId));
  const updateObject = useEditorStore((state) => state.updateObject);
  const toggleObjectProperty = useEditorStore((state) => state.toggleObjectProperty);
  if (!object) return <div className="flex flex-1 items-center justify-center px-5 text-center text-[11px] leading-5 text-slate-600">Selecione um objeto para editar suas propriedades.</div>;
  return <div className="flex flex-1 flex-col border-t border-white/[.08]"><div className="flex h-10 items-center gap-2 border-b hairline px-3"><span className="flex h-6 w-6 items-center justify-center rounded bg-sky-400/15 text-sky-300"><Box size={14} /></span><span className="truncate text-xs font-semibold text-slate-200">{OBJECT_LABELS[object.type]}</span>{onClose && <button type="button" onClick={onClose} aria-label="Fechar propriedades" className="ml-auto flex h-6 w-6 items-center justify-center rounded text-slate-500 transition hover:bg-white/[.07] hover:text-white"><X size={14} /></button>}</div><label className="flex items-center justify-between border-b border-white/[.05] px-3 py-2"><span className="text-[10px] text-slate-500">Nome</span><input value={object.name} onChange={(event) => updateObject(object.id, { name: event.target.value })} className="w-[120px] rounded border border-white/[.08] bg-black/20 px-2 py-1 text-right text-[10px] text-slate-200 outline-none focus:border-emerald-400/45" /></label><VectorRow label="Posição" values={object.position} /><VectorRow label="Rotação" values={object.rotation} /><VectorRow label="Escala" values={object.scale} /><label className="flex items-center justify-between border-b border-white/[.05] px-3 py-2"><span className="text-[10px] text-slate-500">Cor</span><input type="color" value={object.color} onChange={(event) => updateObject(object.id, { color: event.target.value })} className="h-5 w-8 cursor-pointer rounded border-0 bg-transparent" /></label><PropertyToggle label="Ancorado" value={object.anchored} onClick={() => toggleObjectProperty(object.id, 'anchored')} /><PropertyToggle label="Colisão" value={object.collidable} onClick={() => toggleObjectProperty(object.id, 'collidable')} /></div>;
};

const PropertyToggle = ({ label, value, onClick }: { label: string; value: boolean; onClick: () => void }): JSX.Element => <button type="button" onClick={onClick} className="flex items-center justify-between border-b border-white/[.05] px-3 py-2 text-left"><span className="text-[10px] text-slate-500">{label}</span><span className={`relative h-4 w-7 rounded-full transition ${value ? 'bg-emerald-400' : 'bg-slate-700'}`}><span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition ${value ? 'left-3.5' : 'left-0.5'}`} /></span></button>;

export const ExplorerPanel = (): JSX.Element => <aside className="panel-surface flex w-[248px] shrink-0 flex-col overflow-hidden rounded-xl"><Explorer /><Properties /></aside>;
