"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Mail } from "lucide-react";
import { profile, spec } from "@/lib/data";

export function Identity() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Identity"
      className="relative border-b border-border-subtle pt-16 pb-14 sm:pt-24 sm:pb-20"
    >
      <div className="frame">
        {/* Top meta strip — "dossier header" */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <span className="mono-meta flex items-center gap-3">
            <span className="h-px w-7 bg-accent" />
            Dossier · {profile.category}
          </span>
          <span className="mono-meta">
            <span className="text-signal-green">●</span> {profile.availability}
          </span>
        </motion.div>

        {/* Two-column hero */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-[1.7fr_1fr] lg:gap-14">
          {/* Left: name + role + positioning + CTAs */}
          <div className="flex flex-col">
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="display text-[clamp(2.8rem,8vw,5.5rem)] font-medium leading-[0.95] text-fg"
            >
              <span className="block">Elton Sakyi<span className="text-accent">.</span></span>
            </motion.h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-2"
            >
              <span className="font-sans text-[15px] font-semibold uppercase tracking-[0.12em] text-fg">
                {profile.role}
              </span>
              <span className="text-fg-dim">/</span>
              <span className="font-sans text-[14px] text-fg-muted">
                {profile.subRole}
              </span>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-col gap-4"
            >
              <p className="display max-w-[28ch] text-balance text-[1.55rem] font-medium leading-[1.18] text-fg sm:text-[1.85rem]">
                {profile.positioning}
              </p>
              <p className="max-w-[56ch] text-balance text-[15.5px] leading-relaxed text-fg-muted">
                {profile.supportingLine}
              </p>
              <p className="max-w-[58ch] text-[13.5px] leading-relaxed text-fg-subtle">
                {profile.stackLine}
              </p>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-bright"
              >
                Selected work
                <ArrowDownRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-md border border-border bg-bg-elevated px-4 py-2 text-sm text-fg transition-colors hover:border-accent/50 hover:bg-bg-subtle"
              >
                <Download size={14} />
                Résumé
                <span className="font-mono text-[10px] text-fg-subtle">PDF</span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-md border border-border bg-bg-elevated px-4 py-2 text-sm text-fg transition-colors hover:border-accent/50 hover:bg-bg-subtle"
              >
                <Mail size={14} />
                Contact
                <ArrowUpRight
                  size={13}
                  className="text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </motion.div>
          </div>

          {/* Right: spec card — quick-scan facts */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 16 }}
            animate={reduce ? undefined : { opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="card-strong overflow-hidden">
              {/* Spec header bar */}
              <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3">
                <span className="mono-meta flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  Quick spec
                </span>
                <span className="mono-meta">v 2026.{`${new Date().getMonth() + 1}`.padStart(2, "0")}</span>
              </div>

              {/* Spec rows */}
              <dl className="grid grid-cols-1 divide-y divide-border-subtle">
                {spec.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[120px_1fr] items-baseline gap-3 px-5 py-3 sm:px-6 sm:py-3.5"
                  >
                    <dt className="mono-meta">{row.label}</dt>
                    <dd className="text-[14px] font-medium text-fg">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Spec footer — direct contact */}
              <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-5 py-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-link text-[13.5px] text-fg"
                >
                  {profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
