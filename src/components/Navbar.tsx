"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Monogram } from "./Monogram";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled || mobileOpen
          ? "border-b border-border bg-background/95 backdrop-blur-sm"
          : "border-b border-transparent bg-background/70"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-6 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 focus-visible:rounded-sm"
          aria-label="Hoàng Đức Chí — Back to top"
        >
          <Monogram size="sm" />
          <span className="hidden text-sm font-medium tracking-tight text-foreground sm:inline-block">
            {portfolioData.identity.name}
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary navigation"
        >
          <ul className="flex items-center gap-6">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={cn(
                      "relative py-1 text-sm font-medium transition-colors duration-150",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                    aria-current={isActive ? "location" : undefined}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-px bg-accent transition-opacity duration-200",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href="#contact"
            className="inline-flex h-9 items-center justify-center rounded-sm border border-foreground bg-foreground px-4 text-xs font-medium tracking-wide text-background transition-colors duration-150 hover:border-accent hover:bg-accent"
          >
            Get in Touch
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border bg-surface text-foreground transition-colors hover:border-accent md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {portfolioData.navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={handleNavClick}
                    className={cn(
                      "flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sage/45 text-foreground"
                        : "text-muted hover:bg-subtle hover:text-foreground"
                    )}
                    aria-current={isActive ? "location" : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-border pt-4">
            <a
              href="#contact"
              onClick={handleNavClick}
              className="flex h-10 w-full items-center justify-center rounded-sm bg-foreground text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              Get in Touch
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
