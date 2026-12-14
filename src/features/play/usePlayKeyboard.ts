import { useEffect } from 'react';
import { usePlayStore } from './play.store';

const move = (active: boolean, direction: 1 | -1): number => (active ? direction : 0);

export const usePlayKeyboard = (): void => {
  useEffect(() => {
    const update = (key: string, pressed: boolean): void => {
      const store = usePlayStore.getState();
      if (store.phase === 'edit') return;
      switch (key) {
        case 'w':
        case 'ArrowUp':
          store.setInput({ forward: move(pressed, 1) });
          break;
        case 's':
        case 'ArrowDown':
          store.setInput({ forward: move(pressed, -1) });
          break;
        case 'a':
        case 'ArrowLeft':
          store.setInput({ right: move(pressed, -1) });
          break;
        case 'd':
        case 'ArrowRight':
          store.setInput({ right: move(pressed, 1) });
          break;
        case ' ':
          if (pressed) store.setInput({ jump: true });
          else store.setInput({ jump: false });
          break;
        case 'p':
          if (pressed && store.phase === 'playing') store.pause();
          else if (pressed && store.phase === 'paused') store.resume();
          break;
        default:
          break;
      }
    };
    const down = (event: KeyboardEvent): void => update(event.key.toLowerCase(), true);
    const up = (event: KeyboardEvent): void => update(event.key.toLowerCase(), false);
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);
};
