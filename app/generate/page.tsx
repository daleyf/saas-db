import { IdeaGeneratorForm } from "@/components/IdeaGeneratorForm";
import { getProducts } from "@/lib/products";

export const metadata = {
  title: "Generate Idea | Startup Pattern Database"
};

export default function GeneratePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-accent">Idea generator</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">Turn saved patterns into a product idea</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
          Generate a buildable idea from researched case studies, your skills, target market, timeline, and preferred distribution channel.
        </p>
      </div>
      <IdeaGeneratorForm products={getProducts()} />
    </main>
  );
}
