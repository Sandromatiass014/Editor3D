import { ChevronDown, CircleCheck, Terminal, X } from 'lucide-react';
import { useEditorStore } from '../../stores/editorStore';

export const OutputPanel = (): JSX.Element => {
  const outputOpen = useEditorStore((state) => state.outputOpen);
  const toggleOutput = useEditorStore((state) => state.toggleOutput);
  const messages = useEditorStore((state) => state.messages);
  return <section className={`panel-surface absolute bottom-2 left-2 right-2 z-10 overflow-hidden rounded-xl transition-[height] sm:left-3 sm:right-3 ${outputOpen ? 'h-[118px]' : 'h-10'}`}><div className="flex h-10 items-center gap-2 border-b hairline px-3"><Terminal size={15} className="text-slate-400" /><span className="text-xs font-semibold text-slate-200">Output</span><span className="rounded-md bg-white/[.06] px-1.5 py-0.5 text-[10px] text-slate-500">Tudo</span><button type="button" onClick={toggleOutput} aria-label={outputOpen ? 'Recolher output' : 'Expandir output'} className="ml-auto flex h-6 w-6 items-center justify-center rounded text-slate-500 transition hover:bg-white/[.07] hover:text-white">{outputOpen ? <X size={14} /> : <ChevronDown size={14} />}</button></div>{outputOpen && <div className="space-y-1 overflow-y-auto px-3 py-2">{messages.map((message) => <div key={message.id} className="flex gap-2 font-mono text-[10px] leading-4"><span className="text-slate-600">{message.time}</span><span className={message.tone === 'success' ? 'text-emerald-300' : message.tone === 'warning' ? 'text-amber-300' : 'text-slate-300'}>{message.tone === 'success' && <CircleCheck size={11} className="mr-1 inline" />}{message.message}</span></div>)}</div>}</section>;
};
