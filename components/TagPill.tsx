import clsx from "clsx";

type TagPillProps = {
  label: string;
  tone?: "default" | "accent" | "success" | "warn";
  className?: string;
};

export function TagPill({ label, tone = "default", className }: TagPillProps) {
  return (
    <span
      className={clsx(
        "inline-flex max-w-full items-center rounded-md border px-2 py-1 text-xs font-medium",
        tone === "default" && "border-line bg-white/[0.03] text-slate-300",
        tone === "accent" && "border-accent/30 bg-accent/10 text-accent",
        tone === "success" && "border-success/30 bg-success/10 text-success",
        tone === "warn" && "border-warn/30 bg-warn/10 text-warn",
        className
      )}
    >
      <span className="truncate">{label}</span>
    </span>
  );
}
