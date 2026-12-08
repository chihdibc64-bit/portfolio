"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { copyTextToClipboard } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const { contact, identity } = portfolioData;
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle"
  );

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(contact.email);
    setCopyStatus(ok ? "copied" : "error");
    window.setTimeout(() => {
      setCopyStatus("idle");
    }, 2400);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left column: invitation & primary CTA */}
            <div className="lg:col-span-5">
              <SectionHeading
                label={contact.sectionNumber}
                title={contact.heading}
              />

              <p className="mt-5 text-base leading-[1.8] text-foreground/80">
                {contact.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-sm bg-foreground px-5 text-sm font-medium text-background transition-colors duration-150 hover:bg-accent"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Me an Email</span>
                </a>

                {identity.cvPath ? (
                  <a
                    href={identity.cvPath}
                    download={identity.cvDownloadName}
                    className="inline-flex h-11 items-center gap-2 rounded-sm border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors duration-150 hover:border-accent hover:text-accent"
                  >
                    <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                ) : null}
              </div>
            </div>

            {/* Right column: direct contact details */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-border rounded-sm border border-border bg-surface">
                {/* Email row with Copy interaction */}
                <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-0.5 block text-sm font-medium text-foreground transition-colors hover:text-accent sm:text-base"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-center">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-border bg-background px-3 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                      aria-label="Copy email address to clipboard"
                    >
                      {copyStatus === "copied" ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-accent"
                            aria-hidden="true"
                          />
                          <span className="text-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <span className="sr-only" role="status" aria-live="polite">
                      {copyStatus === "copied"
                        ? "Email address copied to clipboard."
                        : copyStatus === "error"
                          ? "Unable to copy automatically. Please copy chieduvn@gmail.com."
                          : ""}
                    </span>
                  </div>
                </div>

                {/* Phone row */}
                <div className="flex items-center justify-between gap-4 p-5 sm:px-7 sm:py-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-accent">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                        Phone
                      </p>
                      <a
                        href={contact.phoneHref}
                        className="mt-0.5 block text-sm font-medium text-foreground transition-colors hover:text-accent sm:text-base"
                      >
                        {contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Location row */}
                <div className="flex items-center justify-between gap-4 p-5 sm:px-7 sm:py-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-accent">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                        Location
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-foreground sm:text-base">
                        {contact.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* LinkedIn row */}
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-5 transition-colors hover:bg-subtle/45 sm:px-7 sm:py-6"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-xs font-semibold text-accent">
                      in
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-foreground transition-colors group-hover:text-accent sm:text-base">
                        {contact.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
