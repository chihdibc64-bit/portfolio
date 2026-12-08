import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading label={about.sectionNumber} title={about.heading} />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            {/* Narrative copy */}
            <div className="space-y-5 lg:col-span-7">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-foreground/85 sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured key profile information panel */}
            <aside
              className="lg:col-span-5"
              aria-label="Key profile details"
            >
              <div className="rounded-sm border border-border bg-surface">
                <div className="border-b border-border bg-subtle/60 px-5 py-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Profile Overview
                  </span>
                </div>
                <dl className="divide-y divide-border">
                  {about.profilePanel.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-medium text-foreground sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
