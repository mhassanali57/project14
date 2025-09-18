import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";

export const metadata = {
  title: "Hassan UI",
  description: "A Perplexity-like minimal search UI built with Next.js 15 + TypeScript",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="pt-20 min-h-screen">
          <div className="max-w-[var(--max-w)] mx-auto px-4">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
