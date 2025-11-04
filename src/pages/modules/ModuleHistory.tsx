import { useParams, Link } from "react-router-dom";
import {
  useSyncExternalStore,
  useState,
  useMemo,
  useDeferredValue,
} from "react";
import { format } from "date-fns";
import { moduleHistoryStore } from "../../store/moduleHistoryStore";

const PAGE_SIZE = 3;

export default function ModuleHistory() {
  const { moduleId } = useParams();

  // Move all hooks to top-level
  const subscribe = moduleHistoryStore.subscribe;
  const getSnapshot = moduleHistoryStore.getSnapshot;
  const allHistory = useSyncExternalStore(subscribe, getSnapshot);
  const moduleHistory = useMemo(() => {
    return moduleId
      ? allHistory.filter((entry) => entry.module === moduleId)
      : [];
  }, [allHistory, moduleId]);
  const [page, setPage] = useState(1);
  const deferredPage = useDeferredValue(page);
  const totalPages = Math.ceil(moduleHistory.length / PAGE_SIZE);
  const paginated = useMemo(() => {
    const start = (deferredPage - 1) * PAGE_SIZE;
    return moduleHistory.slice(start, start + PAGE_SIZE);
  }, [deferredPage, moduleHistory]);

  if (!moduleId) {
    return (
      <div className="p-6 text-center text-red-500">Module not specified.</div>
    );
  }

  if (!moduleHistory.length) {
    return (
      <div className="p-6 text-center text-gray-500">
        No history found for{" "}
        <span className="font-semibold">{moduleId.replace(/-/g, " ")}</span>.
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <nav className="text-sm mb-4">
        <Link to="/history" className="text-blue-600 hover:underline">
          all history
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-500">{moduleId.replace(/-/g, " ")}</span>
      </nav>

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold capitalize">
          {moduleId.replace(/-/g, " ")} – History
        </h2>
        <button
          onClick={() => moduleHistoryStore.clearModule(moduleId)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Clear History
        </button>
      </div>

      <div className="space-y-4">
        {paginated.map((entry) => (
          <div
            key={entry.id}
            className="p-4 border rounded-lg bg-white dark:bg-gray-800 shadow"
          >
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              {format(new Date(entry.timestamp), "PPPpp")}
            </div>
            <div className="font-medium whitespace-pre-wrap mb-2">
              📝 Input: {entry.input}
            </div>
            <div className="text-blue-600 dark:text-blue-400 whitespace-pre-wrap">
              📊 Result: {entry.result}
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 pt-4">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 border rounded ${
                page === i + 1 ? "bg-blue-600 text-white" : ""
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
