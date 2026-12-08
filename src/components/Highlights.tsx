import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Highlights() {
  const { highlights } = portfolioData;
  const academicMetrics = highlights.metrics.slice(0, 3);
  const contributionMetrics = highlights.metrics.slice(3);

  return (
    <section
      id="highlights"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            label={highlights.sectionNumber}
            title={highlights.heading}
            subtitle={highlights.subtitle}
          />

          {/* Row 1: Academic benchmarks */}
          <div className="mt-10 lg:mt-12">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Academic Credentials
            </p>
            <div className="grid grid-cols-1 divide-y divide-border rounded-sm border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {academicMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="p-6 transition-colors duration-200 hover:bg-subtle/40 sm:p-7"
                >
                  <p className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl">
                    {metric.value}
                  </p>
                  <h3 className="mt-2.5 text-sm font-semibold text-accent">
                    {metric.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Organizational & event contributions */}
          <div className="mt-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              Events &amp; Operations Contributed To
            </p>
            <div className="grid grid-cols-1 divide-y divide-border rounded-sm border border-border bg-surface sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
              {contributionMetrics.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={`p-6 transition-colors duration-200 hover:bg-subtle/40 ${
                    idx >= 2 ? "sm:border-t sm:border-border lg:border-t-0" : ""
                  }`}
                >
                  <p className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-[2.125rem]">
                    {metric.value}
                  </p>
                  <h3 className="mt-2.5 text-sm font-semibold leading-snug text-foreground">
                    {metric.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {metric.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
