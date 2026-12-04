if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', {
    configurable: true,
    value: { randomUUID: () => `test-${Math.random().toString(36).slice(2)}` },
  });
}
