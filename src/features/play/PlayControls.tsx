import { useRef, useState } from 'react';
import { usePlayStore } from './play.store';

type TouchState = { id: number; x: number; y: number } | null;

const MAX_RADIUS = 44;

export const Joystick = (): JSX.Element => {
  const baseRef = useRef<HTMLDivElement>(null);
  const touchRef = useRef<TouchState>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const setInput = usePlayStore((state) => state.setInput);

  const apply = (x: number, y: number): void => {
    const dx = x - 56;
    const dy = y - 56;
    const len = Math.hypot(dx, dy);
    const scale = len > MAX_RADIUS ? MAX_RADIUS / len : 1;
    const nx = dx * scale;
    const ny = dy * scale;
    setKnob({ x: nx, y: ny });
    const forward = -ny / MAX_RADIUS;
    const right = nx / MAX_RADIUS;
    setInput({ forward, right });
  };

  const reset = (): void => {
    touchRef.current = null;
    setKnob({ x: 0, y: 0 });
    setInput({ forward: 0, right: 0 });
  };

  const handleStart = (event: React.TouchEvent): void => {
    const touch = event.changedTouches[0];
    if (!touch) return;
    touchRef.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
    apply(touch.clientX, touch.clientY);
  };

  const handleMove = (event: React.TouchEvent): void => {
    const active = touchRef.current;
    if (!active) return;
    for (const touch of Array.from(event.changedTouches)) {
      if (touch.identifier !== active.id) continue;
      apply(touch.clientX, touch.clientY);
      event.preventDefault();
    }
  };

  const handleEnd = (event: React.TouchEvent): void => {
    const active = touchRef.current;
    if (!active) return;
    for (const touch of Array.from(event.changedTouches)) {
      if (touch.identifier !== active.id) continue;
      reset();
    }
  };

  return (
    <div
      ref={baseRef}
      onTouchStart={handleStart}
      onTouchMove={handleMove}
      onTouchEnd={handleEnd}
      onTouchCancel={handleEnd}
      aria-label="Controle de movimento"
      className="pointer-events-auto absolute bottom-6 left-4 z-20 flex h-28 w-28 touch-none items-center justify-center rounded-full border border-white/15 bg-[#0c131e]/80 backdrop-blur"
    >
      <div
        className="h-10 w-10 rounded-full bg-emerald-400/80 shadow-[0_0_12px_rgba(49,231,123,.35)] transition-transform duration-75"
        style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
      />
    </div>
  );
};

export const JumpButton = (): JSX.Element => {
  const setInput = usePlayStore((state) => state.setInput);
  return (
    <button
      type="button"
      aria-label="Pular"
      onTouchStart={(event) => { event.preventDefault(); setInput({ jump: true }); }}
      onTouchEnd={(event) => { event.preventDefault(); setInput({ jump: false }); }}
      onTouchCancel={() => setInput({ jump: false })}
      onMouseDown={() => setInput({ jump: true })}
      onMouseUp={() => setInput({ jump: false })}
      onMouseLeave={() => setInput({ jump: false })}
      className="pointer-events-auto absolute bottom-6 right-4 z-20 flex h-20 w-20 touch-none items-center justify-center rounded-full border border-emerald-400/40 bg-[#0c131e]/85 text-xs font-semibold text-emerald-300 backdrop-blur active:bg-emerald-400/25"
    >
      PULAR
    </button>
  );
};
