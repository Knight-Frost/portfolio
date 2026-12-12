import { Ledger } from "@/components/ledger";
import { Arrow, Circle, Underline } from "@/components/marks";
import { notes, site } from "@/content/site";
import { projects, type Project } from "@/content/work";

const skills: { area: string; items: string }[] = [
  { area: "Languages", items: "Java 17, Python, TypeScript, JavaScript, C#, PHP 8.3, SQL, Bash" },
  { area: "Backend", items: "Spring Boot, Laravel 12, Node.js, Express, REST API design, queued jobs with idempotent retries, HMAC-signed service calls" },
  { area: "Frontend", items: "React, TypeScript, Vite, Tailwind CSS, multi-role interfaces" },
  { area: "Data", items: "MySQL, PostgreSQL, SQLite, MongoDB, Redis, schema design, transactions, append-only records" },
  { area: "Cloud and delivery", items: "AWS EC2, RDS, S3, Lambda, CloudWatch, IAM, Docker, Linux, Nginx, GitHub Actions, PHPUnit, Playwright" },
];

export default function Page() {
  return (
    <>
      <header className="top">
        <a className="top__name" href="#">
          Elton Sakyi
        </a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#how">How I work</a>
          <a href="#about">About</a>
          <a href={site.resume}>CV</a>
        </nav>
      </header>

      <main id="content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__words">
            <h1 id="hero-title">
              I build the parts of software that have to be right the{" "}
              <span className="marked">
                first time.
                <Underline className="marked__ink" />
              </span>
            </h1>
            <p className="hero__lede">
              I&rsquo;m Elton, a backend engineer in Atlanta. For three years I&rsquo;ve shipped production web
              applications in Java, Spring Boot, Python and Laravel, with React and TypeScript on top: a rental and
              payments platform taken from an idea to a running product, and a records system for an outside client
              that they now run themselves.
            </p>
            <p className="hero__lede">
              The work I like best is where a balance has to add up from its own history, and a permission has to hold
              even when someone goes around the interface.
            </p>
            <p className="hero__links">
              <a className="button" href={site.resume}>
                Read my CV
              </a>
              <a className="quiet-link" href={site.mailto}>
                {site.email}
              </a>
            </p>
          </div>

          <div className="hero__desk">
            <p className="note note--ledger" aria-hidden="true">
              {notes.ledger}
              <Arrow className="note__arrow" />
            </p>
            <Ledger />
          </div>
        </section>

        <section id="work" className="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Four things I&rsquo;ve built</h2>
            <p className="note note--work" aria-hidden="true">
              {notes.work}
            </p>
          </div>
          <div className="desk">
            {projects.map((p, i) => (
              <Sheet key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        <section id="how" className="how" aria-labelledby="how-title">
          <h2 id="how-title">How I work</h2>
          <div className="how__grid">
            <div>
              <h3>Test against the real thing</h3>
              <p>
                Mocks agree with whatever you tell them. My tests run against a real database and a real queue, and
                nothing merges while one is failing, so the main branch is always safe to release.
              </p>
            </div>
            <div>
              <h3>Enforce rules on the server</h3>
              <p>
                Hiding a button is not a permission. Access is checked where the data lives, every change leaves an
                audit record, and sensitive fields are encrypted.
              </p>
            </div>
            <div>
              <h3>Use AI, own the result</h3>
              <p>
                I use Claude Code every day for implementation, debugging, tests and documentation. Everything it
                writes is read and tested by me before it merges. My name is on the commit, not its.
              </p>
            </div>
            <div>
              <h3>Leave it runnable by someone else</h3>
              <p>
                Camp Burnt Gin went to its client with an operating handbook and staff training. Software you
                can&rsquo;t hand over isn&rsquo;t finished.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-title">
          <article className="letter paper paper--plain">
            <h2 id="about-title">A little about me</h2>
            <p>
              I studied computer science at Winthrop University with a minor in chemistry, after starting with an
              associate degree at the University of South Carolina Lancaster. At Winthrop I also wrote two research
              papers, one on digital dependency and one on the ethical responsibilities of technology companies.
              Both questions still follow me into the work.
            </p>
            <p>
              I speak English and Akan natively and get by in German and French. Right now I&rsquo;m working toward
              the Red Hat Certified System Administrator exam, because I want to understand the machines my code runs
              on as well as the code.
            </p>
            <p>I&rsquo;m based in Atlanta and happy to relocate for the right team.</p>

            <dl className="letter__list">
              <div>
                <dt>Winthrop University</dt>
                <dd>B.S. Computer Science, minor in Chemistry, 2024 to 2026</dd>
              </div>
              <div>
                <dt>University of South Carolina Lancaster</dt>
                <dd>Associate in Science, 2022 to 2024</dd>
              </div>
              <div>
                <dt>In progress</dt>
                <dd>RHCSA (EX200)</dd>
              </div>
            </dl>
          </article>

          <div className="toolbox">
            <h3>What I work with</h3>
            <dl>
              {skills.map((s) => (
                <div key={s.area}>
                  <dt>{s.area}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">If you&rsquo;re hiring for backend or platform work, I&rsquo;d like to hear about it.</h2>
        <p className="contact__mail">
          <a href={site.mailto}>{site.email}</a>
          <span className="note note--contact" aria-hidden="true">
            {notes.contact}
          </span>
        </p>
        <ul className="contact__links">
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
          <li>
            <a href={site.resume}>CV (PDF)</a>
          </li>
        </ul>
        <p className="contact__fine">&copy; 2026 Elton Sakyi</p>
      </footer>
    </>
  );
}

function Sheet({ project: p, index }: { project: Project; index: number }) {
  return (
    <article id={p.id} className={`sheet paper paper--${p.paper}`} data-side={index % 2 ? "right" : "left"}>
      <div className="sheet__tape" aria-hidden="true" />
      <header className="sheet__head">
        <h3>{p.name}</h3>
        <p className="sheet__meta">
          <span>{p.role}</span>
          <span>{p.context}</span>
          <span>{p.when}</span>
        </p>
      </header>
      <p className="sheet__headline">{p.headline}</p>
      <div className="sheet__body">
        <div className="sheet__story">
          {p.story.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
        <aside className="sheet__facts" aria-label={`${p.name} in numbers`}>
          {p.facts.map((f) => (
            <p key={f.figure} className="fact">
              <span className="fact__figure">
                {f.figure}
                <Circle className="fact__ink" />
              </span>
              <span className="fact__text">{f.text}</span>
            </p>
          ))}
          <p className="sheet__stack">Built with {p.stack.join(", ")}.</p>
        </aside>
      </div>
    </article>
  );
}
