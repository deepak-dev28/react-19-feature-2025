import { useSyncExternalStore } from 'react';
import { historyStore } from '../store/historyStore';

export function useHistory() {
  const history = useSyncExternalStore(historyStore.subscribe, historyStore.getSnapshot);
  return {
    history,
    addHistoryItem: historyStore.add,
    removeHistoryItem: historyStore.remove,
    clearHistory: historyStore.clear,
  };
}
