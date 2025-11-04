// src/components/ExportHistory.tsx
"use client";

import { useCallback } from "react";

export function ExportHistory() {
  const download = (
    dataStr: string,
    filename: string,
    mime = "application/json"
  ) => {
    const blob = new Blob([dataStr], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleExportJSON = () => {
    const raw = localStorage.getItem("ai_history") || "[]";
    download(raw, "ai_history.json", "application/json");
  };

  const handleExportCSV = useCallback(
    (raw: Record<string, unknown>[]) => {
      if (!Array.isArray(raw) || raw.length === 0) return handleExportJSON();
      const title = Object.keys(raw[0]);
      const rows = raw.map((r: Record<string, unknown>) =>
        Object.values(r)
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      );
      download(
        title.join(",") + "\n" + rows.join("\n"),
        "ai_history.csv",
        "text/csv"
      );
    },
    [handleExportJSON]
  );

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={handleExportJSON}
        className="px-3 py-1 rounded bg-slate-700 text-white"
      >
        Export JSON
      </button>
      <button
        onClick={() =>
          handleExportCSV(
            JSON.parse(localStorage.getItem("ai_history") || "[]")
          )
        }
        className="px-3 py-1 rounded border"
      >
        Export CSV
      </button>
    </div>
  );
}

export default ExportHistory;
