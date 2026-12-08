import { ArrowDownRight, ArrowRight, FileText, MapPin, Building2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Hero() {
  const { identity } = portfolioData;

  return (
    <section
      id="top"
      className="relative border-b border-border bg-background py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: primary identity & narrative */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 border border-border bg-surface px-3 py-1">
              <span
                className="h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                {identity.portfolioLabel}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {identity.name}
            </h1>

            <p className="mt-4 font-heading text-xl font-medium tracking-tight text-accent sm:text-2xl">
              {identity.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-foreground/85 sm:text-[1.0625rem]">
              {identity.heroDescription}
            </p>

            {/* Three concise interest tags */}
            <ul
              className="mt-7 flex flex-wrap gap-2.5"
              aria-label="Core areas of interest"
            >
              {identity.interests.map((interest) => (
                <li
                  key={interest}
                  className="inline-flex items-center gap-2 rounded-sm border border-border bg-surface px-3.5 py-1.5 text-xs font-medium tracking-wide text-foreground"
                >
                  <span
                    className="h-1 w-1 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {interest}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#experience"
                className="inline-flex h-11 items-center gap-2 rounded-sm bg-foreground px-5 text-sm font-medium text-background transition-colors duration-150 hover:bg-accent"
              >
                <span>Explore My Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex h-11 items-center gap-2 rounded-sm border border-foreground/25 bg-surface px-5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                <span>Get in Touch</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {identity.cvPath ? (
                <a
                  href={identity.cvPath}
                  download={identity.cvDownloadName}
                  className="inline-flex h-11 items-center gap-2 rounded-sm px-3 text-sm font-medium text-muted transition-colors duration-150 hover:text-foreground"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : null}
            </div>

            {/* Subtle location & university metadata */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {identity.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {identity.institutionShort}
              </span>
            </div>
          </div>

          {/* Right column: editorial monogram & analytical profile composition */}
          <div className="lg:col-span-5">
            <div className="editorial-grid relative overflow-hidden rounded-sm border border-border bg-surface p-6 sm:p-8">
              {/* Top metadata bar */}
              <div className="flex items-center justify-between border-b border-border pb-4 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                <span>PROFILE MONOGRAPH</span>
                <span className="text-accent">FTU • HANOI</span>
              </div>

              {/* Architectural monogram centerpiece */}
              <div className="relative my-8 flex items-center justify-center py-6 sm:my-10">
                {/* Subtle crosshairs & sage accent block */}
                <div
                  className="absolute right-4 top-2 h-16 w-16 border border-accent/25 bg-sage/45"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-2 left-4 h-10 w-10 border border-border bg-background/80"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="flex h-36 w-36 items-center justify-center border border-foreground/20 bg-background sm:h-44 sm:w-44">
                    <span
                      className="font-heading text-6xl font-bold tracking-[-0.04em] text-foreground sm:text-7xl"
                      aria-hidden="true"
                    >
                      H<span className="text-accent">C</span>
                    </span>
                  </div>
                  <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    International Economics
                  </span>
                </div>
              </div>

              {/* Bottom three-dimension index */}
              <div className="grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <div className="border-l-2 border-accent pl-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    01 · Foundation
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    Economics &amp; Data
                  </p>
                </div>
                <div className="border-l-2 border-border pl-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    02 · Operations
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    HR &amp; Coordination
                  </p>
                </div>
                <div className="border-l-2 border-border pl-3">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    03 · Orientation
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    IELTS 8.0 · Adaptable
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
