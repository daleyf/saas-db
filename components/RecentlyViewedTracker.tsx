"use client";

import { useEffect } from "react";
import { trackViewedProduct } from "@/lib/storage";

export function RecentlyViewedTracker({ slug }: { slug: string }) {
  useEffect(() => {
    trackViewedProduct(slug);
  }, [slug]);

  return null;
}
