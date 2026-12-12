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

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: p.name,
    description: p.headline,
    alternates: { canonical: `/projects/${p.id}` },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { id } = await params;
  const index = projects.findIndex((x) => x.id === id);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length]!;

  return (
    <main id="content">
      <section id="top" className="project-hero">
        <div className="project-hero__art" aria-hidden="true">
          <Image src={p.image} alt="" fill priority sizes="100vw" className="project-hero__img" />
        </div>
        <div className="container project-hero__inner">
          <Link href="/#projects" className="back-link">
            <ArrowLeft className="btn__icon" /> All projects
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
              <dt>When</dt>
              <dd>{p.when}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container project-body">
          <div className="project-story">
            {p.story.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            {p.behind && (
              <>
                <h2 className="project-story__heading">Behind the product</h2>
                {p.behind.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </>
            )}
            {p.status && <p className="project-status">{p.status}</p>}
          </div>
          <aside className="project-side" aria-label={`${p.name} at a glance`}>
            <p className="project-side__label">{p.factsLabel ?? "Highlights"}</p>
            {p.facts.map((f) => (
              <p key={f.figure} className="fact">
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

      {p.id === "wyncrest" && (
        <section className="section">
          <div className="container split">
            <div>
              <p className="eyebrow">Try it</p>
              <h2 className="h2">The ledger rule</h2>
              <p className="muted">
                Lines are only ever added. A correction is a new reversing line, a second rent charge for the same month
                is refused, and the balance is never stored. It is summed from the lines every time.
              </p>
            </div>
            <Ledger />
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
            Want to talk about {p.name}? <a href={site.mailto}>{site.email}</a>
          </p>
        </div>
      </section>
    </main>
  );
}
