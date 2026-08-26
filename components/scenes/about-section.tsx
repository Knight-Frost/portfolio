/**
 * The personal chapter. Normal document flow, no camera -- after four pinned
 * scenes the page needs to stop moving and simply be read.
 */
export function AboutSection() {
  return (
    <section id="about" className="section about" aria-label="About">
      <div className="section__inner about__grid">
        <div>
          <p className="eyebrow" data-reveal>
            About
          </p>
          <h2 className="heading about__heading" data-reveal>
            I build the part that has to work.
          </h2>
          <p className="about__body" data-reveal>
            The permissions nobody should be able to bypass. The financial records nobody should be able to
            rewrite. The workflows that must remain clear when four different roles, hundreds of decisions, and
            real consequences collide.
          </p>
          {/* The short declarative lines are set apart from the body copy on
              purpose. Left as plain paragraphs they read as orphaned fragments;
              given the display face and full ink they read as what they are,
              the beats the section turns on. */}
          <p className="about__beat" data-reveal>
            That is where I do my best work.
          </p>
          <p className="about__body" data-reveal>
            I&rsquo;m a full-stack software engineer with a computer science background and a habit of thinking
            beyond the feature in front of me. I look for the missing rule, the dangerous assumption, the broken
            handoff, and the decision the system must be able to explain six months later.
          </p>
          <p className="about__body" data-reveal>
            I&rsquo;ve brought that approach to platforms for housing, insurance, career intelligence, and financial
            decision-making. Different industries, same responsibility: turn complexity into software people can
            understand, operate, and trust.
          </p>
          <div className="about__close" data-reveal>
            <p className="about__beat about__beat--muted">I don&rsquo;t just ask whether a product works.</p>
            <p className="about__beat">I ask whether it holds up.</p>
          </div>

          <div className="timeline" data-reveal>
            <div className="timeline__row">
              <span className="timeline__when">2024-2026</span>
              <span className="timeline__what">
                <strong>Winthrop University</strong>
                <br />
                <span>B.S. Computer Science, minor in Chemistry · Rock Hill, SC</span>
              </span>
            </div>
            <div className="timeline__row">
              <span className="timeline__when">2022-2024</span>
              <span className="timeline__what">
                <strong>University of South Carolina Lancaster</strong>
                <br />
                <span>Associate in Science</span>
              </span>
            </div>
          </div>
        </div>

        <div className="about__cards">
          <div className="card" data-reveal>
            <p className="card__title">Tools I reach for first</p>
            <p className="card__body">
              Java · PHP · TypeScript · SQL · Laravel · React · MySQL · AWS EC2 &amp; RDS · Nginx · GitHub Actions ·
              Claude Code
            </p>
            <p className="card__body">
              Also: Python, JavaScript, MongoDB, Node/Express, Vite, IAM, PHP-FPM, PM2, Linux, Postman, Vercel.
            </p>
          </div>

          <div className="card" data-reveal>
            <p className="card__title">Languages</p>
            <p className="card__body">
              Native bilingual in English and Akan; working proficiency in German and French.
            </p>
          </div>

          <div className="card" data-reveal>
            <p className="card__title">Writing</p>
            <p className="card__body">
              Digital Dependency: Cognitive and Neurological Consequences of Technology Use{" "}
              <span className="card__date">· 02/2025</span>
            </p>
            <p className="card__body">
              Ethical Responsibilities of Technology Corporations in the Digital Age{" "}
              <span className="card__date">· 04/2025</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
