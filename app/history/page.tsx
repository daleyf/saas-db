import { HistoryClient } from "@/components/HistoryClient";
import { getProducts } from "@/lib/products";

export const metadata = {
  title: "History | Startup Pattern Database"
};

export default function HistoryPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-accent">Recently viewed</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Your research trail</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          Case studies you open are tracked locally so you can return to useful patterns.
        </p>
      </div>
      <HistoryClient products={getProducts()} />
    </main>
  );
}
