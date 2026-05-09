import type { Metadata } from "next";
import Link from "next/link";
import { Database, Sparkles } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Pattern Database",
  description: "Study products that worked and generate your next buildable idea."
};

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/saved", label: "Saved" },
  { href: "/history", label: "History" },
  { href: "/generate", label: "Generate" }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-30 border-b border-line/80 bg-ink/85 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" className="focus-ring flex min-w-0 items-center gap-2 rounded-md">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line bg-panel">
                <Database className="h-4 w-4 text-accent" aria-hidden="true" />
              </span>
              <span className="truncate text-sm font-semibold text-white sm:text-base">
                Startup Pattern Database
              </span>
            </Link>
            <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="focus-ring rounded-md px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link
              href="/generate"
              className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-medium text-ink transition hover:bg-slate-200"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">New idea</span>
            </Link>
          </div>
          <nav className="flex overflow-x-auto border-t border-line/60 px-4 py-2 md:hidden" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring shrink-0 rounded-md px-3 py-2 text-sm text-slate-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
