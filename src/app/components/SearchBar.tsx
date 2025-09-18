"use client";
import React, { useState } from "react";
import ResultCard, { Source } from "./resultCard";

/**
 * IMPORTANT:
 * This component uses a simulated search function `simulateSearch`.
 * Replace `simulateSearch` with a real API call to your server / LLM endpoint when ready.
 */

type Result = {
  answer: string;
  sources: Source[];
};

function simulateSearch(query: string): Promise<Result> {
  // Simulate processing time & return mock data
  return new Promise((res) => {
    setTimeout(() => {
      res({
        answer:
          "Ye ek mock answer hai jo tumhari query ko summarize karta hai. Replace this with a real AI response from your backend when ready.",
        sources: [
          {
            title: "Example Source — Wikipedia",
            url: "https://en.wikipedia.org",
            snippet: "This is a placeholder snippet describing the source.",
          },
          {
            title: "Example Source — Official Site",
            url: "https://example.com",
            snippet: "Another placeholder source used for demo purposes.",
          },
        ],
      });
    }, 900);
  });
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Result | null>(null);
  const [history, setHistory] = useState<string[]>([]);

  async function handleSearch(e?: React.FormEvent) {
    e?.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResults(null);

    try {
      // Replace below with fetch to your API:
      // const res = await fetch('/api/search', { method: 'POST', body: JSON.stringify({ query }) })
      // const data = await res.json();

      const data = await simulateSearch(query.trim());

      setResults(data);
      setHistory((h) => [query.trim(), ...h.filter((q) => q !== query.trim())].slice(0, 10));
    } catch (err) {
      console.error(err);
      // handle error UI here
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <form onSubmit={handleSearch} className="mb-6">
        <label className="block text-sm text-gray-700 mb-2">Ask anything</label>
        <div className="flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-xl px-4 py-3 shadow-sm border focus:outline-none focus:ring-2 focus:ring-indigo-300"
            placeholder="Type a question, e.g. 'What is quantum computing?'"
          />
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 text-white px-4 py-3 font-medium hover:bg-indigo-700 transition"
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </form>

      {/* quick history */}
      {history.length > 0 && (
        <div className="mb-6">
          <div className="text-sm text-gray-600 mb-2">Recent</div>
          <div className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <button
                key={i}
                onClick={() => setQuery(h)}
                className="text-sm px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200"
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* results */}
      <div>
        {results ? (
          <ResultCard query={query} answer={results.answer} sources={results.sources} />
        ) : (
          <div className="text-sm text-gray-500">No results yet — try a query above.</div>
        )}
      </div>
    </section>
  );
}
