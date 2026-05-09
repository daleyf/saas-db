"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getSavedProducts, removeSavedProduct, updateSavedNotes } from "@/lib/storage";
import type { Product, SavedProduct } from "@/lib/types";

export function SavedProductsClient({ products }: { products: Product[] }) {
  const [saved, setSaved] = useState<SavedProduct[]>([]);

  useEffect(() => {
    setSaved(getSavedProducts());
  }, []);

  const productMap = useMemo(() => new Map(products.map((product) => [product.slug, product])), [products]);
  const savedProducts = saved
    .map((item) => ({ item, product: productMap.get(item.slug) }))
    .filter((entry): entry is { item: SavedProduct; product: Product } => Boolean(entry.product));

  function remove(slug: string) {
    removeSavedProduct(slug);
    setSaved(getSavedProducts());
  }

  function updateNotes(slug: string, notes: string) {
    updateSavedNotes(slug, notes);
    setSaved(getSavedProducts());
  }

  if (savedProducts.length === 0) {
    return (
      <div className="rounded-lg border border-line bg-panel/70 p-8 text-center">
        <h2 className="text-xl font-semibold text-white">No saved products yet</h2>
        <p className="mt-2 text-sm text-muted">Save case studies you want to study or use for idea generation.</p>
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
    <div className="grid gap-5 lg:grid-cols-2">
      {savedProducts.map(({ item, product }) => (
        <div key={item.slug} className="rounded-lg border border-line bg-panel/70 p-4">
          <ProductCard product={product} />
          <label className="mt-4 block">
            <span className="text-xs font-medium text-muted">Notes</span>
            <textarea
              value={item.notes}
              onChange={(event) => updateNotes(item.slug, event.target.value)}
              placeholder="Why this pattern matters..."
              className="focus-ring mt-2 min-h-24 w-full resize-y rounded-md border border-line bg-ink p-3 text-sm leading-6 text-white placeholder:text-slate-500"
            />
          </label>
          <button
            type="button"
            onClick={() => remove(item.slug)}
            className="focus-ring mt-3 inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-slate-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-200"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
