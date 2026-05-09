"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { getSavedProducts, removeSavedProduct, saveProduct } from "@/lib/storage";

export function SaveButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(getSavedProducts().some((item) => item.slug === slug));
  }, [slug]);

  function toggle() {
    if (saved) {
      removeSavedProduct(slug);
      setSaved(false);
    } else {
      saveProduct(slug);
      setSaved(true);
    }
  }

  const Icon = saved ? BookmarkCheck : Bookmark;

  return (
    <button
      type="button"
      onClick={toggle}
      className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white/[0.03] px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-accent/40 hover:bg-accent/10 hover:text-white"
      aria-pressed={saved}
      aria-label={saved ? "Remove saved product" : "Save product"}
      title={saved ? "Remove saved product" : "Save product"}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {!compact && <span>{saved ? "Saved" : "Save"}</span>}
    </button>
  );
}
