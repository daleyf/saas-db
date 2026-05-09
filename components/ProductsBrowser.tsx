"use client";

import { useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { TagPill } from "@/components/TagPill";
import type { Product, Tag } from "@/lib/types";

type ProductsBrowserProps = {
  products: Product[];
  filterOptions: {
    categories: string[];
    revenueModels: string[];
    businessModels: string[];
    tagOptions: Tag[];
  };
};

type SortKey = "confidence" | "recent" | "sources" | "name";

export function ProductsBrowser({ products, filterOptions }: ProductsBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [businessModel, setBusinessModel] = useState("all");
  const [revenueModel, setRevenueModel] = useState("all");
  const [tag, setTag] = useState("all");
  const [aiOnly, setAiOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("confidence");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products
      .filter((product) => {
        const haystack = [
          product.name,
          product.one_line_description,
          product.category,
          product.business_model,
          product.revenue_model,
          product.tags.map((item) => item.name).join(" "),
          product.case_study.what_builders_can_copy,
          product.case_study.buildable_idea
        ]
          .join(" ")
          .toLowerCase();

        return (
          (!normalizedQuery || haystack.includes(normalizedQuery)) &&
          (category === "all" || product.category === category) &&
          (businessModel === "all" || product.business_model === businessModel) &&
          (revenueModel === "all" || product.revenue_model === revenueModel) &&
          (tag === "all" || product.tags.some((item) => item.name === tag)) &&
          (!aiOnly || product.is_ai_product)
        );
      })
      .sort((a, b) => {
        if (sort === "name") return a.name.localeCompare(b.name);
        if (sort === "sources") return b.sources.length - a.sources.length;
        if (sort === "recent") return (b.founded_year ?? 0) - (a.founded_year ?? 0);
        return b.confidence_score - a.confidence_score;
      });
  }, [aiOnly, businessModel, category, products, query, revenueModel, sort, tag]);

  return (
    <div className="grid gap-6 lg:grid-cols-[20rem_1fr]">
      <aside className="h-fit rounded-lg border border-line bg-panel/70 p-4 lg:sticky lg:top-24">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Filter className="h-4 w-4 text-accent" aria-hidden="true" />
          Filters
        </div>

        <label className="mt-4 block">
          <span className="text-xs font-medium text-muted">Search</span>
          <span className="mt-2 flex items-center gap-2 rounded-md border border-line bg-ink px-3 py-2">
            <Search className="h-4 w-4 text-muted" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="AI wrapper, SEO, forms..."
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            />
          </span>
        </label>

        <Select label="Category" value={category} onChange={setCategory} options={filterOptions.categories} />
        <Select
          label="Business model"
          value={businessModel}
          onChange={setBusinessModel}
          options={filterOptions.businessModels}
        />
        <Select
          label="Revenue model"
          value={revenueModel}
          onChange={setRevenueModel}
          options={filterOptions.revenueModels}
        />
        <Select
          label="Pattern tag"
          value={tag}
          onChange={setTag}
          options={filterOptions.tagOptions.map((item) => item.name)}
        />
        <Select
          label="Sort"
          value={sort}
          onChange={(value) => setSort(value as SortKey)}
          includeAll={false}
          options={[
            ["confidence", "Highest confidence"],
            ["sources", "Most sources"],
            ["recent", "Newest founded"],
            ["name", "Name"]
          ]}
        />

        <label className="mt-4 flex items-center justify-between gap-3 rounded-md border border-line bg-ink/60 px-3 py-2 text-sm text-slate-200">
          <span>AI products only</span>
          <input
            type="checkbox"
            checked={aiOnly}
            onChange={(event) => setAiOnly(event.target.checked)}
            className="h-4 w-4 accent-sky-300"
          />
        </label>
      </aside>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            Showing <span className="font-medium text-white">{filtered.length}</span> of {products.length}
          </p>
          <div className="flex flex-wrap gap-2">
            {query && <TagPill label={`Search: ${query}`} tone="accent" />}
            {aiOnly && <TagPill label="AI only" tone="accent" />}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-line bg-panel/70 p-8 text-center">
            <h2 className="text-lg font-semibold text-white">No matching products</h2>
            <p className="mt-2 text-sm text-muted">Clear a filter or search a broader pattern.</p>
          </div>
        )}
      </section>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  includeAll = true
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[] | Array<[string, string]>;
  includeAll?: boolean;
}) {
  return (
    <label className="mt-4 block">
      <span className="text-xs font-medium text-muted">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring mt-2 w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-white"
      >
        {includeAll && <option value="all">All</option>}
        {options.map((option) => {
          const tuple = Array.isArray(option);
          const optionValue = tuple ? option[0] : option;
          const labelValue = tuple ? option[1] : option;
          return (
            <option key={optionValue} value={optionValue}>
              {labelValue}
            </option>
          );
        })}
      </select>
    </label>
  );
}
