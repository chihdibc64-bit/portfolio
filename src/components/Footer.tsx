"use client";

import { useSyncExternalStore } from "react";
import { portfolioData } from "@/data/portfolio";
import { Monogram } from "./Monogram";

const subscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const { identity, contact } = portfolioData;
  const currentYear = useSyncExternalStore(
    subscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex items-center gap-3.5">
          <Monogram size="sm" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              {identity.name}
            </p>
            <p className="text-xs text-muted">
              Personal Portfolio · {identity.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
          <span className="text-border" aria-hidden="true">
            |
          </span>
          <span>
            &copy; {currentYear} {identity.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
