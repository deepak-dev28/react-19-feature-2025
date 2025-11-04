type ModuleHistoryEntry = {
  id: string;
  module: string;
  input: string;
  result: string;
  timestamp: number;
  name: string;
};

let state: ModuleHistoryEntry[] = JSON.parse(localStorage.getItem('module-history') || '[]');

const listeners = new Set<() => void>();

function persist() {
  localStorage.setItem('module-history', JSON.stringify(state));
}

function notify() {
  for (const listener of listeners) {
    listener(); // triggers useSyncExternalStore
  }
}

export const moduleHistoryStore = {
  subscribe(callback: () => void) {
    listeners.add(callback);
    return () => listeners.delete(callback);
  },
  getSnapshot() {
    return state; // ✅ always return the current in-memory reference
  },
  add(entry: ModuleHistoryEntry) {
    state = [entry, ...state];
    persist();
    notify();
  },
  clearModule(moduleId: string) {
    state = state.filter((entry) => entry.module !== moduleId);
    persist();
    notify();
  },
  clearAll() {
    state = [];
    persist();
    notify();
  }
};
