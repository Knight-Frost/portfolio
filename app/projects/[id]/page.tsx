import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { Ledger } from "@/components/ledger";
import { site } from "@/content/site";
import { projects } from "@/content/work";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: `${p.name} | ${site.name}`, description: p.description },
    alternates: { canonical: `/projects/${p.id}` },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const index = projects.findIndex((x) => x.id === id);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length]!;
  const hasLead = p.facts.some((f) => f.primary);

  return (
    <main id="content">
      <section id="top" className="project-hero">
        <div className="project-hero__art" aria-hidden="true">
          <Image src={p.image} alt="" fill priority sizes="100vw" className="project-hero__img" />
        </div>
        <div className="container project-hero__inner">
          <Link href="/#projects" className="back-link">
            <ArrowLeft className="btn__icon" /> Back to projects
          </Link>
          <p className="eyebrow">{p.kind}</p>
          <h1 className="project-hero__title">{p.name}</h1>
          <p className="project-hero__headline">{p.headline}</p>
          <dl className="project-meta">
            <div>
              <dt>Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>{p.context}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>{p.when}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className={`container project-body${hasLead ? " project-body--lead" : ""}`}>
          <div className="project-story">
            {p.intro.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            {p.sections.map((sec) => (
              <section key={sec.heading} aria-labelledby={`${p.id}-${slug(sec.heading)}`}>
                <h2 id={`${p.id}-${slug(sec.heading)}`} className="project-story__heading">
                  {sec.heading}
                </h2>
                {sec.body.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </section>
            ))}
            {p.status && <p className="project-status">{p.status}</p>}
          </div>
          <aside className="project-side" aria-label={`${p.name} at a glance`}>
            <p className="project-side__label">{p.factsLabel ?? "Highlights"}</p>
            {p.facts.map((f) => (
              <p key={f.figure} className={`fact${hasLead ? (f.primary ? " fact--primary" : " fact--support") : ""}`}>
                <span className="fact__figure">{f.figure}</span>
                <span className="fact__text">{f.text}</span>
              </p>
            ))}
            <div className="project-stack">
              <p className="project-side__label">Technical stack</p>
              <ul className="chips">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {p.demo && (
        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">{p.demo.label}</p>
              <h2 className="h2">{p.demo.title}</h2>
              {p.demo.description.map((para) => (
                <p key={para.slice(0, 32)} className="muted">
                  {para}
                </p>
              ))}
            </div>
            {p.demo.kind === "ledger" && <Ledger />}
          </div>
        </section>
      )}

      <section className="section section--last">
        <div className="container">
          <Link href={`/projects/${next.id}`} className="next-project">
            <span className="next-project__label">Next project</span>
            <span className="next-project__name">
              {next.name} <ArrowRight className="next-project__icon" />
            </span>
            <span className="muted">{next.kind}</span>
          </Link>
          <p className="project-contact">
            For questions about this project or the engineering behind it, feel free to get in touch:{" "}
            <a href={site.mailto}>{site.email}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
