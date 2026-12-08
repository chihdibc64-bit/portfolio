import { ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Extensible projects section for future portfolio additions.
 * Renders nothing when portfolioData.projects is empty so no fabricated items appear.
 */
export function ProjectShowcase() {
  if (!portfolioData.projects || portfolioData.projects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            label="PROJECTS"
            title="Selected Academic & Analytical Work"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-sm border border-border bg-surface p-6 transition-colors hover:border-accent/55"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <span>{project.category}</span>
                    <span>{project.period}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <ul className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-sm border border-border bg-background px-2 py-0.5 text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                    >
                      <span>View</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
