import SearchBar from "./components/SearchBar";

export default function Page() {
  return (
    <div className="py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-3">
          Hassan website — Search & Summarize
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A lightweight Perplexity-like UI built with Next.js 15 + TypeScript —
          demo uses simulated answers. Hook your own API to get real AI answers.
        </p>
      </div>

      <div className="max-w-[900px] mx-auto">
        <SearchBar />
      </div>

      <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-2">Instant Answers</h3>
          <p className="text-sm text-gray-600">
            Get concise answers with source links, ready to cite.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-2">Sources First</h3>
          <p className="text-sm text-gray-600">
            Every answer includes sources so you can verify facts.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-2">Light & Fast</h3>
          <p className="text-sm text-gray-600">
            No heavy client dependencies — simple and fast UI.
          </p>
        </div>
      </section>
    </div>
  );
}
