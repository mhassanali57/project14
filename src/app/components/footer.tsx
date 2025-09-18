export default function Footer() {
  return (
    <footer className="mt-12 bg-white py-6 border-t">
      <div className="max-w-[var(--max-w)] mx-auto px-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} MiniPerplex — demo UI. Built with Next.js 15 + Tailwind v4.
      </div>
    </footer>
  );
}
