"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getViewedProducts } from "@/lib/storage";
import type { Product, ViewedProduct } from "@/lib/types";

export function HistoryClient({ products }: { products: Product[] }) {
  const [viewed, setViewed] = useState<ViewedProduct[]>([]);

  useEffect(() => {
    setViewed(getViewedProducts());
  }, []);

  const productMap = useMemo(() => new Map(products.map((product) => [product.slug, product])), [products]);
  const viewedProducts = viewed
    .map((item) => ({ item, product: productMap.get(item.slug) }))
    .filter((entry): entry is { item: ViewedProduct; product: Product } => Boolean(entry.product));

  if (viewedProducts.length === 0) {
    return (
      <div className="rounded-lg border border-line bg-panel/70 p-8 text-center">
        <h2 className="text-xl font-semibold text-white">No viewed products yet</h2>
        <p className="mt-2 text-sm text-muted">Open a case study and it will appear here.</p>
        <Link
          href="/products"
          className="focus-ring mt-5 inline-flex rounded-md bg-white px-4 py-2 text-sm font-medium text-ink"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {viewedProducts.map(({ item, product }) => (
        <div key={item.slug} className="grid gap-3 rounded-lg border border-line bg-panel/70 p-4 lg:grid-cols-[1fr_14rem]">
          <ProductCard product={product} />
          <div className="rounded-md border border-line bg-ink/50 p-4">
            <p className="flex items-center gap-2 text-xs font-medium uppercase text-muted">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Viewed
            </p>
            <p className="mt-2 text-sm text-slate-200">{new Date(item.viewedAt).toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
