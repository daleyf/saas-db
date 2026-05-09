import { SavedProductsClient } from "@/components/SavedProductsClient";
import { getProducts } from "@/lib/products";

export const metadata = {
  title: "Saved | Startup Pattern Database"
};

export default function SavedPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-accent">Saved library</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Products you want to study</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          Saved products and notes are stored locally in this browser for v1.
        </p>
      </div>
      <SavedProductsClient products={getProducts()} />
    </main>
  );
}
