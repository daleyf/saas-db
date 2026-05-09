type CaseStudySectionProps = {
  title: string;
  children: React.ReactNode;
};

export function CaseStudySection({ title, children }: CaseStudySectionProps) {
  return (
    <section className="border-b border-line py-7 last:border-b-0">
      <h2 className="text-base font-semibold text-white sm:text-lg">{title}</h2>
      <div className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">{children}</div>
    </section>
  );
}
