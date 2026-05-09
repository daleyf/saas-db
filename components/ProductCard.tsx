import Link from "next/link";
import { ArrowUpRight, Clock, Users } from "lucide-react";
import type { Product } from "@/lib/types";
import { SaveButton } from "@/components/SaveButton";
import { TagPill } from "@/components/TagPill";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-line bg-panel/70 p-4 shadow-glow transition hover:border-accent/40">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/products/${product.slug}`} className="focus-ring rounded-md">
            <h3 className="truncate text-lg font-semibold text-white group-hover:text-accent">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-300">
            {product.one_line_description}
          </p>
        </div>
        <SaveButton slug={product.slug} compact />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <TagPill label={product.category} tone="accent" />
        {product.tags.slice(0, 3).map((tag) => (
          <TagPill key={`${product.slug}-${tag.name}`} label={tag.name} />
        ))}
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md border border-line bg-ink/40 p-3">
          <dt className="text-xs text-muted">Revenue</dt>
          <dd className="mt-1 truncate text-slate-100">{product.revenue_model}</dd>
        </div>
        <div className="rounded-md border border-line bg-ink/40 p-3">
          <dt className="text-xs text-muted">Confidence</dt>
          <dd className="mt-1 text-slate-100">{product.confidence_score}/100</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted">
        <span className="inline-flex items-center gap-1">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          {product.founder_count ?? "?"} founder{product.founder_count === 1 ? "" : "s"}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {product.time_to_mvp}
        </span>
      </div>

      <Link
        href={`/products/${product.slug}`}
        className="focus-ring mt-5 inline-flex items-center gap-2 rounded-md text-sm font-medium text-accent"
      >
        Study pattern
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
