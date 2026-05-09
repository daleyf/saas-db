import type { ConfidenceLevel } from "@/lib/types";
import { TagPill } from "@/components/TagPill";

const labels: Record<ConfidenceLevel, string> = {
  confirmed: "Confirmed",
  claimed_by_founder: "Founder claim",
  estimated: "Estimated",
  unknown: "Unknown"
};

export function ConfidenceBadge({ level }: { level: ConfidenceLevel }) {
  const tone = level === "confirmed" ? "success" : level === "estimated" ? "warn" : "default";
  return <TagPill label={labels[level] ?? level} tone={tone} />;
}
