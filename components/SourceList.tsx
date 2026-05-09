import { ExternalLink } from "lucide-react";
import { ConfidenceBadge } from "@/components/ConfidenceBadge";
import type { Source } from "@/lib/types";

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <div className="space-y-3">
      {sources.map((source) => (
        <a
          key={`${source.url}-${source.title}`}
          href={source.url}
          target="_blank"
          rel="noreferrer"
          className="focus-ring block rounded-lg border border-line bg-panel/70 p-4 transition hover:border-accent/40"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-sm font-medium text-white">{source.title}</h3>
              <p className="mt-1 truncate text-xs text-muted">
                {source.publication ?? source.source_type}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <ConfidenceBadge level={source.confidence_level} />
            <span className="text-xs text-muted">{source.source_type.replaceAll("_", " ")}</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">{source.notes}</p>
        </a>
      ))}
    </div>
  );
}
