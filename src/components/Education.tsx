import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            label={education.sectionNumber}
            title={education.heading}
          />

          <div className="mt-10 rounded-sm border border-border bg-surface lg:mt-12">
            {/* Primary University Record */}
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10 lg:p-10">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-accent">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{education.period}</span>
                  </span>
                  <span className="text-border" aria-hidden="true">
                    •
                  </span>
                  <span className="text-muted">{education.program}</span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
                  {education.institution}
                </h3>

                <p className="mt-1.5 text-base font-medium text-foreground/85 sm:text-lg">
                  {education.degree}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {education.focusNote}
                </p>
              </div>

              {/* Refined GPA presentation */}
              <div className="border-t border-border pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Cumulative GPA
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <span className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums sm:text-4xl">
                    {education.gpaPrimary}
                  </span>
                  <span className="text-sm font-medium text-accent tabular-nums">
                    ({education.gpaSecondary})
                  </span>
                </div>
                <p className="mt-2 text-xs text-muted">
                  First-year academic standing
                </p>
              </div>
            </div>

            {/* Supporting standardized credentials */}
            <div className="grid grid-cols-1 divide-y divide-border border-t border-border bg-subtle/40 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {education.credentials.map((credential) => (
                <div
                  key={credential.title}
                  className="flex items-start justify-between gap-4 px-6 py-5 sm:px-8"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {credential.title} — {credential.date}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">
                      {credential.detail}
                    </p>
                  </div>
                  <span className="shrink-0 font-heading text-2xl font-bold tracking-tight text-foreground tabular-nums">
                    {credential.score}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
