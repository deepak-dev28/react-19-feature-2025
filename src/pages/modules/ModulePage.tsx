// src/modules/ModulePage.tsx
import { useParams, Link } from "react-router-dom";
import { useAIAnalysis } from "../../hooks/useAIAnalysis";
import { modules } from "./moduleConfig";
import { useId } from "react";

export default function ModulePage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const moduleConfig = modules.find((m) => m.name === moduleId);
  const uniqueId = useId();
  const { input, setInput, result, optimisticResult, isPending, analyzeInput } =
    useAIAnalysis(
      moduleId || "",
      moduleConfig || { title: "", promptPrefix: "" }
    );

  if (!moduleId || !moduleConfig)
    return <p className="p-4 text-red-600">Module not found</p>;

  return (
    <section className="max-w-4xl mx-auto py-8 space-y-6">
      <h2 id={uniqueId} className="text-3xl font-bold">
        {moduleConfig.title}
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          analyzeInput();
        }}
        className="space-y-4"
      >
        <textarea
          className="w-full h-40 p-4 border rounded bg-white dark:bg-gray-800"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your content..."
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          disabled={!input.trim() || isPending}
        >
          {isPending ? "Analyzing..." : "Analyze"}
        </button>
      </form>
      {(optimisticResult || result) && (
        <div className="p-4 border rounded bg-white dark:bg-gray-800 shadow">
          <h3 className="font-semibold mb-2">AI Result</h3>
          <p className="whitespace-pre-line text-sm">
            {isPending ? optimisticResult : result}
          </p>
        </div>
      )}
      <Link
        to={`/modules/${moduleId}/history`}
        className="text-sm text-blue-600 underline hover:text-blue-800"
      >
        View History
      </Link>
    </section>
  );
}
