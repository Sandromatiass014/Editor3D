import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createDebouncedTask } from './debounce';

describe('createDebouncedTask', () => {
  beforeEach(() => vi.useFakeTimers());

  it('executa somente uma vez após múltiplos agendamentos', () => {
    const task = vi.fn();
    const debounced = createDebouncedTask(task, 700);
    debounced.schedule();
    debounced.schedule();
    vi.advanceTimersByTime(699);
    expect(task).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(task).toHaveBeenCalledTimes(1);
  });

  it('cancela uma operação pendente ao desmontar', () => {
    const task = vi.fn();
    const debounced = createDebouncedTask(task, 700);
    debounced.schedule();
    debounced.cancel();
    vi.advanceTimersByTime(700);
    expect(task).not.toHaveBeenCalled();
  });
});
