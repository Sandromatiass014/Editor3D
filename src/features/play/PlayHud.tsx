import { Pause, Play, RotateCcw, Square } from 'lucide-react';
import { usePlayStore } from './play.store';

const buttonClass = 'pointer-events-auto flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-[#101b2a]/90 px-3 text-xs font-medium text-slate-200 backdrop-blur transition hover:bg-white/[.08] active:bg-white/[.12]';

export const PlayHud = (): JSX.Element | null => {
  const phase = usePlayStore((state) => state.phase);
  const hudPosition = usePlayStore((state) => state.hudPosition);
  const pause = usePlayStore((state) => state.pause);
  const resume = usePlayStore((state) => state.resume);
  const stop = usePlayStore((state) => state.stop);

  if (phase === 'edit') return null;
  const paused = phase === 'paused';

  return (
    <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-start justify-between gap-2 sm:inset-x-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-[#101b2a]/90 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[.14em] text-emerald-300 shadow-lg backdrop-blur">
        {paused ? 'Pausado' : 'Modo Play'}
      </div>
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        {paused ? (
          <button type="button" onClick={resume} className={buttonClass}><Play size={14} /> Continuar</button>
        ) : (
          <button type="button" onClick={pause} className={buttonClass}><Pause size={14} /> Pausar</button>
        )}
        <button
          type="button"
          onClick={() => {
            const store = usePlayStore.getState();
            store.stop();
            store.start();
          }}
          className={buttonClass}
        >
          <RotateCcw size={14} /> Reiniciar
        </button>
        <button type="button" onClick={stop} className={buttonClass}><Square size={14} /> Parar</button>
      </div>
      <div className="pointer-events-none absolute inset-x-3 bottom-1 text-center text-[10px] font-mono text-emerald-200/80 sm:inset-x-4">
        X {hudPosition[0].toFixed(1)} &nbsp; Y {hudPosition[1].toFixed(1)} &nbsp; Z {hudPosition[2].toFixed(1)}
      </div>
    </div>
  );
};
