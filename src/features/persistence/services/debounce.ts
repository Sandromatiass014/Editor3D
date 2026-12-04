export interface DebouncedTask {
  schedule: () => void;
  cancel: () => void;
}

export const createDebouncedTask = (task: () => void, delayMs: number): DebouncedTask => {
  let timer: number | null = null;

  const cancel = (): void => {
    if (timer === null) return;
    window.clearTimeout(timer);
    timer = null;
  };

  return {
    schedule: (): void => {
      cancel();
      timer = window.setTimeout(() => {
        timer = null;
        task();
      }, delayMs);
    },
    cancel,
  };
};
