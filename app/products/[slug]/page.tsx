import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { CaseStudySection } from "@/components/CaseStudySection";
import { SaveButton } from "@/components/SaveButton";
import { SourceList } from "@/components/SourceList";
import { TagPill } from "@/components/TagPill";
import { RecentlyViewedTracker } from "@/components/RecentlyViewedTracker";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, getProducts, getSimilarProducts } from "@/lib/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | Startup Pattern Database`,
    description: product.one_line_description
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const similar = getSimilarProducts(product);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <RecentlyViewedTracker slug={product.slug} />
      <Link href="/products" className="focus-ring inline-flex items-center gap-2 rounded-md text-sm text-muted hover:text-white">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Products
      </Link>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <TagPill label={product.category} tone="accent" />
            {product.is_ai_product && <TagPill label="AI product" tone="success" />}
            <TagPill label={`${product.confidence_score}/100 confidence`} />
          </div>
          <h1 className="mt-5 text-4xl font-semibold text-white sm:text-5xl">{product.name}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{product.one_line_description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <SaveButton slug={product.slug} />
            {product.website_url && (
              <a
                href={product.website_url}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-2 rounded-md border border-line bg-panel px-3 py-2 text-sm font-medium text-white hover:border-accent/40"
              >
                Website
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <aside className="rounded-lg border border-line bg-panel/70 p-5">
          <h2 className="text-sm font-semibold text-white">Product facts</h2>
          <dl className="mt-4 space-y-4 text-sm">
            <Fact label="Business model" value={product.business_model} />
            <Fact label="Revenue model" value={product.revenue_model} />
            <Fact label="Pricing" value={product.pricing_summary} />
            <Fact label="Founded" value={String(product.founded_year ?? "Unknown")} />
            <Fact label="Founder count" value={String(product.founder_count ?? "Unknown")} />
            <Fact label="Traction" value={product.traction_summary} />
          </dl>
        </aside>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <article className="rounded-lg border border-line bg-panel/70 px-5 sm:px-7">
          <CaseStudySection title="Customer pain">{product.case_study.customer_pain}</CaseStudySection>
          <CaseStudySection title="Killer feature">{product.case_study.killer_feature}</CaseStudySection>
          <CaseStudySection title="Why now">{product.case_study.why_now}</CaseStudySection>
          <CaseStudySection title="How it got users">{product.case_study.how_it_got_users}</CaseStudySection>
          <CaseStudySection title="Distribution strategy">{product.case_study.distribution_strategy}</CaseStudySection>
          <CaseStudySection title="Revenue model">{product.case_study.revenue_model_detail}</CaseStudySection>
          <CaseStudySection title="Timeline">{product.case_study.timeline}</CaseStudySection>
          <CaseStudySection title="What made it spread">{product.case_study.what_made_it_spread}</CaseStudySection>
          <CaseStudySection title="What builders can copy">{product.case_study.what_builders_can_copy}</CaseStudySection>
          <CaseStudySection title="What to avoid">{product.case_study.what_to_avoid}</CaseStudySection>
          <CaseStudySection title="Buildable idea">{product.case_study.buildable_idea}</CaseStudySection>
          <CaseStudySection title="Suggested MVP">{product.case_study.suggested_mvp}</CaseStudySection>
          <CaseStudySection title="Four-week launch plan">{product.case_study.four_week_launch_plan}</CaseStudySection>
          <CaseStudySection title="Confidence notes">{product.case_study.confidence_notes}</CaseStudySection>
        </article>

        <aside className="space-y-6">
          <div className="rounded-lg border border-line bg-panel/70 p-5">
            <h2 className="text-sm font-semibold text-white">Pattern tags</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <TagPill key={tag.name} label={tag.name} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-semibold text-white">Sources</h2>
            <SourceList sources={product.sources} />
          </div>
        </aside>
      </section>

      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold text-white">Similar products</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {similar.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase text-muted">{label}</dt>
      <dd className="mt-1 leading-6 text-slate-200">{value}</dd>
    </div>
  );
}
