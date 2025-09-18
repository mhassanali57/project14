export default function About() {
  return (
    <div className="py-12">
      <h2 className="text-2xl font-semibold mb-4">About Mini Perplex</h2>
      <p className="text-gray-700 max-w-2xl">
        This demo UI aims to replicate the look & flow of question→concise answer→sources similar to Perplexity.ai.
        It is client-only and uses simulated responses. Replace the simulation with a backend call to a real LLM or search-aggregator to provide live answers.
      </p>
    </div>
  );
}
