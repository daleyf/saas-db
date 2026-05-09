import { CheckCircle2, Rocket, TriangleAlert } from "lucide-react";
import type { GeneratedIdea } from "@/lib/types";

export function GeneratedIdeaCard({ idea }: { idea: GeneratedIdea }) {
  return (
    <article className="rounded-lg border border-accent/30 bg-accent/10 p-5">
      <div>
        <p className="text-sm font-medium text-accent">Generated idea</p>
        <h2 className="mt-2 text-2xl font-semibold text-white">{idea.product_name}</h2>
        <p className="mt-3 text-base leading-7 text-slate-200">{idea.one_line_pitch}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Info title="Target user" value={idea.target_user} />
        <Info title="Painful problem" value={idea.painful_problem} />
        <Info title="Killer feature" value={idea.killer_feature} />
        <Info title="Pricing" value={idea.pricing} />
      </div>

      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
          MVP features
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {idea.mvp_features.map((feature) => (
            <li key={feature}>• {feature}</li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <Rocket className="h-4 w-4 text-accent" aria-hidden="true" />
          Launch plan
        </h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Info title="First 7 days" value={idea.first_7_days} />
          <Info title="First 30 days" value={idea.first_30_days} />
        </div>
      </section>

      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <TriangleAlert className="h-4 w-4 text-warn" aria-hidden="true" />
          Risks
        </h3>
        <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
          {idea.biggest_risks.map((risk) => (
            <li key={risk}>• {risk}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function Info({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-ink/50 p-4">
      <p className="text-xs font-medium uppercase text-muted">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-200">{value}</p>
    </div>
  );
}
