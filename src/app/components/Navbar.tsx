"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm z-50 shadow-sm">
      <div className="max-w-[var(--max-w)] mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold text-indigo-600">
          MiniPerplex
        </Link>
        <div className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-indigo-600">Home</Link>
          <Link href="/about" className="hover:text-indigo-600">About</Link>
        </div>
      </div>
    </nav>
  );
}
