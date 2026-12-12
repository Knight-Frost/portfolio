import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  LinkedIn,
  Mail,
  MarkCamp,
  MarkPathfinder,
  MarkWyncrest,
  Pin,
} from "@/components/icons";
import { SkillsMore } from "@/components/skills-more";
import { site, toolkit } from "@/content/site";
import { experience, projects } from "@/content/work";
import heroImg from "@/public/media/hero-building.jpg";
import deskImg from "@/public/media/about-desk.jpg";

const marks = { pathfinder: MarkPathfinder, wyncrest: MarkWyncrest, "camp-burnt-gin": MarkCamp } as const;

export default function Home() {
  return (
    <main id="content">
      {/* ---------------------------------------------------------- Hero */}
      <section id="top" className="hero">
        <div className="hero__art" aria-hidden="true">
          <Image src={heroImg} alt="" fill priority sizes="(max-width: 900px) 100vw, 62vw" className="hero__img" />
        </div>
        <div className="container hero__inner">
          <p className="eyebrow">Software engineer</p>
          <h1 className="hero__title">
            I build scalable software that solves <em>real problems.</em>
          </h1>
          <p className="hero__lede">
            Backend-focused engineer with 3+ years of experience building robust, reliable systems and data platforms.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--gold" href="#projects">
              View my work <ArrowRight className="btn__icon" />
            </a>
            <a className="btn btn--outline" href="#about">
              Learn more <ArrowDown className="btn__icon" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- About */}
      <section id="about" className="section about">
        <div className="container about__grid">
          <div className="about__photo">
            <Image src={deskImg} alt="A desk at night: a monitor showing code, a lamp and a plant" sizes="(max-width: 900px) 100vw, 40vw" />
          </div>
          <div>
            <p className="eyebrow">About me</p>
            <h2 className="h2">{site.name}</h2>
            <p className="lede">
              I&rsquo;m a software engineer with 3+ years of experience building and shipping production applications.
              I work backend-first in Java, Spring Boot, Python and Laravel, with React and TypeScript on top, deployed
              on AWS behind automated tests that gate every change. I like the parts that have to be right the first
              time: a balance that must add up from its records, a permission that must hold on the server.
            </p>
            <ul className="contact-row">
              <li>
                <Pin className="contact-row__icon" />
                <span>
                  {site.location}
                  <small>Open to relocate</small>
                </span>
              </li>
              <li>
                <Mail className="contact-row__icon" />
                <a href={site.mailto}>{site.email}</a>
              </li>
              <li>
                <LinkedIn className="contact-row__icon" />
                <a href={site.linkedin}>LinkedIn</a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Skills */}
      <section id="skills" className="section">
        <div className="container skills">
          <div className="skills__intro">
            <p className="eyebrow">Technical skills</p>
            <h2 className="h2">My Toolkit</h2>
            <p className="muted">The tools I build, test, deploy and scale production applications with.</p>
          </div>
          <ul className="skills__grid">
            {toolkit.map((t) => (
              <li key={t.name} className="tile">
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVGs, nothing for the optimizer to do */}
                <img src={t.icon} alt="" width={34} height={34} />
                <span>{t.name}</span>
              </li>
            ))}
          </ul>
          <SkillsMore />
        </div>
      </section>

      {/* ---------------------------------------------------------- Experience */}
      <section id="experience" className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Experience</p>
            <h2 className="h2">Where I&rsquo;ve Worked</h2>
          </div>
          <ol className="timeline">
            {experience.map((r) => {
              const Mark = marks[r.id as keyof typeof marks];
              return (
                <li key={r.id} className="timeline__item">
                  <span className="timeline__dot" aria-hidden="true" />
                  <Mark className="timeline__mark" />
                  <div className="timeline__body">
                    <h3>{r.company}</h3>
                    <p className="timeline__role">{r.title}</p>
                    <p className="timeline__summary">{r.summary}</p>
                  </div>
                  <div className="timeline__meta">
                    <p className="timeline__when">{r.when}</p>
                    <ul>
                      {r.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- Projects */}
      <section id="projects" className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Projects</p>
            <h2 className="h2">Featured Work</h2>
            <p className="muted">Real systems, built for real users, with the details of how each one holds up.</p>
            <a className="btn btn--outline-gold" href={site.github}>
              More on GitHub <ArrowRight className="btn__icon" />
            </a>
          </div>
          <ul className="cards">
            {projects.map((p) => (
              <li key={p.id} className="card">
                <Link href={`/projects/${p.id}`} className="card__link">
                  <div className="card__img">
                    <Image src={p.image} alt="" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 20vw" />
                  </div>
                  <div className="card__body">
                    <h3>{p.name}</h3>
                    <p className="card__kind">{p.kind}</p>
                    <span className="card__cta">
                      View project <ArrowRight className="btn__icon" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------------------------- Contact */}
      <section id="contact" className="section section--last">
        <div className="container">
          <div className="cta">
            <svg className="cta__ridge" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 160 L0 120 L140 70 L230 105 L360 30 L470 95 L560 60 L700 118 L820 48 L930 100 L1040 66 L1200 112 L1200 160 Z" />
            </svg>
            <div>
              <h2 className="cta__title">Let&rsquo;s Build Something Great Together</h2>
              <p className="muted">I&rsquo;m open to backend and platform roles, and always happy to talk about interesting systems.</p>
            </div>
            <a className="btn btn--gold" href={site.mailto}>
              <Mail className="btn__icon" /> Contact me <ArrowRight className="btn__icon" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
