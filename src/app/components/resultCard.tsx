import React from "react";

export type Source = { title: string; url: string; snippet?: string };

export default function ResultCard({
  query,
  answer,
  sources,
}: {
  query: string;
  answer: string;
  sources: Source[];
}) {
  return (
    <article className="bg-white rounded-2xl shadow p-6 mb-6">
      <header className="mb-4">
        <div className="text-sm text-gray-500 mb-1">Query</div>
        <h3 className="text-lg font-semibold">{query}</h3>
      </header>

      <div className="prose prose-sm max-w-none text-gray-800 mb-4">
        {/* simple answer block */}
        <p>{answer}</p>
      </div>

      <hr className="my-4" />

      <div>
        <h4 className="text-sm font-medium mb-2 text-gray-600">Sources</h4>
        <ul className="space-y-3">
          {sources.map((s, i) => (
            <li key={i} className="text-sm">
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 hover:underline font-medium"
              >
                {s.title}
              </a>
              {s.snippet ? (
                <p className="text-xs text-gray-600 mt-1">{s.snippet}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
