"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { GeneratedIdeaCard } from "@/components/GeneratedIdeaCard";
import { TagPill } from "@/components/TagPill";
import { getSavedProducts } from "@/lib/storage";
import type { GeneratedIdea, Product } from "@/lib/types";

export function IdeaGeneratorForm({ products }: { products: Product[] }) {
  const [skills, setSkills] = useState("TypeScript, Next.js, APIs, small SaaS apps");
  const [market, setMarket] = useState("Developer tools");
  const [timeToBuild, setTimeToBuild] = useState("1 month");
  const [distribution, setDistribution] = useState("Twitter/X");
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [idea, setIdea] = useState<GeneratedIdea | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = getSavedProducts().map((item) => item.slug);
    setSelectedSlugs(saved.length > 0 ? saved.slice(0, 3) : products.slice(0, 2).map((product) => product.slug));
  }, [products]);

  const selectedProducts = useMemo(
    () => products.filter((product) => selectedSlugs.includes(product.slug)),
    [products, selectedSlugs]
  );

  function toggleProduct(slug: string) {
    setSelectedSlugs((current) =>
      current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]
    );
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setIdea(null);

    try {
      const response = await fetch("/api/generate-idea", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills, market, timeToBuild, distribution, selectedSlugs })
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error ?? "Could not generate idea.");
      }
      setIdea(payload.idea);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not generate idea.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[24rem_1fr]">
      <form onSubmit={submit} className="h-fit rounded-lg border border-line bg-panel/70 p-5 lg:sticky lg:top-24">
        <Field label="Your skills">
          <textarea
            value={skills}
            onChange={(event) => setSkills(event.target.value)}
            className="focus-ring min-h-24 w-full rounded-md border border-line bg-ink p-3 text-sm leading-6 text-white"
          />
        </Field>
        <Field label="Preferred market">
          <Select value={market} onChange={setMarket} options={["Developer tools", "AI apps", "Prosumer", "B2B", "Education", "Finance"]} />
        </Field>
        <Field label="Time to build">
          <Select value={timeToBuild} onChange={setTimeToBuild} options={["Weekend", "1 week", "1 month"]} />
        </Field>
        <Field label="Distribution">
          <Select value={distribution} onChange={setDistribution} options={["Twitter/X", "Reddit", "SEO", "Cold email", "Product Hunt", "Friends/network"]} />
        </Field>

        <div className="mt-5">
          <p className="text-xs font-medium text-muted">Inspiration products</p>
          <div className="mt-2 max-h-72 space-y-2 overflow-y-auto pr-1">
            {products.map((product) => (
              <label
                key={product.slug}
                className="flex cursor-pointer items-start gap-3 rounded-md border border-line bg-ink/50 p-3 text-sm"
              >
                <input
                  type="checkbox"
                  checked={selectedSlugs.includes(product.slug)}
                  onChange={() => toggleProduct(product.slug)}
                  className="mt-1 h-4 w-4 shrink-0 accent-sky-300"
                />
                <span>
                  <span className="block font-medium text-white">{product.name}</span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-5 text-muted">
                    {product.one_line_description}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || selectedSlugs.length === 0}
          className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Sparkles className="h-4 w-4" aria-hidden="true" />}
          Generate idea
        </button>
      </form>

      <section className="min-w-0">
        <div className="rounded-lg border border-line bg-panel/70 p-5">
          <p className="text-sm font-medium text-white">Selected pattern inputs</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedProducts.length > 0 ? (
              selectedProducts.map((product) => <TagPill key={product.slug} label={product.name} tone="accent" />)
            ) : (
              <span className="text-sm text-muted">Select at least one product.</span>
            )}
          </div>
        </div>

        {error && (
          <div className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100">
            {error}
          </div>
        )}
        <div className="mt-4">
          {idea ? (
            <GeneratedIdeaCard idea={idea} />
          ) : (
            <div className="rounded-lg border border-line bg-panel/70 p-8 text-center">
              <h2 className="text-xl font-semibold text-white">Generate from real patterns</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                Pick case studies you admire, then generate a product direction with MVP, pricing, risks, and launch plan.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="mt-4 block first:mt-0">
      <span className="text-xs font-medium text-muted">{label}</span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

function Select({
  value,
  onChange,
  options
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="focus-ring w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-white"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
