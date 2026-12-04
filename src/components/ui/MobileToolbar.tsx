import { Box, MoreHorizontal, MousePointer2, Rotate3D, Scaling } from 'lucide-react';
import { useEditorStore } from '../../stores/editorStore';
import { ToolMode } from '../../types/editor';

const actions: { label: string; mode: ToolMode; icon: typeof MousePointer2 }[] = [
  { label: 'Selecionar', mode: 'select', icon: MousePointer2 },
  { label: 'Mover', mode: 'translate', icon: Box },
  { label: 'Escalar', mode: 'scale', icon: Scaling },
  { label: 'Girar', mode: 'rotate', icon: Rotate3D },
];

export const MobileToolbar = ({ onMore }: { onMore: () => void }): JSX.Element => {
  const activeTool = useEditorStore((state) => state.activeTool);
  const setTool = useEditorStore((state) => state.setTool);
  return <nav className="absolute bottom-0 left-0 right-0 z-20 flex h-[74px] items-center justify-around border-t border-white/[.1] bg-[#0c131e]/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">{actions.map(({ label, mode, icon: Icon }) => <button key={mode} type="button" onClick={() => setTool(mode)} className={`flex min-w-[62px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-[10px] font-medium transition ${activeTool === mode ? 'bg-emerald-400/15 text-emerald-300' : 'text-slate-400'}`}><Icon size={20} /><span>{label}</span></button>)}<button type="button" onClick={onMore} className="flex min-w-[62px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-[10px] font-medium text-slate-400"><MoreHorizontal size={20} /><span>Mais</span></button></nav>;
};
