import { site } from "@/content/site";

/**
 * Fixed header. Entirely static markup -- the camera loop paints the active
 * link's colour by finding [data-nav] nodes, so nothing here needs to be a
 * client component or know about scroll position.
 */
export function SiteHeader() {
  return (
    <header className="header">
      <a className="header__brand" href="#home">
        <span className="header__dot" aria-hidden="true" />
        Elton Sakyi
      </a>
      <nav className="header__nav" aria-label="Sections">
        <a className="header__link" data-nav="home" href="#home">
          Home
        </a>
        <a className="header__link" data-nav="work" href="#work">
          Work
        </a>
        <a className="header__link" data-nav="about" href="#about">
          About
        </a>
        <a className="header__link" href={site.resume} target="_blank" rel="noopener">
          Résumé
        </a>
        <a className="header__cta" href="#contact">
          Contact
        </a>
      </nav>
    </header>
  );
}
