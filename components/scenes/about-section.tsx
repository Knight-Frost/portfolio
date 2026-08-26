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
            A chemistry minor who kept building the systems other people had to trust.
          </h2>
          <p className="about__body" data-reveal>
            I studied computer science at Winthrop University with a minor in chemistry, and started at USC
            Lancaster. The lab habit stuck: define the conditions, record everything, make the result reproducible.
            It is why my platforms lean on schemas, policies and audit trails rather than good intentions.
          </p>
          <p className="about__body" data-reveal>
            Two of my CSCI 327 papers went at technology from the other side: what prolonged digital use does to
            attention and memory, and what the companies building it owe their users. Both fed back into how I think
            about consent, defaults and data.
          </p>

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
