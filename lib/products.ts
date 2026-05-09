import productsData from "@/data/products.json";
import type { Product, Tag } from "@/lib/types";

const products = productsData.products as Product[];

export function getProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getSimilarProducts(product: Product, limit = 3): Product[] {
  const tagNames = new Set(product.tags.map((tag) => tag.name));
  return products
    .filter((candidate) => candidate.slug !== product.slug)
    .map((candidate) => ({
      product: candidate,
      score: candidate.tags.reduce((count, tag) => count + (tagNames.has(tag.name) ? 1 : 0), 0)
    }))
    .sort((a, b) => b.score - a.score || b.product.confidence_score - a.product.confidence_score)
    .slice(0, limit)
    .map((item) => item.product);
}

export function getFilterOptions() {
  const categories = unique(products.map((product) => product.category));
  const revenueModels = unique(products.map((product) => product.revenue_model));
  const businessModels = unique(products.map((product) => product.business_model));
  const tagOptions = uniqueTags(products.flatMap((product) => product.tags));

  return {
    categories,
    revenueModels,
    businessModels,
    tagOptions
  };
}

function unique(values: Array<string | null | undefined>): string[] {
  return Array.from(new Set(values.filter(Boolean) as string[])).sort((a, b) =>
    a.localeCompare(b)
  );
}

function uniqueTags(tags: Tag[]): Tag[] {
  const byName = new Map<string, Tag>();
  for (const tag of tags) {
    if (!byName.has(tag.name)) {
      byName.set(tag.name, tag);
    }
  }
  return Array.from(byName.values()).sort((a, b) => a.name.localeCompare(b.name));
}
