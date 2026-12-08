import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section
      id="experience"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            label={experience.sectionNumber}
            title={experience.heading}
          />

          <div className="relative mt-10 sm:mt-12">
            {/* Subtle vertical timeline line on md+ */}
            <div
              className="absolute bottom-6 left-[7px] top-3 hidden w-px bg-border md:block"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {experience.items.map((item) => {
                const isEarlier = item.variant === "earlier";

                return (
                  <article
                    key={item.id}
                    className="relative md:pl-10"
                  >
                    {/* Timeline node */}
                    <span
                      className={cn(
                        "absolute left-0 top-7 hidden h-[15px] w-[15px] rounded-full border-2 bg-background md:block",
                        isEarlier ? "border-muted/60" : "border-accent"
                      )}
                      aria-hidden="true"
                    />

                    <div
                      className={cn(
                        "rounded-sm border p-6 transition-colors duration-200 sm:p-8",
                        isEarlier
                          ? "border-dashed border-border bg-background hover:border-muted/50"
                          : "border-border bg-surface hover:border-accent/55"
                      )}
                    >
                      {/* Header row */}
                      <div className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-start">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-[1.375rem]">
                              {item.position}
                            </h3>
                            {item.employmentType ? (
                              <span
                                className={cn(
                                  "rounded-sm px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
                                  isEarlier
                                    ? "border border-border bg-subtle text-muted"
                                    : "bg-sage/60 text-foreground"
                                )}
                              >
                                {item.employmentType}
                              </span>
                            ) : null}
                          </div>

                          {item.organization ? (
                            <p className="mt-1 text-sm font-medium text-accent sm:text-[0.9375rem]">
                              {item.organization}
                            </p>
                          ) : null}
                        </div>

                        <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-muted sm:pt-1">
                          {item.period}
                        </p>
                      </div>

                      {/* Role summary */}
                      <p className="mt-5 text-sm leading-relaxed text-foreground/80 sm:text-[0.9375rem]">
                        {item.summary}
                      </p>

                      {/* Responsibilities */}
                      <ul className="mt-4 space-y-2.5">
                        {item.responsibilities.map((resp, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85 sm:text-[0.9375rem]"
                          >
                            <span
                              className={cn(
                                "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                                isEarlier ? "bg-muted" : "bg-accent"
                              )}
                              aria-hidden="true"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Featured contribution subsection (e.g., INTERCHAIN 2026) */}
                      {item.featuredSubproject ? (
                        <div className="mt-6 rounded-sm border border-accent/25 border-l-2 border-l-accent bg-sage/30 p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                              Featured Contribution
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 text-accent"
                              aria-hidden="true"
                            />
                          </div>
                          <h4 className="mt-1.5 text-base font-semibold text-foreground">
                            {item.featuredSubproject.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                            {item.featuredSubproject.description}
                          </p>
                        </div>
                      ) : null}

                      {/* Competency tags */}
                      <ul
                        className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5"
                        aria-label={`Relevant competencies for ${item.position}`}
                      >
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
