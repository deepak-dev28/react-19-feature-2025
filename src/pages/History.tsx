import {
  useSyncExternalStore,
  useState,
  useMemo,
  useDeferredValue,
} from "react";
import { format } from "date-fns";
import { moduleHistoryStore } from "../store/moduleHistoryStore";
import { Link } from "react-router-dom";

const PAGE_SIZE = 3;

export default function History() {
  const history = useSyncExternalStore(
    moduleHistoryStore.subscribe,
    moduleHistoryStore.getSnapshot
  );
  const [page, setPage] = useState(1);
  const deferredPage = useDeferredValue(page);
  const [showConfirm, setShowConfirm] = useState(false); // for confirmation modal

  const totalPages = Math.ceil(history.length / PAGE_SIZE);

  const paginated = useMemo(() => {
    const start = (deferredPage - 1) * PAGE_SIZE;
    return history.slice(start, start + PAGE_SIZE);
  }, [deferredPage, history]);

  if (!history.length) {
    return (
      <div className="p-6 text-center text-gray-500">
        No analysis history found.
      </div>
    );
  }

  const handleClear = () => {
    moduleHistoryStore.clearAll();
    setShowConfirm(false);
  };

  return (
    <section className="max-w-5xl mx-auto py-10 px-4 min-h-[70vh] relative">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900" />
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-8 text-center drop-shadow-lg">
        Analysis History
      </h2>

      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setShowConfirm(true)}
          className="px-6 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform font-semibold"
        >
          🗑️ Clear History
        </button>

        {totalPages > 1 && (
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="px-3 py-1 border rounded-xl bg-white/70 dark:bg-gray-700 shadow disabled:opacity-50 hover:bg-blue-100 dark:hover:bg-blue-900 transition"
            >
              ◀ Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 border rounded-xl shadow font-bold transition-all ${
                  page === i + 1
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-110"
                    : "bg-white/70 dark:bg-gray-700 hover:bg-blue-100 dark:hover:bg-blue-900"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              disabled={page === totalPages}
              className="px-3 py-1 border rounded-xl bg-white/70 dark:bg-gray-700 shadow disabled:opacity-50 hover:bg-blue-100 dark:hover:bg-blue-900 transition"
            >
              Next ▶
            </button>
          </div>
        )}
      </div>

      <ul className="space-y-6 mt-4">
        {paginated.map((entry) => (
          <li
            key={entry.id}
            className="p-6 bg-white/60 dark:bg-gray-900/60 border rounded-2xl shadow-xl backdrop-blur-md transition hover:scale-[1.02] hover:shadow-2xl hover:bg-white/80 dark:hover:bg-gray-900/80"
          >
            <Link to={`/modules/${entry?.module}/history`} className="block">
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 font-mono">
                {format(new Date(entry.timestamp), "PPPpp")}
              </div>
              <p className="mt-2 whitespace-pre-wrap font-semibold text-lg text-gray-800 dark:text-gray-100">
                📝{" "}
                <span className="text-blue-600 dark:text-blue-400">Input:</span>{" "}
                {entry.input}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-purple-600 dark:text-purple-400 font-medium text-base">
                📊{" "}
                <span className="text-pink-600 dark:text-pink-400">
                  Result:
                </span>{" "}
                {entry.result}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white/80 dark:bg-gray-900/80 p-8 rounded-2xl shadow-2xl max-w-sm w-full backdrop-blur-lg border border-pink-300 dark:border-pink-800">
            <h3 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-2">
              Confirm Delete
            </h3>
            <p className="mb-6 text-gray-700 dark:text-gray-300">
              Are you sure you want to clear all history? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 border rounded-xl bg-white/70 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl shadow-lg hover:scale-105 transition-transform font-semibold"
              >
                Yes, Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
