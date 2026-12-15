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
          <p className="eyebrow">Full-stack software engineer</p>
          <h1 className="hero__title">
            Good software begins with good judgment. <br />
            <em>The rest is engineering.</em>
          </h1>
          <p className="hero__lede">
            I build software with a particular interest in what happens beneath the interface, where architecture,
            information and the decisions behind them determine how a system behaves.
          </p>
          <div className="hero__ctas">
            <a className="btn btn--gold" href="#projects">
              Explore my work <ArrowRight className="btn__icon" />
            </a>
            <a className="btn btn--outline" href="#about">
              About me <ArrowDown className="btn__icon" />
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
              I studied computer science at Winthrop University, with a minor in chemistry. Both disciplines shaped
              the way I approach problems: with curiosity, with precision, and with an appreciation for the reasoning
              behind an answer.
            </p>
            <p className="lede">
              Most of my work happens in the layers a user never sees: the check that decides who may read a
              sensitive record, or the ledger that has to account for every dollar of a balance. Decisions
              made there determine whether an application can be trusted to do what is expected of it.
            </p>
            <p className="lede">
              I have built products independently and delivered software to an outside client, with responsibilities
              ranging from backend systems and the interfaces built on them to testing, deployment and the practical
              demands of delivering working software.
            </p>
            <p className="lede">
              What continues to interest me is the process of understanding something complicated well enough to make
              it useful to someone else.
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
            <h2 className="h2">The Tools of My Trade</h2>
            <p className="muted">
              The languages, frameworks and infrastructure I work with across the stages of software development, from
              the first architectural decisions to deployment and maintenance.
            </p>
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
            <h2 className="h2">Engineering in Practice</h2>
            <p className="muted">
              Different projects have placed different responsibilities in my hands, from the independent development
              of a product to the delivery of software for an external organization.
            </p>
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
            <h2 className="h2">Selected Work</h2>
            <p className="muted">
              Four projects, each addressing a different problem and presenting a different set of engineering
              challenges. Together, they offer a closer look at the way I work.
            </p>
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
                    <p className="card__line">{p.tagline}</p>
                    <span className="card__cta">
                      Explore project <ArrowRight className="btn__icon" />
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
              <h2 className="cta__title">Good work begins with a conversation.</h2>
              <p className="muted">
                I am open to opportunities in software engineering, particularly full-stack and backend
                development. If you have an interesting problem to solve or work you would like to discuss, I would be
                glad to hear from you.
              </p>
            </div>
            <a className="btn btn--gold" href={site.mailto}>
              <Mail className="btn__icon" /> Get in touch <ArrowRight className="btn__icon" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
