"use client";

import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeader } from "./section-header";
import { Reveal } from "./reveal";
import { CopyEmail } from "./copy-email";

export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="py-20 sm:py-28"
    >
      <div className="frame">
        <SectionHeader label="Contact" meta="Open inbox" />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.5fr_1fr]">
          {/* Primary: email card */}
          <Reveal className="card-strong relative flex flex-col gap-6 p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="mono-meta flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-signal-green" />
                Primary channel
              </span>
              <span className="mono-meta">{profile.availability}</span>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-[15px] text-fg-muted">
                The best way to reach me is email. I read every message and try
                to reply within a day.
              </p>
              <div className="flex flex-wrap items-baseline gap-3">
                <a
                  href={`mailto:${profile.email}?subject=Hi%20Elton`}
                  className="group inline-flex items-baseline gap-2 font-serif text-[1.75rem] font-medium text-fg transition-colors hover:text-accent sm:text-[2rem]"
                >
                  <Mail
                    size={18}
                    className="translate-y-1 text-fg-subtle transition-colors group-hover:text-accent"
                  />
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border-subtle bg-border-subtle sm:grid-cols-3">
              <ChannelLink
                icon={<Download size={14} />}
                label="Résumé"
                value="Download PDF"
                href={profile.resumePath}
                external
              />
              <ChannelLink
                icon={<Github size={14} />}
                label="GitHub"
                value="View profile"
                href={profile.github}
                external
              />
              <ChannelLink
                icon={<Linkedin size={14} />}
                label="LinkedIn"
                value="Connect"
                href={profile.linkedin}
                external
              />
            </div>
          </Reveal>

          {/* Side: open-to card */}
          <Reveal className="flex flex-col gap-4">
            <div className="card-strong flex flex-col gap-3 p-6 sm:p-7">
              <span className="mono-meta">Open to</span>
              <ul className="flex flex-col gap-2 text-[14px] text-fg">
                {[
                  "Full-time software engineering roles",
                  "Backend, platform, or full-stack positions",
                  "Contract and freelance projects",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-2 inline-block h-1 w-1 flex-shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card flex flex-col gap-2 p-6 sm:p-7">
              <span className="mono-meta">Currently</span>
              <p className="text-[14px] leading-relaxed text-fg-muted">
                Graduated from Winthrop University with a B.S. in Computer
                Science and a minor in Chemistry. Actively building Nexus and
                Pathfinder-X.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ChannelLink({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-start justify-between gap-3 bg-bg-elevated p-4 transition-colors hover:bg-bg-subtle"
    >
      <div className="flex flex-col gap-1">
        <span className="mono-meta flex items-center gap-2">
          {icon}
          {label}
        </span>
        <span className="text-[14px] text-fg transition-colors group-hover:text-accent">
          {value}
        </span>
      </div>
      <ArrowUpRight
        size={14}
        className="mt-1 text-fg-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </a>
  );
}
