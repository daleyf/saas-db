import Link from "next/link";
import { ArrowRight, Database, Search, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { TagPill } from "@/components/TagPill";
import { getProducts } from "@/lib/products";

export default function HomePage() {
  const products = getProducts();
  const featured = products.slice(0, 3);
  const tags = Array.from(new Set(products.flatMap((product) => product.tags.map((tag) => tag.name)))).slice(0, 10);

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_28rem] lg:px-8 lg:py-20">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-md border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-accent">
            <Database className="h-4 w-4" aria-hidden="true" />
            Startup pattern engine
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-normal text-white sm:text-6xl">
            Study products that worked. Build your own faster.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A database of startup patterns, launch channels, revenue models, and buildable ideas drawn from real sourced case studies.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-slate-200"
            >
              Explore patterns
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/generate"
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-line bg-panel px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/40"
            >
              Generate idea
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            <Metric value={`${products.length}`} label="researched case studies" />
            <Metric value={`${products.reduce((total, product) => total + product.sources.length, 0)}`} label="source links" />
            <Metric value="CLI" label="verified research pipeline" />
          </div>
        </div>

        <div className="rounded-lg border border-line bg-panel/70 p-4 shadow-glow">
          <div className="flex items-center gap-2 text-sm font-medium text-white">
            <Search className="h-4 w-4 text-accent" aria-hidden="true" />
            Pattern query
          </div>
          <div className="mt-4 rounded-md border border-line bg-ink p-4 text-sm leading-7 text-slate-300">
            Show me small-team SaaS products with fast traction, practical distribution, and a pattern a solo builder can copy.
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-ink/35">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-accent">Verified examples</p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Not startup inspiration. Pattern recognition.</h2>
            </div>
            <Link href="/products" className="focus-ring rounded-md text-sm font-medium text-accent">
              View all products
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg border border-line bg-panel/70 p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
