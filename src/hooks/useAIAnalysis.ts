import { useState, useRef, useTransition, useDeferredValue } from "react";
import { moduleHistoryStore } from "../store/moduleHistoryStore";

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export function useAIAnalysis(
  moduleId: string,
  moduleConfig: { title: string; promptPrefix?: string }
) {
  const [input, setInput] = useState("");
  const deferredInput = useDeferredValue(input);
  const [result, setResult] = useState("");
  const [optimisticResult, setOptimisticResult] = useState("");
  const [isPending, startTransition] = useTransition();
  const controllerRef = useRef<AbortController | null>(null);

  async function analyzeInput() {
    setOptimisticResult("Analyzing...");
    setResult("");
    controllerRef.current = new AbortController();

    const prompt = `${moduleConfig?.promptPrefix || ""} ${deferredInput}`;

    startTransition(async () => {
      if (!OPENAI_API_KEY || OPENAI_API_KEY === "your_openai_api_key") {
        // Mock response if API key is not available
        setTimeout(() => {
          const mockResponse = `This is a mock response for the prompt: "${prompt}"`;
          setResult(mockResponse);
          moduleHistoryStore.add({
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            module: moduleId || "unknown",
            input,
            result: mockResponse,
            name: moduleConfig?.title || "Unnamed Module",
          });
        }, 1000);
        return;
      }

      try {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
          }),
          signal: controllerRef.current?.signal,
        });

        if (!res.ok) throw new Error("Failed to fetch AI");

        const data = await res.json();
        const output = data.choices?.[0]?.message?.content || "No response.";
        setResult(output);
        moduleHistoryStore.add({
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          module: moduleId || "unknown",
          input,
          result: output,
          name: moduleConfig?.title || "Unnamed Module",
        });
      } catch (err) {
        setResult("❌ " + (err as Error).message);
      }
    });
  }

  return {
    input,
    setInput,
    result,
    optimisticResult,
    isPending,
    analyzeInput,
  };
}
