import { Box, Circle, CircleDashed, Cylinder, Search, Triangle, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { useEditorStore } from '../../stores/editorStore';
import { OBJECT_LABELS, ObjectType } from '../../types/editor';

const items: { type: ObjectType; icon: LucideIcon; hint: string }[] = [
  { type: 'cube', icon: Box, hint: 'Forma básica' },
  { type: 'ramp', icon: Triangle, hint: 'Plano inclinado' },
  { type: 'sphere', icon: Circle, hint: 'Forma arredondada' },
  { type: 'cylinder', icon: Cylinder, hint: 'Forma cilíndrica' },
  { type: 'spawn', icon: CircleDashed, hint: 'Ponto inicial' },
];

export const ObjectPalette = (): JSX.Element => {
  const [query, setQuery] = useState('');
  const addObject = useEditorStore((state) => state.addObject);
  const filtered = items.filter(({ type }) => OBJECT_LABELS[type].toLowerCase().includes(query.toLowerCase()));

  return (
    <aside className="panel-surface flex w-[218px] shrink-0 flex-col overflow-hidden rounded-xl">
      <div className="flex h-10 items-center justify-between border-b hairline px-3">
        <span className="text-xs font-semibold text-slate-200">Objetos</span>
        <span className="rounded bg-white/[.05] px-1.5 py-0.5 text-[10px] text-slate-500">{items.length}</span>
      </div>
      <label className="relative m-2 block">
        <Search size={14} className="absolute left-2.5 top-2.5 text-slate-500" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Pesquisar objetos" className="h-9 w-full rounded-lg border border-white/[.08] bg-black/20 pl-8 pr-2 text-[11px] text-slate-200 outline-none placeholder:text-slate-600 focus:border-emerald-400/45" />
      </label>
      <div className="flex-1 overflow-y-auto px-1.5 pb-2">
        {filtered.map(({ type, icon: Icon, hint }) => (
          <button key={type} type="button" onClick={() => addObject(type)} className="group flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition hover:bg-emerald-400/10">
            <span className={`flex h-7 w-7 items-center justify-center rounded-md ${type === 'spawn' ? 'bg-emerald-400/15 text-emerald-300' : 'bg-slate-500/15 text-slate-300'}`}><Icon size={16} strokeWidth={1.8} /></span>
            <span className="min-w-0"><span className="block truncate text-xs text-slate-300 group-hover:text-emerald-300">{OBJECT_LABELS[type]}</span><span className="block truncate text-[10px] text-slate-600">{hint}</span></span>
            <span className="ml-auto text-sm text-slate-600 opacity-0 transition group-hover:opacity-100">+</span>
          </button>
        ))}
        {filtered.length === 0 && <p className="px-2.5 py-4 text-center text-[11px] text-slate-600">Nenhum objeto encontrado.</p>}
      </div>
    </aside>
  );
};
