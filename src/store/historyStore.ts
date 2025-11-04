import type { AnalysisHistoryItem } from "./types";

const STORAGE_KEY = 'analysis_history';

function loadHistory(): AnalysisHistoryItem[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

let history: AnalysisHistoryItem[] = loadHistory();
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

export const historyStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getSnapshot() {
    return history;
  },

  add(item: AnalysisHistoryItem) {
    history = [item, ...history].slice(0, 100);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    notify();
  },

  remove(id: string) {
    history = history.filter((h) => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    notify();
  },

  clear() {
    history = [];
    localStorage.removeItem(STORAGE_KEY);
    notify();
  },
};
