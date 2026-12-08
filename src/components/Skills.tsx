import {
  BarChart3,
  Film,
  Globe,
  MessageSquare,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { portfolioData, type SkillCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const iconMap: Record<SkillCategory["iconKey"], LucideIcon> = {
  chart: BarChart3,
  message: MessageSquare,
  sparkles: Sparkles,
  film: Film,
  globe: Globe,
};

export function Skills() {
  const { skills } = portfolioData;
  const categories: SkillCategory[] = skills.categories;

  return (
    <section
      id="skills"
      className="border-b border-border py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <SectionHeading
            label={skills.sectionNumber}
            title={skills.heading}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-6">
            {categories.map((category, index) => {
              const Icon = iconMap[category.iconKey];
              // Balance 5 categories on 6-col desktop grid: 3 top (col-span-2) + 2 bottom (col-span-3)
              const colSpanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-3"
                    : "md:col-span-2 lg:col-span-3";

              return (
                <div
                  key={category.id}
                  className={cn(
                    "group flex flex-col justify-between rounded-sm border border-border bg-surface p-6 transition-colors duration-200 hover:border-accent/55",
                    colSpanClass
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-foreground">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {category.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-accent transition-colors group-hover:border-accent/40 group-hover:bg-sage/40">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-baseline justify-between gap-3 text-sm text-foreground/90"
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className="h-1 w-1 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span className="font-medium text-foreground">
                              {item.name}
                            </span>
                          </span>
                          {item.detail ? (
                            <span className="text-right text-xs text-muted">
                              {item.detail}
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
