const memoryStore = new Map<string, string>();

export const platform = {
  async loadBestTime(): Promise<number | null> {
    try {
      const storage = window.pillowfort?.storage;
      if (storage?.getItem) {
        const val = await Promise.race([
          Promise.resolve(storage.getItem('fpg_best_time')),
          new Promise<null>((resolve) => setTimeout(() => resolve(null), 400)),
        ]);
        return val ? Number(val) : null;
      }
      const local = window.localStorage.getItem('fpg_best_time');
      return local ? Number(local) : null;
    } catch {
      const mem = memoryStore.get('fpg_best_time');
      return mem ? Number(mem) : null;
    }
  },

  async saveBestTime(remainingSec: number): Promise<void> {
    const val = String(Math.floor(remainingSec));
    memoryStore.set('fpg_best_time', val);
    try {
      const storage = window.pillowfort?.storage;
      if (storage?.setItem) {
        await Promise.resolve(storage.setItem('fpg_best_time', val));
        return;
      }
      window.localStorage.setItem('fpg_best_time', val);
    } catch {
      // Safe no-op in sandboxed iframes
    }
  },

  hideTouchGamepad(): void {
    try {
      window.pillowfort?.gamepad?.hide?.();
    } catch {
      // Ignore if host gamepad is absent
    }
  },
};
